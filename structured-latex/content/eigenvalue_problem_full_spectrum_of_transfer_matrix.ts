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
          "）。この係数を同時固有空間の重み ",
          math(String.raw`\chi^{(+)}_\epsilon,\ \chi^{(-)}_\epsilon \in \{0, 1\}`),
          " と呼ぶ（",
          ref("def_plus_sector_weight_of_check_Q"),
          "、",
          ref("def_minus_sector_weight_of_hat_Q"),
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
          " の固有値の全体と、固有値ごとの固有空間とその重複度（固有空間への射影のトレース）が決まる（",
          ref("full_spectrum_of_symmetrized_transfer_matrix"),
          "）。重複度の議論に使うのは行列の積とトレースだけで、次元の一般論は使わない。",
        ],
        [
          "(v) 同じ分解から ",
          math(String.raw`\mathrm{tr}(W^n)`),
          " は全固有値の ",
          math(String.raw`n`),
          " 乗の和になり（",
          ref("trace_of_W_power_via_full_spectrum"),
          "）、",
          ref("Z_equals_trace_of_W"),
          " の ",
          math(String.raw`Z = \mathrm{tr}(W^{N_{\mathrm{row}}})`),
          " に入れると、",
          math(String.raw`\{0,1\}^{M_{\mathrm{col}}}`),
          " の上の指数関数の和を ",
          math(String.raw`\cosh`),
          "・",
          math(String.raw`\sinh`),
          " の積に直して、有限の ",
          math(String.raw`M_{\mathrm{col}}, N_{\mathrm{row}}`),
          " での ",
          math(String.raw`Z`),
          " の 4 項の式になる（",
          ref("partition_function_four_term_formula"),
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
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: W の全固有値（SML (3.38) と直後の選択則）と有限の Z の 4 項の式（Kaufman の主結果）を求める一連のブロックの道筋として置いた。数値検証は個々のブロックに付ける。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_sign_product_over_binary_word_is_parity",
    kind: "claim",
    title: { tex: String.raw`\prod_{j=1}^{r} u^{(\epsilon_j)} = (-1)^{r-|\epsilon|}` },
    labels: ["sign_product_over_binary_word_is_parity"],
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
&= (-1)^{k-|\epsilon|_k}\cdot 1
&&(\because\ \epsilon_{k+1} = 1\ \text{と}\ u^{(1)}\ \text{の置き方}) \\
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
&= (-1)^{k-|\epsilon|_k}(-1)
&&(\because\ \epsilon_{k+1} = 0\ \text{と}\ u^{(0)}\ \text{の置き方}) \\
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
      ],
    },
  },
  {
    id: "full_spectrum_claim_sum_over_binary_words_of_real_ones",
    kind: "claim",
    title: { tex: String.raw`\sum_{\epsilon \in \{0,1\}^{r}} 1 = 2^{r}` },
    labels: ["sum_over_binary_words_of_real_ones"],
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
&= \sum_{\epsilon' \in \{0,1\}^{r}} 1\cdot 2
&&(\because\ 1 + 1 = 2 = 1\cdot 2\ \text{を各項へ同時に}) \\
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
      ],
    },
  },
  {
    id: "full_spectrum_claim_linearity_of_sum_over_binary_words_of_complex_numbers",
    kind: "claim",
    title: { tex: String.raw`\sum_\epsilon (a z_\epsilon + b w_\epsilon) = a\sum_\epsilon z_\epsilon + b\sum_\epsilon w_\epsilon` },
    labels: ["linearity_of_sum_over_binary_words_of_complex_numbers"],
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
&= a\left(z_{(1)} + z_{(0)}\right) + b\left(w_{(1)} + w_{(0)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・交換律と分配律}) \\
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
&= \sum_{\epsilon' \in \{0,1\}^{r}} \left(a z'_{\epsilon'} + b w'_{\epsilon'}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・交換律と分配律を各項へ同時に、}z', w'\ \text{の置き方}) \\
&= a\sum_{\epsilon' \in \{0,1\}^{r}} z'_{\epsilon'} + b\sum_{\epsilon' \in \{0,1\}^{r}} w'_{\epsilon'}
&&(\because\ \text{帰納法の仮定}\ (z_\epsilon \to z'_{\epsilon'},\ w_\epsilon \to w'_{\epsilon'})) \\
&= a\sum_{\epsilon \in \{0,1\}^{r+1}} z_\epsilon + b\sum_{\epsilon \in \{0,1\}^{r+1}} w_\epsilon
&&(\because\ z', w'\ \text{の置き方と}\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{の}\ r+1\ \text{の場合を右辺から左辺へ})
\end{aligned}`),
      paragraph(["で、", math(String.raw`r+1`), " でも成り立つ。"]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: tr(W^n) の重み付きの和を cosh・sinh の積の和へ分けるために足した。数値検証: sagemath/check/linearity_of_sum_over_binary_words_of_complex_numbers/。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_sum_over_binary_words_of_exponentials_is_product_of_cosh",
    kind: "claim",
    title: { tex: String.raw`\sum_{\epsilon} \exp\!\Bigl(\sum_j a_j\left(\epsilon_j - \tfrac12\right)\Bigr) = \prod_j 2\cosh\frac{a_j}{2}` },
    labels: ["sum_over_binary_words_of_exponentials_is_product_of_cosh"],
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
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) + \exp\!\left(a_j\left(-\tfrac12\right)\right)\right)
&&(\because\ \blkref{real_one_minus_half_is_half}\ \text{と}\ \mathbb{R}\ \text{で}\ 0 - \tfrac12 = -\tfrac12\ \text{を各因子へ同時に}) \\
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
      ],
    },
  },
  {
    id: "full_spectrum_claim_signed_sum_over_binary_words_of_exponentials_is_product_of_sinh",
    kind: "claim",
    title: { tex: String.raw`\sum_{\epsilon} (-1)^{r-|\epsilon|}\exp\!\Bigl(\sum_j a_j\left(\epsilon_j - \tfrac12\right)\Bigr) = \prod_j 2\sinh\frac{a_j}{2}` },
    labels: ["signed_sum_over_binary_words_of_exponentials_is_product_of_sinh"],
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
        "が成り立つ。冪は ",
        ref("def_power_of_real_number"),
        "、",
        math(String.raw`\sinh`),
        " は ",
        ref("def_cosh_sinh"),
        "、ほかの記号は ",
        ref("sum_over_binary_words_of_exponentials_is_product_of_cosh"),
        " と同じである。",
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
&= \prod_{j=1}^{r} \left(1\cdot\exp\!\left(a_j\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ w_j^{(e)}\ \text{と}\ u^{(e)}\ \text{の置き方}\ (e \to 1,\ e \to 0)\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\left(1 - \tfrac12\right)\right) - \exp\!\left(a_j\left(0 - \tfrac12\right)\right)\right)
&&(\because\ \mathbb{R}\ \text{の乗法の単位元、}\blkref{real_minus_one_times_is_negation}\ \text{と}\ \blkref{def_real_difference}\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(a_j\cdot\tfrac12\right) - \exp\!\left(a_j\left(-\tfrac12\right)\right)\right)
&&(\because\ \blkref{real_one_minus_half_is_half}\ \text{と}\ \mathbb{R}\ \text{で}\ 0 - \tfrac12 = -\tfrac12\ \text{を各因子へ同時に}) \\
&= \prod_{j=1}^{r} \left(\exp\!\left(\frac{a_j}{2}\right) - \exp\!\left(-\frac{a_j}{2}\right)\right)
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ \text{と}\ \blkref{real_times_half_is_quotient_by_two}\ \text{を各因子へ同時に}) \\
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
      ],
    },
  },
  {
    id: "full_spectrum_claim_epsilon_projectors_on_epsilon_eigen_matrix",
    kind: "claim",
    title: { tex: String.raw`\varepsilon Q = Q\varepsilon = \eta Q \ \Longrightarrow\ P^{(\pm)}Q = QP^{(\pm)} = \tfrac12(1 \pm \eta)Q` },
    labels: ["epsilon_projectors_on_epsilon_eigen_matrix"],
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
        "、",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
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
        " の元とする。このとき次が成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad P^{(+)}Q = QP^{(+)} = \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q`)],
        [math(String.raw`\text{(2)}\quad P^{(-)}Q = QP^{(-)} = \left(\tfrac12\left(1_{\mathbb{C}} - \eta\right)\right)Q`)],
      ]),
      paragraph([
        math(String.raw`\eta = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\tfrac12(1_{\mathbb{C}} + \eta) = 1_{\mathbb{C}}`),
        "、",
        math(String.raw`\tfrac12(1_{\mathbb{C}} - \eta) = 0_{\mathbb{C}}`),
        " であり、",
        math(String.raw`\eta = -1_{\mathbb{C}}`),
        " なら逆である（",
        ref("complex_numbers_form_a_field"),
        " の四則）。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " と書く。準備。",
        math(String.raw`a, b \in \mathbb{C}`),
        " について ",
        math(String.raw`aQ + bQ = (a + b)Q`),
        " である（",
        ref("def_matrix_sum"),
        " と ",
        ref("def_matrix_scalar_multiple"),
        " により成分ごとに ",
        math(String.raw`aQ_{kl} + bQ_{kl} = (a+b)Q_{kl}`),
        "。",
        ref("complex_numbers_form_a_field"),
        " の分配律）。",
      ]),
      paragraph(["(1) 左から掛けたもの。"]),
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
&= \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \text{左から掛けたものの鎖の最後の 3 行と同じ})
\end{aligned}`),
      paragraph([
        "(2) ",
        ref("epsilon_projectors_sum_to_identity"),
        " より ",
        math(String.raw`P^{(+)} + P^{(-)} = I`),
        " なので",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}Q + P^{(-)}Q
&= \left(P^{(+)} + P^{(-)}\right)Q
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ \text{を右辺から左辺へ}) \\
&= IQ
&&(\because\ \blkref{epsilon_projectors_sum_to_identity}) \\
&= Q
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`),
      paragraph([
        "であり、",
        ref("matrix_summand_from_sum_equation"),
        "（",
        math(String.raw`A \to P^{(+)}Q,\ B \to P^{(-)}Q,\ C \to Q`),
        "）より ",
        math(String.raw`P^{(-)}Q = Q - P^{(+)}Q`),
        " である。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(-)}Q
&= Q - P^{(+)}Q
&&(\because\ \text{直前の段落}) \\
&= 1_{\mathbb{C}}Q - \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ、と (1)}) \\
&= \left(1_{\mathbb{C}} - \tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q
&&(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (a \to 1_{\mathbb{C}},\ b \to \tfrac12(1_{\mathbb{C}} + \eta),\ A \to Q)) \\
&= \left(\tfrac12\left(1_{\mathbb{C}} - \eta\right)\right)Q
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の四則と}\ \tfrac12 + \tfrac12 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "右から掛けたものは、",
        math(String.raw`QP^{(+)} + QP^{(-)} = Q\left(P^{(+)} + P^{(-)}\right) = QI = Q`),
        "（",
        ref("mat_mult_distributes_over_sum_in_right_factor"),
        " を右辺から左辺へ、",
        ref("epsilon_projectors_sum_to_identity"),
        "、",
        ref("identity_matrix_is_right_unit_of_mat_mult"),
        "）と (1) の ",
        math(String.raw`QP^{(+)} = \left(\tfrac12\left(1_{\mathbb{C}} + \eta\right)\right)Q`),
        " から、左から掛けたものと同じ 4 行の鎖で ",
        math(String.raw`QP^{(-)} = \left(\tfrac12\left(1_{\mathbb{C}} - \eta\right)\right)Q`),
        " を得る。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の Q̌_ϵ と (−) の側の Q̂_ϵ の両方に使うため、ε と可換で ε の固有値が決まる行列一般について述べた。数値検証: sagemath/check/epsilon_projectors_on_epsilon_eigen_matrix/。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_plus_sector_weight_of_check_Q",
    kind: "definition",
    title: { tex: String.raw`\mathrm{im}\,\check{Q}_\epsilon \text{ の } \mathcal{F}^{(+)} \text{ の側の重み } \chi^{(+)}_\epsilon` },
    labels: ["def_plus_sector_weight_of_check_Q"],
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
        math(String.raw`\eta_\epsilon = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        "、",
        math(String.raw`\eta_\epsilon = -1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\chi^{(+)}_\epsilon = 0_{\mathbb{C}}`),
        " である（",
        ref("complex_numbers_form_a_field"),
        " の四則）。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 選択則で F^{(+)} に入る im Q̌_ϵ だけを和に残すための重みとして置いた。",
      ],
    },
  },
  {
    id: "full_spectrum_definition_minus_sector_weight_of_hat_Q",
    kind: "definition",
    title: { tex: String.raw`\mathrm{im}\,\hat{Q}_\epsilon \text{ の } \mathcal{F}^{(-)} \text{ の側の重み } \chi^{(-)}_\epsilon` },
    labels: ["def_minus_sector_weight_of_hat_Q"],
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
        math(String.raw`\hat\eta_\epsilon = -1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        "、",
        math(String.raw`\hat\eta_\epsilon = 1_{\mathbb{C}}`),
        " なら ",
        math(String.raw`\chi^{(-)}_\epsilon = 0_{\mathbb{C}}`),
        " である（",
        ref("complex_numbers_form_a_field"),
        " の四則）。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 選択則で F^{(−)} に入る im Q̂_ϵ だけを和に残すための重みとして置いた。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_plus_projector_as_weighted_sum_of_check_Q",
    kind: "claim",
    title: { tex: String.raw`P^{(+)} = \sum_\epsilon \chi^{(+)}_\epsilon\check{Q}_\epsilon` },
    labels: ["plus_projector_as_weighted_sum_of_check_Q"],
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
        " で成り立つ。その (1) と ",
        ref("def_plus_sector_weight_of_check_Q"),
        " より ",
        math(String.raw`P^{(+)}\check{Q}_\epsilon = \check{Q}_\epsilon P^{(+)} = \left(\tfrac12(1_{\mathbb{C}} + \eta_\epsilon)\right)\check{Q}_\epsilon = \chi^{(+)}_\epsilon\check{Q}_\epsilon`),
        " である。",
      ]),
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
        ref("epsilon_projectors_on_epsilon_eigen_matrix"),
        " の仮定が ",
        math(String.raw`Q \to \hat{Q}_\epsilon,\ \eta \to \hat\eta_\epsilon`),
        " で成り立つ。その (2) と ",
        ref("def_minus_sector_weight_of_hat_Q"),
        " より ",
        math(String.raw`P^{(-)}\hat{Q}_\epsilon = \hat{Q}_\epsilon P^{(-)} = \left(\tfrac12(1_{\mathbb{C}} - \hat\eta_\epsilon)\right)\hat{Q}_\epsilon = \chi^{(-)}_\epsilon\hat{Q}_\epsilon`),
        " である。",
      ]),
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
        " の記号で",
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
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("W_on_weighted_check_Q"),
        "・",
        ref("W_on_weighted_hat_Q"),
        " の記号で",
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
        "が成り立つ（記号は ",
        ref("count_of_plus_sector_weights"),
        " と同じ）。臨界点 ",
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
        ref("eigenvalues_of_V_minus"),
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
        ref("def_plus_sector_weight_of_check_Q"),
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
        ref("selection_rule_of_V_minus_off_critical_point"),
        " (2) より ",
        math(String.raw`\hat\eta_\epsilon = (-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        " であり、",
        ref("def_minus_sector_weight_of_hat_Q"),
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
        ref("def_minus_sector_weight_of_hat_Q"),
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
      ],
    },
  },
  {
    id: "full_spectrum_theorem_full_spectrum_of_symmetrized_transfer_matrix",
    kind: "theorem",
    standing: "mainTheorem",
    title: { tex: String.raw`W \text{ の全固有値とその重複度}` },
    labels: ["full_spectrum_of_symmetrized_transfer_matrix"],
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
        ref("eigenvalues_of_V_plus"),
        " の",
      ]),
      displayMath(String.raw`\check\Lambda_\epsilon = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\Bigr)
\quad \left(\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\right)`),
      paragraph([
        "と ",
        ref("eigenvalues_of_V_minus"),
        " の",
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
        " を用いる（",
        math(String.raw`\chi^{(\pm)}_\epsilon`),
        " の値は ",
        ref("explicit_values_of_sector_weights"),
        "）。",
        math(String.raw`\lambda, z \in \mathbb{C}`),
        " について ",
        math(String.raw`z = \lambda`),
        " なら ",
        math(String.raw`\delta_\lambda(z) := 1_{\mathbb{C}}`),
        "、",
        math(String.raw`z \neq \lambda`),
        " なら ",
        math(String.raw`\delta_\lambda(z) := 0_{\mathbb{C}}`),
        " とおき、",
      ]),
      displayMath(String.raw`\begin{aligned}
\Pi_\lambda &:= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \left(\chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr)\right)\check{Q}_\epsilon
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr)\right)\hat{Q}_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C}), \\
m_\lambda &:= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon\,\delta_\lambda\bigl((\check\Lambda_\epsilon)_{\mathbb{C}}\bigr)
+ \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon\,\delta_\lambda\bigl((\hat\Lambda_\epsilon)_{\mathbb{C}}\bigr) \in \mathbb{C}
\end{aligned}`),
      paragraph([
        "とおく（和は ",
        ref("def_sum_over_binary_words"),
        "・",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        "）。",
        math(String.raw`m_\lambda`),
        " の各項は ",
        math(String.raw`0_{\mathbb{C}}`),
        " か ",
        math(String.raw`1_{\mathbb{C}}`),
        " なので、",
        math(String.raw`m_\lambda`),
        " は、重みが ",
        math(String.raw`1`),
        " で固有値が ",
        math(String.raw`\lambda`),
        " に等しい項の個数である。このとき次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \left\{x \in \mathbb{C}^{2^{M_{\mathrm{col}}}} \;\middle|\; Wx = \lambda x\right\} = \mathrm{im}\,\Pi_\lambda`),
          "（",
          math(String.raw`\lambda \in \mathbb{C}`),
          "）。",
        ],
        [math(String.raw`\text{(2)}\quad \mathrm{tr}\left(\Pi_\lambda\right) = m_\lambda`), "（", math(String.raw`\lambda \in \mathbb{C}`), "）。"],
        [
          math(String.raw`\text{(3)}`),
          " ",
          math(String.raw`W`),
          " の固有値（",
          ref("def_eigenvalue"),
          "）の全体は",
          math(String.raw`\left\{(\check\Lambda_\epsilon)_{\mathbb{C}} \;\middle|\; \chi^{(+)}_\epsilon = 1_{\mathbb{C}}\right\} \cup \left\{(\hat\Lambda_\epsilon)_{\mathbb{C}} \;\middle|\; \chi^{(-)}_\epsilon = 1_{\mathbb{C}}\right\}`),
          " である。",
        ],
        [
          math(String.raw`\text{(4)}\quad \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \chi^{(+)}_\epsilon = \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \chi^{(-)}_\epsilon = \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}`),
          "。すなわち、重み ",
          math(String.raw`1`),
          " を持つ項は ",
          math(String.raw`\mathcal{F}^{(+)}`),
          " の側と ",
          math(String.raw`\mathcal{F}^{(-)}`),
          " の側にそれぞれ ",
          math(String.raw`2^{M_{\mathrm{col}}-1}`),
          " 個、合わせて ",
          math(String.raw`2^{M_{\mathrm{col}}}`),
          " 個ある。",
        ],
        [math(String.raw`\text{(5)}\quad \Pi_\lambda\Pi_\lambda = \Pi_\lambda`), "（", math(String.raw`\lambda \in \mathbb{C}`), "）。"],
        [
          math(String.raw`\text{(6)}`),
          " (3) の固有値の全体は有限集合で空でない。その元を重複なく ",
          math(String.raw`\lambda_1, \dots, \lambda_s \in \mathbb{C}`),
          "（",
          math(String.raw`s \in \mathbb{Z}_{\geq 1}`),
          "、",
          math(String.raw`j \neq k`),
          " なら ",
          math(String.raw`\lambda_j \neq \lambda_k`),
          "）と並べると、",
          math(String.raw`\sum_{j=1}^{s} m_{\lambda_j} = \left(2^{M_{\mathrm{col}}}\right)_{\mathbb{C}}`),
          "（左辺は ",
          ref("def_finite_sum_of_complex_numbers"),
          " の有限和）。",
        ],
      ]),
      paragraph([
        "したがって、",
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
        " であり、その射影 ",
        math(String.raw`\Pi_\lambda`),
        "（(5)）のトレースが ",
        math(String.raw`\lambda`),
        " に等しい項の個数 ",
        math(String.raw`m_\lambda`),
        " であり（(1)(2)）、相異なる固有値の全体にわたる ",
        math(String.raw`m_\lambda`),
        " の和が ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " であること（(6)）をいう。",
      ]),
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
        "）は省く。数ベクトルは ",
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
        math(String.raw`z \in \mathbb{C}`),
        " について ",
        math(String.raw`\delta_\lambda(z)\,z = \delta_\lambda(z)\,\lambda`),
        "。",
        math(String.raw`z = \lambda`),
        " なら両辺は同じ式であり、",
        math(String.raw`z \neq \lambda`),
        " なら両辺とも ",
        math(String.raw`0_{\mathbb{C}}`),
        " である（",
        ref("complex_numbers_form_a_field"),
        "）。",
      ]),
      paragraph([
        "準備 (P2)。",
        math(String.raw`a, b \in \mathbb{C}`),
        "、",
        math(String.raw`a \neq b`),
        "、",
        math(String.raw`v \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " が ",
        math(String.raw`av = bv`),
        " を満たすなら ",
        math(String.raw`v = O`),
        "。",
        ref("difference_of_scalar_multiples_of_one_matrix"),
        " と ",
        ref("matrix_difference_zero_iff_equal"),
        " より ",
        math(String.raw`(a - b)v = av - bv = O`),
        " であり、",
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
        "準備 (P3)。各 ",
        math(String.raw`\epsilon`),
        " で ",
        math(String.raw`W\left(\check{c}_\epsilon\check{Q}_\epsilon\right) = \lambda\left(\check{c}_\epsilon\check{Q}_\epsilon\right)`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
W\left(\check{c}_\epsilon\check{Q}_\epsilon\right)
&= W\left(\delta_\lambda(\check\lambda_\epsilon)\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)\right)
&&(\because\ \check{c}_\epsilon\ \text{の置き方、}\blkref{complex_numbers_form_a_field}\ \text{の積の可換律と}\ \blkref{scalar_multiple_is_associative}) \\
&= \delta_\lambda(\check\lambda_\epsilon)\left(W\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \delta_\lambda(\check\lambda_\epsilon)\left(\left(\chi^{(+)}_\epsilon\check\lambda_\epsilon\right)\check{Q}_\epsilon\right)
&&(\because\ \blkref{W_on_weighted_check_Q}) \\
&= \left(\chi^{(+)}_\epsilon\left(\delta_\lambda(\check\lambda_\epsilon)\,\check\lambda_\epsilon\right)\right)\check{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{と}\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律}) \\
&= \left(\chi^{(+)}_\epsilon\left(\delta_\lambda(\check\lambda_\epsilon)\,\lambda\right)\right)\check{Q}_\epsilon
&&(\because\ \text{(P1)}\ (z \to \check\lambda_\epsilon)) \\
&= \lambda\left(\check{c}_\epsilon\check{Q}_\epsilon\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律、}\blkref{scalar_multiple_is_associative}\ \text{と}\ \check{c}_\epsilon\ \text{の置き方})
\end{aligned}`),
      paragraph([
        "同じ鎖で、",
        ref("W_on_weighted_hat_Q"),
        " を引いて ",
        math(String.raw`W\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right) = \lambda\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)`),
        " である。",
      ]),
      paragraph([
        "準備 (P4)。",
        math(String.raw`Wx = \lambda x`),
        " を満たす ",
        math(String.raw`x`),
        " について、各 ",
        math(String.raw`\epsilon`),
        " で ",
        math(String.raw`\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)x = \left(\check{c}_\epsilon\check{Q}_\epsilon\right)x`),
        " である。",
        math(String.raw`v := \left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)x`),
        " とおくと",
      ]),
      displayMath(String.raw`\begin{aligned}
\check\lambda_\epsilon v
&= \check\lambda_\epsilon\left(\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)x\right)
&&(\because\ v\ \text{の置き方}) \\
&= \left(\left(\chi^{(+)}_\epsilon\check\lambda_\epsilon\right)\check{Q}_\epsilon\right)x
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{を右辺から左辺へ、}\blkref{scalar_multiple_is_associative}\ \text{と積の可換律}) \\
&= \left(\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)W\right)x
&&(\because\ \blkref{W_on_weighted_check_Q}\ \text{を右辺から左辺へ}) \\
&= \left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)\left(Wx\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)\left(\lambda x\right)
&&(\because\ Wx = \lambda x) \\
&= \lambda v
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{と}\ v\ \text{の置き方})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\check\lambda_\epsilon = \lambda`),
        " なら ",
        math(String.raw`\delta_\lambda(\check\lambda_\epsilon) = 1_{\mathbb{C}}`),
        " で ",
        math(String.raw`\check{c}_\epsilon = \chi^{(+)}_\epsilon`),
        " なので主張の両辺は同じである。",
        math(String.raw`\check\lambda_\epsilon \neq \lambda`),
        " なら、(P2)（",
        math(String.raw`a \to \check\lambda_\epsilon,\ b \to \lambda`),
        "）より ",
        math(String.raw`v = O`),
        " であり、",
        math(String.raw`\delta_\lambda(\check\lambda_\epsilon) = 0_{\mathbb{C}}`),
        " で ",
        math(String.raw`\check{c}_\epsilon = 0_{\mathbb{C}}`),
        " なので、",
        math(String.raw`\left(\check{c}_\epsilon\check{Q}_\epsilon\right)x = \left(0_{\mathbb{C}}\check{Q}_\epsilon\right)x = Ox = O = v`),
        "（",
        ref("zero_scalar_multiple_is_zero_matrix"),
        "、",
        ref("zero_matrix_is_left_zero_of_mat_mult"),
        "）。",
        ref("W_on_weighted_hat_Q"),
        " を引く同じ議論で ",
        math(String.raw`\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)x = \left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)x`),
        " である。",
      ]),
      paragraph([
        "(1) の ",
        math(String.raw`\supseteq`),
        "。",
        math(String.raw`y = \Pi_\lambda x`),
        " とする。",
        math(String.raw`(\lambda I)X = \lambda X`),
        "（",
        ref("scalar_multiple_factors_out_of_left_factor"),
        " と ",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        "）を使う。",
      ]),
      displayMath(String.raw`\begin{aligned}
W\Pi_\lambda
&= W\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon + W\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon
&&(\because\ \Pi_\lambda\ \text{の置き方と}\ \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \sum_{\epsilon}W\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}W\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to W)\ \text{を二つの和へ同時に}) \\
&= \sum_{\epsilon}\lambda\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}\lambda\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \text{(P3) を各項へ同時に}) \\
&= \sum_{\epsilon}(\lambda I)\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}(\lambda I)\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ (\lambda I)X = \lambda X\ \text{を右辺から左辺へ、各項へ同時に}) \\
&= (\lambda I)\Pi_\lambda
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to \lambda I)\ \text{を右辺から左辺へ、}\blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{と}\ \Pi_\lambda\ \text{の置き方}) \\
&= \lambda\Pi_\lambda
&&(\because\ (\lambda I)X = \lambda X)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Wy
&= W\left(\Pi_\lambda x\right)
&&(\because\ y = \Pi_\lambda x) \\
&= \left(W\Pi_\lambda\right)x
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\lambda\Pi_\lambda\right)x
&&(\because\ \text{直前の鎖}) \\
&= \lambda\left(\Pi_\lambda x\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \lambda y
&&(\because\ y = \Pi_\lambda x)
\end{aligned}`),
      paragraph([
        "(1) の ",
        math(String.raw`\subseteq`),
        "。",
        math(String.raw`Wx = \lambda x`),
        " とする。",
      ]),
      displayMath(String.raw`\begin{aligned}
x
&= Ix
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{を右辺から左辺へ}) \\
&= \Bigl(\sum_{\epsilon}\chi^{(+)}_\epsilon\check{Q}_\epsilon + \sum_{\epsilon}\chi^{(-)}_\epsilon\hat{Q}_\epsilon\Bigr)x
&&(\because\ \blkref{identity_as_weighted_sum_of_joint_eigenprojectors}) \\
&= \sum_{\epsilon}\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)x + \sum_{\epsilon}\left(\chi^{(-)}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ \text{と}\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (C \to x)) \\
&= \sum_{\epsilon}\left(\check{c}_\epsilon\check{Q}_\epsilon\right)x + \sum_{\epsilon}\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \text{(P4) を各項へ同時に}) \\
&= \Pi_\lambda x
&&(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ \text{と}\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ \text{を右辺から左辺へ、}\Pi_\lambda\ \text{の置き方})
\end{aligned}`),
      paragraph(["なので ", math(String.raw`x \in \mathrm{im}\,\Pi_\lambda`), " である。"]),
      paragraph(["(2)"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(\Pi_\lambda\right)
&= \mathrm{tr}\Bigl(\sum_{\epsilon}\check{c}_\epsilon\check{Q}_\epsilon\Bigr) + \mathrm{tr}\Bigl(\sum_{\epsilon}\hat{c}_\epsilon\hat{Q}_\epsilon\Bigr)
&&(\because\ \blkref{trace_basic_properties}\ \text{(1)}\ (\alpha, \beta \to 1_{\mathbb{C}})\ \text{と}\ \blkref{scalar_multiple_by_one}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\check{c}_\epsilon\check{Q}_\epsilon\right) + \sum_{\epsilon}\mathrm{tr}\left(\hat{c}_\epsilon\hat{Q}_\epsilon\right)
&&(\because\ \blkref{trace_of_sum_over_binary_words}\ \text{を二つの和へ同時に}) \\
&= \sum_{\epsilon}\check{c}_\epsilon\,\mathrm{tr}\left(\check{Q}_\epsilon\right) + \sum_{\epsilon}\hat{c}_\epsilon\,\mathrm{tr}\left(\hat{Q}_\epsilon\right)
&&(\because\ \blkref{trace_of_scalar_multiple}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\check{c}_\epsilon 1_{\mathbb{C}} + \sum_{\epsilon}\hat{c}_\epsilon 1_{\mathbb{C}}
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(4) と}\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(4) の}\ \mathrm{tr} = 1) \\
&= m_\lambda
&&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\text{、と}\ m_\lambda\ \text{の置き方})
\end{aligned}`),
      paragraph([
        "(3) の ",
        math(String.raw`\supseteq`),
        "。",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        " とする。",
        ref("check_joint_eigenspace_decomposition"),
        " (4) より ",
        math(String.raw`\dim_{\mathbb{C}}\mathrm{im}\,\check{Q}_\epsilon = 1`),
        " なので ",
        math(String.raw`q \neq O`),
        " を満たす ",
        math(String.raw`q = \check{Q}_\epsilon x' \in \mathrm{im}\,\check{Q}_\epsilon`),
        " が取れる。",
      ]),
      displayMath(String.raw`\begin{aligned}
\check{Q}_\epsilon q
&= \check{Q}_\epsilon\left(\check{Q}_\epsilon x'\right)
&&(\because\ q = \check{Q}_\epsilon x') \\
&= \left(\check{Q}_\epsilon\check{Q}_\epsilon\right)x'
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_\epsilon x'
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(1) の}\ \check{Q}_\epsilon\check{Q}_\epsilon = \check{Q}_\epsilon) \\
&= q
&&(\because\ q = \check{Q}_\epsilon x')
\end{aligned}`),
      paragraph(["これを使う。"]),
      displayMath(String.raw`\begin{aligned}
Wq
&= W\left(\check{Q}_\epsilon q\right)
&&(\because\ \check{Q}_\epsilon q = q\ \text{を右辺から左辺へ}) \\
&= \left(W\check{Q}_\epsilon\right)q
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\check\lambda_\epsilon\check{Q}_\epsilon\right)q
&&(\because\ \blkref{W_on_weighted_check_Q}\ \text{のとくにの部分}) \\
&= \check\lambda_\epsilon\left(\check{Q}_\epsilon q\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \check\lambda_\epsilon q
&&(\because\ \check{Q}_\epsilon q = q)
\end{aligned}`),
      paragraph([
        "なので ",
        ref("def_eigenvalue"),
        " より ",
        math(String.raw`\check\lambda_\epsilon`),
        " は ",
        math(String.raw`W`),
        " の固有値である。",
        math(String.raw`\chi^{(-)}_\epsilon = 1_{\mathbb{C}}`),
        " の ",
        math(String.raw`\hat\lambda_\epsilon`),
        " も、",
        ref("hat_joint_eigenspace_decomposition"),
        " と ",
        ref("W_on_weighted_hat_Q"),
        " を引く同じ鎖で固有値である。",
      ]),
      paragraph([
        "(3) の ",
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
        " を取る。(1) より ",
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
&= \sum_{\epsilon}0_{\mathbb{C}}\check{Q}_\epsilon + \sum_{\epsilon}0_{\mathbb{C}}\hat{Q}_\epsilon
&&(\because\ \Pi_\lambda\ \text{の置き方と仮定}) \\
&= \sum_{\epsilon}(0_{\mathbb{C}}I)\check{Q}_\epsilon + \sum_{\epsilon}(0_{\mathbb{C}}I)\hat{Q}_\epsilon
&&(\because\ (\lambda I)X = \lambda X\ (\lambda \to 0_{\mathbb{C}})\ \text{を右辺から左辺へ、各項へ同時に}) \\
&= (0_{\mathbb{C}}I)\sum_{\epsilon}\check{Q}_\epsilon + (0_{\mathbb{C}}I)\sum_{\epsilon}\hat{Q}_\epsilon
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (C \to 0_{\mathbb{C}}I)\ \text{を右辺から左辺へ}) \\
&= O + O
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ \text{と}\ \blkref{zero_matrix_is_left_zero_of_mat_mult}) \\
&= O
&&(\because\ \blkref{matrix_plus_zero_matrix})
\end{aligned}`),
      paragraph([
        "となり、",
        math(String.raw`v = \Pi_\lambda x = Ox = O`),
        "（",
        ref("zero_matrix_is_left_zero_of_mat_mult"),
        "）が ",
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
        " なので、",
        ref("def_plus_sector_weight_of_check_Q"),
        " の値と ",
        math(String.raw`\delta_\lambda`),
        " の置き方から ",
        math(String.raw`\chi^{(+)}_{\epsilon_0} = 1_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\lambda = \check\lambda_{\epsilon_0}`),
        " である。後者でも同じく ",
        math(String.raw`\chi^{(-)}_{\epsilon_0} = 1_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\lambda = \hat\lambda_{\epsilon_0}`),
        " である。",
      ]),
      paragraph([
        "(4) ",
        ref("count_of_plus_sector_weights"),
        " と ",
        ref("count_of_minus_sector_weights"),
        " である。合わせて ",
        math(String.raw`2^{M_{\mathrm{col}}-1} + 2^{M_{\mathrm{col}}-1} = 2^{M_{\mathrm{col}}}`),
        "（",
        ref("def_power_of_real_number"),
        " の ",
        math(String.raw`a^{m+1} = a^m a`),
        " と ",
        ref("real_sum_of_two_equal_terms_is_twice"),
        "）である。",
      ]),
      paragraph([
        "(5)。",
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
&&(\because\ \text{(1) の}\ \supseteq\ \text{の最初の鎖の}\ W\Pi_\lambda = \lambda\Pi_\lambda) \\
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
        " であり、(1) の ",
        math(String.raw`\subseteq`),
        " の鎖（",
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
      paragraph([
        "(6)。(3) の集合は、有限集合 ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}}`),
        "・",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        " の写像 ",
        math(String.raw`\epsilon \mapsto \check\lambda_\epsilon`),
        "・",
        math(String.raw`\epsilon \mapsto \hat\lambda_\epsilon`),
        " による像の部分集合の和集合なので有限である。全ての ",
        math(String.raw`\epsilon`),
        " で ",
        math(String.raw`\chi^{(+)}_\epsilon = 0_{\mathbb{C}}`),
        " なら、",
        ref("linearity_of_sum_over_binary_words_of_complex_numbers"),
        "（",
        math(String.raw`a, b \to 0_{\mathbb{C}}`),
        "）より ",
        math(String.raw`\sum_{\epsilon}\chi^{(+)}_\epsilon = 0_{\mathbb{C}}`),
        " となり、(4) と ",
        math(String.raw`2^{M_{\mathrm{col}}-1} > 0`),
        "・",
        ref("inclusion_rr_to_cc_is_injective"),
        " に反する。よって ",
        ref("def_plus_sector_weight_of_check_Q"),
        " の値から ",
        math(String.raw`\chi^{(+)}_{\epsilon} = 1_{\mathbb{C}}`),
        " を満たす ",
        math(String.raw`\epsilon`),
        " があり、(3) よりその ",
        math(String.raw`\check\lambda_\epsilon`),
        " は固有値なので、(3) の集合は空でない。",
      ]),
      paragraph([
        "準備 (Q1)。各 ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " で ",
        math(String.raw`\sum_{j=1}^{s}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon) = \chi^{(+)}_\epsilon`),
        " である。",
        ref("def_plus_sector_weight_of_check_Q"),
        " より ",
        math(String.raw`\chi^{(+)}_\epsilon`),
        " は ",
        math(String.raw`0_{\mathbb{C}}`),
        " か ",
        math(String.raw`1_{\mathbb{C}}`),
        " である。",
        math(String.raw`\chi^{(+)}_\epsilon = 0_{\mathbb{C}}`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{s}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon)
&= \sum_{j=1}^{s}0_{\mathbb{C}}\,\delta_{\lambda_j}(\check\lambda_\epsilon)
&&(\because\ \chi^{(+)}_\epsilon = 0_{\mathbb{C}}) \\
&= \sum_{j=1}^{s}0_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{から従う}\ 0_{\mathbb{C}}z = 0_{\mathbb{C}}\ \text{を各項へ同時に}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_complex_zeros}) \\
&= \chi^{(+)}_\epsilon
&&(\because\ \chi^{(+)}_\epsilon = 0_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\chi^{(+)}_\epsilon = 1_{\mathbb{C}}`),
        " なら、(3) より ",
        math(String.raw`\check\lambda_\epsilon`),
        " は固有値なので ",
        math(String.raw`\check\lambda_\epsilon = \lambda_k`),
        " を満たす ",
        math(String.raw`k \in \{1,\dots,s\}`),
        " があり、",
        math(String.raw`\lambda_j`),
        " は相異なるので ",
        math(String.raw`j \neq k`),
        " なら ",
        math(String.raw`\check\lambda_\epsilon \neq \lambda_j`),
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
        math(String.raw`\delta_{\lambda_j}`),
        " の置き方と ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`0_{\mathbb{C}}`),
        "・",
        math(String.raw`1_{\mathbb{C}}`),
        " から ",
        math(String.raw`\delta_{\lambda_j}(\check\lambda_\epsilon) = (r_j)_{\mathbb{C}}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{s}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon)
&= \sum_{j=1}^{s}1_{\mathbb{C}}\,\delta_{\lambda_j}(\check\lambda_\epsilon)
&&(\because\ \chi^{(+)}_\epsilon = 1_{\mathbb{C}}) \\
&= \sum_{j=1}^{s}\delta_{\lambda_j}(\check\lambda_\epsilon)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の単位元を各項へ同時に}) \\
&= \sum_{j=1}^{s}(r_j)_{\mathbb{C}}
&&(\because\ \delta_{\lambda_j}(\check\lambda_\epsilon) = (r_j)_{\mathbb{C}}\ \text{を各項へ同時に}) \\
&= \Bigl(\sum_{j=1}^{s}r_j\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_sum}) \\
&= (r_k)_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_real_numbers_with_single_nonzero_term}\ (m \to s)) \\
&= 1_{\mathbb{C}}
&&(\because\ r_k = 1\ \text{と}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}) \\
&= \chi^{(+)}_\epsilon
&&(\because\ \chi^{(+)}_\epsilon = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "である。",
        ref("def_minus_sector_weight_of_hat_Q"),
        " と (3) を引く同じ議論で、各 ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " で ",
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
        " とすると",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{t+1}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr)
&= \sum_{j=1}^{t}\Bigl(\sum_{\epsilon}z_{j,\epsilon} + \sum_{\epsilon}w_{j,\epsilon}\Bigr) + \Bigl(\sum_{\epsilon}z_{t+1,\epsilon} + \sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m \to t)) \\
&= \Bigl(\sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon}\Bigr) + \Bigl(\sum_{\epsilon}z_{t+1,\epsilon} + \sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ \text{帰納法の仮定}) \\
&= \Bigl(\sum_{\epsilon}\sum_{j=1}^{t}z_{j,\epsilon} + \sum_{\epsilon}z_{t+1,\epsilon}\Bigr) + \Bigl(\sum_{\epsilon}\sum_{j=1}^{t}w_{j,\epsilon} + \sum_{\epsilon}w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・交換律}) \\
&= \sum_{\epsilon}\Bigl(\sum_{j=1}^{t}z_{j,\epsilon} + z_{t+1,\epsilon}\Bigr) + \sum_{\epsilon}\Bigl(\sum_{j=1}^{t}w_{j,\epsilon} + w_{t+1,\epsilon}\Bigr)
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (a, b \to 1_{\mathbb{C}})\ \text{を右辺から左辺へ、二つの和へ同時に。}1_{\mathbb{C}}\ \text{は乗法の単位元}) \\
&= \sum_{\epsilon}\sum_{j=1}^{t+1}z_{j,\epsilon} + \sum_{\epsilon}\sum_{j=1}^{t+1}w_{j,\epsilon}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m \to t)\ \text{を右辺から左辺へ、各項へ同時に})
\end{aligned}`),
      paragraph(["これらを使う。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{j=1}^{s} m_{\lambda_j}
&= \sum_{j=1}^{s}\Bigl(\sum_{\epsilon}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon) + \sum_{\epsilon}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon)\Bigr)
&&(\because\ m_\lambda\ \text{の置き方}\ (\lambda \to \lambda_j)\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\sum_{j=1}^{s}\chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon) + \sum_{\epsilon}\sum_{j=1}^{s}\chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon)
&&(\because\ \text{(Q2)}\ (t \to s,\ z_{j,\epsilon} \to \chi^{(+)}_\epsilon\,\delta_{\lambda_j}(\check\lambda_\epsilon),\ w_{j,\epsilon} \to \chi^{(-)}_\epsilon\,\delta_{\lambda_j}(\hat\lambda_\epsilon))) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon + \sum_{\epsilon}\chi^{(-)}_\epsilon
&&(\because\ \text{(Q1) を各項へ同時に}) \\
&= \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}} + \left(2^{M_{\mathrm{col}}-1}\right)_{\mathbb{C}}
&&(\because\ \text{(4)}) \\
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
        "2026-12-10: SML (3.38) と直後の選択則にあたる W の全固有値を、固有空間への射影 Π_λ とそのトレースで述べた。重複度は im Π_λ の次元ではなく tr Π_λ で言い、次元の一般論を使わない。数値検証: sagemath/check/full_spectrum_of_symmetrized_transfer_matrix/。",
        "2026-12-10（レビューの直し）: Π_λ が射影であること (5) Π_λΠ_λ = Π_λ と、相異なる固有値の全体にわたる m_λ の和が 2^{M_col} であること (6) が示されていなかったので、主張に足して証明した。(5) は (1) の ⊇ の最初の鎖の WΠ_λ = λΠ_λ を列ごとに読み、(1) の ⊆ の鎖を各列へ当てる。(6) は重み 1 の各項が (3) によりちょうど一つの λ_j の m_{λ_j} にだけ数えられること (Q1) と、有限和と {0,1}^r の上の和の入れ替え (Q2) による。",
      ],
    },
  },
  {
    id: "full_spectrum_claim_trace_of_W_power_via_full_spectrum",
    kind: "claim",
    title: { tex: String.raw`\mathrm{tr}(W^n) = \sum_\epsilon \chi^{(+)}_\epsilon\check\Lambda_\epsilon^{\,n} + \sum_\epsilon \chi^{(-)}_\epsilon\hat\Lambda_\epsilon^{\,n}` },
    labels: ["trace_of_W_power_via_full_spectrum"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("full_spectrum_of_symmetrized_transfer_matrix"),
        " の記号のもと、任意の ",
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
        "Step 1（",
        math(String.raw`\left(V^{(+)}\right)^{n}\check{Q}_\epsilon = \left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\check{Q}_\epsilon`),
        "）。",
        math(String.raw`n`),
        " についての帰納法で示す。",
        math(String.raw`n = 0`),
        " では",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(V^{(+)}\right)^{0}\check{Q}_\epsilon
&= I\check{Q}_\epsilon
&&(\because\ \blkref{def_exp}\ \text{(1) の}\ A^0 := I) \\
&= \check{Q}_\epsilon
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= 1_{\mathbb{C}}\check{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ}) \\
&= \left(\check\Lambda_\epsilon^{\,0}\right)_{\mathbb{C}}\check{Q}_\epsilon
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^0 := 1\ \text{と}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}})
\end{aligned}`),
      paragraph([math(String.raw`n`), " で成り立つとすると"]),
      displayMath(String.raw`\begin{aligned}
\left(V^{(+)}\right)^{n+1}\check{Q}_\epsilon
&= \left(\left(V^{(+)}\right)^{n}V^{(+)}\right)\check{Q}_\epsilon
&&(\because\ \blkref{def_exp}\ \text{(1) の}\ A^{k+1} := A^kA) \\
&= \left(V^{(+)}\right)^{n}\left(V^{(+)}\check{Q}_\epsilon\right)
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(V^{(+)}\right)^{n}\left((\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon\right)
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(1)}) \\
&= (\check\Lambda_\epsilon)_{\mathbb{C}}\left(\left(V^{(+)}\right)^{n}\check{Q}_\epsilon\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\check\Lambda_\epsilon)_{\mathbb{C}}\left(\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\check{Q}_\epsilon\right)
&&(\because\ \text{帰納法の仮定}) \\
&= \left((\check\Lambda_\epsilon)_{\mathbb{C}}\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\check{Q}_\epsilon
&&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= \left(\check\Lambda_\epsilon^{\,n}\check\Lambda_\epsilon\right)_{\mathbb{C}}\check{Q}_\epsilon
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{の乗法の可換律}) \\
&= \left(\check\Lambda_\epsilon^{\,n+1}\right)_{\mathbb{C}}\check{Q}_\epsilon
&&(\because\ \blkref{def_power_of_real_number}\ \text{の}\ a^{m+1} := a^m a\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "同じ帰納法で、",
        ref("eigenvalues_of_V_minus"),
        " を引いて ",
        math(String.raw`\left(V^{(-)}\right)^{n}\hat{Q}_\epsilon = \left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\hat{Q}_\epsilon`),
        " である。",
      ]),
      paragraph(["Step 2（(+) の側の項）。"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(\left(V^{(+)}\right)^{n}P^{(+)}\right)
&= \mathrm{tr}\Bigl(\left(V^{(+)}\right)^{n}\sum_{\epsilon}\chi^{(+)}_\epsilon\check{Q}_\epsilon\Bigr)
&&(\because\ \blkref{plus_projector_as_weighted_sum_of_check_Q}\ \text{(2)}) \\
&= \mathrm{tr}\Bigl(\sum_{\epsilon}\left(V^{(+)}\right)^{n}\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)\Bigr)
&&(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\left(V^{(+)}\right)^{n}\left(\chi^{(+)}_\epsilon\check{Q}_\epsilon\right)\right)
&&(\because\ \blkref{trace_of_sum_over_binary_words}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\chi^{(+)}_\epsilon\left(\left(V^{(+)}\right)^{n}\check{Q}_\epsilon\right)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\mathrm{tr}\left(\chi^{(+)}_\epsilon\left(\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\check{Q}_\epsilon\right)\right)
&&(\because\ \text{Step 1 を各項へ同時に}) \\
&= \sum_{\epsilon}\left(\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}\right)\mathrm{tr}\left(\check{Q}_\epsilon\right)
&&(\because\ \blkref{scalar_multiple_is_associative}\ \text{と}\ \blkref{trace_of_scalar_multiple}\ \text{を各項へ同時に}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(4) の}\ \mathrm{tr}(\check{Q}_\epsilon) = 1\ \text{と乗法の単位元を各項へ同時に})
\end{aligned}`),
      paragraph([
        "同じ鎖で、",
        ref("minus_projector_as_weighted_sum_of_hat_Q"),
        " (2)、Step 1 の (−) の側、",
        ref("hat_joint_eigenspace_decomposition"),
        " (4) を引いて ",
        math(String.raw`\mathrm{tr}\left(\left(V^{(-)}\right)^{n}P^{(-)}\right) = \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph(["Step 3（主張の等式）。"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(W^{n}\right)
&= \mathrm{tr}\left(\left(V^{(+)}\right)^{n}P^{(+)}\right) + \mathrm{tr}\left(\left(V^{(-)}\right)^{n}P^{(-)}\right)
&&(\because\ \blkref{trace_of_W_power_sector_decomposition}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}} + \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,n}\right)_{\mathbb{C}}
&&(\because\ \text{Step 2 の二つの等式})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 本文1 のセクター分解（trace_of_W_power_sector_decomposition）に、P^{(±)} の重み付きの和を入れた。数値検証: sagemath/check/trace_of_W_power_via_full_spectrum/。",
      ],
    },
  },
  {
    id: "full_spectrum_theorem_partition_function_four_term_formula",
    kind: "theorem",
    standing: "mainTheorem",
    title: { tex: String.raw`\text{有限の格子での } Z \text{ の 4 項の式}` },
    labels: ["partition_function_four_term_formula"],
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
        "、",
        ref("def_second_transfer_matrix_prefactor"),
        " の ",
        math(String.raw`c := (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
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
Z(K_1, K_2) = \tfrac12\,c^{N_{\mathrm{row}}}\Biggl(
&\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{N_{\mathrm{row}}\,\gamma(\tilde\theta_\mu)}{2}\right)
+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{N_{\mathrm{row}}\,\gamma(\tilde\theta_\mu)}{2}\right) \\
&+ \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{N_{\mathrm{row}}\,\hat\varepsilon_\mu}{2}\right)
- \prod_{\mu=1}^{M_{\mathrm{col}}} 2\sinh\!\left(\frac{N_{\mathrm{row}}\,\hat\varepsilon_\mu}{2}\right)\Biggr)
\end{aligned}`),
      paragraph([
        "が ",
        math(String.raw`\mathbb{R}`),
        " の等式として成り立つ。",
        math(String.raw`N_{\mathrm{row}}`),
        " は ",
        ref("inclusion_zz_to_rr"),
        " で ",
        math(String.raw`\mathbb{R}`),
        " へ送った元の略記、",
        math(String.raw`c^{N_{\mathrm{row}}}`),
        " は ",
        ref("def_power_of_real_number"),
        " の冪、積は ",
        ref("def_finite_product_of_real_numbers"),
        " である。前の二項は ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " の側、後の二項は ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " の側から来る。臨界点 ",
        math(String.raw`e(0) = 0`),
        " では最後の積は ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " の因子 ",
        math(String.raw`2\sinh 0 = 0`),
        " のため ",
        math(String.raw`0`),
        " であり、その場合も式はそのまま成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`M := M_{\mathrm{col}}`),
        "、",
        math(String.raw`N := N_{\mathrm{row}}`),
        " と書き、",
        math(String.raw`\mu \in \{1,\dots,M\}`),
        " について ",
        math(String.raw`a_\mu := N\gamma(\tilde\theta_\mu)`),
        "、",
        math(String.raw`b_\mu := N\hat\varepsilon_\mu \in \mathbb{R}`),
        " とおく。",
        math(String.raw`|\epsilon|`),
        " は ",
        ref("explicit_values_of_sector_weights"),
        " のもので、",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M}`),
        "（",
        ref("def_check_index_set"),
        "、",
        ref("def_hat_index_set"),
        "）。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\check\Lambda_\epsilon^{\,N}`),
        " と ",
        math(String.raw`\hat\Lambda_\epsilon^{\,N}`),
        "）。",
        math(String.raw`g := \sum_{\mu=1}^{M}\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right) \in \mathbb{R}`),
        " とおくと",
      ]),
      displayMath(String.raw`\begin{aligned}
\check\Lambda_\epsilon^{\,N}
&= \left(c\exp(g)\right)^{N}
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{の}\ \check\Lambda_\epsilon\ \text{の置き方}) \\
&= c^{N}\exp(g)^{N}
&&(\because\ \blkref{product_of_real_powers_is_power_of_product}\ \text{を右辺から左辺へ}) \\
&= c^{N}\prod_{j=1}^{N}\exp(g)
&&(\because\ \blkref{finite_product_of_constant_real_is_power}\ (m \to N,\ r \to \exp(g))\ \text{を右辺から左辺へ}) \\
&= c^{N}\exp\Bigl(\sum_{j=1}^{N} g\Bigr)
&&(\because\ \blkref{real_exp_of_finite_sum}\ (m \to N,\ x_j \to g)\ \text{を右辺から左辺へ}) \\
&= c^{N}\exp\left(Ng\right)
&&(\because\ \blkref{finite_sum_of_constant_real_number}\ (m \to N,\ r \to g)) \\
&= c^{N}\exp\Bigl(\sum_{\mu=1}^{M} N\left(\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&(\because\ g\ \text{の置き方と}\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to M,\ c \to N)\ \text{を右辺から左辺へ}) \\
&= c^{N}\exp\Bigl(\sum_{\mu=1}^{M} a_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
&&(\because\ \mathbb{R}\ \text{の乗法の結合律と}\ a_\mu\ \text{の置き方を各項へ同時に})
\end{aligned}`),
      paragraph([
        "同じ鎖で、",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " から ",
        math(String.raw`\hat\Lambda_\epsilon^{\,N} = c^{N}\exp\bigl(\sum_{\mu=1}^{M} b_\mu(\epsilon_\mu - \tfrac12)\bigr)`),
        " である。",
      ]),
      paragraph([
        "Step 2（実数の和）。",
        ref("real_sum_over_binary_words_distributes_in_left_factor"),
        "（",
        math(String.raw`c \to c^{N}`),
        "）を右辺から左辺へ使ったうえで、Step 1 と ",
        ref("sum_over_binary_words_of_exponentials_is_product_of_cosh"),
        "・",
        ref("signed_sum_over_binary_words_of_exponentials_is_product_of_sinh"),
        "（",
        math(String.raw`r \to M`),
        "、",
        math(String.raw`a_j \to a_\mu`),
        " または ",
        math(String.raw`b_\mu`),
        "）より",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\check\Lambda_\epsilon^{\,N} &= c^{N}\prod_{\mu=1}^{M}2\cosh\frac{a_\mu}{2} =: C_+,
&\sum_{\epsilon}(-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,N} &= c^{N}\prod_{\mu=1}^{M}2\sinh\frac{a_\mu}{2} =: S_+, \\
\sum_{\epsilon}\hat\Lambda_\epsilon^{\,N} &= c^{N}\prod_{\mu=1}^{M}2\cosh\frac{b_\mu}{2} =: C_-,
&\sum_{\epsilon}(-1)^{M-|\epsilon|}\hat\Lambda_\epsilon^{\,N} &= c^{N}\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2} =: S_-
\end{aligned}`),
      paragraph([
        "である（和は ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        "、",
        math(String.raw`(-1)^{M-|\epsilon|}`),
        " は ",
        ref("def_power_of_real_number"),
        " の ",
        math(String.raw`\mathbb{R}`),
        " の冪）。",
      ]),
      paragraph([
        "Step 3（符号の包含）。",
        math(String.raw`\epsilon \in \{0,1\}^{M}`),
        " について ",
        ref("real_inclusion_preserves_power"),
        "（",
        math(String.raw`r \to -1`),
        "）と ",
        math(String.raw`(-1)_{\mathbb{C}} = -1_{\mathbb{C}}`),
        " より ",
        math(String.raw`\left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}} = (-1_{\mathbb{C}})^{M-|\epsilon|}`),
        " であり、",
        ref("max_eigenvector_in_even_sector"),
        " (2) より ",
        math(String.raw`\eta_\epsilon = \left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}`),
        " である。",
        math(String.raw`e(0) \neq 0`),
        " なら ",
        ref("selection_rule_of_V_minus_off_critical_point"),
        " (2) より ",
        math(String.raw`\hat\eta_\epsilon = \left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        "Step 4（",
        math(String.raw`\sum_\epsilon \hat\eta_\epsilon(\hat\Lambda_\epsilon^{\,N})_{\mathbb{C}} = (S_-)_{\mathbb{C}}`),
        "）。",
        math(String.raw`e(0) \neq 0`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}
&= \sum_{\epsilon}\left((-1)^{M-|\epsilon|}\right)_{\mathbb{C}}\left(\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}
&&(\because\ \text{Step 3 を各項へ同時に}) \\
&= \sum_{\epsilon}\left((-1)^{M-|\epsilon|}\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を各項へ同時に}) \\
&= \Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\hat\Lambda_\epsilon^{\,N}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}) \\
&= \left(S_-\right)_{\mathbb{C}}
&&(\because\ \text{Step 2})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`e(0) = 0`),
        " なら、",
        math(String.raw`\epsilon' \in \{0,1\}^{M-1}`),
        " について ",
        ref("selection_rule_of_V_minus_at_critical_point"),
        " (1)(2)（",
        math(String.raw`\epsilon \to (\epsilon',0)`),
        "、",
        math(String.raw`\epsilon^\sharp = (\epsilon',1)`),
        "）より ",
        math(String.raw`\hat\eta_{(\epsilon',1)} = -\hat\eta_{(\epsilon',0)}`),
        "、",
        math(String.raw`\hat\Lambda_{(\epsilon',1)} = \hat\Lambda_{(\epsilon',0)}`),
        " なので",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{M}}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(\hat\eta_{(\epsilon',1)}\left(\hat\Lambda_{(\epsilon',1)}^{\,N}\right)_{\mathbb{C}} + \hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,N}\right)_{\mathbb{C}}\right)
&&(\because\ \blkref{def_sum_over_binary_words_of_complex_numbers}\ \text{の}\ r+1\ \text{の場合}\ (r \to M-1)) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(-\hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,N}\right)_{\mathbb{C}} + \hat\eta_{(\epsilon',0)}\left(\hat\Lambda_{(\epsilon',0)}^{\,N}\right)_{\mathbb{C}}\right)
&&(\because\ \text{直前の二つの等式を各項へ同時に}) \\
&= \sum_{\epsilon' \in \{0,1\}^{M-1}}\left(0_{\mathbb{C}}0_{\mathbb{C}} + 0_{\mathbb{C}}0_{\mathbb{C}}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の}\ -z + z = 0_{\mathbb{C}}\ \text{と}\ 0_{\mathbb{C}} = 0_{\mathbb{C}}0_{\mathbb{C}} + 0_{\mathbb{C}}0_{\mathbb{C}}\ \text{を各項へ同時に}) \\
&= 0_{\mathbb{C}}\sum_{\epsilon'}0_{\mathbb{C}} + 0_{\mathbb{C}}\sum_{\epsilon'}0_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (r \to M-1,\ a, b \to 0_{\mathbb{C}},\ z_{\epsilon'}, w_{\epsilon'} \to 0_{\mathbb{C}})) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field})
\end{aligned}`),
      paragraph([
        "であり、一方 ",
        math(String.raw`b_M = N\hat\varepsilon_M = Ne(0) = 0`),
        " なので ",
        math(String.raw`2\sinh\frac{b_M}{2} = 2\cdot\frac{\exp(0) - \exp(-0)}{2} = 0`),
        "（",
        ref("def_cosh_sinh"),
        "）で、",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(S_-\right)_{\mathbb{C}}
&= \left(c^{N}\right)_{\mathbb{C}}\Bigl(\prod_{\mu=1}^{M}2\sinh\frac{b_\mu}{2}\Bigr)_{\mathbb{C}}
&&(\because\ S_-\ \text{の置き方と}\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ}) \\
&= \left(c^{N}\right)_{\mathbb{C}}\prod_{\mu=1}^{M}\Bigl(2\sinh\frac{b_\mu}{2}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_product}\ \text{を右辺から左辺へ}) \\
&= \left(c^{N}\right)_{\mathbb{C}}0_{\mathbb{C}}
&&(\because\ \blkref{finite_product_with_zero_factor_is_zero}\ (n \to M)) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field})
\end{aligned}`),
      paragraph(["なので、どちらの場合も Step 4 の等式が成り立つ。"]),
      paragraph([
        "Step 5（重み付きの和）。",
        ref("def_plus_sector_weight_of_check_Q"),
        " と Step 3 より",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}
&= \sum_{\epsilon}\left(\tfrac12\left(\check\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}} + \tfrac12\left(\eta_\epsilon\left(\check\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}\right)\right)
&&(\because\ \blkref{def_plus_sector_weight_of_check_Q}\ \text{と}\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を各項へ同時に}) \\
&= \tfrac12\sum_{\epsilon}\left(\check\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}} + \tfrac12\sum_{\epsilon}\eta_\epsilon\left(\check\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (a, b \to \tfrac12)) \\
&= \tfrac12\Bigl(\sum_{\epsilon}\check\Lambda_\epsilon^{\,N}\Bigr)_{\mathbb{C}} + \tfrac12\Bigl(\sum_{\epsilon}(-1)^{M-|\epsilon|}\check\Lambda_\epsilon^{\,N}\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\text{、Step 3 と}\ \blkref{real_inclusion_preserves_product}) \\
&= \tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\left(S_+\right)_{\mathbb{C}}
&&(\because\ \text{Step 2})
\end{aligned}`),
      paragraph([
        "同じく ",
        ref("def_minus_sector_weight_of_hat_Q"),
        " と Step 4 より",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}
&= \sum_{\epsilon}\left(\tfrac12\left(\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}} + \left(-\tfrac12\right)\left(\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}\right)\right)
&&(\because\ \blkref{def_minus_sector_weight_of_hat_Q}\ \text{と}\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を各項へ同時に}) \\
&= \tfrac12\sum_{\epsilon}\left(\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}} + \left(-\tfrac12\right)\sum_{\epsilon}\hat\eta_\epsilon\left(\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}
&&(\because\ \blkref{linearity_of_sum_over_binary_words_of_complex_numbers}\ (a \to \tfrac12,\ b \to -\tfrac12)) \\
&= \tfrac12\left(C_-\right)_{\mathbb{C}} + \left(-\tfrac12\right)\left(S_-\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\text{、Step 2 と Step 4})
\end{aligned}`),
      paragraph(["Step 6（主張の等式）。"]),
      displayMath(String.raw`\begin{aligned}
\bigl(Z(K_1, K_2)\bigr)_{\mathbb{C}}
&= \mathrm{tr}\left(W^{N}\right)
&&(\because\ \blkref{Z_equals_trace_of_W}) \\
&= \sum_{\epsilon}\chi^{(+)}_\epsilon\left(\check\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}} + \sum_{\epsilon}\chi^{(-)}_\epsilon\left(\hat\Lambda_\epsilon^{\,N}\right)_{\mathbb{C}}
&&(\because\ \blkref{trace_of_W_power_via_full_spectrum}\ (n \to N)) \\
&= \tfrac12\left(C_+\right)_{\mathbb{C}} + \tfrac12\left(S_+\right)_{\mathbb{C}} + \tfrac12\left(C_-\right)_{\mathbb{C}} + \left(-\tfrac12\right)\left(S_-\right)_{\mathbb{C}}
&&(\because\ \text{Step 5 の二つの鎖}) \\
&= \Bigl(\tfrac12\left(C_+ + S_+ + C_- - S_-\right)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\text{、}\blkref{real_inclusion_preserves_sum}\text{、}\blkref{real_inclusion_preserves_difference}\ \text{を右辺から左辺へ}) \\
&= \Bigl(\tfrac12\,c^{N}\Bigl(\prod_{\mu}2\cosh\frac{a_\mu}{2} + \prod_{\mu}2\sinh\frac{a_\mu}{2} + \prod_{\mu}2\cosh\frac{b_\mu}{2} - \prod_{\mu}2\sinh\frac{b_\mu}{2}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because\ C_\pm, S_\pm\ \text{の置き方と}\ \mathbb{R}\ \text{の分配律})
\end{aligned}`),
      paragraph([
        "両端はどちらも実数の ",
        ref("inclusion_rr_to_cc"),
        " による像なので、",
        ref("inclusion_rr_to_cc_is_injective"),
        " より実数の等式を得る。",
        math(String.raw`a_\mu`),
        "・",
        math(String.raw`b_\mu`),
        " の置き方を戻すと主張の式である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: Kaufman の主結果にあたる、有限の M_col, N_row での Z の 4 項の式。tr(W^{N_row}) に全固有値を入れ、F^{(±)} の側ごとに Π 2cosh(Nγ/2) ± Π 2sinh(Nγ/2) の形にまとめた。零モードは符号つきの e(0) で持つ。臨界点では選択則が個々の ϵ を決めないが、零モードの成分だけが違う二つの ϵ の Λ̂_ϵ が等しく η̂_ϵ が逆なので、符号つきの和が 0 になり、Π 2sinh(Nε̂_μ/2) も 0 になって式が成り立つ。数値検証: sagemath/check/partition_function_four_term_formula/（スピン和の直接計算との比較を含む）。",
      ],
    },
  },
]);
