import { defineNotes, paragraph, math, displayMath, list, ref } from "../schema.ts";
import type { Label } from "../schema.ts";

// どの章のゴールの主張からも使われない主張（本文不採用）。文書本体ではない。
//
// 2026-10-31 の章立ての組み直しで、各章のゴールの主張から依存を辿ってもどの章にも入らなかった項のうち、
// 本文のどこからも使われていない 5 項である。内容はそのまま運び、退避したラベルへの参照は
// 〔ラベル〕という文字列に置き換えてある。
//
// **本文には採用しなかった。** 理由: 本文の到達点（各章のゴールの主張）の証明は、どれもこれらを引かない。
// - F^{(+)} の複素部分線型空間性を言い直した主張（def_eigenspaces_of_epsilon）: 本文は言い直す前の
//   even_eigenspace_is_complex_subspace を直接引くので、言い直しを経る必要がない。
// - ε の固有値が ±1 に限ること: 本文が要るのは ε^2 = I（epsilon_square_identity）と、Q̌_ε についての
//   ε の固有値の計算で、その計算は ε^2 = I から直接行う。
// - H_1^{(+)}, H_2 を Ž, Y̌ で書く式: V^{(+)} の指数表示は共役写像の作用の比較で導き、
//   H_1^{(+)}, H_2 そのものを Ž, Y̌ で書き直す必要がない。
// - (V^{(+)})^{-1} の正定値性と tr((V^{(+)})^{-1}) の正値性: V^{(+)} の固有値と最大固有値の決定に使わない。
//
// 2026-11-01 に、eigenvector_of_A_theta_tilde の statement のうち「固有ベクトルは v_{±,μ} の ℂ^× 倍に限る」の側と
// その証明（Step 3）を足した。理由: 後段（diagonalization_check_P_D ほか）が使うのは λ_{±,μ} の値と
// A(θ̃_μ)v_{±,μ} = λ_{±,μ}v_{±,μ} だけで、「限る」の側はどこからも使われない。加えて Step 3 は「階数」「固有空間」
// 「次元」を本文で定義しないまま使っていた（Lean でも形式化していない）。

// 2026-11-05 に、gamma_is_continuous の statement のうち「周期 2π をもつ」の側とその証明（Step 1・Step 3 の周期性の文）を足した。
// 理由: 本文で gamma_is_continuous を引く箇所（riemann_sum_to_integral の適用）は連続性だけを使い、周期性はどこからも使われない。
// 加えて、このブロックは根拠の「cos は周期 2π をもつ」を前提として宣言していなかった（本文では定義も証明もされていない）。

// 2026-11-13 に、tensor_basis の (3) のうち一般の基底 {u_1,u_2} についての前半と、その証明の Step 3・Step 5 を足した。
// 理由: 本文で tensor_basis (3) を引く箇所は標準基底の族 (f_I) が基底であることだけを使い、一般の基底の側はどこからも使われない。
// 加えて Step 3 (a)「張る有限族の元数は次元以上」は本文で証明していない一般論だった。

// 2026-11-13 に、tensor_basis の (2)（Mat(2,C) の任意の基底のクロネッカー積の族は Mat(2^M,C) の基底）とその証明の Step 3 を足した。
// 理由: Z_Y_generate_algebra は kronecker_family_of_spanning_family_spans を、Z_Y_linearly_independent は
// kronecker_family_of_independent_family_is_independent を直接引くようになり、(2) を引く箇所が本文に無くなった。

// 2026-12-05 に、代表の承認で、check_joint_eigenspace_decomposition の (5)（直和性）と証明の Step 5、
// eigenvalues_of_check_Vprime の「V̌' は対角化可能で、固有値は重複度を込めて exp(ǧ(ε)) で尽くされ、すべて正の実数」と証明の最後の 2 段落、
// eigenvalues_of_V_plus の (1) の「V^{(+)} は対角化可能」と (2) の「Λ̌_ε > 0」「固有値はどれも正の実数」と
// その証明の段落を足した。理由: 本文で 3 つの主張を引く箇所は、射影の等式 V̌'Q̌_ε = Q̌_εV̌' = exp(ǧ(ε))Q̌_ε・V^{(+)}Q̌_ε = Q̌_εV^{(+)} = Λ̌_εQ̌_ε、
// (1)〜(4)、Λ̌_max・Λ̌_min の式と大小だけを使い、直和性・対角化可能性・正値性はどこからも使われない。
// V^{(+)} の「固有値はどれもある (Λ̌_ε)_ℂ に等しい」は、Λ̌_max を「V^{(+)} の最大固有値」と呼ぶ本文の主張の根拠なので本文に残した。

// 2026-12-06 に、代表の承認で、periodicity_of_check_fermi の (3) のうち P̌_{M_col+1−μ} の式とその分母が ℂ^× に属することを
// 述べた部分と、証明の最後の段落を足した。理由: 本文で periodicity_of_check_fermi を引く箇所は (3) の
// γ_2(θ̃_{M_col+1−μ}) = γ_2(−θ̃_μ)・γ_2(−θ̃_{M_col+1−μ}) = γ_2(θ̃_μ)・γ(θ̃_{M_col+1−μ}) = γ(θ̃_μ) だけを使い、
// P̌_{M_col+1−μ} の式はどこからも使われない。

// 2026-12-07 に、代表の指示（Lean で最終定理に繋がらないものを参照用ノートへ移すのは承認を要しない）で、
// finite_sum_of_matrix_sums と scalar_sum_distributes_over_matrix を主張と証明ごと足した。理由: 二つを引くのは
// このファイルの Z_Y_linearly_independent の証明だけで、本文のどこからも使われない。そこでの参照は 〔ラベル〕 の文字列に置き換えた。

// 2026-12-07 に、同じ指示で、end_acts_on_kronecker_products・cosh_sinh_product・sinh_cosh_taylor_series・
// frobenius_inner_product_axioms・brianhall_exc14 を主張と証明ごと足した。理由: 五つはどれも Lean の具体版を持たず、
// 本文のどのブロックの主張と証明からも引かれない。brianhall_exc14 を引くのは参照用ノート 005_exp_conjugation_lie_route.ts だけで、
// そこでの参照は 〔ラベル〕 の文字列に置き換えた。

// 2026-12-07 に、同じ指示で、def_maximum_value_of_real_family・maximum_value_of_real_family_is_unique・
// def_max_of_real_family を定義文・主張文と証明ごと足した。理由: 三つの具体版は Lean の最終定理に繋がらず、本文で三つを
// 引くのは三つどうしだけで、ほかに引くのはこのファイルの V_plus_eigenvalues_with_c_value_and_strict_maximum だけである。
// そこでの参照は 〔ラベル〕 の文字列に置き換えた。

// 2026-12-07 に、同じ指示で、epsilon_anticommutes_with_site_sigma_y・epsilon_commutes_with_V1・
// epsilon_projector_commutes_with_V1・epsilon_projector_commutes_with_V1_plus・even_eigenspace_is_complex_subspace を
// 主張と証明ごと足した。理由: 五つの具体版はどれも最終定理に繋がらず、本文のどのブロックの主張と証明からも引かれない
// （epsilon_commutes_with_V1 を引くのは epsilon_projector_commutes_with_V1 と参照用ノート minus_sector_not_adopted.ts だけ、
// even_eigenspace_is_complex_subspace を引くのはこのファイルと minus_sector_not_adopted.ts だけ）。そこでの参照は 〔ラベル〕 の文字列に置き換えた。

// 2026-12-07 に、同じ指示で、global_spin_flip_jordan_wigner_representation と first_dual_coupling_relation を
// 主張と証明ごと足した。理由: 二つを引くのは本文の記号の一覧 def_transfer_matrix_symbols だけで、本文のどのブロックの証明も
// 根拠として引かない。前者の具体版は最終定理に繋がらず、後者は具体版を持たなかった。

// 2026-12-07 に、同じ指示で、def_frobenius_inner_product を定義文ごと足した。理由: 具体版が無く、本文で引くのは
// def_ad_X_matrix の「M(n,C) は def_frobenius_inner_product のもの」だけで、内積そのものは本文のどの主張と証明も使わない。
// def_ad_X_matrix には M(n,C) が成分が C に属する n×n 行列全体であることを直接書き、このファイルと
// 005_exp_conjugation_lie_route.ts での参照は 〔ラベル〕 の文字列に置き換えた。もとの定義は M(n;C) を C^{n×n} と「同一視する」と
// 書いており（証明の書き方の「同一視をしない」に反する）、def_ad_X_matrix が使わない内積の定義から集合を借りていたので、
// 集合は def_ad_X_matrix に直接書くのが正しい形である。
// 2026-12-07 に、同じ指示で、partition_function_sandwich_and_limit_in_N_row（章「N→∞ の極限と最大固有値 c(M)」の章末の、
// partition_function_sandwich と limit_of_log_Z_in_N_row を並べるだけの複合主張）を主張と証明ごと足した。理由: 具体版は最終定理に繋がらず、
// 本文のどのブロックの主張と証明からも引かれない。章のゴールは二つの主張 partition_function_sandwich・limit_of_log_Z_in_N_row で表す。

// 2026-12-07 に、同じ指示で、nonzero_kernel_iff_det_zero_two_by_two を主張と証明ごと足した。理由: 具体版は最終定理に繋がらず、
// 本文でこれを引いていた eigenvector_of_A_theta_tilde の Step 1 はこのファイルへ移してあり、本文のどのブロックからも引かれない。
// このファイルでの参照は 〔ラベル〕 の文字列に置き換えた。

// 2026-12-07 に、同じ指示で、half_integer_phase_periodicity・half_integer_checkZ_periodicity・half_integer_checkY_periodicity・
// def_half_integer_modes を主張と証明ごと、conjugate_index_of_check_Z_Y の (3)（Ž_{M_col+1−μ} = Ž_{1−μ}・Y̌_{M_col+1−μ} = Y̌_{1−μ}）と
// それに続く 2 段落と証明の (3)、def_check_index_set の (1) の前半（θ̃_μ が相異なること）・(3)（共役添字の言い換え）・(4)（自己共役点）と
// その証明、添字の周期性の主張に触れた文を足した。理由: これらの具体版は最終定理に繋がらず、本文のどのブロックの証明も根拠として引かない。
// 添字の周期性の三つを引くのは conjugate_index_of_check_Z_Y の (3) の証明だけ、def_half_integer_modes を引くのは同じブロックの (3) に続く 2 段落だけで、
// 本文で conjugate_index_of_check_Z_Y を引く箇所は (1)(2) を、def_check_index_set を引く箇所は (2)(5) を使う。
// このファイルと notes/integer_momentum_route_not_adopted.ts での参照は 〔ラベル〕 の文字列に置き換えるか、紐づけ先を残る定義に替えた。

const NOT_ADOPTED = paragraph<Label>([
  "【本文不採用。理由: 本文のどの章のゴールの主張の証明もこの主張を引かず、本文のどこからも使われないため。】",

]);

export default defineNotes([
  {
    id: "note_full_spectrum_plus_matching_indicator_of_W_eigenvalue_unused_by_chapter_goals",
    targets: ["trace_of_eigenprojector_of_W_is_multiplicity"],
    title: { tex: String.raw`\check{c}^{\lambda}_\epsilon` },
    origin: { path: "structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts", ordinal: 5 },
    body: [
      NOT_ADOPTED,
      paragraph(["本文不採用の主張 plus_matching_indicator_of_W_eigenvalue。以下は本文にあったときの定義・主張と証明。"]),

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
  },
  {
    id: "note_full_spectrum_minus_matching_indicator_of_W_eigenvalue_unused_by_chapter_goals",
    targets: ["trace_of_eigenprojector_of_W_is_multiplicity"],
    title: { tex: String.raw`\hat{c}^{\lambda}_\epsilon` },
    origin: { path: "structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts", ordinal: 6 },
    body: [
      NOT_ADOPTED,
      paragraph(["本文不採用の主張 minus_matching_indicator_of_W_eigenvalue。以下は本文にあったときの定義・主張と証明。"]),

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
  },
  {
    id: "note_full_spectrum_multiplicity_of_W_eigenvalue_is_sum_of_matching_ones_unused_by_chapter_goals",
    targets: ["trace_of_eigenprojector_of_W_is_multiplicity"],
    title: { tex: String.raw`m_\lambda \text{ は重み } 1_{\mathbb{C}} \text{ で固有値が } \lambda \text{ に等しい項だけ } 1_{\mathbb{C}} \text{ を足した和}` },
    origin: { path: "structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts", ordinal: 7 },
    body: [
      NOT_ADOPTED,
      paragraph(["本文不採用の主張 multiplicity_of_W_eigenvalue_is_sum_of_matching_ones。labels: multiplicity_of_W_eigenvalue_is_sum_of_matching_ones。以下は本文にあったときの定義・主張と証明。"]),

      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " とし、",
        ref("def_multiplicity_of_W_eigenvalue_by_sector_weights"),
        "、",
        "〔def_plus_matching_indicator_of_W_eigenvalue〕",
        "、",
        "〔def_minus_matching_indicator_of_W_eigenvalue〕",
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
      paragraph(["証明."]),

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
        "〔def_plus_matching_indicator_of_W_eigenvalue〕",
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
        "〔def_minus_matching_indicator_of_W_eigenvalue〕",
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
  },
  {
    id: "note_full_spectrum_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one_unused_by_chapter_goals",
    targets: ["trace_of_eigenprojector_of_W_is_multiplicity"],
    title: { tex: String.raw`m_\lambda \text{ の } \mathcal{F}^{(+)} \text{ の側の各項は } 0_{\mathbb{C}} \text{ か } 1_{\mathbb{C}}` },
    origin: { path: "structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts", ordinal: 3 },
    body: [
      NOT_ADOPTED,
      paragraph(["本文不採用の主張 terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one。labels: terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one。以下は本文にあったときの主張と証明。"]),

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
      paragraph(["証明."]),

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
  },
  {
    id: "note_full_spectrum_minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one_unused_by_chapter_goals",
    targets: ["trace_of_eigenprojector_of_W_is_multiplicity"],
    title: { tex: String.raw`m_\lambda \text{ の } \mathcal{F}^{(-)} \text{ の側の各項は } 0_{\mathbb{C}} \text{ か } 1_{\mathbb{C}}` },
    origin: { path: "structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts", ordinal: 3 },
    body: [
      NOT_ADOPTED,
      paragraph(["本文不採用の主張 minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one。labels: minus_terms_of_multiplicity_of_W_eigenvalue_are_zero_or_one。以下は本文にあったときの主張と証明。"]),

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
      paragraph(["証明."]),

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
  },
  {
    id: "note_full_spectrum_W_as_weighted_sum_of_joint_eigenprojectors_unused_by_chapter_goals",
    targets: ["full_spectrum_of_symmetrized_transfer_matrix"],
    title: { tex: String.raw`W = \sum_\epsilon \chi^{(+)}_\epsilon\check\Lambda_\epsilon\check{Q}_\epsilon + \sum_\epsilon \chi^{(-)}_\epsilon\hat\Lambda_\epsilon\hat{Q}_\epsilon` },
    origin: { path: "structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts", ordinal: 2 },
    body: [
      NOT_ADOPTED,
      paragraph(["本文不採用の主張 W_as_weighted_sum_of_joint_eigenprojectors。labels: W_as_weighted_sum_of_joint_eigenprojectors。以下は本文にあったときの主張と証明。"]),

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
      paragraph(["証明."]),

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
  },
  {
    id: "note_full_spectrum_explicit_values_of_sector_weights_unused_by_chapter_goals",
    targets: ["full_spectrum_of_symmetrized_transfer_matrix"],
    title: { tex: String.raw`\chi^{(\pm)}_\epsilon \text{ の値（選択則の言い直し）}` },
    origin: { path: "structured-latex/content/eigenvalue_problem_full_spectrum_of_transfer_matrix.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["本文不採用の主張 explicit_values_of_sector_weights。labels: explicit_values_of_sector_weights。以下は本文にあったときの主張と証明。"]),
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
      paragraph(["証明."]),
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
  },
  {
    id: "note_transfer_matrix_004_definition_eigenspaces_of_epsilon_unused_by_chapter_goals",
    targets: ["def_even_eigenvectors_of_epsilon"],
    title: { tex: String.raw`\varepsilon\text{ の固有値 }+1\text{ の固有ベクトル集合は複素部分線型空間である}` },
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/004_transfer_matrix.ts の主張ブロック transfer_matrix_004_definition_eigenspaces_of_epsilon。labels: def_eigenspaces_of_epsilon。以下は本文にあったときの内容のまま。）"]),
      paragraph([
        ref("def_even_eigenvectors_of_epsilon"),
        " で定めた ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " は ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-部分線型空間である（",
        math(String.raw`\because`),
        " ",
        "〔even_eigenspace_is_complex_subspace〕",
        "）。",
      ]),
    ],
  },
  {
    id: "note_transfer_matrix_004c_claim_epsilon_action_eigenvalues_unused_by_chapter_goals",
    targets: ["epsilon_square_identity"],
    title: { tex: String.raw`\varepsilon\text{ の行列作用の固有値候補}` },
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/004_transfer_matrix.ts の主張ブロック transfer_matrix_004c_claim_epsilon_action_eigenvalues。labels: epsilon_action_eigenvalues_are_signs。以下は本文にあったときの内容のまま。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を考える。非零ベクトル ",
        math(String.raw`f\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\setminus\{0\}`),
        " と複素数 ",
        math(String.raw`\lambda\in\mathbb{C}`),
        " が ",
        math(String.raw`\varepsilon f=\lambda f`),
        " を満たすなら、",
        math(String.raw`\lambda`),
        " は ",
        math(String.raw`1`),
        " または ",
        math(String.raw`-1`),
        " に限る。",
      ]),
      paragraph(["証明."]),
      paragraph([
        ref("epsilon_square_identity"),
        "、行列と数ベクトルの積の結合律 ",
        ref("mat_mult"),
        "、および複素数の体の法則 ",
        ref("complex_numbers_form_a_field"),
        " を用いる。まず、この証明で使う行列作用の結合律を成分から確かめる。任意の ",
        math(String.raw`A,B\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        math(String.raw`g\in\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        "、",
        math(String.raw`i\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
((AB)g)_i
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}(AB)_{ik}g_k
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\left(\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}A_{i\ell}B_{\ell k}\right)g_k
&&(\because\ \blkref{mat_mult}\ \text{の行列積の成分の定義})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}(A_{i\ell}B_{\ell k})g_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を有限回適用})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}A_{i\ell}(B_{\ell k}g_k)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&=\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}\sum_{k=1}^{2^{M_{\mathrm{col}}}}A_{i\ell}(B_{\ell k}g_k)
&&(\because\ \text{有限二重和の順序交換})\\
&=\sum_{\ell=1}^{2^{M_{\mathrm{col}}}}A_{i\ell}\left(\sum_{k=1}^{2^{M_{\mathrm{col}}}}B_{\ell k}g_k\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を有限回適用})\\
&=(A(Bg))_i
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義}).
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`(AB)g=A(Bg)`),
        " である。同様に、任意の ",
        math(String.raw`\mu\in\mathbb{C}`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(A(\mu g))_i
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}A_{ik}(\mu g_k)
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}(A_{ik}\mu)g_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}(\mu A_{ik})g_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の交換律})\\
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}\mu(A_{ik}g_k)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&=\mu\sum_{k=1}^{2^{M_{\mathrm{col}}}}A_{ik}g_k
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を有限回適用})\\
&=(\mu(Ag))_i
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義}).
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`A(\mu g)=\mu(Ag)`),
        " である。また、単位行列の作用も成分から確かめると、任意の ",
        math(String.raw`i\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}f)_i
&=\sum_{k=1}^{2^{M_{\mathrm{col}}}}(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})})_{ik}f_k
&&(\because\ \blkref{mat_mult}\ \text{の数ベクトルへの作用の定義})\\
&=f_i
&&(\because\ \text{単位行列の成分と }\blkref{complex_numbers_form_a_field}\ \text{の }0,1\text{ の法則}).
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}f=f`),
        " である。以上の三つの等式と仮定 ",
        math(String.raw`\varepsilon f=\lambda f`),
        " を二回適用すると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
f
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}f
&&(\because\ \text{直前に成分ごとに示した単位行列の作用})\\
&=\varepsilon^2f
&&(\because\ \blkref{epsilon_square_identity})\\
&=\varepsilon(\varepsilon f)
&&(\because\ \blkref{mat_mult},\blkref{complex_numbers_form_a_field}\ \text{から直前に成分ごとに示した結合律})\\
&=\varepsilon(\lambda f)
&&(\because\ \varepsilon f=\lambda f)\\
&=\lambda(\varepsilon f)
&&(\because\ \blkref{mat_mult},\blkref{complex_numbers_form_a_field}\ \text{から直前に成分ごとに示した複素線型性})\\
&=\lambda(\lambda f)
&&(\because\ \varepsilon f=\lambda f)\\
&=(\lambda\lambda)f
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&=\lambda^2f
&&(\because\ \lambda^2=\lambda\lambda\ \text{という二乗の定義}).
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`f\neq 0`),
        " だから、ある ",
        math(String.raw`j\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について ",
        math(String.raw`f_j\neq 0`),
        " である。等式 ",
        math(String.raw`f=\lambda^2f`),
        " の第 ",
        math(String.raw`j`),
        " 成分を比べると ",
        math(String.raw`f_j=\lambda^2f_j`),
        " だから、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\lambda^2f_j-f_j&=0
&&(\because\ f_j=\lambda^2f_j\ \text{の両辺から }f_j\text{ を引く})\\
(\lambda^2-1)f_j&=\lambda^2f_j-1f_j
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&=\lambda^2f_j-f_j
&&(\because\ 1f_j=f_j)\\
&=0
&&(\because\ \lambda^2f_j-f_j=0)\\
\lambda^2-1&=0
&&(\because\ f_j\neq0\ \text{と }\blkref{complex_numbers_form_a_field}\ \text{の零積則})\\
(\lambda-1)(\lambda+1)&=\lambda^2-1
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&=0
&&(\because\ \lambda^2-1=0)\\
\lambda-1=0\quad\text{または}\quad\lambda+1&=0
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零積則})\\
\lambda=1\quad\text{または}\quad\lambda&=-1
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法}).
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_evensector_007_claim_H1_H2_via_check_Z_Y_unused_by_chapter_goals",
    targets: ["def_H1_plus", "def_H2"],
    title: { tex: String.raw`H_1^{(+)}, H_2 \text{ を } \check{Z}, \check{Y} \text{ で表す}` },
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/013_even_sector_modes.ts の主張ブロック evensector_007_claim_H1_H2_via_check_Z_Y。labels: H1_H2_via_check_Z_Y。以下は本文にあったときの内容のまま。）"]),
      displayMath(
        String.raw`H_1^{(+)} = \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}} \check{Y}_\mu\,\check{Z}_{M_{\mathrm{col}}+1-\mu}\,\exp(-i\tilde\theta_\mu),
\qquad
H_2 = \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}} \check{Z}_{M_{\mathrm{col}}+1-\mu}\,\check{Y}_\mu`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`H_1^{(+)}`),
        " は ",
        ref("def_H1_plus"),
        " のもの、",
        math(String.raw`H_2`),
        " は ",
        ref("def_H2"),
        " のもの）。和の添字 ",
        math(String.raw`\mu`),
        " も共役添字 ",
        math(String.raw`M_{\mathrm{col}}+1-\mu`),
        " も ",
        ref("def_check_index_set"),
        " (2) により ",
        math(String.raw`\check{\mathcal{M}}`),
        " の中にとどまる。",
      ]),
      paragraph(["証明."]),
      paragraph([
        "まず ",
        ref("def_half_integer_checkZ"),
        " と ",
        ref("conjugate_index_of_check_Z_Y"),
        " (2) から ",
        math(String.raw`\check{Z}_{M_{\mathrm{col}}+1-\mu}`),
        " の表示を用意する。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Z}_{M_{\mathrm{col}}+1-\mu}
&= \sum_{k=1}^{M_{\mathrm{col}}} Z_k\,\exp(-ik\tilde\theta_{M_{\mathrm{col}}+1-\mu})
&& (\because \blkref{def_half_integer_checkZ}) \\
&= \sum_{k=1}^{M_{\mathrm{col}}} Z_k\,\exp(ik\tilde\theta_\mu)
&& (\because \blkref{conjugate_index_of_check_Z_Y}\text{ (2)})
\end{aligned}`,
      ),
      paragraph([
        "次に ",
        math(String.raw`1 \leq j,k \leq M_{\mathrm{col}}`),
        " より ",
        math(String.raw`|k-j| < M_{\mathrm{col}}`),
        " なので、",
        ref("antiperiodic_exp_sum"),
        " より内側の和は ",
        math(String.raw`k = j`),
        " のとき ",
        math(String.raw`M_{\mathrm{col}}`),
        "、そうでないとき ",
        math(String.raw`0`),
        " である。これと ",
        ref("def_half_integer_checkZ"),
        " と ",
        ref("def_half_integer_checkY"),
        "、",
        ref("theorem_exp_product"),
        "、",
        ref("def_H2"),
        " を順に使うと、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\check{Z}_{M_{\mathrm{col}}+1-\mu}\check{Y}_\mu
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\left(\sum_{k=1}^{M_{\mathrm{col}}}Z_k \exp(ik\tilde\theta_\mu)\right)
   \left(\sum_{j=1}^{M_{\mathrm{col}}}Y_j \exp(-ij\tilde\theta_\mu)\right)
&& (\because \text{準備した }\check Z_{M_{\mathrm{col}}+1-\mu}\text{ の表示と }\blkref{def_half_integer_checkY}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}} Z_kY_j\,
   \exp(ik\tilde\theta_\mu)\exp(-ij\tilde\theta_\mu)
&& (\because \text{積を二重和へ分配}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}} Z_kY_j\,
   \exp(i(k-j)\tilde\theta_\mu)
&& (\because \blkref{theorem_exp_product}\ (n=1)) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}} Z_kY_j
   \sum_{\mu=1}^{M_{\mathrm{col}}} \exp(i(k-j)\tilde\theta_\mu)
&& (\because \text{有限和の順序交換}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}} Z_jY_j\cdot M_{\mathrm{col}}
&& (\because \blkref{antiperiodic_exp_sum}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} Z_jY_j
&& (\because \text{スカラー } \tfrac{1}{M_{\mathrm{col}}} \text{ と } M_{\mathrm{col}} \text{ の相殺}) \\
&= H_2
&& (\because \blkref{def_H2})
\end{aligned}`,
      ),
      paragraph([
        "もう一方の式の準備として、",
        math(String.raw`1 \leq j,k \leq M_{\mathrm{col}}`),
        " より ",
        math(String.raw`j-k+1`),
        " は ",
        math(String.raw`2-M_{\mathrm{col}}`),
        " 以上 ",
        math(String.raw`M_{\mathrm{col}}`),
        " 以下である。",
        ref("antiperiodic_exp_sum"),
        " より、内側の和が ",
        math(String.raw`0`),
        " でないのは ",
        math(String.raw`j-k+1 = lM_{\mathrm{col}}`),
        " のときに限り、この範囲では ",
        math(String.raw`l = 0`),
        " と ",
        math(String.raw`l = 1`),
        " だけが可能である。",
      ]),
      list([
        [
          math(String.raw`l = 0`),
          "、すなわち ",
          math(String.raw`k = j+1`),
          "（",
          math(String.raw`k \leq M_{\mathrm{col}}`),
          " より ",
          math(String.raw`1 \leq j \leq M_{\mathrm{col}}-1`),
          "）。このとき内側の和は ",
          math(String.raw`M_{\mathrm{col}}(-1)^0 = M_{\mathrm{col}}`),
          "。",
        ],
        [
          math(String.raw`l = 1`),
          "、すなわち ",
          math(String.raw`j-k+1 = M_{\mathrm{col}}`),
          "。",
          math(String.raw`1\leq j,k\leq M_{\mathrm{col}}`),
          " でこれを満たすのは ",
          math(String.raw`j = M_{\mathrm{col}},\ k = 1`),
          " のみ。このとき内側の和は ",
          math(String.raw`M_{\mathrm{col}}(-1)^1 = -M_{\mathrm{col}}`),
          "。",
        ],
      ]),
      paragraph([
        "したがって、",
        ref("def_half_integer_checkZ"),
        " と ",
        ref("def_half_integer_checkY"),
        "、",
        ref("theorem_exp_product"),
        "、",
        ref("def_H1_plus"),
        " を順に使うと、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\check{Y}_\mu\check{Z}_{M_{\mathrm{col}}+1-\mu}\exp(-i\tilde\theta_\mu)
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\left(\sum_{j=1}^{M_{\mathrm{col}}}Y_j \exp(-ij\tilde\theta_\mu)\right)
   \left(\sum_{k=1}^{M_{\mathrm{col}}}Z_k \exp(ik\tilde\theta_\mu)\right) \exp(-i\tilde\theta_\mu)
&& (\because \blkref{def_half_integer_checkY}\text{ と準備した } \check{Z}_{M_{\mathrm{col}}+1-\mu} \text{ の表示}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}} Y_jZ_k\,
   \exp(-ij\tilde\theta_\mu)\exp(ik\tilde\theta_\mu)\exp(-i\tilde\theta_\mu)
&& (\because \text{積を二重和へ分配}) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{\mu=1}^{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}} Y_jZ_k\,
   \exp(-i(j-k+1)\tilde\theta_\mu)
&& (\because \blkref{theorem_exp_product}\ (n=1)) \\
&= \frac{1}{M_{\mathrm{col}}}\sum_{j=1}^{M_{\mathrm{col}}}\sum_{k=1}^{M_{\mathrm{col}}} Y_jZ_k
   \sum_{\mu=1}^{M_{\mathrm{col}}} \exp(-i(j-k+1)\tilde\theta_\mu)
&& (\because \text{有限和の順序交換}) \\
&= \frac{1}{M_{\mathrm{col}}}\left(\sum_{j=1}^{M_{\mathrm{col}}-1} Y_jZ_{j+1}\cdot M_{\mathrm{col}} + Y_{M_{\mathrm{col}}}Z_1\cdot(-M_{\mathrm{col}})\right)
&& (\because \blkref{antiperiodic_exp_sum}\text{ と直上の 2 つの場合分け}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}-1} Y_jZ_{j+1} - Y_{M_{\mathrm{col}}}Z_1
&& (\because \text{スカラー } \tfrac{1}{M_{\mathrm{col}}} \text{ の分配と } \tfrac{1}{M_{\mathrm{col}}}\cdot M_{\mathrm{col}} = 1,\ \tfrac{1}{M_{\mathrm{col}}}\cdot(-M_{\mathrm{col}}) = -1 \text{ の相殺}) \\
&= H_1^{(+)}
&& (\because \blkref{def_H1_plus})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_evenEigen_claim_V_plus_inverse_is_positive_definite_unused_by_chapter_goals",
    targets: ["def_V_plus"],
    title: {
      tex: String.raw`\left(V^{(+)}\right)^{-1}\text{ は正定値}`,
    },
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/017_even_sector_eigenvalues.ts の主張ブロック evenEigen_claim_V_plus_inverse_is_positive_definite。labels: V_plus_inverse_is_positive_definite。以下は本文にあったときの内容のまま。）"]),
      paragraph([
        ref("V_plus_is_invertible"),
        " で明示した ",
        math(String.raw`\left(V^{(+)}\right)^{-1}`),
        " は正定値（",
        ref("def_hermitian_positive_definite"),
        " の意味）である。",
      ]),
      paragraph(["証明."]),
      paragraph([
        ref("iH_is_real_symmetric"),
        " より ",
        math(String.raw`-\tfrac12S_1^{(+)}`),
        " と ",
        math(String.raw`-S_2`),
        " は実対称、したがってエルミートである。",
        ref("exp_hermitian_is_positive_definite"),
        " より",
      ]),
      list([
        [
          math(String.raw`B_- := \exp(-\tfrac12S_1^{(+)})`),
          " はエルミートかつ正定値",
        ],
        [math(String.raw`A_- := \exp(-S_2)`), " は正定値"],
      ]),
      paragraph([
        math(String.raw`C_-:=\exp(\tfrac12S_1^{(+)})`),
        " と置く。二つの指数の中の行列は、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-\tfrac12S_1^{(+)})(\tfrac12S_1^{(+)})
&= -\tfrac14(S_1^{(+)})^2
   \quad (\because \text{スカラー倍と行列積の結合律}) \\
&= (\tfrac12S_1^{(+)})(-\tfrac12S_1^{(+)})
   \quad (\because \text{スカラーの積は可換})
\end{aligned}`,
      ),
      paragraph([
        "のように可換である。したがって ",
        ref("theorem_exp_product"),
        " と ",
        ref("theorem_exp_zero"),
        " より、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
B_-C_-
&= \exp(-\tfrac12S_1^{(+)})\exp(\tfrac12S_1^{(+)})
   \quad (\because B_-,\ C_- \text{ の定義}) \\
&= \exp\!\left((-\tfrac12S_1^{(+)})+(\tfrac12S_1^{(+)})\right)
   \quad (\because \text{可換な行列の指数関数の積公式}) \\
&= \exp(0)
   \quad (\because (-\tfrac12+\tfrac12)S_1^{(+)}=0) \\
&= I
   \quad (\because \exp(0)=I), \\
C_-B_-
&= \exp(\tfrac12S_1^{(+)})\exp(-\tfrac12S_1^{(+)})
   \quad (\because C_-,\ B_- \text{ の定義}) \\
&= \exp\!\left((\tfrac12S_1^{(+)})+(-\tfrac12S_1^{(+)})\right)
   \quad (\because \text{可換な行列の指数関数の積公式}) \\
&= \exp(0)
   \quad (\because (\tfrac12-\tfrac12)S_1^{(+)}=0) \\
&= I
   \quad (\because \exp(0)=I).
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`B_-`),
        " は可逆であり、その逆行列は ",
        math(String.raw`C_-`),
        " である。",
      ]),
      paragraph([
        math(String.raw`B_-`),
        " がエルミートなので ",
        math(String.raw`B_-^*=B_-`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-\tfrac12S_1^{(+)})\exp(-S_2)\exp(-\tfrac12S_1^{(+)})
&= B_-A_-B_-
   \quad (\because B_-,\ A_- \text{ の定義}) \\
&= B_-^*A_-B_-
   \quad (\because B_-^*=B_-)
\end{aligned}`,
      ),
      paragraph([
        ref("congruence_preserves_positive_definite"),
        " より ",
        math(String.raw`B_-^*A_-B_-`),
        " は正定値である。",
        math(String.raw`s_2>0`),
        " より ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2}>0`),
        " であるから、",
        ref("positive_real_multiple_preserves_positive_definite"),
        " より ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2}B_-^*A_-B_-`),
        " は正定値である。",
      ]),
      paragraph([
        ref("V_plus_is_invertible"),
        " の明示式と ",
        math(String.raw`B_-^*=B_-`),
        " より、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(V^{(+)}\right)^{-1}
&= (2s_2)^{-M_{\mathrm{col}}/2}\exp(-\tfrac12S_1^{(+)})\exp(-S_2)\exp(-\tfrac12S_1^{(+)})
   \quad (\because \text{逆行列の明示式}) \\
&= (2s_2)^{-M_{\mathrm{col}}/2}B_-A_-B_-
   \quad (\because B_-,\ A_- \text{ の定義}) \\
&= (2s_2)^{-M_{\mathrm{col}}/2}B_-^*A_-B_-
   \quad (\because B_-^*=B_-).
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`\left(V^{(+)}\right)^{-1}`),
        " も正定値である。",
      ]),
    ],
  },
  {
    id: "note_evenEigen_claim_V_plus_inverse_positive_and_traces_unused_by_chapter_goals",
    targets: ["def_V_plus"],
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\left(V^{(+)}\right)^{-1}\right)\text{ は正}`,
    },
    origin: { path: "structured-latex/content/017_even_sector_eigenvalues.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/017_even_sector_eigenvalues.ts の主張ブロック evenEigen_claim_V_plus_inverse_positive_and_traces。labels: V_plus_inverse_positive_and_trace_positivity。以下は本文にあったときの内容のまま。）"]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\left(V^{(+)}\right)^{-1}\right) \in \mathbb{R}_{>0}.`,
      ),
      paragraph(["証明."]),
      paragraph([
        "〔V_plus_inverse_is_positive_definite〕",
        " と ",
        ref("trace_of_positive_definite_is_positive"),
        " より ",
        math(String.raw`\mathrm{tr}((V^{(+)})^{-1})>0`),
        " である。",
      ]),
    ],
  },
  {
    id: "note_Athetatilde_004_claim_eigenvector_eigenspace_is_one_dimensional_unused_by_chapter_goals",
    targets: ["eigenvector_of_A_theta_tilde"],
    title: {
      tex: String.raw`A(\tilde\theta_\mu)\text{ の固有ベクトルは }v_{\pm,\mu}\text{ の }\mathbb{C}^\times\text{ 倍に限る}`,
    },
    origin: { path: "structured-latex/content/015_A_theta_tilde_diagonalization.ts", ordinal: 6 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/eigenvalue_problem_diagonalization_and_exponential_form.ts の主張ブロック Athetatilde_004_claim_eigenvector（labels: eigenvector_of_A_theta_tilde）の statement の「対応する固有ベクトルは c ∈ ℂ^× として v_{±,μ} である」の「限る」の側と、その Step 3。以下は本文にあったときの内容のまま。記号は ", ref("eigenvector_of_A_theta_tilde"), " の証明の冒頭の略記による。）"]),
      paragraph([
        "Step 3（固有空間がこれで尽きること）。",
        math(String.raw`\lambda_{+,\mu} \neq \lambda_{-,\mu}`),
        " なので ",
        math(String.raw`A(\theta) - \lambda_{\pm,\mu}I \neq 0`),
        " であり（差を取ると ",
        math(String.raw`(\lambda_{-,\mu}-\lambda_{+,\mu})I \neq 0`),
        "）、その行列式は ",
        math(String.raw`0`),
        " なので階数は ",
        math(String.raw`1`),
        "、したがって各固有空間は ",
        math(String.raw`1`),
        " 次元である。ゆえに固有ベクトルは ",
        math(String.raw`v_{\pm,\mu}`),
        " の ",
        math(String.raw`\mathbb{C}^\times`),
        " 倍に限る。",
      ]),
      paragraph([
        "（退避時の注記: この Step は「階数」「固有空間」「次元」を本文で定義せずに使い、「",
        math(String.raw`B \neq 0`),
        " かつ ",
        math(String.raw`\det B = 0`),
        " なら ",
        math(String.raw`Bv = 0`),
        " の解は 1 次元」を証明なしに使っている。本文へ戻すなら、2×2 の成分計算で「",
        math(String.raw`Bv = 0`),
        " なら、",
        math(String.raw`B`),
        " の第 1 行が 0 でなければ ",
        math(String.raw`v`),
        " は ",
        math(String.raw`(B_{12}, -B_{11})^{\mathsf{T}}`),
        " のスカラー倍、第 1 行が 0 なら（",
        math(String.raw`B \neq 0`),
        " より第 2 行は 0 でなく）",
        math(String.raw`(B_{22}, -B_{21})^{\mathsf{T}}`),
        " のスカラー倍」と示してから引く。また「差を取ると ",
        math(String.raw`(\lambda_{-,\mu}-\lambda_{+,\mu})I \neq 0`),
        "」から言えるのは ",
        math(String.raw`A(\theta) - \lambda_{+,\mu}I`),
        " と ",
        math(String.raw`A(\theta) - \lambda_{-,\mu}I`),
        " が同時には 0 にならないことだけで、それぞれが 0 でないことは非対角成分 ",
        math(String.raw`a = \gamma_2(\tilde\theta_\mu) \neq 0`),
        "（",
        ref("gamma_2_theta_tilde_nonzero"),
        "）から言う必要がある。）",
      ]),
    ],
  },
  {
    id: "note_freeenergy_002_claim_gamma_is_2pi_periodic_unused_by_chapter_goals",
    targets: ["gamma_is_continuous"],
    title: { tex: String.raw`\gamma \text{ は周期 } 2\pi \text{ をもつ}` },
    origin: { path: "structured-latex/content/012_free_energy.ts", ordinal: 4 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/thermodynamic_limit_column_limit_and_closed_form.ts の主張ブロック freeenergy_002_claim_gamma_is_continuous（labels: gamma_is_continuous）の後半。本文にあったときの主張と証明から、周期性に関わる文だけを抜き出した。）"]),
      paragraph([
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma : \mathbb{R} \to \mathbb{R}_{\geq 0}`),
        " は周期 ",
        math(String.raw`2\pi`),
        " をもつ：",
        math(String.raw`\gamma(\theta + 2\pi) = \gamma(\theta)`),
        "。",
        ref("riemann_sum_to_integral"),
        " を適用するために使うのは連続性だけであり、周期 ",
        math(String.raw`2\pi`),
        " をもつことは ",
        ref("riemann_sum_to_integral"),
        " の仮定には入っていない（積分区間を ",
        math(String.raw`[0,2\pi]`),
        " に取れば十分であることの根拠にはなる）。",
      ]),
      paragraph([
        "証明（もとの Step 1・Step 3 の周期性の文）。",
        math(String.raw`\gamma_1(\theta) = c_1c_2^* - s_1s_2^*\cos\theta`),
        " は定数と ",
        math(String.raw`\cos`),
        " の 1 次式であり、",
        math(String.raw`\cos`),
        " は周期 ",
        math(String.raw`2\pi`),
        " をもつので、",
        math(String.raw`\gamma_1`),
        " も周期 ",
        math(String.raw`2\pi`),
        " をもつ。",
        math(String.raw`\gamma = \mathrm{arccosh}\circ\gamma_1`),
        " の周期性は ",
        math(String.raw`\gamma_1`),
        " の周期性から従う。",
      ]),
      paragraph([
        "退避時の注記: 本文へ戻すなら、全実数上の ",
        math(String.raw`\cos`),
        " とその周期 ",
        math(String.raw`2\pi`),
        " を本文で定めるか外部事実として数えたうえで、独立のブロックにし、",
        math(String.raw`\gamma(\theta+2\pi) = \mathrm{arccosh}(\gamma_1(\theta+2\pi)) = \mathrm{arccosh}(\gamma_1(\theta)) = \gamma(\theta)`),
        " を ",
        ref("def_gamma_theta"),
        " を引く一続きの式変形で書く。Lean の ",
        math(String.raw`\texttt{gamma1R\_periodic}`),
        "・",
        math(String.raw`\texttt{gammaFn\_periodic}`),
        " がこの内容を形式化している。",
      ]),
    ],
  },
  {
    id: "note_linear_space_general_001_theorem_tensor_product_basis_general_vector_basis_unused_by_chapter_goals",
    targets: ["tensor_basis"],
    title: { tex: String.raw`\mathbb{C}^2\text{ の一般の基底のクロネッカー積の族は }\mathbb{C}^{2^M}\text{ の基底である}` },
    origin: { path: "_old/typst/parts/002_線型空間の一般論/000_theorem_テンソル積の基底は基底のテンソル積.typ", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_001_theorem_tensor_product_basis（labels: tensor_basis）の (3) のうち、一般の基底についての前半と、その証明の Step 3・Step 5。本文には (3) の標準基底の場合（族 (f_I) が基底で次元が 2^M）だけを残した。(3) の主張文は一般の基底についての前半だけを写し、Step 3・Step 5 は本文にあったときの内容のまま。）"]),
      paragraph([
        "(3) ",
        math(String.raw`\{u_1,u_2\}`),
        " を ",
        math(String.raw`\mathbb{C}^2`),
        " の任意の ",
        math(String.raw`\mathbb{C}`),
        "-基底とするとき、族 ",
        math(String.raw`\left(u_{a_1}\boxtimes\cdots\boxtimes u_{a_M}\right)_{(a_1,\dots,a_M)\in\{1,2\}^M}`),
        " は ",
        math(String.raw`\mathbb{C}^{2^M}`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底である。",
      ]),
      paragraph([
        "Step 3: 有限次元線型空間についての 2 つの事実。以下で次を使う。",
      ]),
      list([
        [
          "(a) ",
          math(String.raw`d`),
          " 次元 ",
          math(String.raw`\mathbb{C}`),
          "-線型空間を張る有限族の元数は ",
          math(String.raw`d`),
          " 以上である。",
        ],
        [
          "(b) したがって、",
          math(String.raw`d`),
          " 次元 ",
          math(String.raw`\mathbb{C}`),
          "-線型空間を張る、ちょうど ",
          math(String.raw`d`),
          " 個の元からなる族は基底である。実際、線型独立でなければ、ある元が他の元の線型結合になり、その元を除いた ",
          math(String.raw`d-1`),
          " 個の族がなお全体を張るので (a) に反する。",
        ],
      ]),
      paragraph([
        "Step 5: (3) の一般の基底の場合。",
        math(String.raw`\{u_1,u_2\}`),
        " は基底だから、各 ",
        math(String.raw`e_i`),
        "（",
        math(String.raw`i\in\{1,2\}`),
        "）は ",
        math(String.raw`e_i=\sum_{a=1}^{2}d^{(i)}_{a}u_a`),
        "（",
        math(String.raw`d^{(i)}_{a}\in\mathbb{C}`),
        "）と書ける。",
        math(String.raw`I\in\mathcal{I}_M`),
        " を固定し、",
        math(String.raw`f_I=e_{i_1}\boxtimes\cdots\boxtimes e_{i_M}`),
        " の第 ",
        math(String.raw`1`),
        " 因子から順にこの展開を代入する。",
        ref("kronecker_multilinear"),
        " の数ベクトル版を第 ",
        math(String.raw`j`),
        " 因子に適用する操作を ",
        math(String.raw`j=1,2,\dots,M`),
        " と繰り返す（",
        math(String.raw`j`),
        " についての帰納法）と、",
      ]),
      displayMath(
        String.raw`f_I
= \sum_{(a_1,\dots,a_M)\in\{1,2\}^M}
\left(\prod_{k=1}^{M} d^{(i_k)}_{a_k}\right)
\left(u_{a_1}\boxtimes\cdots\boxtimes u_{a_M}\right)
\quad (\because \text{各因子についての線型性})`,
      ),
      paragraph([
        "を得る（各段階で和の項数が ",
        math(String.raw`2`),
        " 倍になり、",
        math(String.raw`M`),
        " 段階で ",
        math(String.raw`2^M`),
        " 項になる）。よって ",
        math(String.raw`f_I`),
        " は族 ",
        math(String.raw`\left(u_{a_1}\boxtimes\cdots\boxtimes u_{a_M}\right)_{(a_1,\dots,a_M)\in\{1,2\}^M}`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-線型結合である。Step 1 より ",
        math(String.raw`(f_I)`),
        " は ",
        math(String.raw`\mathbb{C}^{2^M}`),
        " を張るから、この族も ",
        math(String.raw`\mathbb{C}^{2^M}`),
        " を張る（既知の基底の各元がこの族の線型結合で書けるので、既知の基底が張る空間はこの族が張る空間に含まれる）。この族の元数は ",
        math(String.raw`\#\{1,2\}^M=2^M`),
        " であり、Step 1 より ",
        math(String.raw`\dim_{\mathbb{C}}\mathbb{C}^{2^M}=2^M`),
        " であるから、Step 3 (b) よりこの族は基底である。",
      ]),
      paragraph([
        "退避時の注記: 本文の ",
        ref("tensor_basis"),
        " を引く箇所のうち (3) を使うのは ",
        math(String.raw`(f_I)_{I\in\mathcal{I}}`),
        " が基底であることだけで、一般の基底 ",
        math(String.raw`\{u_1,u_2\}`),
        " の側はどこからも使われない。加えて、上の Step 3 (a)「張る有限族の元数は次元以上」は本文で証明していない一般論である。本文へ戻すなら、行列についての主張（このノートの次の項目、もとの (2)）の証明と同じく、張ることと線型独立であることを数ベクトルのクロネッカー積について成分の比較で示す主張を置いてから、その二つで基底とする。Lean にはこの内容の形式化は無い。（2026-11-13 に、もとの (2) も退避し、本文に残した (3) の標準基底の場合を (2) に繰り上げた。）",
      ]),
    ],
  },
  {
    id: "note_linear_space_general_001_theorem_tensor_product_basis_kronecker_family_of_basis_unused_by_chapter_goals",
    targets: ["tensor_basis", "kronecker_family_of_spanning_family_spans"],
    title: { tex: String.raw`\mathrm{Mat}(2,\mathbb{C})\text{ の一般の基底のクロネッカー積の族は }\mathrm{Mat}(2^M,\mathbb{C})\text{ の基底である}` },
    origin: { path: "_old/typst/parts/002_線型空間の一般論/000_theorem_テンソル積の基底は基底のテンソル積.typ", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_001_theorem_tensor_product_basis（labels: tensor_basis）の (2) と、その証明の Step 3。記号（M、⊠、行列単位、多重添字）は本文の ", ref("tensor_basis"), " と同じ。主張文と Step 3 は本文にあったときの内容のまま。）"]),
      paragraph([
        "(2) ",
        math(String.raw`\mathcal{B}=\{b_1,b_2,b_3,b_4\}`),
        " を ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の任意の ",
        math(String.raw`\mathbb{C}`),
        "-基底とするとき、多重添字 ",
        math(String.raw`(a_1,\dots,a_M)\in\{1,2,3,4\}^M`),
        " で添字づけられた ",
        math(String.raw`4^M`),
        " 個の元からなる族",
        math(String.raw`\ \left(b_{a_1}\boxtimes\cdots\boxtimes b_{a_M}\right)_{(a_1,\dots,a_M)\in\{1,2,3,4\}^M}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底である。",
      ]),
      paragraph([
        "Step 3: (2)。",
        math(String.raw`\mathcal{B}=\{b_1,\dots,b_4\}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底だから、",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " を張り（任意の ",
        math(String.raw`A \in \mathrm{Mat}(2,\mathbb{C})`),
        " について ",
        math(String.raw`c_1,\dots,c_4 \in \mathbb{C}`),
        " があって ",
        math(String.raw`A = \sum_{a=1}^{4} c_a b_a`),
        "）、かつ線型独立である（",
        math(String.raw`\sum_{a=1}^{4} c_a b_a = O`),
        " ならば ",
        math(String.raw`c_1 = \dots = c_4 = 0_{\mathbb{C}}`),
        "。",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列、",
        math(String.raw`0_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）。",
        math(String.raw`\mathcal{P} := \{1,2,3,4\}^M`),
        "、",
        math(String.raw`N := 4^M`),
        " とし、",
        math(String.raw`\pi : \{1,\dots,N\} \to \mathcal{P}`),
        " を全単射（",
        ref("kronecker_family_of_spanning_family_spans"),
        " の主張文のとおり ",
        math(String.raw`\#\mathcal{P} = 4^M`),
        " なので存在する）として ",
        math(String.raw`F_q := b_{\pi(q)_1}\boxtimes\cdots\boxtimes b_{\pi(q)_M}`),
        "（",
        math(String.raw`q \in \{1,\dots,N\}`),
        "）とおく。",
        ref("kronecker_family_of_spanning_family_spans"),
        " より族 ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " を張り、",
        "線型独立な族のクロネッカー積の族は線型独立",
        " より ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は線型独立である。張り、かつ線型独立なので、",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底である。",
        math(String.raw`\pi`),
        " は全単射なので、",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は族 ",
        math(String.raw`\left(b_{a_1}\boxtimes\cdots\boxtimes b_{a_M}\right)_{(a_1,\dots,a_M)\in\mathcal{P}}`),
        " の元を ",
        math(String.raw`\pi`),
        " で並べたものであり、この族は ",
        math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`),
        " の ",
        math(String.raw`\mathbb{C}`),
        "-基底である。",
      ]),
      paragraph([
        "退避時の注記: (2) を引いていた ",
        ref("Z_Y_generate_algebra"),
        " は張ることだけを使うので ",
        ref("kronecker_family_of_spanning_family_spans"),
        " を、",
        "Z_m, Y_m の線型独立性",
        " は線型独立であることだけを使うので ",
        "線型独立な族のクロネッカー積の族は線型独立",
        " を直接引くようになり、(2) は本文のどこからも引かれない。本文へ戻すなら、この主張文と Step 3 をそのまま ",
        ref("tensor_basis"),
        " へ戻せばよい（張る側の主張は本文にあり、線型独立の側はこの参照用ノートにある）。Lean の形式化は ",
        math(String.raw`\texttt{Ising2D.tensor\_basis\_kronecker\_family\_of\_basis}`),
        "（lean/Ising2D/RoutesNotAdopted/ClaimsUnusedByChapterGoals/TheoremTensorBasisKroneckerFamilyOfBasis.lean）にある。",
      ]),
    ],
  },
  {
    id: "note_linear_space_general_claim_kronecker_family_of_independent_family_is_independent_unused_by_chapter_goals",
    targets: ["kronecker_family_of_spanning_family_spans"],
    title: { text: "線型独立な族のクロネッカー積の族は線型独立" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_claim_kronecker_family_of_independent_family_is_independent。labels: kronecker_family_of_independent_family_is_independent。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        " とし、記号は ",
        ref("def_kronecker"),
        " のものとする。",
        math(String.raw`b_1,b_2,b_3,b_4 \in \mathrm{Mat}(2,\mathbb{C})`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " 上線型独立、すなわち ",
        math(String.raw`c_1,c_2,c_3,c_4 \in \mathbb{C}`),
        " が ",
        math(String.raw`\sum_{a=1}^{4} c_a b_a = O`),
        " を満たすならば ",
        math(String.raw`c_1 = c_2 = c_3 = c_4 = 0_{\mathbb{C}}`),
        " であるとする。",
        math(String.raw`\mathcal{P} := \{1,2,3,4\}^M`),
        "、",
        math(String.raw`N := 4^M`),
        " とし、",
        math(String.raw`\pi : \{1,\dots,N\} \to \mathcal{P}`),
        " を任意の全単射として ",
        math(String.raw`\pi(q) = (\pi(q)_1,\dots,\pi(q)_M)`),
        " と書き",
      ]),
      displayMath(
        String.raw`F_q := b_{\pi(q)_1}\boxtimes\cdots\boxtimes b_{\pi(q)_M} \in \mathrm{Mat}(2^M,\mathbb{C}) \qquad (q \in \{1,\dots,N\})`,
      ),
      paragraph([
        "とおく（",
        math(String.raw`\mathcal{P}`),
        "・",
        math(String.raw`\pi`),
        "・",
        math(String.raw`F_q`),
        " の置き方は ",
        ref("kronecker_family_of_spanning_family_spans"),
        " と同じ）。このとき族 ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " 上線型独立である。すなわち ",
        math(String.raw`d_1,\dots,d_N \in \mathbb{C}`),
        " が ",
        math(String.raw`\sum_{q=1}^{N} d_q F_q = O`),
        " を満たすならば、すべての ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`d_q = 0_{\mathbb{C}}`),
        " である。行列の有限和は ",
        ref("def_finite_sum_of_matrices"),
        "、スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "、",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列、",
        math(String.raw`0_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記による。",
      ]),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`d_1,\dots,d_N \in \mathbb{C}`),
        " が ",
        math(String.raw`\sum_{q=1}^{N} d_q F_q = O`),
        " を満たすとする。証明の中だけで使う記号を次のように置く。",
        math(String.raw`s \in \{0,1,\dots,M\}`),
        " について、",
        math(String.raw`\{1,2\}^{s}`),
        " は ",
        math(String.raw`\{1,2\}`),
        " の元の ",
        math(String.raw`s`),
        " 個組の全体、",
        math(String.raw`\{1,2,3,4\}^{M-s}`),
        " は ",
        math(String.raw`\{1,2,3,4\}`),
        " の元の ",
        math(String.raw`M-s`),
        " 個組 ",
        math(String.raw`\tau = (\tau_{s+1},\dots,\tau_M)`),
        "（成分の番号は ",
        math(String.raw`s+1`),
        " から ",
        math(String.raw`M`),
        "）の全体とする。",
        math(String.raw`0`),
        " 個組の集合は空の組 ",
        math(String.raw`()`),
        " だけを元にもつ。",
        math(String.raw`\{1,2\}^{M} = \mathcal{I}_M`),
        " である。",
      ]),
      paragraph([
        "(a) ",
        math(String.raw`q \in \{1,\dots,N\}`),
        "、",
        math(String.raw`U = (u_1,\dots,u_s),\ V = (v_1,\dots,v_s) \in \{1,2\}^{s}`),
        " について ",
        math(String.raw`P^{(s)}_q(U,V) \in \mathbb{C}`),
        " を",
      ]),
      displayMath(
        String.raw`P^{(0)}_q((),()) := 1_{\mathbb{C}},
\qquad
P^{(s)}_q(U,V) := \prod_{k=1}^{s}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}\quad (s \geq 1)`,
      ),
      paragraph([
        "と定める（有限積は ",
        ref("def_finite_product_of_complex_numbers"),
        "）。",
        math(String.raw`s \in \{1,\dots,M\}`),
        "、",
        math(String.raw`U' = (u_1,\dots,u_{s-1}),\ V' = (v_1,\dots,v_{s-1}) \in \{1,2\}^{s-1}`),
        "、",
        math(String.raw`u, v \in \{1,2\}`),
        " について ",
        math(String.raw`(U',u) := (u_1,\dots,u_{s-1},u)`),
        "、",
        math(String.raw`(V',v) := (v_1,\dots,v_{s-1},v)`),
        " と書くと",
      ]),
      displayMath(
        String.raw`P^{(s)}_q((U',u),(V',v)) = P^{(s-1)}_q(U',V')\,\bigl(b_{\pi(q)_s}\bigr)_{uv}`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`s \geq 2`),
        " では、",
        math(String.raw`u_s := u`),
        "、",
        math(String.raw`v_s := v`),
        " として",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(s)}_q((U',u),(V',v))
&= \prod_{k=1}^{s}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}
&&\bigl(\because\ P^{(s)}_q\ \text{の定義}\bigr)\\
&= \Bigl(\prod_{k=1}^{s-1}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}\Bigr)\bigl(b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ \blkref{def_finite_product_of_complex_numbers}\ (m \to s-1,\ z_j \to (b_{\pi(q)_j})_{u_jv_j})\bigr)\\
&= P^{(s-1)}_q(U',V')\,\bigl(b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ P^{(s-1)}_q\ \text{の定義を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`s = 1`),
        " では",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(1)}_q((u),(v))
&= \prod_{k=1}^{1}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}
&&\bigl(\because\ P^{(1)}_q\ \text{の定義}\ (u_1 := u,\ v_1 := v)\bigr)\\
&= \bigl(b_{\pi(q)_1}\bigr)_{uv}
&&\bigl(\because\ \blkref{def_finite_product_of_complex_numbers}\ \text{の}\ m = 1\ \text{の式}\bigr)\\
&= 1_{\mathbb{C}}\,\bigl(b_{\pi(q)_1}\bigr)_{uv}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&= P^{(0)}_q((),())\,\bigl(b_{\pi(q)_1}\bigr)_{uv}
&&\bigl(\because\ P^{(0)}_q\ \text{の定義を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "である。この式を (R) と呼ぶ。",
      ]),
      paragraph([
        "(b) ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " と ",
        math(String.raw`\tau \in \{1,2,3,4\}^{M-s}`),
        " について ",
        math(String.raw`\chi^{(s)}_q(\tau) \in \mathbb{C}`),
        " を、",
        math(String.raw`s`),
        " を ",
        math(String.raw`M`),
        " から下げる帰納法で",
      ]),
      displayMath(
        String.raw`\chi^{(M)}_q(()) := 1_{\mathbb{C}},
\qquad
\chi^{(s-1)}_q((a,\tau')) := \delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')
\quad (s \in \{1,\dots,M\},\ a \in \{1,2,3,4\},\ \tau' \in \{1,2,3,4\}^{M-s})`,
      ),
      paragraph([
        "と定める。ここで ",
        math(String.raw`(a,\tau') := (a,\tau'_{s+1},\dots,\tau'_M) \in \{1,2,3,4\}^{M-s+1}`),
        "（成分の番号は ",
        math(String.raw`s`),
        " から ",
        math(String.raw`M`),
        "）であり、",
        math(String.raw`\{1,2,3,4\}^{M-s+1}`),
        " の元はどれもただ一通りにこの形に書ける。",
        math(String.raw`\delta`),
        " は ",
        ref("def_kronecker_delta"),
        "（",
        math(String.raw`n \to 4`),
        "）である。",
      ]),
      paragraph([
        "(c) ",
        math(String.raw`s \in \{0,1,\dots,M\}`),
        " について主張 ",
        math(String.raw`A(s)`),
        " を次で定める（左辺の和は ",
        ref("def_finite_sum_of_complex_numbers"),
        "）。",
      ]),
      list([
        [
          math(String.raw`A(s)`),
          ": すべての ",
          math(String.raw`U, V \in \{1,2\}^{s}`),
          " と ",
          math(String.raw`\tau \in \{1,2,3,4\}^{M-s}`),
          " について ",
          math(String.raw`\sum_{q=1}^{N} d_q\Bigl(P^{(s)}_q(U,V)\,\chi^{(s)}_q(\tau)\Bigr) = 0_{\mathbb{C}}`),
          "。",
        ],
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`A(M)`),
        " が成り立つ。",
        math(String.raw`U = (u_1,\dots,u_M),\ V = (v_1,\dots,v_M) \in \mathcal{I}_M`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{q=1}^{N} d_q\Bigl(P^{(M)}_q(U,V)\,\chi^{(M)}_q(())\Bigr)
&= \sum_{q=1}^{N} d_q\Bigl(P^{(M)}_q(U,V)\,1_{\mathbb{C}}\Bigr)
&&\bigl(\because\ \chi^{(M)}_q\ \text{の定義を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\,P^{(M)}_q(U,V)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\prod_{k=1}^{M}\bigl(b_{\pi(q)_k}\bigr)_{u_kv_k}
&&\bigl(\because\ P^{(M)}_q\ \text{の定義を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\,\bigl(F_q\bigr)_{\nu(U),\nu(V)}
&&\bigl(\because\ \blkref{def_kronecker}\ (2)\ (A_k \to b_{\pi(q)_k},\ I \to U,\ J \to V)\ \text{を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} \bigl(d_qF_q\bigr)_{\nu(U),\nu(V)}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \Bigl(\sum_{q=1}^{N} d_qF_q\Bigr)_{\nu(U),\nu(V)}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\ (m, n \to 2^M,\ r \to N,\ X_j \to d_jF_j)\ \text{を右辺から左辺へ}\bigr)\\
&= O_{\nu(U),\nu(V)}
&&\bigl(\because\ \textstyle\sum_{q=1}^{N} d_qF_q = O\ \text{の仮定}\bigr)\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{def_zero_matrix})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\{1,2,3,4\}^{0}`),
        " の元は ",
        math(String.raw`()`),
        " だけなので ",
        math(String.raw`A(M)`),
        " が成り立つ。",
      ]),
      paragraph([
        "Step 2: ",
        math(String.raw`s \in \{1,\dots,M\}`),
        " について、",
        math(String.raw`A(s)`),
        " が成り立てば ",
        math(String.raw`A(s-1)`),
        " が成り立つ。",
        math(String.raw`U', V' \in \{1,2\}^{s-1}`),
        " と ",
        math(String.raw`\tau' \in \{1,2,3,4\}^{M-s}`),
        " を固定し、",
      ]),
      displayMath(
        String.raw`w_q := d_q\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr) \in \mathbb{C}\quad (q \in \{1,\dots,N\}),
\qquad
B := \sum_{q=1}^{N} w_q\,b_{\pi(q)_s} \in \mathrm{Mat}(2,\mathbb{C})`,
      ),
      paragraph([
        "とおく。",
      ]),
      paragraph([
        "(2a) ",
        math(String.raw`B = O`),
        "。",
        math(String.raw`u, v \in \{1,2\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
B_{uv}
&= \Bigl(\sum_{q=1}^{N} w_q\,b_{\pi(q)_s}\Bigr)_{uv}
&&(\because\ B\ \text{の定義})\\
&= \sum_{q=1}^{N} \bigl(w_q\,b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\ (m, n \to 2,\ r \to N,\ X_j \to w_jb_{\pi(j)_s})\bigr)\\
&= \sum_{q=1}^{N} w_q\bigl(b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} \Bigl(d_q\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr)\Bigr)\bigl(b_{\pi(q)_s}\bigr)_{uv}
&&\bigl(\because\ w_q\ \text{の定義を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr)\bigl(b_{\pi(q)_s}\bigr)_{uv}\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\Bigl(\chi^{(s)}_q(\tau')\bigl(b_{\pi(q)_s}\bigr)_{uv}\Bigr)\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\Bigl(\bigl(b_{\pi(q)_s}\bigr)_{uv}\,\chi^{(s)}_q(\tau')\Bigr)\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(\Bigl(P^{(s-1)}_q(U',V')\bigl(b_{\pi(q)_s}\bigr)_{uv}\Bigr)\chi^{(s)}_q(\tau')\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s)}_q((U',u),(V',v))\,\chi^{(s)}_q(\tau')\Bigr)
&&\bigl(\because\ \text{(R) を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ A(s)\ (U \to (U',u),\ V \to (V',v),\ \tau \to \tau')\bigr)\\
&= O_{uv}
&&\bigl(\because\ \blkref{def_zero_matrix}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`u, v \in \{1,2\}`),
        " は任意なので ",
        math(String.raw`B`),
        " と ",
        math(String.raw`O`),
        " の 4 つの成分がすべて一致し、",
        math(String.raw`B = O`),
        "。",
      ]),
      paragraph([
        "(2b) ",
        math(String.raw`B = \sum_{a=1}^{4}\Bigl(\sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}\Bigr)b_a`),
        "。",
        math(String.raw`q \in \{1,\dots,N\}`),
        " を固定する。",
        math(String.raw`a \neq \pi(q)_s`),
        " のすべての ",
        math(String.raw`a \in \{1,2,3,4\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta_{\pi(q)_s\,a}\,b_a
&= 0_{\mathbb{C}}\,b_a
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 4)\bigr)\\
&= O
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix})
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
b_{\pi(q)_s}
&= 1_{\mathbb{C}}\,b_{\pi(q)_s}
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ \text{を右辺から左辺へ}\bigr)\\
&= \delta_{\pi(q)_s\,\pi(q)_s}\,b_{\pi(q)_s}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 4)\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{a=1}^{4}\delta_{\pi(q)_s\,a}\,b_a
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\ (\text{このブロックの}\ m, n \to 2,\ r \to 4,\ X_a \to \delta_{\pi(q)_s\,a}b_a,\ \text{このブロックの}\ q \to \pi(q)_s)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "である（最後の行の前提「",
        math(String.raw`a \neq \pi(q)_s`),
        " なら ",
        math(String.raw`\delta_{\pi(q)_s\,a}b_a = O`),
        "」は、この鎖の前に置いた式）。これを使って",
      ]),
      displayMath(String.raw`\begin{aligned}
B
&= \sum_{q=1}^{N} w_q\,b_{\pi(q)_s}
&&(\because\ B\ \text{の定義})\\
&= \sum_{q=1}^{N} w_q\Bigl(\sum_{a=1}^{4}\delta_{\pi(q)_s\,a}\,b_a\Bigr)
&&\bigl(\because\ \text{上の}\ b_{\pi(q)_s}\ \text{の表示を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N}\sum_{a=1}^{4} w_q\bigl(\delta_{\pi(q)_s\,a}\,b_a\bigr)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples}\ (\text{このブロックの}\ m, n \to 2,\ r \to 4,\ c \to w_q,\ X_j \to \delta_{\pi(q)_s\,j}b_j)\ \text{を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N}\sum_{a=1}^{4}\bigl(w_q\,\delta_{\pi(q)_s\,a}\bigr)b_a
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (\text{このブロックの}\ a \to w_q,\ b \to \delta_{\pi(q)_s\,a},\ A \to b_a)\ \text{を各項へ同時に適用}\bigr)\\
&= \sum_{a=1}^{4}\sum_{q=1}^{N}\bigl(w_q\,\delta_{\pi(q)_s\,a}\bigr)b_a
&&\bigl(\because\ \blkref{finite_double_sum_of_matrices_interchange}\ (\text{このブロックの}\ m, n \to 2,\ r \to N,\ s \to 4,\ \text{添字}\ a \to q,\ b \to a)\bigr)\\
&= \sum_{a=1}^{4}\Bigl(\sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}\Bigr)b_a
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m, n \to 2,\ r \to N)\ \text{を各}\ a\ \text{へ同時に適用}\bigr)
\end{aligned}`),
      paragraph([
        "(2c) (2a) と (2b) より ",
        math(String.raw`\sum_{a=1}^{4}\Bigl(\sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}\Bigr)b_a = O`),
        " である。",
        math(String.raw`b_1,\dots,b_4`),
        " の線型独立性の仮定（",
        math(String.raw`c_a \to \sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}`),
        "）より、すべての ",
        math(String.raw`a \in \{1,2,3,4\}`),
        " について ",
        math(String.raw`\sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a} = 0_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        "(2d) ",
        math(String.raw`a \in \{1,2,3,4\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s-1)}_q((a,\tau'))\Bigr)
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\Bigl(\delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')\Bigr)\Bigr)
&&\bigl(\because\ \chi^{(s-1)}_q\ \text{の定義を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(s-1)}_q(U',V')\Bigl(\chi^{(s)}_q(\tau')\,\delta_{\pi(q)_s\,a}\Bigr)\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律を各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr)\delta_{\pi(q)_s\,a}\Bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} \Bigl(d_q\Bigl(P^{(s-1)}_q(U',V')\,\chi^{(s)}_q(\tau')\Bigr)\Bigr)\delta_{\pi(q)_s\,a}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= \sum_{q=1}^{N} w_q\,\delta_{\pi(q)_s\,a}
&&\bigl(\because\ w_q\ \text{の定義を右辺から左辺へ、各}\ q\ \text{へ同時に適用}\bigr)\\
&= 0_{\mathbb{C}}
&&(\because\ \text{(2c)})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`U', V' \in \{1,2\}^{s-1}`),
        "、",
        math(String.raw`\tau'`),
        "、",
        math(String.raw`a`),
        " は任意で、",
        math(String.raw`\{1,2,3,4\}^{M-s+1}`),
        " の元はどれも ",
        math(String.raw`(a,\tau')`),
        " の形なので、",
        math(String.raw`A(s-1)`),
        " が成り立つ。",
      ]),
      paragraph([
        "Step 3: ",
        math(String.raw`A(0)`),
        "。Step 1 と Step 2 から、",
        math(String.raw`s`),
        " を ",
        math(String.raw`M`),
        " から ",
        math(String.raw`0`),
        " まで下げる帰納法で ",
        math(String.raw`A(0)`),
        " が成り立つ。",
      ]),
      paragraph([
        "Step 4: ",
        math(String.raw`\chi^{(s)}_q`),
        " の値。",
        math(String.raw`s \in \{0,1,\dots,M\}`),
        "、",
        math(String.raw`q \in \{1,\dots,N\}`),
        "、",
        math(String.raw`\tau \in \{1,2,3,4\}^{M-s}`),
        " について、次の主張 ",
        math(String.raw`E(s)`),
        " を ",
        math(String.raw`s`),
        " を ",
        math(String.raw`M`),
        " から下げる帰納法で示す。",
      ]),
      list([
        [
          math(String.raw`E(s)`),
          ": ",
          math(String.raw`s < k \leq M`),
          " のすべての ",
          math(String.raw`k`),
          " で ",
          math(String.raw`\pi(q)_k = \tau_k`),
          " ならば ",
          math(String.raw`\chi^{(s)}_q(\tau) = 1_{\mathbb{C}}`),
          "、そうでなければ ",
          math(String.raw`\chi^{(s)}_q(\tau) = 0_{\mathbb{C}}`),
          "。",
        ],
      ]),
      paragraph([
        math(String.raw`s = M`),
        " のとき、",
        math(String.raw`M < k \leq M`),
        " となる ",
        math(String.raw`k`),
        " は無く条件は空であり、",
        math(String.raw`\chi^{(M)}_q(()) = 1_{\mathbb{C}}`),
        "（",
        math(String.raw`\chi^{(M)}_q`),
        " の定義）。",
        math(String.raw`E(s)`),
        " が成り立つとし、",
        math(String.raw`(a,\tau') \in \{1,2,3,4\}^{M-s+1}`),
        " を取る。",
        math(String.raw`\pi(q)_s = a`),
        " かつ ",
        math(String.raw`s < k \leq M`),
        " のすべての ",
        math(String.raw`k`),
        " で ",
        math(String.raw`\pi(q)_k = \tau'_k`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(s-1)}_q((a,\tau'))
&= \delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \chi^{(s-1)}_q\ \text{の定義}\bigr)\\
&= 1_{\mathbb{C}}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 4)\ \text{と}\ \pi(q)_s = a\bigr)\\
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \text{帰納法の仮定}\ E(s)\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元}\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\pi(q)_s \neq a`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(s-1)}_q((a,\tau'))
&= \delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \chi^{(s-1)}_q\ \text{の定義}\bigr)\\
&= 0_{\mathbb{C}}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 4)\ \text{と}\ \pi(q)_s \neq a\bigr)\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`\pi(q)_s = a`),
        " で、",
        math(String.raw`s < k \leq M`),
        " のある ",
        math(String.raw`k`),
        " で ",
        math(String.raw`\pi(q)_k \neq \tau'_k`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\chi^{(s-1)}_q((a,\tau'))
&= \delta_{\pi(q)_s\,a}\,\chi^{(s)}_q(\tau')
&&\bigl(\because\ \chi^{(s-1)}_q\ \text{の定義}\bigr)\\
&= \delta_{\pi(q)_s\,a}\,0_{\mathbb{C}}
&&\bigl(\because\ \text{帰納法の仮定}\ E(s)\bigr)\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`(a,\tau')`),
        " の第 ",
        math(String.raw`s`),
        " 成分は ",
        math(String.raw`a`),
        "、第 ",
        math(String.raw`k`),
        " 成分（",
        math(String.raw`s < k \leq M`),
        "）は ",
        math(String.raw`\tau'_k`),
        " なので、三つの場合を合わせて ",
        math(String.raw`E(s-1)`),
        " が成り立つ。",
      ]),
      paragraph([
        "Step 5: 結論。",
        math(String.raw`q_0 \in \{1,\dots,N\}`),
        " を任意に取る。",
        math(String.raw`E(0)`),
        "（",
        math(String.raw`\tau \to \pi(q_0)`),
        "）より、",
        math(String.raw`\pi(q) = \pi(q_0)`),
        " ならば ",
        math(String.raw`\chi^{(0)}_q(\pi(q_0)) = 1_{\mathbb{C}}`),
        "、そうでなければ ",
        math(String.raw`\chi^{(0)}_q(\pi(q_0)) = 0_{\mathbb{C}}`),
        "。",
        math(String.raw`\pi`),
        " は単射なので、",
        math(String.raw`\pi(q) = \pi(q_0)`),
        " は ",
        math(String.raw`q = q_0`),
        " と同値である。よって ",
        math(String.raw`q \neq q_0`),
        " のすべての ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
d_q\Bigl(P^{(0)}_q((),())\,\chi^{(0)}_q(\pi(q_0))\Bigr)
&= d_q\Bigl(P^{(0)}_q((),())\,0_{\mathbb{C}}\Bigr)
&&\bigl(\because\ E(0)\ \text{と}\ q \neq q_0\bigr)\\
&= d_q\,0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero})
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
d_{q_0}
&= d_{q_0}\,1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&= d_{q_0}\bigl(1_{\mathbb{C}}\,1_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}\bigr)\\
&= d_{q_0}\Bigl(P^{(0)}_{q_0}((),())\,1_{\mathbb{C}}\Bigr)
&&\bigl(\because\ P^{(0)}_{q_0}\ \text{の定義を右辺から左辺へ}\bigr)\\
&= d_{q_0}\Bigl(P^{(0)}_{q_0}((),())\,\chi^{(0)}_{q_0}(\pi(q_0))\Bigr)
&&\bigl(\because\ E(0)\ (q \to q_0,\ \tau \to \pi(q_0))\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{q=1}^{N} d_q\Bigl(P^{(0)}_q((),())\,\chi^{(0)}_q(\pi(q_0))\Bigr)
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (m \to N,\ z_j \to d_j(P^{(0)}_j((),())\,\chi^{(0)}_j(\pi(q_0))),\ n \to q_0)\ \text{と上の}\ q \neq q_0\ \text{の項を右辺から左辺へ}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \text{Step 3 の}\ A(0)\ (U, V \to (),\ \tau \to \pi(q_0))\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`q_0`),
        " は任意なので、すべての ",
        math(String.raw`q \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`d_q = 0_{\mathbb{C}}`),
        "。",
      ]),
    ],
  },
  {
    id: "note_transfer_matrix_002_claim_Z_Y_linearly_independent_unused_by_chapter_goals",
    targets: ["def_jordan_wigner_Z_matrices"],
    title: { text: "Z_m, Y_m の線型独立性" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/thermodynamic_limit_column_limit_and_closed_form.ts の主張ブロック transfer_matrix_002_claim_Z_Y_linearly_independent。labels: Z_Y_linearly_independent。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`Z_1,\dots,Z_{M_{\mathrm{col}}}`),
        " と ",
        ref("def_jordan_wigner_Y_matrices"),
        " の ",
        math(String.raw`Y_1,\dots,Y_{M_{\mathrm{col}}}`),
        " を ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元として考える。このとき",
      ]),
      displayMath(
        String.raw`Z_1, \dots, Z_{M_{\mathrm{col}}}, Y_1, \dots, Y_{M_{\mathrm{col}}} \text{ は } \mathbb{C} \text{ 上線型独立}`,
      ),
      paragraph([
        "すなわち ",
        math(String.raw`\alpha_1,\dots,\alpha_{M_{\mathrm{col}}},\beta_1,\dots,\beta_{M_{\mathrm{col}}} \in \mathbb{C}`),
        " が ",
        math(String.raw`\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m Z_m+\sum_{m=1}^{M_{\mathrm{col}}}\beta_m Y_m=O`),
        "（",
        math(String.raw`O\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列。行列の有限和は ",
        ref("def_finite_sum_of_matrices"),
        "、スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "、二つの有限和の和は ",
        ref("def_matrix_sum"),
        "）を満たすならば、すべての ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " について ",
        math(String.raw`\alpha_m=\beta_m=0_{\mathbb{C}}`),
        " である（",
        math(String.raw`0_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "以下、",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z\in\mathrm{Mat}(2,\mathbb{C})`),
        " は ",
        ref("def_pauli_matrices"),
        " で定めた二次の Pauli 行列、",
        math(String.raw`I:=I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " は ",
        ref("def_identity_matrix"),
        " の単位行列（",
        math(String.raw`n=2`),
        "）である（",
        math(String.raw`i\in\mathbb{C}`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位）。",
        ref("def_site_pauli_matrices"),
        " のとおり ",
        math(String.raw`\sigma_k^a`),
        "（",
        math(String.raw`a\in\{x,y,z\}`),
        "）は第 ",
        math(String.raw`k`),
        " 番目の因子（サイト）のみが ",
        math(String.raw`\sigma^a`),
        " で他の因子がすべて ",
        math(String.raw`I`),
        " である元である。",
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`\mathcal{B}:=(I,\sigma^x,\sigma^y,\sigma^z)`),
        " を 4 つの元の族とする。",
        math(String.raw`2_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r=2`),
        " で、",
        math(String.raw`2_{\mathbb{C}}=(2,0)\neq(0,0)=0_{\mathbb{C}}`),
        " なので ",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        "（",
        ref("multiplicative_group_of_cc"),
        "）である。",
        math(String.raw`\mathcal{B}`),
        " が線型独立であること、すなわち ",
        math(String.raw`c_0,c_x,c_y,c_z\in\mathbb{C}`),
        " が ",
        math(String.raw`c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z = O`),
        "（",
        math(String.raw`O\in\mathrm{Mat}(2,\mathbb{C})`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列。左辺の和は左から結ぶ）を満たすならば ",
        math(String.raw`c_0=c_x=c_y=c_z=0_{\mathbb{C}}`),
        " であることを、成分の比較で示す。左辺を ",
        math(String.raw`L := c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z`),
        " とおく。体の公理（積の可換律・結合律・単位元、加法の可換律・単位元）は ",
        ref("complex_numbers_form_a_field"),
        " のものである。Pauli 行列の成分の行は ",
        ref("def_pauli_matrices"),
        " で定めた ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z`),
        " の成分であり、成分の ",
        math(String.raw`0, 1, -1`),
        " は ",
        math(String.raw`0_{\mathbb{C}}, 1_{\mathbb{C}}, -1_{\mathbb{C}}`),
        "、",
        math(String.raw`-z`),
        " は ",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`(-1_{\mathbb{C}})z`),
        "、差は ",
        ref("def_complex_difference"),
        " の差である。まず ",
        math(String.raw`L`),
        " の 4 つの成分を求める。",
      ]),
      displayMath(String.raw`\begin{aligned}
L_{11}
&= \bigl(c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z\bigr)_{11}
&&(\because\ L\ \text{の定義})\\
&= \bigl(((c_0 I)_{11} + (c_x\sigma^x)_{11}) + (c_y\sigma^y)_{11}\bigr) + (c_z\sigma^z)_{11}
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{を 3 か所へ}\bigr)\\
&= \bigl((c_0 I_{11} + c_x(\sigma^x)_{11}) + c_y(\sigma^y)_{11}\bigr) + c_z(\sigma^z)_{11}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を 4 か所へ}\bigr)\\
&= \bigl((c_0 \delta_{11} + c_x(\sigma^x)_{11}) + c_y(\sigma^y)_{11}\bigr) + c_z(\sigma^z)_{11}
&&\bigl(\because\ \blkref{def_identity_matrix}\bigr)\\
&= \bigl((c_0 1_{\mathbb{C}} + c_x(\sigma^x)_{11}) + c_y(\sigma^y)_{11}\bigr) + c_z(\sigma^z)_{11}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= \bigl((c_0 1_{\mathbb{C}} + c_x 0_{\mathbb{C}}) + c_y 0_{\mathbb{C}}\bigr) + c_z 1_{\mathbb{C}}
&&(\because\ \blkref{def_pauli_matrices}\ \text{の}\ \sigma^x, \sigma^y, \sigma^z\ \text{の}\ (1,1)\ \text{成分})\\
&= \bigl((c_0 1_{\mathbb{C}} + 0_{\mathbb{C}}) + 0_{\mathbb{C}}\bigr) + c_z 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を 2 か所へ}\bigr)\\
&= (c_0 1_{\mathbb{C}} + 0_{\mathbb{C}}) + c_z 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to c_0 1_{\mathbb{C}} + 0_{\mathbb{C}})\bigr)\\
&= c_0 1_{\mathbb{C}} + c_z 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to c_0 1_{\mathbb{C}})\bigr)\\
&= c_0 + c_z
&&(\because\ \text{積の単位元を 2 か所へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
L_{12}
&= \bigl(c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z\bigr)_{12}
&&(\because\ L\ \text{の定義})\\
&= \bigl(((c_0 I)_{12} + (c_x\sigma^x)_{12}) + (c_y\sigma^y)_{12}\bigr) + (c_z\sigma^z)_{12}
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{を 3 か所へ}\bigr)\\
&= \bigl((c_0 I_{12} + c_x(\sigma^x)_{12}) + c_y(\sigma^y)_{12}\bigr) + c_z(\sigma^z)_{12}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を 4 か所へ}\bigr)\\
&= \bigl((c_0 \delta_{12} + c_x(\sigma^x)_{12}) + c_y(\sigma^y)_{12}\bigr) + c_z(\sigma^z)_{12}
&&\bigl(\because\ \blkref{def_identity_matrix}\bigr)\\
&= \bigl((c_0 0_{\mathbb{C}} + c_x(\sigma^x)_{12}) + c_y(\sigma^y)_{12}\bigr) + c_z(\sigma^z)_{12}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= \bigl((c_0 0_{\mathbb{C}} + c_x 1_{\mathbb{C}}) + c_y(-i)\bigr) + c_z 0_{\mathbb{C}}
&&(\because\ \blkref{def_pauli_matrices}\ \text{の}\ \sigma^x, \sigma^y, \sigma^z\ \text{の}\ (1,2)\ \text{成分})\\
&= \bigl((0_{\mathbb{C}} + c_x 1_{\mathbb{C}}) + c_y(-i)\bigr) + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を 2 か所へ}\bigr)\\
&= \bigl(c_x 1_{\mathbb{C}} + c_y(-i)\bigr) + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to c_x 1_{\mathbb{C}})\bigr)\\
&= c_x 1_{\mathbb{C}} + c_y(-i)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\bigr)\\
&= c_x + c_y(-i)
&&(\because\ \text{積の単位元})\\
&= c_x + (-i)c_y
&&(\because\ \text{積の可換律})\\
&= c_x + \bigl(-(ic_y)\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to c_y)\bigr)\\
&= c_x - ic_y
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
L_{21}
&= \bigl(c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z\bigr)_{21}
&&(\because\ L\ \text{の定義})\\
&= \bigl(((c_0 I)_{21} + (c_x\sigma^x)_{21}) + (c_y\sigma^y)_{21}\bigr) + (c_z\sigma^z)_{21}
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{を 3 か所へ}\bigr)\\
&= \bigl((c_0 I_{21} + c_x(\sigma^x)_{21}) + c_y(\sigma^y)_{21}\bigr) + c_z(\sigma^z)_{21}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を 4 か所へ}\bigr)\\
&= \bigl((c_0 \delta_{21} + c_x(\sigma^x)_{21}) + c_y(\sigma^y)_{21}\bigr) + c_z(\sigma^z)_{21}
&&\bigl(\because\ \blkref{def_identity_matrix}\bigr)\\
&= \bigl((c_0 0_{\mathbb{C}} + c_x(\sigma^x)_{21}) + c_y(\sigma^y)_{21}\bigr) + c_z(\sigma^z)_{21}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= \bigl((c_0 0_{\mathbb{C}} + c_x 1_{\mathbb{C}}) + c_y i\bigr) + c_z 0_{\mathbb{C}}
&&(\because\ \blkref{def_pauli_matrices}\ \text{の}\ \sigma^x, \sigma^y, \sigma^z\ \text{の}\ (2,1)\ \text{成分})\\
&= \bigl((0_{\mathbb{C}} + c_x 1_{\mathbb{C}}) + c_y i\bigr) + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を 2 か所へ}\bigr)\\
&= \bigl(c_x 1_{\mathbb{C}} + c_y i\bigr) + 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to c_x 1_{\mathbb{C}})\bigr)\\
&= c_x 1_{\mathbb{C}} + c_y i
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\bigr)\\
&= c_x + c_y i
&&(\because\ \text{積の単位元})\\
&= c_x + ic_y
&&(\because\ \text{積の可換律})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
L_{22}
&= \bigl(c_0 I + c_x\sigma^x + c_y\sigma^y + c_z\sigma^z\bigr)_{22}
&&(\because\ L\ \text{の定義})\\
&= \bigl(((c_0 I)_{22} + (c_x\sigma^x)_{22}) + (c_y\sigma^y)_{22}\bigr) + (c_z\sigma^z)_{22}
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{を 3 か所へ}\bigr)\\
&= \bigl((c_0 I_{22} + c_x(\sigma^x)_{22}) + c_y(\sigma^y)_{22}\bigr) + c_z(\sigma^z)_{22}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\ \text{を 4 か所へ}\bigr)\\
&= \bigl((c_0 \delta_{22} + c_x(\sigma^x)_{22}) + c_y(\sigma^y)_{22}\bigr) + c_z(\sigma^z)_{22}
&&\bigl(\because\ \blkref{def_identity_matrix}\bigr)\\
&= \bigl((c_0 1_{\mathbb{C}} + c_x(\sigma^x)_{22}) + c_y(\sigma^y)_{22}\bigr) + c_z(\sigma^z)_{22}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= \bigl((c_0 1_{\mathbb{C}} + c_x 0_{\mathbb{C}}) + c_y 0_{\mathbb{C}}\bigr) + c_z(-1_{\mathbb{C}})
&&(\because\ \blkref{def_pauli_matrices}\ \text{の}\ \sigma^x, \sigma^y, \sigma^z\ \text{の}\ (2,2)\ \text{成分})\\
&= \bigl((c_0 1_{\mathbb{C}} + 0_{\mathbb{C}}) + 0_{\mathbb{C}}\bigr) + c_z(-1_{\mathbb{C}})
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を 2 か所へ}\bigr)\\
&= (c_0 1_{\mathbb{C}} + 0_{\mathbb{C}}) + c_z(-1_{\mathbb{C}})
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to c_0 1_{\mathbb{C}} + 0_{\mathbb{C}})\bigr)\\
&= c_0 1_{\mathbb{C}} + c_z(-1_{\mathbb{C}})
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to c_0 1_{\mathbb{C}})\bigr)\\
&= c_0 + c_z(-1_{\mathbb{C}})
&&(\because\ \text{積の単位元})\\
&= c_0 + (-1_{\mathbb{C}})c_z
&&(\because\ \text{積の可換律})\\
&= c_0 + (-c_z)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to c_z)\ \text{を右辺から左辺へ}\bigr)\\
&= c_0 - c_z
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`L = O`),
        " と上の 4 本の鎖から、次の (p)〜(s) を得る。",
      ]),
      displayMath(String.raw`\text{(p)}\quad \begin{aligned}
c_0 + c_z
&= L_{11}
&&(\because\ L_{11}\ \text{の鎖を右辺から左辺へ})\\
&= O_{11}
&&(\because\ L = O)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      displayMath(String.raw`\text{(q)}\quad \begin{aligned}
c_x - ic_y
&= L_{12}
&&(\because\ L_{12}\ \text{の鎖を右辺から左辺へ})\\
&= O_{12}
&&(\because\ L = O)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      displayMath(String.raw`\text{(r)}\quad \begin{aligned}
c_x + ic_y
&= L_{21}
&&(\because\ L_{21}\ \text{の鎖を右辺から左辺へ})\\
&= O_{21}
&&(\because\ L = O)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      displayMath(String.raw`\text{(s)}\quad \begin{aligned}
c_0 - c_z
&= L_{22}
&&(\because\ L_{22}\ \text{の鎖を右辺から左辺へ})\\
&= O_{22}
&&(\because\ L = O)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_zero_matrix}\bigr)
\end{aligned}`),
      paragraph(["これらから 4 つの係数が零であることを導く。"]),
      displayMath(String.raw`\begin{aligned}
c_0
&= (2_{\mathbb{C}}c_0)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{twice_times_inverse_of_two_is_original_in_cc}\ (z \to c_0)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((c_0 + c_z) + (c_0 - c_z)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{sum_plus_difference_is_twice_first_in_cc}\ (a \to c_0,\ b \to c_z)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(0_{\mathbb{C}} + (c_0 - c_z)\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(p)})\\
&= (0_{\mathbb{C}} + 0_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(s)})\\
&= 0_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to 0_{\mathbb{C}})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 2_{\mathbb{C}}^{-1})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_z
&= (2_{\mathbb{C}}c_z)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{twice_times_inverse_of_two_is_original_in_cc}\ (z \to c_z)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((c_0 + c_z) - (c_0 - c_z)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{sum_minus_difference_is_twice_second_in_cc}\ (a \to c_0,\ b \to c_z)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(0_{\mathbb{C}} - (c_0 - c_z)\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(p)})\\
&= (0_{\mathbb{C}} - 0_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(s)})\\
&= \bigl(0_{\mathbb{C}} + (-0_{\mathbb{C}})\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&= \bigl((-0_{\mathbb{C}}) + 0_{\mathbb{C}}\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の可換律}\bigr)\\
&= 0_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 0_{\mathbb{C}})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 2_{\mathbb{C}}^{-1})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_x
&= (2_{\mathbb{C}}c_x)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{twice_times_inverse_of_two_is_original_in_cc}\ (z \to c_x)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((c_x + ic_y) + (c_x - ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{sum_plus_difference_is_twice_first_in_cc}\ (a \to c_x,\ b \to ic_y)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(0_{\mathbb{C}} + (c_x - ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(r)})\\
&= (0_{\mathbb{C}} + 0_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(q)})\\
&= 0_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\ (z \to 0_{\mathbb{C}})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 2_{\mathbb{C}}^{-1})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
ic_y
&= \bigl(2_{\mathbb{C}}(ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{twice_times_inverse_of_two_is_original_in_cc}\ (z \to ic_y)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((c_x + ic_y) - (c_x - ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{sum_minus_difference_is_twice_second_in_cc}\ (a \to c_x,\ b \to ic_y)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(0_{\mathbb{C}} - (c_x - ic_y)\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(r)})\\
&= (0_{\mathbb{C}} - 0_{\mathbb{C}})\,2_{\mathbb{C}}^{-1}
&&(\because\ \text{(q)})\\
&= \bigl(0_{\mathbb{C}} + (-0_{\mathbb{C}})\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&= \bigl((-0_{\mathbb{C}}) + 0_{\mathbb{C}}\bigr)\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の可換律}\bigr)\\
&= 0_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 0_{\mathbb{C}})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to 2_{\mathbb{C}}^{-1})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_y
&= 1_{\mathbb{C}}c_y
&&(\because\ \text{積の単位元を右辺から左辺へ})\\
&= \bigl((-i)\,i\bigr)c_y
&&\bigl(\because\ \blkref{negative_i_times_i_is_one_in_cc}\ \text{を右辺から左辺へ}\bigr)\\
&= (-i)(ic_y)
&&(\because\ \text{積の結合律})\\
&= (-i)\,0_{\mathbb{C}}
&&(\because\ \text{上の}\ ic_y = 0_{\mathbb{C}})\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to -i)\bigr)
\end{aligned}`),
      paragraph([
        "よって ",
        math(String.raw`\mathcal{B}`),
        " は線型独立である。以下",
      ]),
      displayMath(
        String.raw`e_1:=I,\quad e_2:=\sigma^x,\quad e_3:=\sigma^y,\quad e_4:=\sigma^z`,
      ),
      paragraph(["と番号を付ける。"]),
      paragraph([
        "Step 2: クロネッカー積の族の線型独立性。",
        math(String.raw`\mathcal{P} := \{1,2,3,4\}^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`N := 4^{M_{\mathrm{col}}}`),
        " とし、",
        math(String.raw`\pi : \{1,\dots,N\} \to \mathcal{P}`),
        " を全単射（",
        math(String.raw`\mathcal{P}`),
        " の元は各成分が 4 通りの ",
        math(String.raw`M_{\mathrm{col}}`),
        " 個組なので ",
        math(String.raw`\#\mathcal{P} = 4^{M_{\mathrm{col}}}`),
        " であり、存在する）として ",
        math(String.raw`\pi(q) = (\pi(q)_1,\dots,\pi(q)_{M_{\mathrm{col}}})`),
        " と書き、",
      ]),
      displayMath(
        String.raw`F_q := e_{\pi(q)_1}\boxtimes\cdots\boxtimes e_{\pi(q)_{M_{\mathrm{col}}}} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C}) \qquad (q \in \{1,\dots,N\})`,
      ),
      paragraph([
        "とおく（",
        math(String.raw`\boxtimes`),
        " は ",
        ref("def_kronecker"),
        " (2) のクロネッカー積）。",
        math(String.raw`c_1,c_2,c_3,c_4\in\mathbb{C}`),
        " が ",
        math(String.raw`\sum_{a=1}^{4} c_a e_a = O`),
        " を満たすとする。",
      ]),
      displayMath(String.raw`\begin{aligned}
((c_1I+c_2\sigma^x)+c_3\sigma^y)+c_4\sigma^z
&= ((c_1e_1+c_2e_2)+c_3e_3)+c_4e_4
&&(\because\ \text{Step 1 の}\ e_1,e_2,e_3,e_4\ \text{の定義を右辺から左辺へ 4 か所へ})\\
&= \Bigl(\Bigl(\sum_{a=1}^{1} c_ae_a+c_2e_2\Bigr)+c_3e_3\Bigr)+c_4e_4
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (X_j \to c_je_j)\ \text{の}\ r=1\ \text{の段を右辺から左辺へ}\bigr)\\
&= \Bigl(\sum_{a=1}^{2} c_ae_a+c_3e_3\Bigr)+c_4e_4
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (X_j \to c_je_j)\ \text{の}\ r+1=2\ \text{の段を右辺から左辺へ}\bigr)\\
&= \sum_{a=1}^{3} c_ae_a+c_4e_4
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (X_j \to c_je_j)\ \text{の}\ r+1=3\ \text{の段を右辺から左辺へ}\bigr)\\
&= \sum_{a=1}^{4} c_ae_a
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (X_j \to c_je_j)\ \text{の}\ r+1=4\ \text{の段を右辺から左辺へ}\bigr)\\
&= O
&&(\because\ \text{仮定})
\end{aligned}`),
      paragraph([
        "なので、Step 1 の線型独立性（",
        math(String.raw`c_0 \to c_1,\ c_x \to c_2,\ c_y \to c_3,\ c_z \to c_4`),
        "）より ",
        math(String.raw`c_1=c_2=c_3=c_4=0_{\mathbb{C}}`),
        " である。よって ",
        math(String.raw`e_1,e_2,e_3,e_4`),
        " は ",
        "線型独立な族のクロネッカー積の族は線型独立",
        " の仮定を満たし（",
        math(String.raw`M \to M_{\mathrm{col}},\ b_a \to e_a,\ \pi \to \text{この Step の}\ \pi`),
        "）、族 ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " 上線型独立である。すなわち ",
        math(String.raw`d_1,\dots,d_N\in\mathbb{C}`),
        " が ",
        math(String.raw`\sum_{q=1}^{N} d_q F_q = O`),
        " を満たすならば、すべての ",
        math(String.raw`q\in\{1,\dots,N\}`),
        " について ",
        math(String.raw`d_q = 0_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        "Step 3: ",
        math(String.raw`Z_m,Y_m`),
        " のクロネッカー積による表示。",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " を固定し、",
        math(String.raw`j\in\{1,\dots,m\}`),
        " について",
      ]),
      displayMath(
        String.raw`a_j^{(z)}:=\begin{cases}x & (j<m)\\ z & (j=m)\end{cases}
\qquad
a_j^{(y)}:=\begin{cases}x & (j<m)\\ y & (j=m)\end{cases}`,
      ),
      paragraph([
        "と置く（",
        math(String.raw`a_j^{(z)},a_j^{(y)}\in\{x,y,z\}`),
        "）。",
        ref("def_jordan_wigner_Z_matrices"),
        "・",
        ref("def_jordan_wigner_Y_matrices"),
        " の因子 ",
        math(String.raw`F_j^{(z)},F_j^{(y)}`),
        "（それぞれの定義で、",
        math(String.raw`m`),
        " をこの Step で固定した ",
        math(String.raw`m`),
        " として置いた記号である。Step 2 の族 ",
        math(String.raw`(F_q)_{q\in\{1,\dots,N\}}`),
        " とは別に定めた記号で、下付きの ",
        math(String.raw`j`),
        " はサイトの番号であって ",
        math(String.raw`F_q`),
        " の添字 ",
        math(String.raw`q`),
        " ではない。この証明では上付きの ",
        math(String.raw`(z)`),
        "・",
        math(String.raw`(y)`),
        " を必ず付けて書き分ける）について、",
        math(String.raw`j<m`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
F_j^{(z)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{の}\ F_j^{(z)}\ (j<m))\\
&= \sigma_j^{a_j^{(z)}}
&&(\because\ a_j^{(z)}\ \text{の定義}\ (j<m)\ \text{を右辺から左辺へ})
\end{aligned}
\qquad
\begin{aligned}
F_j^{(y)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{の}\ F_j^{(y)}\ (j<m))\\
&= \sigma_j^{a_j^{(y)}}
&&(\because\ a_j^{(y)}\ \text{の定義}\ (j<m)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([math(String.raw`j=m`), " のとき"]),
      displayMath(String.raw`\begin{aligned}
F_m^{(z)}
&= \sigma_m^z
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{の}\ F_m^{(z)})\\
&= \sigma_m^{a_m^{(z)}}
&&(\because\ a_m^{(z)}\ \text{の定義を右辺から左辺へ})
\end{aligned}
\qquad
\begin{aligned}
F_m^{(y)}
&= \sigma_m^y
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{の}\ F_m^{(y)})\\
&= \sigma_m^{a_m^{(y)}}
&&(\because\ a_m^{(y)}\ \text{の定義を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "である。これらを (k) と呼ぶ。このとき（",
        math(String.raw`m=1`),
        " のとき ",
        math(String.raw`\sigma^x`),
        " の因子は無く、",
        math(String.raw`m=M_{\mathrm{col}}`),
        " のとき ",
        math(String.raw`I`),
        " の因子は無い）",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_m
&= \prod_{j=1}^{m}F_j^{(z)}
&&(\because\ \blkref{def_jordan_wigner_Z_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(z)}}
&&(\because\ \text{(k) を}\ m\ \text{個の因子へ})\\
&= \sigma^{a_1^{(z)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(z)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r\to m,\ a_j\to a_j^{(z)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{\sigma^z}^{m\text{th}}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j^{(z)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \prod_{j=1}^{m}F_j^{(y)}
&&(\because\ \blkref{def_jordan_wigner_Y_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(y)}}
&&(\because\ \text{(k) を}\ m\ \text{個の因子へ})\\
&= \sigma^{a_1^{(y)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(y)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r\to m,\ a_j\to a_j^{(y)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{\sigma^y}^{m\text{th}}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j^{(y)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      paragraph([
        "Step 4: 対応する多重添字。Step 1 の番号付け ",
        math(String.raw`e_1=I,\ e_2=\sigma^x,\ e_3=\sigma^y,\ e_4=\sigma^z`),
        " のもとで、",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " について多重添字 ",
        math(String.raw`\zeta(m),\eta(m)\in\mathcal{P}`),
        " を",
      ]),
      displayMath(
        String.raw`\zeta(m)_k:=\begin{cases}2 & (k<m)\\ 4 & (k=m)\\ 1 & (k>m)\end{cases}
\qquad
\eta(m)_k:=\begin{cases}2 & (k<m)\\ 3 & (k=m)\\ 1 & (k>m)\end{cases}`,
      ),
      paragraph([
        "で定める（",
        math(String.raw`k\in\{1,\dots,M_{\mathrm{col}}\}`),
        "）。",
        math(String.raw`\pi^{-1}:\mathcal{P}\to\{1,\dots,N\}`),
        " を Step 2 の全単射 ",
        math(String.raw`\pi`),
        " の逆写像とし（",
        math(String.raw`\pi(\pi^{-1}(p)) = p`),
        "、",
        math(String.raw`p\in\mathcal{P}`),
        "）、",
      ]),
      displayMath(
        String.raw`q_Z(m) := \pi^{-1}(\zeta(m)),\qquad q_Y(m) := \pi^{-1}(\eta(m)) \qquad (m\in\{1,\dots,M_{\mathrm{col}}\})`,
      ),
      paragraph([
        "とおく。",
        math(String.raw`q_Z(m),q_Y(m)\in\{1,\dots,N\}`),
        " である。このとき",
      ]),
      displayMath(String.raw`\begin{aligned}
F_{q_Z(m)}
&= e_{\pi(q_Z(m))_1}\boxtimes\cdots\boxtimes e_{\pi(q_Z(m))_{M_{\mathrm{col}}}}
&&(\because\ F_q\ \text{の定義}\ (q \to q_Z(m)))\\
&= e_{\pi(\pi^{-1}(\zeta(m)))_1}\boxtimes\cdots\boxtimes e_{\pi(\pi^{-1}(\zeta(m)))_{M_{\mathrm{col}}}}
&&(\because\ q_Z(m)\ \text{の定義})\\
&= e_{\zeta(m)_1}\boxtimes\cdots\boxtimes e_{\zeta(m)_{M_{\mathrm{col}}}}
&&(\because\ \pi(\pi^{-1}(p)) = p\ (p \to \zeta(m)))\\
&= \overbrace{e_2\boxtimes\cdots\boxtimes e_2}^{m-1}\boxtimes\overbrace{e_4}^{m\text{th}}\boxtimes\overbrace{e_1\boxtimes\cdots\boxtimes e_1}^{M_{\mathrm{col}}-m}
&&(\because\ \zeta(m)\ \text{の定義を}\ M_{\mathrm{col}}\ \text{か所へ})\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^z}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \text{Step 1 の}\ e_1,e_2,e_3,e_4\ \text{の定義を}\ M_{\mathrm{col}}\ \text{か所へ})\\
&= Z_m
&&(\because\ \text{Step 3 の}\ Z_m\ \text{の表示を右辺から左辺へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
F_{q_Y(m)}
&= e_{\pi(q_Y(m))_1}\boxtimes\cdots\boxtimes e_{\pi(q_Y(m))_{M_{\mathrm{col}}}}
&&(\because\ F_q\ \text{の定義}\ (q \to q_Y(m)))\\
&= e_{\pi(\pi^{-1}(\eta(m)))_1}\boxtimes\cdots\boxtimes e_{\pi(\pi^{-1}(\eta(m)))_{M_{\mathrm{col}}}}
&&(\because\ q_Y(m)\ \text{の定義})\\
&= e_{\eta(m)_1}\boxtimes\cdots\boxtimes e_{\eta(m)_{M_{\mathrm{col}}}}
&&(\because\ \pi(\pi^{-1}(p)) = p\ (p \to \eta(m)))\\
&= \overbrace{e_2\boxtimes\cdots\boxtimes e_2}^{m-1}\boxtimes\overbrace{e_3}^{m\text{th}}\boxtimes\overbrace{e_1\boxtimes\cdots\boxtimes e_1}^{M_{\mathrm{col}}-m}
&&(\because\ \eta(m)\ \text{の定義を}\ M_{\mathrm{col}}\ \text{か所へ})\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^y}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \text{Step 1 の}\ e_1,e_2,e_3,e_4\ \text{の定義を}\ M_{\mathrm{col}}\ \text{か所へ})\\
&= Y_m
&&(\because\ \text{Step 3 の}\ Y_m\ \text{の表示を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "Step 5: これら ",
        math(String.raw`2M_{\mathrm{col}}`),
        " 個の多重添字は相異なる。",
        math(String.raw`m,m'\in\{1,\dots,M_{\mathrm{col}}\}`),
        " について次のように場合分けする。",
      ]),
      list([
        [
          math(String.raw`\zeta(m)`),
          " と ",
          math(String.raw`\zeta(m')`),
          "（",
          math(String.raw`m<m'`),
          "）: 第 ",
          math(String.raw`m`),
          " 成分は ",
          math(String.raw`\zeta(m)_m=4`),
          "、",
          math(String.raw`\zeta(m')_m=2`),
          "（",
          math(String.raw`m<m'`),
          " より）であり相異なる。",
        ],
        [
          math(String.raw`\eta(m)`),
          " と ",
          math(String.raw`\eta(m')`),
          "（",
          math(String.raw`m<m'`),
          "）: 第 ",
          math(String.raw`m`),
          " 成分は ",
          math(String.raw`\eta(m)_m=3`),
          "、",
          math(String.raw`\eta(m')_m=2`),
          " であり相異なる。",
        ],
        [
          math(String.raw`\zeta(m)`),
          " と ",
          math(String.raw`\eta(m')`),
          " で ",
          math(String.raw`m=m'`),
          " のとき: 第 ",
          math(String.raw`m`),
          " 成分は ",
          math(String.raw`4`),
          " と ",
          math(String.raw`3`),
          " で相異なる。",
        ],
        [
          math(String.raw`\zeta(m)`),
          " と ",
          math(String.raw`\eta(m')`),
          " で ",
          math(String.raw`m<m'`),
          " のとき: 第 ",
          math(String.raw`m`),
          " 成分は ",
          math(String.raw`4`),
          " と ",
          math(String.raw`2`),
          " で相異なる。",
        ],
        [
          math(String.raw`\zeta(m)`),
          " と ",
          math(String.raw`\eta(m')`),
          " で ",
          math(String.raw`m>m'`),
          " のとき: 第 ",
          math(String.raw`m'`),
          " 成分は ",
          math(String.raw`\zeta(m)_{m'}=2`),
          "（",
          math(String.raw`m'<m`),
          " より）と ",
          math(String.raw`\eta(m')_{m'}=3`),
          " で相異なる。",
        ],
      ]),
      paragraph([
        math(String.raw`\zeta(m)`),
        " と ",
        math(String.raw`\zeta(m')`),
        "、",
        math(String.raw`\eta(m)`),
        " と ",
        math(String.raw`\eta(m')`),
        " で ",
        math(String.raw`m>m'`),
        " の場合は、",
        math(String.raw`m`),
        " と ",
        math(String.raw`m'`),
        " の役割を入れ替えれば上の 1 つ目・2 つ目の場合になる。",
      ]),
      paragraph([
        "以上より ",
        math(String.raw`\zeta(1),\dots,\zeta(M_{\mathrm{col}}),\eta(1),\dots,\eta(M_{\mathrm{col}})`),
        " は相異なる ",
        math(String.raw`2M_{\mathrm{col}}`),
        " 個の多重添字である。",
        math(String.raw`\pi^{-1}`),
        " は単射である。実際 ",
        math(String.raw`p,p'\in\mathcal{P}`),
        " が ",
        math(String.raw`\pi^{-1}(p)=\pi^{-1}(p')`),
        " を満たすならば",
      ]),
      displayMath(String.raw`\begin{aligned}
p
&= \pi(\pi^{-1}(p))
&&(\because\ \pi(\pi^{-1}(p)) = p\ \text{を右辺から左辺へ})\\
&= \pi(\pi^{-1}(p'))
&&(\because\ \text{仮定}\ \pi^{-1}(p)=\pi^{-1}(p'))\\
&= p'
&&(\because\ \pi(\pi^{-1}(p)) = p\ (p \to p'))
\end{aligned}`),
      paragraph([
        "である。相異なる ",
        math(String.raw`2M_{\mathrm{col}}`),
        " 個の多重添字を単射 ",
        math(String.raw`\pi^{-1}`),
        " で送ったものなので、",
        math(String.raw`q_Z(1),\dots,q_Z(M_{\mathrm{col}}),q_Y(1),\dots,q_Y(M_{\mathrm{col}})\in\{1,\dots,N\}`),
        " は相異なる。",
      ]),
      paragraph([
        "Step 6: 結論。",
        math(String.raw`\alpha_1,\dots,\alpha_{M_{\mathrm{col}}},\beta_1,\dots,\beta_{M_{\mathrm{col}}}\in\mathbb{C}`),
        " が",
      ]),
      displayMath(
        String.raw`\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m Z_m+\sum_{m=1}^{M_{\mathrm{col}}}\beta_m Y_m=O`,
      ),
      paragraph([
        "を満たすとする。",
        math(String.raw`\delta_{qq'}\in\mathbb{C}`),
        "（",
        math(String.raw`q,q'\in\{1,\dots,N\}`),
        "）は ",
        ref("def_kronecker_delta"),
        "（",
        math(String.raw`n \to N`),
        "）のクロネッカーのデルタ、複素数の有限和は ",
        ref("def_finite_sum_of_complex_numbers"),
        "、行列の有限和は ",
        ref("def_finite_sum_of_matrices"),
        " による。係数の族を",
      ]),
      displayMath(
        String.raw`d_q := \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q\,q_Z(m)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q\,q_Y(m)} \in \mathbb{C} \qquad (q\in\{1,\dots,N\})`,
      ),
      paragraph([
        "とおく。この Step で引く行列の主張の行列の大きさ ",
        math(String.raw`m, n`),
        " はどれも ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " に取る（和の添字 ",
        math(String.raw`m`),
        " とは別の文字である）。まず準備として次の (t)・(u)・(v) を示す。",
        math(String.raw`m, m_0\in\{1,\dots,M_{\mathrm{col}}\}`),
        "、",
        math(String.raw`q\in\{1,\dots,N\}`),
        " とする。(t) ",
        math(String.raw`q\neq q_Z(m)`),
        " ならば ",
        math(String.raw`\alpha_m(\delta_{q\,q_Z(m)}F_q)=O`),
        "、",
        math(String.raw`q\neq q_Y(m)`),
        " ならば ",
        math(String.raw`\beta_m(\delta_{q\,q_Y(m)}F_q)=O`),
        "。",
      ]),
      displayMath(String.raw`\begin{aligned}
\alpha_m(\delta_{q\,q_Z(m)}F_q)
&= \alpha_m(0_{\mathbb{C}}F_q)
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q\neq q_Z(m))\bigr)\\
&= \alpha_m O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (A \to F_q)\bigr)\\
&= O
&&\bigl(\because\ \blkref{scalar_multiple_of_zero_matrix}\ (a \to \alpha_m)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\beta_m(\delta_{q\,q_Y(m)}F_q)
&= \beta_m(0_{\mathbb{C}}F_q)
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q\neq q_Y(m))\bigr)\\
&= \beta_m O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (A \to F_q)\bigr)\\
&= O
&&\bigl(\because\ \blkref{scalar_multiple_of_zero_matrix}\ (a \to \beta_m)\bigr)
\end{aligned}`),
      paragraph([
        "(u) ",
        math(String.raw`m\neq m_0`),
        " ならば ",
        math(String.raw`\alpha_m\delta_{q_Z(m_0)\,q_Z(m)}=0_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\beta_m\delta_{q_Y(m_0)\,q_Y(m)}=0_{\mathbb{C}}`),
        "。Step 5 より ",
        math(String.raw`q_Z(m_0)\neq q_Z(m)`),
        "、",
        math(String.raw`q_Y(m_0)\neq q_Y(m)`),
        " だからである。",
      ]),
      displayMath(String.raw`\begin{aligned}
\alpha_m\delta_{q_Z(m_0)\,q_Z(m)}
&= \alpha_m 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q_Z(m_0)\neq q_Z(m)\ \text{は Step 5 から})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \alpha_m)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&= \beta_m 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q_Y(m_0)\neq q_Y(m)\ \text{は Step 5 から})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \beta_m)\bigr)
\end{aligned}`),
      paragraph([
        "(v) すべての ",
        math(String.raw`m, m_0`),
        " について ",
        math(String.raw`\beta_m\delta_{q_Z(m_0)\,q_Y(m)}=0_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\alpha_m\delta_{q_Y(m_0)\,q_Z(m)}=0_{\mathbb{C}}`),
        "。Step 5 より ",
        math(String.raw`q_Z(m_0)\neq q_Y(m)`),
        "、",
        math(String.raw`q_Y(m_0)\neq q_Z(m)`),
        " だからである。",
      ]),
      displayMath(String.raw`\begin{aligned}
\beta_m\delta_{q_Z(m_0)\,q_Y(m)}
&= \beta_m 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q_Z(m_0)\neq q_Y(m)\ \text{は Step 5 から})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \beta_m)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\alpha_m\delta_{q_Y(m_0)\,q_Z(m)}
&= \alpha_m 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (q_Y(m_0)\neq q_Z(m)\ \text{は Step 5 から})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \alpha_m)\bigr)
\end{aligned}`),
      paragraph([
        "次に、",
        math(String.raw`(d_q)_{q}`),
        " を係数とする ",
        math(String.raw`(F_q)_{q}`),
        " の有限和が ",
        math(String.raw`O`),
        " であることを示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{q=1}^{N} d_qF_q
&= \sum_{q=1}^{N}\Bigl(\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q\,q_Z(m)}\Bigr) + \Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q\,q_Y(m)}\Bigr)\Bigr)F_q
&&(\because\ d_q\ \text{の定義を}\ N\ \text{か所へ})\\
&= \sum_{q=1}^{N}\Bigl(\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q\,q_Z(m)}\Bigr)F_q + \Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q\,q_Y(m)}\Bigr)F_q\Bigr)
&&\bigl(\because\ \text{〔scalar\_sum\_distributes\_over\_matrix〕}\ (a \to \textstyle\sum_{m}\alpha_m\delta_{q\,q_Z(m)},\ b \to \sum_{m}\beta_m\delta_{q\,q_Y(m)},\ A \to F_q)\ \text{を}\ N\ \text{か所へ}\bigr)\\
&= \sum_{q=1}^{N}\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\bigl((\alpha_m\delta_{q\,q_Z(m)})F_q\bigr) + \sum_{m=1}^{M_{\mathrm{col}}}\bigl((\beta_m\delta_{q\,q_Y(m)})F_q\bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (r \to M_{\mathrm{col}},\ c_j \to \alpha_j\delta_{q\,q_Z(j)}\ \text{または}\ \beta_j\delta_{q\,q_Y(j)},\ A \to F_q)\ \text{を右辺から左辺へ}\ 2N\ \text{か所へ}\bigr)\\
&= \sum_{q=1}^{N}\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m(\delta_{q\,q_Z(m)}F_q) + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m(\delta_{q\,q_Y(m)}F_q)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a \to \alpha_m\ \text{または}\ \beta_m,\ b \to \delta_{q\,q_Z(m)}\ \text{または}\ \delta_{q\,q_Y(m)},\ A \to F_q)\ \text{を右辺から左辺へ}\ 2NM_{\mathrm{col}}\ \text{か所へ}\bigr)\\
&= \sum_{q=1}^{N}\sum_{m=1}^{M_{\mathrm{col}}}\alpha_m(\delta_{q\,q_Z(m)}F_q) + \sum_{q=1}^{N}\sum_{m=1}^{M_{\mathrm{col}}}\beta_m(\delta_{q\,q_Y(m)}F_q)
&&\bigl(\because\ \text{〔finite\_sum\_of\_matrix\_sums〕}\ (r \to N,\ X_j \to \textstyle\sum_{m}\alpha_m(\delta_{j\,q_Z(m)}F_j),\ \text{主張の}\ Y_j \to \sum_{m}\beta_m(\delta_{j\,q_Y(m)}F_j))\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\sum_{q=1}^{N}\alpha_m(\delta_{q\,q_Z(m)}F_q) + \sum_{m=1}^{M_{\mathrm{col}}}\sum_{q=1}^{N}\beta_m(\delta_{q\,q_Y(m)}F_q)
&&\bigl(\because\ \blkref{finite_double_sum_of_matrices_interchange}\ (r \to N,\ s \to M_{\mathrm{col}},\ X_{a,b} \to \alpha_b(\delta_{a\,q_Z(b)}F_a)\ \text{または}\ \beta_b(\delta_{a\,q_Y(b)}F_a))\ \text{を}\ 2\ \text{か所へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m(\delta_{q_Z(m)\,q_Z(m)}F_{q_Z(m)}) + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m(\delta_{q_Y(m)\,q_Y(m)}F_{q_Y(m)})
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\ (r \to N,\ X_a \to \alpha_m(\delta_{a\,q_Z(m)}F_a),\ \text{主張の}\ q \to q_Z(m)\ \text{または}\ X_a \to \beta_m(\delta_{a\,q_Y(m)}F_a),\ \text{主張の}\ q \to q_Y(m))\ \text{を}\ 2M_{\mathrm{col}}\ \text{か所へ。(t)}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m(1_{\mathbb{C}}F_{q_Z(m)}) + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m(1_{\mathbb{C}}F_{q_Y(m)})
&&\bigl(\because\ \blkref{def_kronecker_delta}\ \text{を}\ 2M_{\mathrm{col}}\ \text{か所へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_mF_{q_Z(m)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_mF_{q_Y(m)}
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ (A \to F_{q_Z(m)}\ \text{または}\ F_{q_Y(m)})\ \text{を}\ 2M_{\mathrm{col}}\ \text{か所へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_mZ_m + \sum_{m=1}^{M_{\mathrm{col}}}\beta_mY_m
&&(\because\ \text{Step 4 の}\ F_{q_Z(m)} = Z_m,\ F_{q_Y(m)} = Y_m\ \text{を}\ 2M_{\mathrm{col}}\ \text{か所へ})\\
&= O
&&(\because\ \text{仮定})
\end{aligned}`),
      paragraph([
        "よって Step 2（その ",
        math(String.raw`d_1,\dots,d_N`),
        " をここで定めた ",
        math(String.raw`d_1,\dots,d_N`),
        " とする）より、すべての ",
        math(String.raw`q\in\{1,\dots,N\}`),
        " について ",
        math(String.raw`d_q=0_{\mathbb{C}}`),
        " である。",
        math(String.raw`m_0\in\{1,\dots,M_{\mathrm{col}}\}`),
        " を任意に取り、これを ",
        math(String.raw`q \to q_Z(m_0)`),
        " と ",
        math(String.raw`q \to q_Y(m_0)`),
        " で使う。",
        math(String.raw`M_{\mathrm{col}}\geq 1`),
        " なので ",
        math(String.raw`1\in\{1,\dots,M_{\mathrm{col}}\}`),
        " であり、下の鎖の (v) と ",
        ref("finite_sum_with_single_nonzero_term"),
        " は ",
        math(String.raw`m \to 1`),
        "・",
        math(String.raw`n \to 1`),
        " で使える。",
      ]),
      displayMath(String.raw`\begin{aligned}
\alpha_{m_0}
&= \alpha_{m_0}1_{\mathbb{C}}
&&(\because\ \text{積の単位元を右辺から左辺へ})\\
&= \alpha_{m_0}\delta_{q_Z(m_0)\,q_Z(m_0)}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Z(m_0)\,q_Z(m)}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{主張の}\ m \to M_{\mathrm{col}},\ z_j \to \alpha_j\delta_{q_Z(m_0)\,q_Z(j)},\ n \to m_0)\ \text{を右辺から左辺へ。(u)}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Z(m_0)\,q_Z(m)} + 0_{\mathbb{C}}
&&(\because\ \text{加法の単位元を右辺から左辺へ})\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Z(m_0)\,q_Z(m)} + \beta_1\delta_{q_Z(m_0)\,q_Y(1)}
&&(\because\ \text{(v)}\ (m \to 1)\ \text{を右辺から左辺へ})\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Z(m_0)\,q_Z(m)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Z(m_0)\,q_Y(m)}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{主張の}\ m \to M_{\mathrm{col}},\ z_j \to \beta_j\delta_{q_Z(m_0)\,q_Y(j)},\ n \to 1)\ \text{を右辺から左辺へ。(v)}\bigr)\\
&= d_{q_Z(m_0)}
&&(\because\ d_q\ \text{の定義}\ (q \to q_Z(m_0)))\\
&= 0_{\mathbb{C}}
&&(\because\ \text{上の}\ d_q = 0_{\mathbb{C}}\ (q \to q_Z(m_0)))
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\beta_{m_0}
&= \beta_{m_0}1_{\mathbb{C}}
&&(\because\ \text{積の単位元を右辺から左辺へ})\\
&= \beta_{m_0}\delta_{q_Y(m_0)\,q_Y(m_0)}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{主張の}\ m \to M_{\mathrm{col}},\ z_j \to \beta_j\delta_{q_Y(m_0)\,q_Y(j)},\ n \to m_0)\ \text{を右辺から左辺へ。(u)}\bigr)\\
&= 0_{\mathbb{C}} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ \bigl(z \to \textstyle\sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}\bigr)\ \text{を右辺から左辺へ}\bigr)\\
&= \alpha_1\delta_{q_Y(m_0)\,q_Z(1)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&&(\because\ \text{(v)}\ (m \to 1)\ \text{を右辺から左辺へ})\\
&= \sum_{m=1}^{M_{\mathrm{col}}}\alpha_m\delta_{q_Y(m_0)\,q_Z(m)} + \sum_{m=1}^{M_{\mathrm{col}}}\beta_m\delta_{q_Y(m_0)\,q_Y(m)}
&&\bigl(\because\ \blkref{finite_sum_with_single_nonzero_term}\ (\text{主張の}\ m \to M_{\mathrm{col}},\ z_j \to \alpha_j\delta_{q_Y(m_0)\,q_Z(j)},\ n \to 1)\ \text{を右辺から左辺へ。(v)}\bigr)\\
&= d_{q_Y(m_0)}
&&(\because\ d_q\ \text{の定義}\ (q \to q_Y(m_0)))\\
&= 0_{\mathbb{C}}
&&(\because\ \text{上の}\ d_q = 0_{\mathbb{C}}\ (q \to q_Y(m_0)))
\end{aligned}`),
      paragraph([
        math(String.raw`m_0\in\{1,\dots,M_{\mathrm{col}}\}`),
        " は任意だったので ",
      ]),
      displayMath(
        String.raw`\alpha_1=\cdots=\alpha_{M_{\mathrm{col}}}=\beta_1=\cdots=\beta_{M_{\mathrm{col}}}=0_{\mathbb{C}}`,
      ),
      paragraph([
        "すなわち ",
        math(String.raw`Z_1,\dots,Z_{M_{\mathrm{col}}},Y_1,\dots,Y_{M_{\mathrm{col}}}`),
        " は線型独立である。",
      ]),
    ],
  },
  {
    id: "note_evenEigen_005_claim_check_joint_eigenspace_direct_sum_unused_by_chapter_goals",
    targets: ["check_joint_eigenspace_decomposition"],
    title: { tex: String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}} = \bigoplus_{\epsilon} \mathrm{im}\,\check{Q}_\epsilon` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_eigenvalues_of_V_plus.ts の主張ブロック evenEigen_005_claim_check_joint_eigenspace_decomposition（labels: check_joint_eigenspace_decomposition）の statement の (5) と、証明の Step 5 を退避した。",
        "記号 ",
        math(String.raw`\check{Q}_\epsilon`),
        " と、下の Step 1・Step 2 は、本文の ",
        ref("check_joint_eigenspace_decomposition"),
        " の定義と証明の Step を指す。）",
      ]),
      list([
        [
          math(String.raw`\text{(5)}\quad \mathbb{C}^{2^{M_{\mathrm{col}}}}
= \bigoplus_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{im}\,\check{Q}_\epsilon`),
        ],
      ]),
      paragraph([
        "すなわち ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 個の ",
        math(String.raw`1`),
        " 次元部分空間の直和に分解される。",
      ]),
      paragraph([
        "Step 5（(5) の証明）。本 Step では、数ベクトル ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " を ",
        ref("mat_mult"),
        " のとおり ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列として扱う。",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " で添字付けられた数ベクトルの和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}}`),
        "）により、零ベクトルは零行列 ",
        math(String.raw`O_{2^{M_{\mathrm{col}}},1}`),
        "（",
        ref("def_zero_matrix"),
        "）である。任意の ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x
&= Ix
  \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to x)\ \text{を右辺から左辺へ}\right) \\
&= \left(\sum_\epsilon \check{Q}_\epsilon\right)x
  \quad (\because \text{Step 2 で示した (2) を右辺から左辺へ}) \\
&= \sum_\epsilon \check{Q}_\epsilon x
  \quad \left(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ r \to M_{\mathrm{col}},\ X_\epsilon \to \check{Q}_\epsilon,\ C \to x)\right)
\end{aligned}`,
      ),
      paragraph([
        "である。各 ", math(String.raw`\epsilon`), " について ",
        math(String.raw`\check{Q}_\epsilon x \in \mathrm{im}\,\check{Q}_\epsilon`),
        " である（",
        math(String.raw`\mathrm{im}\,Q := \{Qx \mid x \in \mathbb{C}^n\}`),
        " は ",
        ref("trace_of_idempotent"),
        " の定義。",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ Q \to \check{Q}_\epsilon`),
        "）。よって任意の ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は、各 ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の元を一つずつ取った和として書ける。",
      ]),
      paragraph([
        "直和であることを見るために、各 ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`y_\epsilon \in \mathrm{im}\,\check{Q}_\epsilon`),
        " を取り、",
        math(String.raw`\sum_\epsilon y_\epsilon = O_{2^{M_{\mathrm{col}}},1}`),
        " とする。",
        ref("trace_of_idempotent"),
        " の ",
        math(String.raw`\mathrm{im}`),
        " の定義により、各 ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`y_\epsilon = \check{Q}_\epsilon x_\epsilon`),
        " を満たす ",
        math(String.raw`x_\epsilon \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " を取る。任意の ", math(String.raw`\epsilon'`), " を固定する。",
        math(String.raw`\epsilon\ne\epsilon'`), " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{\epsilon'}y_\epsilon
&= \check{Q}_{\epsilon'}\left(\check{Q}_\epsilon x_\epsilon\right)
  \quad (\because x_\epsilon\ \text{の取り方}) \\
&= \left(\check{Q}_{\epsilon'}\check{Q}_\epsilon\right)x_\epsilon
  \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \check{Q}_{\epsilon'},\ B \to \check{Q}_\epsilon,\ C \to x_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= O_{2^{M_{\mathrm{col}}},2^{M_{\mathrm{col}}}}\,x_\epsilon
  \quad (\because \text{Step 1 で示した (1) の}\ \check{Q}_\epsilon\check{Q}_{\epsilon'} = 0\ (\epsilon \to \epsilon',\ \epsilon' \to \epsilon)) \\
&= O_{2^{M_{\mathrm{col}}},1}
  \quad \left(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ B \to x_\epsilon)\right)
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{\epsilon'}y_{\epsilon'}
&= \check{Q}_{\epsilon'}\left(\check{Q}_{\epsilon'}x_{\epsilon'}\right)
  \quad (\because x_{\epsilon'}\ \text{の取り方}) \\
&= \left(\check{Q}_{\epsilon'}\check{Q}_{\epsilon'}\right)x_{\epsilon'}
  \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A,B \to \check{Q}_{\epsilon'},\ C \to x_{\epsilon'})\ \text{を右辺から左辺へ}\right) \\
&= \check{Q}_{\epsilon'}x_{\epsilon'}
  \quad (\because \text{Step 1 の}\ \epsilon = \epsilon'\ \text{の鎖で示した}\ \check{Q}_\epsilon\check{Q}_\epsilon = \check{Q}_\epsilon\ (\epsilon \to \epsilon')) \\
&= y_{\epsilon'}
  \quad (\because x_{\epsilon'}\ \text{の取り方})
\end{aligned}`,
      ),
      paragraph(["である。したがって"]),
      displayMath(
        String.raw`\begin{aligned}
y_{\epsilon'}
&= \check{Q}_{\epsilon'}y_{\epsilon'}
  \quad (\because \check{Q}_{\epsilon'}y_{\epsilon'}\ \text{の鎖を右辺から左辺へ}) \\
&= \sum_\epsilon \check{Q}_{\epsilon'}y_\epsilon
  \quad \left(\because\ \blkref{sum_over_binary_words_with_one_nonzero_term}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}},\ B_\epsilon \to \check{Q}_{\epsilon'}y_\epsilon)\ \text{を右辺から左辺へ。前提}\ \check{Q}_{\epsilon'}y_\epsilon = O_{2^{M_{\mathrm{col}}},1}\ (\epsilon \neq \epsilon')\ \text{は}\ \epsilon \neq \epsilon'\ \text{の}\ \check{Q}_{\epsilon'}y_\epsilon\ \text{の鎖}\right) \\
&= \check{Q}_{\epsilon'}\left(\sum_\epsilon y_\epsilon\right)
  \quad \left(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ r \to M_{\mathrm{col}},\ C \to \check{Q}_{\epsilon'},\ X_\epsilon \to y_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \check{Q}_{\epsilon'}\,O_{2^{M_{\mathrm{col}}},1}
  \quad (\because \textstyle\sum_\epsilon y_\epsilon = O_{2^{M_{\mathrm{col}}},1}) \\
&= O_{2^{M_{\mathrm{col}}},1}
  \quad \left(\because\ \blkref{zero_matrix_is_right_zero_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ A \to \check{Q}_{\epsilon'})\right)
\end{aligned}`,
      ),
      paragraph([
        "が各 ",
        math(String.raw`\epsilon'`),
        " について成り立ち、直和である。",
      ]),
      paragraph([
        "（次元の整合：",
        math(String.raw`\left|\{0,1\}^{\check{\mathcal{M}}}\right| = 2^{M_{\mathrm{col}}}`),
        " 個の空間がそれぞれ ",
        math(String.raw`1`),
        " 次元で、合計 ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " となり ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " の次元に一致する。）",
      ]),
    ],
  },
  {
    id: "note_evenEigen_006_claim_check_Vprime_is_diagonalizable_unused_by_chapter_goals",
    targets: ["eigenvalues_of_check_Vprime"],
    title: { tex: String.raw`\check{V}' \text{ は対角化可能で、固有値はすべて正の実数}` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_eigenvalues_of_V_plus.ts の主張ブロック evenEigen_006_claim_eigenvalues_of_check_Vprime（labels: eigenvalues_of_check_Vprime）の statement の後半と、証明の最後の 2 段落を退避した。",
        "記号 ",
        math(String.raw`\check{g}(\epsilon)`),
        " は本文の ",
        ref("eigenvalues_of_check_Vprime"),
        " の定義を指し、下の (5) は同じファイルのノート「",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}} = \bigoplus_{\epsilon} \mathrm{im}\,\check{Q}_\epsilon`),
        "」へ退避した (5) を指す。証明の「上の等式」は本文の同じ主張の証明の Step 4 の鎖を指す。）",
      ]),
      paragraph([
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の 0 でない各元は ",
        math(String.raw`\check{V}'`),
        " の固有値 ",
        math(String.raw`\exp(\check{g}(\epsilon))`),
        " の固有ベクトルであり（",
        ref("eigenvalues_of_check_Vprime"),
        "）、",
        ref("check_joint_eigenspace_decomposition"),
        " (5) より ",
        math(String.raw`\check{V}'`),
        " は対角化可能で、その固有値は重複度を込めて",
      ]),
      displayMath(
        String.raw`\left\{\,\exp(\check{g}(\epsilon)) \ \middle|\
\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\,\right\}
\qquad (\text{各 } \epsilon \text{ が重複度 } 1 \text{ を与え、総個数 } 2^{M_{\mathrm{col}}})`,
      ),
      paragraph([
        "で尽くされる。とくに ",
        math(String.raw`\check{V}'`),
        " の固有値はすべて正の実数である。",
      ]),
      paragraph([
        "**「固有値がすべて相異なる」ことは主張しない。** ",
        ref("periodicity_of_check_fermi"),
        " (3) より ",
        math(String.raw`\gamma(\tilde\theta_{M_{\mathrm{col}}+1-\mu}) = \gamma(\tilde\theta_\mu)`),
        " なので、",
        math(String.raw`\epsilon`),
        " の成分を ",
        math(String.raw`\mu \leftrightarrow M_{\mathrm{col}}+1-\mu`),
        " で入れ替えても ",
        math(String.raw`\check{g}(\epsilon)`),
        " は変わらない。したがって相異なる ",
        math(String.raw`\epsilon`),
        " が同じ固有値を与えることは実際に起こる。",
        "**単純性を主張するのは最大固有値だけである**（",
        ref("max_eigenvalue_of_V_plus_simple"),
        "）。",
      ]),
      paragraph([
        ref("check_joint_eigenspace_decomposition"),
        " (5) より ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " たちの直和だから、各 ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の基底（",
        ref("check_joint_eigenspace_decomposition"),
        " (4) より 1 次元なので 1 本。0 でないので上の等式から固有ベクトルである）を合わせると ",
        math(String.raw`\check{V}'`),
        " の固有ベクトルからなる ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " の基底が得られる。したがって ",
        math(String.raw`\check{V}'`),
        " は対角化可能で、固有値は ",
        math(String.raw`\exp(\check{g}(\epsilon))`),
        " が各 ",
        math(String.raw`\epsilon`),
        " について 1 つずつ現れるもので尽くされる（総個数 ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        "）。",
      ]),
      paragraph([
        math(String.raw`\check{g}(\epsilon) \in \mathbb{R}`),
        "（主張の ",
        math(String.raw`\check{g}`),
        " の定義）なので、",
      ]),
      displayMath(
        String.raw`\exp(\check{g}(\epsilon)) > 0
   \quad \left(\because\ \blkref{real_exp_positive}\ (x \to \check{g}(\epsilon))\right)`,
      ),
      paragraph(["である。"]),
    ],
  },
  {
    id: "note_evenEigen_010_theorem_V_plus_is_diagonalizable_with_positive_eigenvalues_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus"],
    title: { tex: String.raw`V^{(+)} \text{ は対角化可能で、固有値はどれも正の実数 }\check\Lambda_\epsilon` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_eigenvalues_of_V_plus.ts の定理ブロック evenEigen_010_theorem_eigenvalues_of_V_plus（labels: eigenvalues_of_V_plus）の (1) の「対角化可能」と (2) の前半、証明の「対角化可能性と本数」「(2) 正値性」の段落を退避した。記号 ",
        math(String.raw`\check\Lambda_\epsilon`),
        "、",
        math(String.raw`a`),
        "、「(1) の第一の鎖」と「(1) より」（固有値はどれもある ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " に等しいこと）は本文の ",
        ref("eigenvalues_of_V_plus"),
        " の主張と証明を指し、下の (5) は同じファイルのノート「",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}} = \bigoplus_{\epsilon} \mathrm{im}\,\check{Q}_\epsilon`),
        "」へ退避した (5) を指す。）",
      ]),
      paragraph([
        "（もとの (1) の後半）",
          math(String.raw`V^{(+)}`),
          " は対角化可能である：各 ",
          math(String.raw`\epsilon`),
          " について ",
          math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
          " の 0 でない元を 1 本ずつ取った ",
          math(String.raw`2^{M_{\mathrm{col}}}`),
          " 本のベクトルは、",
          math(String.raw`V^{(+)}`),
          " の固有ベクトル（",
          ref("def_eigenvector"),
          "。",
          math(String.raw`\epsilon`),
          " の 1 本は ",
          math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
          " に属する）からなる ",
          math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
          " の基底である。",
      ]),
      paragraph([
          "（もとの (2) の前半）各 ",
          math(String.raw`\epsilon`),
          " について ",
          math(String.raw`\check\Lambda_\epsilon > 0`),
          " である。したがって ",
          math(String.raw`V^{(+)}`),
          " の固有値はどれも、正の実数 ",
          math(String.raw`\check\Lambda_\epsilon`),
          " を ",
          ref("inclusion_rr_to_cc"),
          " で ",
          math(String.raw`\mathbb{C}`),
          " へ移した ",
          math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
          " である。",
      ]),
      paragraph([
        "対角化可能性と本数。数ベクトル ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は ",
        ref("mat_mult"),
        " のとおり ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列として扱う。",
        math(String.raw`y \in \mathrm{im}\,\check{Q}_\epsilon`),
        "（",
        math(String.raw`\mathrm{im}`),
        " は ",
        ref("trace_of_idempotent"),
        " の定義。",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ Q \to \check{Q}_\epsilon`),
        "）なら ",
        math(String.raw`y = \check{Q}_\epsilon x`),
        " と書けて",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon y
&= \check{Q}_\epsilon\left(\check{Q}_\epsilon x\right)
   \quad (\because y = \check{Q}_\epsilon x \text{ と書いた}) \\
&= \left(\check{Q}_\epsilon\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \check{Q}_\epsilon,\ B \to \check{Q}_\epsilon,\ C \to x)\ \text{を右辺から左辺へ}\right) \\
&= \left(\left(I\check{Q}_\epsilon\right)\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \check{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \left(\left(\check{Q}_\epsilon^0\check{Q}_\epsilon\right)\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\ (A \to \check{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \left(\check{Q}_\epsilon^1\check{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 0,\ A \to \check{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \check{Q}_\epsilon^2 x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 1,\ A \to \check{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \check{Q}_\epsilon x
   \quad \left(\because\ \blkref{check_joint_eigenspace_decomposition}\ (1)\ \text{の}\ \check{Q}_\epsilon^2 = \check{Q}_\epsilon\right) \\
&= y
   \quad (\because y = \check{Q}_\epsilon x \text{ と書いた})
\end{aligned}`,
      ),
      paragraph(["である。だから"]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)} y
&= V^{(+)}\left(\check{Q}_\epsilon y\right)
   \quad (\because \text{上の等式 }\check{Q}_\epsilon y = y\ \text{を右辺から左辺へ}) \\
&= \left(V^{(+)}\check{Q}_\epsilon\right)y
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to V^{(+)},\ B \to \check{Q}_\epsilon,\ C \to y)\ \text{を右辺から左辺へ}\right) \\
&= \left((\check\Lambda_\epsilon)_{\mathbb{C}}\check{Q}_\epsilon\right)y
   \quad (\because \text{(1) の第一の鎖}) \\
&= (\check\Lambda_\epsilon)_{\mathbb{C}}\left(\check{Q}_\epsilon y\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to (\check\Lambda_\epsilon)_{\mathbb{C}},\ A \to \check{Q}_\epsilon,\ B \to y)\right) \\
&= (\check\Lambda_\epsilon)_{\mathbb{C}}y
   \quad (\because \text{上の等式 }\check{Q}_\epsilon y = y)
\end{aligned}`,
      ),
      paragraph([
        ref("check_joint_eigenspace_decomposition"),
        " (5) より ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " は ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " たちの直和である。各 ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の 0 でない元 ",
        math(String.raw`q_\epsilon`),
        " を任意に取ると、",
        ref("check_joint_eigenspace_decomposition"),
        " (4) より ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " は 1 次元なので ",
        math(String.raw`q_\epsilon`),
        " 1 本が ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " の基底であり、",
        math(String.raw`q_\epsilon`),
        " は上の等式（",
        math(String.raw`y \to q_\epsilon`),
        "）から ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " に属する固有ベクトル（",
        ref("def_eigenvector"),
        "）である。直和なので、これらを合わせた ",
        math(String.raw`\{q_\epsilon\}_\epsilon`),
        " は ",
        math(String.raw`V^{(+)}`),
        " の固有ベクトルからなる ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " の基底である。本数は ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " の個数 ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " である。これが主張の基底である。",
      ]),
      paragraph([
        "(2) 正値性。",
        math(String.raw`\epsilon`),
        " を任意に取る。(1) の ",
        math(String.raw`a`),
        " の置き方より ",
        math(String.raw`a > 0`),
        "（所属は ",
        ref("def_second_transfer_matrix_prefactor"),
        "）である。",
        math(String.raw`\check{g}(\epsilon) \in \mathbb{R}`),
        "（",
        ref("eigenvalues_of_check_Vprime"),
        " の ",
        math(String.raw`\check{g}`),
        " の定義）なので、",
        ref("real_exp_positive"),
        "（",
        math(String.raw`x \to \check{g}(\epsilon)`),
        "）より ",
        math(String.raw`\exp(\check{g}(\epsilon)) > 0`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_\epsilon
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \check\Lambda_\epsilon\ \text{の定義}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{の}\ s_2 = \sinh 2K_2\ \text{を右辺から左辺へ}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp(\check{g}(\epsilon))
   &&(\because\ \blkref{eigenvalues_of_check_Vprime}\ \text{の}\ \check{g}(\epsilon)\ \text{の定義を右辺から左辺へ}) \\
&= a\exp(\check{g}(\epsilon))
   &&(\because\ a\ \text{の置き方を右辺から左辺へ}) \\
&> 0
   &&(\because\ \mathbb{R}\ \text{で}\ u > 0,\ v > 0\ \text{なら}\ uv > 0\ \bigl(u \to a,\ v \to \exp(\check{g}(\epsilon))\bigr)\ \text{に前置きの 2 つの不等号を当てる})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\epsilon`),
        " は任意だったので、全ての ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`\check\Lambda_\epsilon > 0`),
        " である。(1) より ",
        math(String.raw`V^{(+)}`),
        " の固有値はどれもある ",
        math(String.raw`\epsilon`),
        " の ",
        math(String.raw`(\check\Lambda_\epsilon)_{\mathbb{C}}`),
        " に等しいので、正の実数 ",
        math(String.raw`\check\Lambda_\epsilon`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " で ",
        math(String.raw`\mathbb{C}`),
        " へ移した元である。",
      ]),
    ],
  },
  {
    id: "note_evenfermi_002_claim_index_periodicity_unused_by_chapter_goals",
    targets: ["periodicity_of_check_fermi"],
    title: { tex: String.raw`\gamma_1,\gamma_2 \text{ の添字の周期性}` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと本文の periodicity_of_check_fermi の (2)。本文では (3) の共役添字だけを後続が引用する。",
        "以下は添字の周期性とその証明である。準備の第二と (1) は本文の同じブロックを参照する。）",
      ]),
      list([
        [
          "**添字の ",
          math(String.raw`M_{\mathrm{col}}`),
          " 周期性**（",
          math(String.raw`\mu, k \in \mathbb{Z}`),
          "）：",
          math(String.raw`\tilde\theta_{\mu+kM_{\mathrm{col}}} = \tilde\theta_\mu + 2\pi k_{\mathbb R}`),
          "、したがって ",
          math(String.raw`\gamma_1(\tilde\theta_{\mu+kM_{\mathrm{col}}}) = \gamma_1(\tilde\theta_\mu)`),
          "、",
          math(String.raw`\gamma_2(\pm\tilde\theta_{\mu+kM_{\mathrm{col}}}) = \gamma_2(\pm\tilde\theta_\mu)`),
          "（複号同順）。",
        ],
      ]),
      paragraph([
        "**添字の周期性は ",
        math(String.raw`\mu \in \mathbb{Z}`),
        " で量化する。** ",
        math(String.raw`\check{\mathcal{M}}`),
        " の外の添字を扱う主張には、この周期性のほかに ",
        "〔half_integer_checkZ_periodicity〕",
        " と ",
        "〔half_integer_checkY_periodicity〕",
        " がある。この周期性は ",
        math(String.raw`\gamma_1, \gamma_2`),
        " が ",
        math(String.raw`\theta \in \mathbb{R}`),
        " の関数（",
        ref("def_gamma1_gamma2_of_theta"),
        "）であることによって意味をもつ主張であり、",
        math(String.raw`\check{P}_\mu`),
        " や ",
        math(String.raw`\check\psi_\mu`),
        "（これらは ",
        math(String.raw`\check{\mathcal{M}}`),
        " 上でしか定義していない）には言及していない。",
      ]),
      paragraph([
        "添字の周期性: ",
        math(String.raw`\mu, k \in \mathbb{Z}`),
        " とする。",
        math(String.raw`\mu + kM_{\mathrm{col}} \in \mathbb{Z}`),
        " なので ",
        math(String.raw`\tilde\theta`),
        " の定義をこの添字に適用できる。",
      ]),
      displayMath(String.raw`\begin{aligned}
\tilde\theta_{\mu+kM_{\mathrm{col}}}
&= \frac{2\pi\left((\mu+kM_{\mathrm{col}})_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \tilde\theta\ \text{の定義を}\ \mu+kM_{\mathrm{col}}\ \text{で。}\blkref{def_theta_tilde})\\
&= \frac{2\pi\left(\left(\mu_{\mathbb R}+(kM_{\mathrm{col}})_{\mathbb R}\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum}\ (a \to \mu,\ b \to kM_{\mathrm{col}})\bigr)\\
&= \frac{2\pi\left(\left(\mu_{\mathbb R}+k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_product}\ (a \to k,\ b \to M_{\mathrm{col}})\bigr)\\
&= \frac{2\pi\left(\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R}\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律}\ p + q = q + p\ (p \to \mu_{\mathbb R},\ q \to k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R})\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \frac{2\pi\left(\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R}\right)+\left(-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R},\ z \to \tfrac12)\bigr)\\
&= \frac{2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\left(\mu_{\mathbb R}+\left(-\tfrac12\right)\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb{R}\ \text{の加法の結合律}\ (p + q) + s = p + (q + s)\ (p \to k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R},\ q \to \mu_{\mathbb R},\ s \to -\tfrac12)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \frac{2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}+\left(\mu_{\mathbb R}-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \mu_{\mathbb R},\ z \to \tfrac12)\ \text{を右辺から左辺へ}\bigr)\\
&= \frac{2\pi\left(\left(\mu_{\mathbb R}-\tfrac12\right)+k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律}\ p + q = q + p\ (p \to k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R},\ q \to \mu_{\mathbb R}-\tfrac12)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)+2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \mathbb{R}\ \text{の分配法則})\\
&= \Bigl(2\pi\left(\mu_{\mathbb R}-\tfrac12\right)+2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\bigr)\\
&= \Bigl(2\pi\left(\mu_{\mathbb R}-\tfrac12\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}+\Bigl(2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&(\because\ \mathbb{R}\ \text{の右からの分配律})\\
&= \frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}+\Bigl(2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{を右辺から左辺へ}\bigr)\\
&= \tilde\theta_\mu+\Bigl(2\pi\left(k_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\right)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&(\because\ \tilde\theta_\mu\ \text{の定義。}\blkref{def_theta_tilde})\\
&= \tilde\theta_\mu+\Bigl(\left(2\pi k_{\mathbb R}\right)(M_{\mathrm{col}})_{\mathbb R}\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&(\because\ \mathbb{R}\ \text{の乗法の結合律を右辺から左辺へ})\\
&= \tilde\theta_\mu+\left(2\pi k_{\mathbb R}\right)\Bigl((M_{\mathrm{col}})_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}^{-1}\Bigr)
&&(\because\ \mathbb{R}\ \text{の乗法の結合律})\\
&= \tilde\theta_\mu+\left(2\pi k_{\mathbb R}\right)1_{\mathbb R}
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{の乗法の逆元}\ ((M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R})\bigr)\\
&= \tilde\theta_\mu+2\pi k_{\mathbb R}
&&(\because\ \mathbb{R}\ \text{の乗法の単位元})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\tilde\theta_{\mu+kM_{\mathrm{col}}}
&= -\left(\tilde\theta_\mu+2\pi k_{\mathbb R}\right)
&&(\because\ \text{上の鎖})\\
&= \left(-\tilde\theta_\mu\right)+\left(-\left(2\pi k_{\mathbb R}\right)\right)
&&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ (x \to \tilde\theta_\mu,\ y \to 2\pi k_{\mathbb R})\bigr)\\
&= \left(-\tilde\theta_\mu\right)+2\pi\left(-k_{\mathbb R}\right)
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to 2\pi,\ t \to k_{\mathbb R})\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-\tilde\theta_\mu\right)+2\pi(-k)_{\mathbb R}
&&(\because\ \text{準備の第二})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma_1(\tilde\theta_{\mu+kM_{\mathrm{col}}})
&= \gamma_1(\tilde\theta_\mu+2\pi k_{\mathbb R})
&&(\because\ \text{上の第一の鎖})\\
&= \gamma_1(\tilde\theta_\mu)
&&(\because\ \text{本文の周期性 (1) を}\ \theta = \tilde\theta_\mu\ \text{で}),\\[4pt]
\gamma_2(\tilde\theta_{\mu+kM_{\mathrm{col}}})
&= \gamma_2(\tilde\theta_\mu+2\pi k_{\mathbb R})
&&(\because\ \text{上の第一の鎖})\\
&= \gamma_2(\tilde\theta_\mu)
&&(\because\ \text{本文の周期性 (1) を}\ \theta = \tilde\theta_\mu\ \text{で}),\\[4pt]
\gamma_2(-\tilde\theta_{\mu+kM_{\mathrm{col}}})
&= \gamma_2\bigl(\left(-\tilde\theta_\mu\right)+2\pi(-k)_{\mathbb R}\bigr)
&&(\because\ \text{上の第二の鎖})\\
&= \gamma_2(-\tilde\theta_\mu)
&&(\because\ \text{本文の周期性 (1) を}\ \theta = -\tilde\theta_\mu,\ -k \in \mathbb{Z}\ \text{で})
\end{aligned}`),
    ],
  },
  {
    id: "note_evenfermi_002_claim_check_P_conjugate_index_unused_by_chapter_goals",
    targets: ["periodicity_of_check_fermi"],
    title: { tex: String.raw`\check{P}_{M_{\mathrm{col}}+1-\mu}` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_diagonalization_and_exponential_form.ts の主張ブロック evenfermi_002_claim_periodicity（labels: periodicity_of_check_fermi）の statement の (3) のうち ",
        math(String.raw`\check{P}_{M_{\mathrm{col}}+1-\mu}`),
        " の式と、その分母が ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属することを述べた部分と、証明の最後の段落を退避した。",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "、",
        math(String.raw`\nu := M_{\mathrm{col}}+1-\mu`),
        " とし、記号は本文の ",
        ref("periodicity_of_check_fermi"),
        " と ",
        ref("diagonalization_check_P_D"),
        " のものである。）",
      ]),
      paragraph([
        ref("diagonalization_check_P_D"),
        " の ",
        math(String.raw`\check{P}`),
        " について",
      ]),
      displayMath(
        String.raw`\check{P}_{M_{\mathrm{col}}+1-\mu}
= \begin{pmatrix}
\dfrac{-\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)}
& \dfrac{+\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}`,
      ),
      paragraph([
        "（",
        math(String.raw`\check{P}_\mu`),
        " の式の ",
        math(String.raw`\gamma_2(\tilde\theta_\mu)`),
        " と ",
        math(String.raw`\gamma_2(-\tilde\theta_\mu)`),
        " を入れ替えたもの）。右辺の成分の分数は ",
        ref("def_complex_quotient"),
        " の商 ",
        math(String.raw`z/w = z\,w^{-1}`),
        " である。分母の ",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)`),
        "・",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}`),
        " は、",
        ref("diagonalization_check_P_D"),
        " の分母の読みのとおり ",
        math(String.raw`\bigl(2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}\bigr)\,\gamma_2(\tilde\theta_\mu)`),
        "・",
        math(String.raw`2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}`),
        "、分子の ",
        math(String.raw`-\left|\gamma_2(-\tilde\theta_\mu)\right|`),
        "・",
        math(String.raw`+\left|\gamma_2(-\tilde\theta_\mu)\right|`),
        "・",
        math(String.raw`1`),
        " は ",
        math(String.raw`-\left(\left|\gamma_2(-\tilde\theta_\mu)\right|_{\mathbb{C}}\right)`),
        "（",
        ref("multiply_by_minus_one"),
        "）・",
        math(String.raw`\left|\gamma_2(-\tilde\theta_\mu)\right|_{\mathbb{C}}`),
        "・",
        math(String.raw`1_{\mathbb{C}}`),
        " である。分母が ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属することは証明で示す。",
      ]),
      paragraph([
        "証明。",
        math(String.raw`\nu \in \check{\mathcal{M}}`),
        "（本文の ",
        ref("periodicity_of_check_fermi"),
        " の証明の (3) の段落）なので ",
        ref("diagonalization_check_P_D"),
        " の ",
        math(String.raw`\check{P}_\nu`),
        " が定まる。",
        math(String.raw`u := 2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}} \in \mathbb{C}`),
        "、",
        math(String.raw`d_\nu := u\,\gamma_2(-\tilde\theta_\nu) \in \mathbb{C}`),
        " とおくと、",
        math(String.raw`\check{P}_\nu`),
        " の成分の分数は ",
        ref("def_complex_quotient"),
        " の商で、分母は ",
        math(String.raw`d_\nu`),
        "・",
        math(String.raw`u`),
        " であり、",
        ref("diagonalization_check_P_D"),
        " の証明の Step 1 を ",
        math(String.raw`\nu`),
        " で読むと ",
        math(String.raw`u,\ d_\nu \in \mathbb{C}^{\times}`),
        " である。下の鎖の 3 行目の分母 ",
        math(String.raw`u\,\gamma_2(\tilde\theta_\mu)`),
        " は次の鎖で ",
        math(String.raw`d_\nu`),
        " に等しいので ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属する（主張の分母が ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属すること）。",
      ]),
      displayMath(String.raw`\begin{aligned}
d_\nu
&= u\,\gamma_2(-\tilde\theta_\nu)
&&(\because\ d_\nu\ \text{の定義})\\
&= u\,\gamma_2(\tilde\theta_\mu)
&&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ (3)\ \text{の}\ \gamma_2(-\tilde\theta_\nu) = \gamma_2(\tilde\theta_\mu)\bigr)
\end{aligned}`),
      paragraph(["分母が ", math(String.raw`\mathbb{C}^{\times}`), " に属するので下の鎖の成分の分数はすべて定まり、"]),
      displayMath(String.raw`\begin{aligned}
\check{P}_\nu
&= \begin{pmatrix}
\dfrac{-\left|\gamma_2(\tilde\theta_\nu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\tilde\theta_\nu)}
& \dfrac{+\left|\gamma_2(\tilde\theta_\nu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\tilde\theta_\nu)} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}
&&(\because\ \blkref{diagonalization_check_P_D}\ \text{を}\ \nu\ \text{で})\\
&= \begin{pmatrix}
\dfrac{-\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\tilde\theta_\nu)}
& \dfrac{+\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\tilde\theta_\nu)} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}
&&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ (3)\ \text{の}\ \gamma_2(\tilde\theta_\nu) = \gamma_2(-\tilde\theta_\mu)\ \text{を 2 箇所へ同時代入}\bigr)\\
&= \begin{pmatrix}
\dfrac{-\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)}
& \dfrac{+\left|\gamma_2(-\tilde\theta_\mu)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(\tilde\theta_\mu)} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}
&&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ (3)\ \text{の}\ \gamma_2(-\tilde\theta_\nu) = \gamma_2(\tilde\theta_\mu)\ \text{を 2 箇所へ同時代入}\bigr)
\end{aligned}`),
      paragraph(["となる。"]),
    ],
  },
  {
    id: "note_linear_space_general_claim_finite_sum_of_matrix_sums_unused_by_chapter_goals",
    targets: ["finite_sum_of_complex_sums"],
    title: { text: "行列の和の有限和は有限和の和に等しい" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_claim_finite_sum_of_matrix_sums。labels: finite_sum_of_matrix_sums。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`m, n, r \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`X_1,\dots,X_r, Y_1,\dots,Y_r \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " とする。行列の有限和は ",
        ref("def_finite_sum_of_matrices"),
        "、行列の和は ",
        ref("def_matrix_sum"),
        " による。このとき",
      ]),
      displayMath(String.raw`\sum_{j=1}^{r} (X_j + Y_j) = \Bigl(\sum_{j=1}^{r} X_j\Bigr) + \Bigl(\sum_{j=1}^{r} Y_j\Bigr)`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明"]),
      paragraph([
        "両辺はともに ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " の元なので、各成分が一致することを示せばよい。",
        math(String.raw`i \in \{1,\dots,m\}`),
        "、",
        math(String.raw`k \in \{1,\dots,n\}`),
        " を取る。",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{j=1}^{r} (X_j + Y_j)\Bigr)_{ik}
&= \sum_{j=1}^{r} (X_j + Y_j)_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\bigr)\\
&= \sum_{j=1}^{r} \bigl((X_j)_{ik} + (Y_j)_{ik}\bigr)
&&\bigl(\because\ \blkref{def_matrix_sum}\text{ を }r\text{ 個の項へ同時適用}\bigr)\\
&= \Bigl(\sum_{j=1}^{r} (X_j)_{ik}\Bigr) + \Bigl(\sum_{j=1}^{r} (Y_j)_{ik}\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_complex_sums}\ (\text{項の個数を }r\text{、}a_j \to (X_j)_{ik},\ b_j \to (Y_j)_{ik})\bigr)\\
&= \Bigl(\sum_{j=1}^{r} X_j\Bigr)_{ik} + \Bigl(\sum_{j=1}^{r} Y_j\Bigr)_{ik}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\text{ を右辺から左辺へ、2 箇所へ同時適用}\bigr)\\
&= \Bigl(\Bigl(\sum_{j=1}^{r} X_j\Bigr) + \Bigl(\sum_{j=1}^{r} Y_j\Bigr)\Bigr)_{ik}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph(["よって全ての成分が一致し、主張を得る。"]),
    ],
  },
  {
    id: "note_linear_space_general_claim_scalar_sum_distributes_over_matrix_unused_by_chapter_goals",
    targets: ["def_matrix_scalar_multiple"],
    title: { text: "係数の和によるスカラー倍は各係数のスカラー倍の和に等しい" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/002_linear_space_general.ts の主張ブロック linear_space_general_claim_scalar_sum_distributes_over_matrix。labels: scalar_sum_distributes_over_matrix。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`a, b \in \mathbb{C}`),
        "、",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        " とする。スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "、和は ",
        ref("def_matrix_sum"),
        " による。このとき",
      ]),
      displayMath(String.raw`(a + b)A = aA + bA`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明"]),
      paragraph([
        "両辺はともに ",
        math(String.raw`\mathrm{Mat}(m,n,\mathbb{C})`),
        " の元なので、各成分が一致することを示せばよい。",
        math(String.raw`i \in \{1,\dots,m\}`),
        "、",
        math(String.raw`j \in \{1,\dots,n\}`),
        " を取る。",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((a + b)A\bigr)_{ij}
&= (a + b)\,A_{ij}
&&\bigl(\because\ \text{スカラー倍の定義 }\blkref{def_matrix_scalar_multiple}\bigr)\\
&= a\,A_{ij} + b\,A_{ij}
&&\bigl(\because\ \mathbb{C}\ \text{の分配律 }(a+b)c=ac+bc\ (c \to A_{ij})\text{。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (aA)_{ij} + (bA)_{ij}
&&\bigl(\because\ \text{スカラー倍の定義 }\blkref{def_matrix_scalar_multiple}\ \text{を 2 箇所へ適用}\bigr)\\
&= (aA + bA)_{ij}
&&\bigl(\because\ \text{和の定義 }\blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph(["よって全ての成分が一致し、主張を得る。"]),
    ],
  },
  {
    id: "note_diagonalization_and_exponential_form_claim_A_theta_tilde_diagonalization_lambda_exp_gamma_and_V_plus_exponential_form_unused_by_chapter_goals",
    targets: ["V_plus_eq_c_check_Vprime", "def_check_Vprime", "def_check_number_operator"],
    title: { tex: String.raw`A(\tilde\theta_\mu)\text{ の対角化、}\lambda_{\pm,\mu} = \exp(\pm\gamma(\tilde\theta_\mu))\text{ と }V^{(+)}\text{ の指数表示}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の章末の主張 A_theta_tilde_diagonalization_lambda_exp_gamma_and_V_plus_exponential_form。labels: A_theta_tilde_diagonalization_lambda_exp_gamma_and_V_plus_exponential_form。既存の主張を並べたもので、後続の本文は構成要素を直接引くため参照用へ移した。）"]),
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_A_theta"),
        " の ",
        math(String.raw`A(\theta) \in \mathrm{Mat}(2,\mathbb{C})`),
        "（",
        math(String.raw`\theta \in \mathbb{R}`),
        "）、",
        ref("eigenvector_of_A_theta_tilde"),
        " の ",
        math(String.raw`\lambda_{\pm,\mu} \in \mathbb{R}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("eigenvector_of_A_theta_tilde"),
        " が ",
        math(String.raw`\lambda_{\pm,\mu}`),
        " を実数の ",
        math(String.raw`\gamma_1(\tilde\theta_\mu)`),
        " と絶対値 ",
        math(String.raw`\left|\gamma_2(\tilde\theta_\mu)\right|`),
        " の和・差で与えるため）、",
        ref("diagonalization_check_P_D"),
        " の ",
        math(String.raw`\check{P}_\mu \in \mathrm{Mat}(2,\mathbb{C})`),
        "、",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma(\theta) \in \mathbb{R}_{\geq 0}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_arccosh"),
        " が逆双曲線余弦を実対数で定めるため）、",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_second_dual_coupling_constant"),
        " が ",
        math(String.raw`K_2^*`),
        " を実対数で定めるため）、",
        ref("def_half_integer_checkZ"),
        "・",
        ref("def_half_integer_checkY"),
        " の ",
        math(String.raw`\check{Z}_\mu, \check{Y}_\mu`),
        "、",
        ref("def_check_fermi"),
        " の ",
        math(String.raw`\check\psi_\mu^\dagger, \check\psi_\mu`),
        "、",
        ref("def_check_number_operator"),
        " の ",
        math(String.raw`\check{n}_\mu`),
        "、",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        "（",
        math(String.raw`\check{Z}_\mu`),
        " 以下はいずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）と ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " について、次の五つが成り立つ。(1)(2)(4) は任意の ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "（",
        ref("def_check_index_set"),
        "）について、(3) は任意の ",
        math(String.raw`\theta \in \mathbb{R}`),
        " について述べる。(4) は二つの定義の再掲である。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad A(\tilde\theta_\mu) = \check{P}_\mu \begin{pmatrix} \lambda_{+,\mu} & 0 \\ 0 & \lambda_{-,\mu} \end{pmatrix} \check{P}_\mu^{-1}`),
          "（",
          math(String.raw`\check{P}_\mu`),
          " は可逆）",
        ],
        [math(String.raw`\text{(2)}\quad \lambda_{\pm,\mu} = \exp\left(\pm\gamma(\tilde\theta_\mu)\right)`)],
        [
          math(String.raw`\text{(3)}\quad \gamma(\theta) = \mathrm{arccosh}\left(\cosh 2K_1 \cosh 2K_2^* - \sinh 2K_1 \sinh 2K_2^* \cos\theta\right)`),
        ],
        [
          math(String.raw`\text{(4)}\quad \begin{pmatrix}\check\psi_\mu^\dagger, & \check\psi_\mu\end{pmatrix} = \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\check{P}_\mu,\qquad \check{n}_\mu = \check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu}`),
        ],
        [
          math(String.raw`\text{(5)}\quad`),
          " ある ",
          math(String.raw`c \in \mathbb{C}^\times`),
          " が存在して ",
          math(String.raw`V^{(+)} = c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)`),
        ],
      ]),
      paragraph([
        math(String.raw`c`),
        " の値の決定はここでは行わない。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "(1) ",
        ref("diagonalization_check_P_D"),
        " により ",
        math(String.raw`\det\check{P}_\mu \neq 0_{\mathbb{C}}`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A(\tilde\theta_\mu)
&= \check{P}_\mu\,\check{D}_\mu\,\check{P}_\mu^{-1}
&&(\because\ \blkref{diagonalization_check_P_D}) \\
&= \check{P}_\mu \begin{pmatrix} \lambda_{+,\mu} & 0 \\ 0 & \lambda_{-,\mu} \end{pmatrix} \check{P}_\mu^{-1}
&&(\because\ \blkref{diagonalization_check_P_D}\ \text{の}\ \check{D}_\mu\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "(2) ",
        ref("lambda_eq_exp_gamma_theta_tilde"),
        " の ",
        math(String.raw`\lambda_{+,\mu} = \exp(+\gamma(\tilde\theta_\mu))`),
        " と ",
        math(String.raw`\lambda_{-,\mu} = \exp(-\gamma(\tilde\theta_\mu))`),
        " そのものである。",
      ]),
      paragraph(["(3) ", math(String.raw`\theta \in \mathbb{R}`), " について"]),
      displayMath(
        String.raw`\begin{aligned}
\gamma(\theta)
&= \mathrm{arccosh}\left(\gamma_1(\theta)\right)
&&(\because\ \blkref{def_gamma_theta}) \\
&= \mathrm{arccosh}\left(c_1 c_2^* - s_1 s_2^* \cos\theta\right)
&&(\because\ \blkref{def_gamma1_gamma2_of_theta}\ \text{の}\ \gamma_1(\theta)\ \text{の定義}) \\
&= \mathrm{arccosh}\left(\cosh 2K_1 \cosh 2K_2^* - \sinh 2K_1 \sinh 2K_2^* \cos\theta\right)
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ \text{の}\ c_i, s_i, c_i^*, s_i^*\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "(4) 一つ目の式は ",
        ref("def_check_fermi"),
        " の ",
        math(String.raw`\check\psi_\mu^\dagger, \check\psi_\mu`),
        " の定義、二つ目の式は ",
        ref("def_check_number_operator"),
        " の ",
        math(String.raw`\check{n}_\mu`),
        " の定義そのものである。",
      ]),
      paragraph([
        "(5) ",
        "〔V_plus_eq_c_exp_sum_gamma_check_number_operator〕",
        " そのものである。",
      ]),
    ],
  },
  {
    id: "note_eigenvalues_of_V_plus_claim_c_value_eigenvalues_and_strict_maximum_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus", "max_eigenvalue_of_V_plus_simple"],
    title: { tex: String.raw`V^{(+)}\check{Q}_\epsilon = \check\Lambda_\epsilon\check{Q}_\epsilon \text{ と } \max_\epsilon \check\Lambda_\epsilon = \check\Lambda_{(1,\dots,1)} = \Lambda^{(1/2)}_{M_{\mathrm{col}}}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張 V_plus_eigenvalues_with_c_value_and_strict_maximum。labels: V_plus_eigenvalues_with_c_value_and_strict_maximum。主張文と証明を保存する。各式は本文の個別主張が担う。）"]),

      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("def_check_number_operator"),
        " の ",
        math(String.raw`\check{n}_\mu \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "、",
        ref("def_check_index_set"),
        "）、",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_arccosh"),
        " が逆双曲線余弦を実対数で定めるため）、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " に対する ",
        ref("check_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\check{Q}_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        ref("eigenvalues_of_V_plus"),
        " の ",
        math(String.raw`\check\Lambda_\epsilon \in \mathbb{R}`),
        "、",
        ref("def_Lambda_delta_M"),
        " の ",
        math(String.raw`\Lambda^{(1/2)}_{M_{\mathrm{col}}} \in \mathbb{R}`),
        "（この二つが ",
        math(String.raw`\mathbb{R}`),
        " に住むのは、実数 ",
        math(String.raw`\gamma(\tilde\theta_\mu)`),
        " の和を実数の指数関数に入れ、",
        math(String.raw`2\sinh 2K_2 > 0`),
        " の実数冪を掛けた値だから）について、次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad V^{(+)} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)`),
          "。すなわち ",
          "〔V_plus_eq_c_exp_sum_gamma_check_number_operator〕",
          " の式は ",
          math(String.raw`c = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}`),
          " で成り立つ。",
        ],
        [
          math(String.raw`\text{(2)}\quad V^{(+)}\check{Q}_\epsilon = \check\Lambda_\epsilon\check{Q}_\epsilon
\quad \left(\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\right)`),
        ],
        [
          math(String.raw`\text{(3)}\quad \Lambda^{(1/2)}_{M_{\mathrm{col}}} = \check\Lambda_{(1,\dots,1)}
= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\right)`),
        ],
        [
          math(String.raw`\text{(4)}\quad \epsilon \neq (1,\dots,1) \ \Longrightarrow\ \check\Lambda_\epsilon < \check\Lambda_{(1,\dots,1)}`),
          "。とくに ",
          math(String.raw`\check\Lambda_{(1,\dots,1)}`),
          " は族 ",
          math(String.raw`(\check\Lambda_\epsilon)_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}`),
          " の ",
          "〔def_maximum_value_of_real_family〕",
          " の意味の最大値であり、",
          "〔def_max_of_real_family〕",
          " の記号で ",
          math(String.raw`\max_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check\Lambda_\epsilon = \check\Lambda_{(1,\dots,1)}`),
          " である。",
        ],
      ]),
      paragraph(["証明"]),

      paragraph(["(1)"]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\,\check{V}'
&&(\because\ \blkref{constant_c_value_even_sector}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\check{X}\right)
&&(\because\ \blkref{def_check_Vprime}\ \text{の}\ \check{V}' := \exp(\check{X})) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu} - \tfrac12 I\right)\right)
&&(\because\ \blkref{def_check_Vprime}\ \text{の}\ \check{X}\ \text{の定義}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)
&&(\because\ \blkref{def_check_number_operator}\ \text{の}\ \check{n}_\mu := \check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu})
\end{aligned}`,
      ),
      paragraph(["(2)"]),
      displayMath(
        String.raw`V^{(+)}\check{Q}_\epsilon = \check\Lambda_\epsilon\check{Q}_\epsilon
\qquad (\because\ \blkref{eigenvalues_of_V_plus}\ \text{(1)})`,
      ),
      paragraph(["(3)"]),
      displayMath(
        String.raw`\begin{aligned}
\Lambda^{(1/2)}_{M_{\mathrm{col}}}
&= \check\Lambda_{\max}
&&(\because\ \blkref{max_eigenvalue_of_V_plus_simple}\ \text{(1) を右辺から左辺へ}) \\
&= \check\Lambda_{(1,\dots,1)}
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(2) の}\ \check\Lambda_{\max} := \check\Lambda_{(1,\dots,1)})
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_{(1,\dots,1)}
&= \check\Lambda_{\max}
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(2) の}\ \check\Lambda_{\max} := \check\Lambda_{(1,\dots,1)}\ \text{を右辺から左辺へ}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\right)
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(2) の}\ \check\Lambda_{\max}\ \text{の値})
\end{aligned}`,
      ),
      paragraph(["である。"]),
      paragraph([
        "(4) ",
        math(String.raw`\epsilon \neq (1,\dots,1)`),
        " とする。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\Lambda_\epsilon
&< \check\Lambda_{\max}
&&(\because\ \blkref{max_eigenvalue_of_V_plus_simple}\ \text{(2)}) \\
&= \check\Lambda_{(1,\dots,1)}
&&(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(2) の}\ \check\Lambda_{\max} := \check\Lambda_{(1,\dots,1)})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\check\Lambda_{(1,\dots,1)}`),
        " が族 ",
        math(String.raw`(\check\Lambda_\epsilon)_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}`),
        " の最大値であることを、",
        "〔def_maximum_value_of_real_family〕",
        " の (1)(2) で示す。(1) ",
        math(String.raw`(1,\dots,1) \in \{0,1\}^{\check{\mathcal{M}}}`),
        " について ",
        math(String.raw`\check\Lambda_{(1,\dots,1)} = \check\Lambda_{(1,\dots,1)}`),
        " である。(2) ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " を取る。",
        math(String.raw`\epsilon = (1,\dots,1)`),
        " のとき",
      ]),
      displayMath(
        String.raw`\check\Lambda_\epsilon = \check\Lambda_{(1,\dots,1)}
\qquad (\because\ \epsilon = (1,\dots,1))`,
      ),
      paragraph([
        "なので ",
        math(String.raw`\check\Lambda_\epsilon \leq \check\Lambda_{(1,\dots,1)}`),
        " である。",
        math(String.raw`\epsilon \neq (1,\dots,1)`),
        " のとき",
      ]),
      displayMath(
        String.raw`\check\Lambda_\epsilon < \check\Lambda_{(1,\dots,1)}
\qquad (\because\ \text{(4) の前半の鎖})`,
      ),
      paragraph([
        "なので ",
        math(String.raw`\check\Lambda_\epsilon \leq \check\Lambda_{(1,\dots,1)}`),
        " である。よって ",
        math(String.raw`\check\Lambda_{(1,\dots,1)}`),
        " は族 ",
        math(String.raw`(\check\Lambda_\epsilon)_{\epsilon}`),
        " の最大値であり、",
      ]),
      displayMath(
        String.raw`\max_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check\Lambda_\epsilon = \check\Lambda_{(1,\dots,1)}
\qquad (\because\ \text{〔def\_max\_of\_real\_family〕}\ \text{と}\ \text{〔maximum\_value\_of\_real\_family\_is\_unique〕})`,
      ),
      paragraph(["である。"]),
    ],
  },
  {
    id: "note_projection_and_jordan_wigner_claim_W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form_unused_by_chapter_goals",
    targets: ["symmetrized_transfer_matrix_on_sectors", "epsilon_projector_properties", "def_V_plus", "def_V1_plus_square_root", "V2_exponential_representation", "def_indexed_hyperbolic_abbreviations"],
    title: { tex: String.raw`W P^{(+)} = V^{(+)} P^{(+)}\text{、}\mathcal{F}^{(+)} = \mathrm{im}\,P^{(+)}\text{ と }V^{(+)}\text{ の指数表示}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/partition_function_projection_and_jordan_wigner.ts の主張ブロック projection_and_jordan_wigner_claim_W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form。labels: W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_imaginary_unit"),
        " の虚数単位 ",
        math(String.raw`i\in\mathbb{C}`),
        " を用いる。",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon=\sigma_1^x\sigma_2^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        "、",
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}=\tfrac12\left(I+\varepsilon\right)`),
        "（",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "）、",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W`),
        "、",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        "、",
        ref("def_H1_plus"),
        " の ",
        math(String.raw`H_1^{(+)}=\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}-Y_{M_{\mathrm{col}}}Z_1`),
        "、",
        ref("def_H2"),
        " の ",
        math(String.raw`H_2=\sum_{m=1}^{M_{\mathrm{col}}}Z_mY_m`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）、",
        ref("def_even_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(+)}=\left\{x\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\;\middle|\;\varepsilon x=x\right\}`),
        " と ",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        " について、次の三つが成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad W P^{(+)} = V^{(+)} P^{(+)}`)],
        [
          math(String.raw`\text{(2)}\quad \mathcal{F}^{(+)} = \mathrm{im}\,P^{(+)} := \left\{P^{(+)}x \;\middle|\; x\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\right\}`),
        ],
        [
          math(String.raw`\text{(3)}\quad V^{(+)} = \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)\exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)`),
        ],
      ]),
      paragraph([
        "(3) に現れる ",
        math(String.raw`\exp`),
        " は、",
        ref("def_exp"),
        " で成分級数として定めた行列の指数関数である。",
      ]),

      paragraph(["証明"]),
      paragraph([
        "(1) ",
        ref("symmetrized_transfer_matrix_on_sectors"),
        " そのものである。",
      ]),
      paragraph([
        "(2) ",
        ref("epsilon_projector_properties"),
        " の (2) の ",
        math(String.raw`\mathrm{im}\,P^{(+)}=\mathcal{F}^{(+)}`),
        " の両辺を入れ替えたものである。",
      ]),
      paragraph([
        "(3) ",
        "〔V_plus_exponential_form〕",
        " そのものである。",
      ]),

    ],
  },
  {
    id: "note_reduction_to_A_theta_claim_T_V_plus_check_Z_Y_via_B1_B2_B1_unused_by_chapter_goals",
    targets: ["T_V_plus_is_conjugation", "T_V_plus_check_Z_Y", "factorization_of_A_theta_general"],
    title: { tex: String.raw`V^{(+)} \text{ による } \check{Z}_\mu, \check{Y}_\mu \text{ の共役の、} 2\times2 \text{ 行列 } A(\tilde\theta_\mu) \text{ による表示}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張 T_V_plus_check_Z_Y_via_B1_B2_B1。labels: T_V_plus_check_Z_Y_via_B1_B2_B1。主張文と証明を保存する。各等号は本文の個別主張が担う。）"]),

      paragraph([
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "（",
        ref("def_check_index_set"),
        "）とする。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        "（",
        ref("V_plus_factors_invertible"),
        " により ",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`R^\times`),
        " の元。",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "）、",
        ref("def_T_V_plus"),
        " の ",
        math(String.raw`T_{(V^{(+)})}`),
        "、",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu = \frac{2\pi\left(\mu - \tfrac12\right)}{M_{\mathrm{col}}} \in \mathbb{R}`),
        "、",
        ref("def_half_integer_checkZ"),
        " の ",
        math(String.raw`\check{Z}_\mu`),
        "、",
        ref("def_half_integer_checkY"),
        " の ",
        math(String.raw`\check{Y}_\mu`),
        "（いずれも ",
        math(String.raw`R`),
        " の元）、",
        ref("def_A_theta"),
        " の ",
        math(String.raw`A(\theta)`),
        "、",
        ref("def_B1_theta_B2"),
        " の ",
        math(String.raw`B_1(\theta), B_2`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の元）について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(V^{(+)}\check{Z}_\mu\left(V^{(+)}\right)^{-1},\; V^{(+)}\check{Y}_\mu\left(V^{(+)}\right)^{-1}\right)
&= \left(T_{(V^{(+)})}(\check{Z}_\mu),\; T_{(V^{(+)})}(\check{Y}_\mu)\right) \\
&= \left(\check{Z}_\mu,\; \check{Y}_\mu\right) A\!\left(\tilde\theta_\mu\right) \\
&= \left(\check{Z}_\mu,\; \check{Y}_\mu\right) B_1\!\left(\tilde\theta_\mu\right) B_2\, B_1\!\left(\tilde\theta_\mu\right)
\end{aligned}`,
      ),
      paragraph([
        "が成り立つ。行ベクトルと ",
        math(String.raw`2\times 2`),
        " 行列の積は ",
        ref("def_pair_of_matrices_times_two_by_two_matrix"),
        "・",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        " を続けて展開した ",
        math(String.raw`\begin{pmatrix}A, & B\end{pmatrix}\begin{pmatrix}p & q \\ r & s\end{pmatrix} = (pA + rB,\ qA + sB)`),
        " である。最後の等号の根拠である行列の等式 ",
        math(String.raw`A(\theta) = B_1(\theta) B_2 B_1(\theta)\ (\theta \in \mathbb{R})`),
        " は ",
        ref("factorization_of_A_theta_general"),
        " である。",
      ]),
      paragraph(["証明"]),

      displayMath(
        String.raw`\begin{aligned}
\left(V^{(+)}\check{Z}_\mu\left(V^{(+)}\right)^{-1},\; V^{(+)}\check{Y}_\mu\left(V^{(+)}\right)^{-1}\right)
&= \left(T_{V^{(+)}}(\check{Z}_\mu),\; T_{V^{(+)}}(\check{Y}_\mu)\right)
&&(\because\ \blkref{def_T_g}\ \text{を}\ g = V^{(+)}\ \text{として。}\ V^{(+)} \in R^\times\ \text{は}\ \blkref{V_plus_factors_invertible}) \\
&= \left(T_{(V^{(+)})}(\check{Z}_\mu),\; T_{(V^{(+)})}(\check{Y}_\mu)\right)
&&(\because\ \blkref{T_V_plus_is_conjugation}) \\
&= \left(\check{Z}_\mu,\; \check{Y}_\mu\right) A\!\left(\tilde\theta_\mu\right)
&&(\because\ \blkref{T_V_plus_check_Z_Y}) \\
&= \left(\check{Z}_\mu,\; \check{Y}_\mu\right) B_1\!\left(\tilde\theta_\mu\right) B_2\, B_1\!\left(\tilde\theta_\mu\right)
&&(\because\ \blkref{factorization_of_A_theta_general}\ \text{を}\ \theta = \tilde\theta_\mu \in \mathbb{R}\ \text{として})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_projection_and_jordan_wigner_claim_V_plus_exponential_form_unused_by_chapter_goals",
    targets: ["def_V_plus", "def_V1_plus_square_root", "V2_exponential_representation", "def_indexed_hyperbolic_abbreviations"],
    title: { tex: String.raw`V^{(+)} \text{ の } H_1^{(+)},\ H_2 \text{ による指数表示}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張 V_plus_exponential_form。labels: V_plus_exponential_form。主張文と証明を保存する。式は既存の定義と指数表示の代入で従う。）"]),

      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_imaginary_unit"),
        " の虚数単位 ",
        math(String.raw`i\in\mathbb{C}`),
        " を用いる。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        "、",
        ref("def_H1_plus"),
        " の ",
        math(String.raw`H_1^{(+)}`),
        "、",
        ref("def_H2"),
        " の ",
        math(String.raw`H_2`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）と ",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        " について、",
      ]),
      displayMath(
        String.raw`V^{(+)}
= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)
  \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)`,
      ),
      paragraph([
        "が成り立つ。ここに現れる ",
        math(String.raw`\exp`),
        " は、",
        ref("def_exp"),
        " で成分級数として定めた行列の指数関数である。",
      ]),
      paragraph(["証明"]),

      paragraph([
        ref("def_indexed_hyperbolic_abbreviations"),
        " の略記 ",
        math(String.raw`s_2 := \sinh 2K_2`),
        " を用いる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= \left(V_1^{(+)}\right)^{1/2} V_2 \left(V_1^{(+)}\right)^{1/2}
&&(\because\ \blkref{def_V_plus}) \\
&= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right) V_2 \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
&&(\because\ \blkref{def_V1_plus_square_root}) \\
&= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
  (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)
  \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
&&(\because\ \blkref{V2_exponential_representation}) \\
&= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)
  \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_transfer_matrix_representation_claim_partition_function_via_pauli_transfer_matrices_unused_by_chapter_goals",
    targets: ["partition_function_via_transfer_matrix"],
    title: { text: "Pauli 行列で書いた転送行列による分配関数の表式" },
    origin: { path: "structured-latex/content/partition_function_transfer_matrix_representation.ts", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張ブロック transfer_matrix_representation_claim_partition_function_via_pauli_transfer_matrices。labels: partition_function_via_pauli_transfer_matrices。以下は本文にあったときの主張と証明。）"]),
      paragraph(["主張"]),
      paragraph([
        ref("def_partition_function_2d_ising"),
        " の ",
        math(String.raw`Z`),
        "、",
        ref("def_site_pauli_matrices"),
        " のサイトごとの Pauli 行列族 ",
        math(String.raw`\sigma_m^x, \sigma_m^z \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        ref("def_site_pauli_periodic_extension"),
        " の周期的な延長、",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        "、",
        ref("def_second_transfer_matrix_prefactor"),
        " の前係数 ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2}\in\mathbb{R}_{>0}`),
        " について、",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " のとき",
      ]),
      displayMath(
        String.raw`\bigl(Z(K_1, K_2)\bigr)_{\mathbb{C}} = \mathrm{tr}\!\left(\left(
  \exp\!\left(K_1 \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(K_2^*\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\right)
\right)^{N_{\mathrm{row}}}\right)`,
      ),
      paragraph([
        "が成り立つ。ここに現れる ",
        math(String.raw`\exp`),
        " は、",
        ref("def_exp"),
        " で成分級数として定めた行列の指数関数、",
        math(String.raw`r_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記である。",
      ]),
      paragraph(["証明"]),
      paragraph([
        ref("def_transfer_matrix"),
        " の ",
        math(String.raw`V_1, V_2 \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(Z(K_1, K_2)\bigr)_{\mathbb{C}}
&= \mathrm{tr}\!\left((V_1 V_2)^{N_{\mathrm{row}}}\right)
&&(\because\ \blkref{partition_function_via_transfer_matrix}) \\
&= \mathrm{tr}\!\left(\left(
  \exp\!\left(K_1 \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\right)
  V_2
\right)^{N_{\mathrm{row}}}\right)
&&(\because\ \blkref{first_transfer_matrix_pauli_form}) \\
&= \mathrm{tr}\!\left(\left(
  \exp\!\left(K_1 \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(K_2^*\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\right)
\right)^{N_{\mathrm{row}}}\right)
&&(\because\ \blkref{second_transfer_matrix_pauli_form})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_diagonalization_and_exponential_form_claim_V_plus_eq_c_exp_check_number_operators_unused_by_chapter_goals",
    targets: ["V_plus_eq_c_check_Vprime", "def_check_Vprime", "def_check_number_operator"],
    title: { tex: String.raw`V^{(+)} = c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の主張 V_plus_eq_c_exp_sum_gamma_check_number_operator。labels: V_plus_eq_c_exp_sum_gamma_check_number_operator。主張文と証明を保存する。指数表示は比例定理と定義を順に展開すれば得られる。）"]),

      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_arccosh"),
        " が逆双曲線余弦を実対数で定めるため）、",
        ref("def_check_number_operator"),
        " の ",
        math(String.raw`\check{n}_\mu \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        "、",
        ref("def_check_index_set"),
        "）と ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " について、ある ",
        math(String.raw`c \in \mathbb{C}^\times`),
        " が存在して",
      ]),
      displayMath(
        String.raw`V^{(+)} = c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`c`),
        " の値の決定はここでは行わない。",
      ]),
      paragraph(["証明"]),

      paragraph([
        ref("V_plus_eq_c_check_Vprime"),
        " により、",
        math(String.raw`V^{(+)} = c\,\check{V}'`),
        " を満たす ",
        math(String.raw`c \in \mathbb{C}^\times`),
        " を取る（",
        math(String.raw`\check{V}'`),
        " は ",
        ref("def_check_Vprime"),
        "）。この ",
        math(String.raw`c`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= c\,\check{V}'
&&(\because\ \blkref{V_plus_eq_c_check_Vprime}) \\
&= c\,\exp\!\left(\check{X}\right)
&&(\because\ \blkref{def_check_Vprime}\ \text{の}\ \check{V}' := \exp(\check{X})) \\
&= c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu} - \tfrac12 I\right)\right)
&&(\because\ \blkref{def_check_Vprime}\ \text{の}\ \check{X}\ \text{の定義}) \\
&= c\,\exp\!\left(\sum_{\mu \in \check{\mathcal{M}}} \gamma(\tilde\theta_\mu)\left(\check{n}_\mu - \tfrac12 I\right)\right)
&&(\because\ \blkref{def_check_number_operator}\ \text{の}\ \check{n}_\mu := \check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu})
\end{aligned}`,
      ),
    ],
  },

  {
    id: "note_transfer_matrix_claim_end_acts_on_kronecker_products_unused_by_chapter_goals",
    targets: ["def_end_iso"],
    title: { text: "クロネッカー積で作る行列の作用" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/004_transfer_matrix.ts の主張ブロック transfer_matrix_claim_end_acts_on_kronecker_products。labels: end_acts_on_kronecker_products。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`A_1,\dots,A_M \in \mathrm{Mat}(2,\mathbb{C})`),
        "、",
        math(String.raw`v_1,\dots,v_M \in \mathbb{C}^2`),
        " とする。",
        ref("def_end_iso"),
        " の写像について",
      ]),
      displayMath(
        String.raw`\left(\mathbf{end}(A_1\boxtimes\cdots\boxtimes A_M)\right)(v_1\boxtimes\cdots\boxtimes v_M)
= (A_1v_1)\boxtimes\cdots\boxtimes(A_Mv_M)`,
      ),
      paragraph(["が成り立つ。"]),
      paragraph(["証明"]),
      paragraph([
        ref("kronecker_multilinear"),
        " より、両辺は ",
        math(String.raw`A_1,\dots,A_M,v_1,\dots,v_M`),
        " の各々について ",
        math(String.raw`\mathbb{C}`),
        "-線型であるから、",
        math(String.raw`A_m = E_{i_mj_m}`),
        "、",
        math(String.raw`v_m = e_{k_m}`),
        " の場合に示せば十分である。",
        math(String.raw`E_{ij}e_k = \delta_{j,k}e_i`),
        "（成分計算）より右辺は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(E_{i_1j_1}e_{k_1})\boxtimes\cdots\boxtimes(E_{i_Mj_M}e_{k_M})
&= (\delta_{j_1,k_1}e_{i_1})\boxtimes\cdots\boxtimes(\delta_{j_M,k_M}e_{i_M})
&&(\because\ E_{ij}e_k=\delta_{j,k}e_i\ \text{を各因子へ同時に適用})\\
&= \left(\prod_{m=1}^{M}\delta_{j_m,k_m}\right)
   \bigl(e_{i_1}\boxtimes\cdots\boxtimes e_{i_M}\bigr)
&&(\because\ \text{各因子についての}\ \mathbb{C}\text{-線型性})\\
&= \left(\prod_{m=1}^{M}\delta_{j_m,k_m}\right)f_I
&&(\because\ f_I\ \text{の定義})\\
&= \delta_{J,K}f_I
&&(\because\ \delta_{J,K}=\prod_{m=1}^{M}\delta_{j_m,k_m})
\end{aligned}`,
      ),
      paragraph(["であり、左辺は"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\mathbf{end}(E_{I,J})\right)(f_K)
&= \Theta_{I,J}(f_K)
&&(\because\ \mathbf{end}(E_{I,J})=\Theta_{I,J}\ \text{（}\mathbf{end}\ \text{の定義）})\\
&= \delta_{J,K}f_I
&&(\because\ \Theta_{I,J}(f_K)=\delta_{J,K}f_I\ \text{（}\Theta_{I,J}\ \text{の定義）})
\end{aligned}`,
      ),
      paragraph(["であるから一致する。"]),
    ],
  },
  {
    id: "note_calc_formulae_000_cosh_sinh_product_unused_by_chapter_goals",
    targets: ["def_cosh_sinh"],
    title: { tex: "\\cosh,\\sinh\\text{の掛け算}" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/003_exp_linear_map.ts の定理ブロック calc_formulae_000_cosh_sinh_product。labels: cosh_sinh_product。主張文と証明を保存する。）"]),
      paragraph([ref("def_cosh_sinh"), " の記号を用いる。"]),
      displayMath("\\forall a,b\\in\\mathbb{R}"),
      displayMath(String.raw`\begin{aligned}
\cosh(a)\sinh(b) &= \frac{1}{2}\left(\sinh(a+b)-\sinh(a-b)\right) \\
\cosh(a)\cosh(b) &= \frac{1}{2}\left(\cosh(a+b)+\cosh(a-b)\right)
\end{aligned}`),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`a,b\in\mathbb R`), " なので ", math(String.raw`-a,\ -b,\ a+b,\ a-b\in\mathbb R`),
        " であり、以下に現れる exp はすべて ", ref("def_scalar_exp"), " の実数の exp である。",
      ]),
      paragraph(["1 つめの等式。"]),
      displayMath(String.raw`\begin{aligned}
\cosh(a)\sinh(b)
&=
\frac{\exp(a)+\exp(-a)}{2}
\cdot
\frac{\exp(b)-\exp(-b)}{2}
&&(\because\ \cosh,\ \sinh\ \text{の定義。}\blkref{def_cosh_sinh})
\\
&=
\frac{1}{4}
\bigl(\exp(a)+\exp(-a)\bigr)
\bigl(\exp(b)-\exp(-b)\bigr)
&&(\because\ \text{分数の積})
\\
&=
\frac{1}{4}
\bigl(
\exp(a)\exp(b)
-\exp(a)\exp(-b)
+\exp(-a)\exp(b)
-\exp(-a)\exp(-b)
\bigr)
&&(\because\ \text{分配律})
\\
&=
\frac{1}{4}
\bigl(
\exp(a+b)
-\exp(a+(-b))
+\exp((-a)+b)
-\exp((-a)+(-b))
\bigr)
&&(\because\ \exp(s)\exp(t)=\exp(s+t)\ \text{を 4 箇所へ。}\blkref{scalar_exp_product})
\\
&=
\frac{1}{4}
\bigl(
\exp(a+b)
-\exp(a-b)
+\exp(-(a-b))
-\exp(-(a+b))
\bigr)
&&(\because\ a+(-b)=a-b,\ (-a)+b=-(a-b),\ (-a)+(-b)=-(a+b))
\\
&=
\frac{1}{4}
\Bigl(
\bigl(\exp(a+b)-\exp(-(a+b))\bigr)
-
\bigl(\exp(a-b)-\exp(-(a-b))\bigr)
\Bigr)
&&(\because\ \text{項の並べ替えとくくり})
\\
&=
\frac{1}{2}\cdot\frac{1}{2}
\Bigl(
\bigl(\exp(a+b)-\exp(-(a+b))\bigr)
-
\bigl(\exp(a-b)-\exp(-(a-b))\bigr)
\Bigr)
&&(\because\ \tfrac14=\tfrac12\cdot\tfrac12)
\\
&=
\frac{1}{2}
\left(
\frac{\exp(a+b)-\exp(-(a+b))}{2}
-
\frac{\exp(a-b)-\exp(-(a-b))}{2}
\right)
&&(\because\ \text{分配律})
\\
&=
\frac{1}{2}
\left(
\sinh(a+b)-\sinh(a-b)
\right)
&&(\because\ \sinh\ \text{の定義を 2 箇所へ。}\blkref{def_cosh_sinh})
\end{aligned}`),
      paragraph(["2 つめの等式。"]),
      displayMath(String.raw`\begin{aligned}
\cosh(a)\cosh(b)
&=
\frac{\exp(a)+\exp(-a)}{2}
\cdot
\frac{\exp(b)+\exp(-b)}{2}
&&(\because\ \cosh\ \text{の定義。}\blkref{def_cosh_sinh})
\\
&=
\frac{1}{4}
\bigl(\exp(a)+\exp(-a)\bigr)
\bigl(\exp(b)+\exp(-b)\bigr)
&&(\because\ \text{分数の積})
\\
&=
\frac{1}{4}
\bigl(
\exp(a)\exp(b)
+\exp(a)\exp(-b)
+\exp(-a)\exp(b)
+\exp(-a)\exp(-b)
\bigr)
&&(\because\ \text{分配律})
\\
&=
\frac{1}{4}
\bigl(
\exp(a+b)
+\exp(a+(-b))
+\exp((-a)+b)
+\exp((-a)+(-b))
\bigr)
&&(\because\ \exp(s)\exp(t)=\exp(s+t)\ \text{を 4 箇所へ。}\blkref{scalar_exp_product})
\\
&=
\frac{1}{4}
\bigl(
\exp(a+b)
+\exp(a-b)
+\exp(-(a-b))
+\exp(-(a+b))
\bigr)
&&(\because\ a+(-b)=a-b,\ (-a)+b=-(a-b),\ (-a)+(-b)=-(a+b))
\\
&=
\frac{1}{4}
\Bigl(
\bigl(\exp(a+b)+\exp(-(a+b))\bigr)
+
\bigl(\exp(a-b)+\exp(-(a-b))\bigr)
\Bigr)
&&(\because\ \text{項の並べ替えとくくり})
\\
&=
\frac{1}{2}\cdot\frac{1}{2}
\Bigl(
\bigl(\exp(a+b)+\exp(-(a+b))\bigr)
+
\bigl(\exp(a-b)+\exp(-(a-b))\bigr)
\Bigr)
&&(\because\ \tfrac14=\tfrac12\cdot\tfrac12)
\\
&=
\frac{1}{2}
\left(
\frac{\exp(a+b)+\exp(-(a+b))}{2}
+
\frac{\exp(a-b)+\exp(-(a-b))}{2}
\right)
&&(\because\ \text{分配律})
\\
&=
\frac{1}{2}
\left(
\cosh(a+b)+\cosh(a-b)
\right)
&&(\because\ \cosh\ \text{の定義を 2 箇所へ。}\blkref{def_cosh_sinh})
\end{aligned}`),
    ],
  },
  {
    id: "note_TV1_hatZ_hatY_004_claim_sinh_cosh_taylor_unused_by_chapter_goals",
    targets: ["def_cosh_sinh"],
    title: { tex: String.raw`\sinh, \cosh \text{ のテイラー展開}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part1.ts の主張ブロック TV1_hatZ_hatY_004_claim_sinh_cosh_taylor。labels: sinh_cosh_taylor_series。主張文を保存する。もとのブロックに証明は無い。）"]),
      paragraph([
        math(String.raw`x \in \mathbb{R}`),
        " とする。双曲線正弦と双曲線余弦は ",
        ref("def_cosh_sinh"),
        " の定義による。",
      ]),
      displayMath(
        String.raw`\sinh x = \sum_{\substack{n \geq 1 \\ n \text{ 奇数}}} \frac{x^n}{n!}, \qquad
\cosh x = \sum_{\substack{n \geq 0 \\ n \text{ 偶数}}} \frac{x^n}{n!}`,
      ),
    ],
  },
  {
    id: "note_exp_conjugation_proof_003_definition_frobenius_inner_product_unused_by_chapter_goals",
    targets: ["def_ad_X_matrix"],
    title: { tex: String.raw`M(n;\mathbb{C}) \text{ の Frobenius 内積}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/005_exp_conjugation_proof.ts の定義ブロック exp_conjugation_proof_003_definition_M_n_C_convergence。labels: def_frobenius_inner_product。定義文を保存する。）"]),
      paragraph([
        math(String.raw`n \in \mathbb{Z}_{\ge 1}`),
        " とし、",
        math(String.raw`M(n;\mathbb{C}) := \mathrm{Mat}(n,\mathbb{C})`),
        " を ",
        math(String.raw`\mathbb{C}^{n\times n}`),
        "（成分が ",
        ref("definition_of_cc"),
        " の ",
        math(String.raw`\mathbb{C}`),
        " に属する ",
        math(String.raw`n\times n`),
        " 配列全体）と同一視する。以下、",
        math(String.raw`A=(a_{ij})_{1\le i,j\le n},\ B=(b_{ij})_{1\le i,j\le n}\in M(n;\mathbb{C})`),
        " とする。",
      ]),
      paragraph([
        ref("def_hermitian_positive_definite"), " の共役転置、", ref("mat_mult"), " の行列積と ", ref("def_trace"), " のトレースを使い、Frobenius 内積 ",
        math(String.raw`\langle\cdot,\cdot\rangle : M(n;\mathbb{C})\times M(n;\mathbb{C})\to\mathbb{C}`),
        " を",
      ]),
      displayMath(String.raw`\langle A, B\rangle := \mathrm{tr}\!\left(A^{*}B\right)`),
      paragraph([
        "と定める。成分表示と内積の基本性質は後続の内積の性質の主張で成分計算から示す。この ",
        math(String.raw`\langle\cdot,\cdot\rangle`),
        " のノルムは既出の成分公式 ",
        ref("def_matrix_norm"),
        " を使う。後続の内積の性質の主張で、この内積から得る長さと同じ値になることを示す。",
      ]),
    ],
  },
  {
    id: "note_exp_conjugation_proof_003b_claim_frobenius_inner_product_axioms_unused_by_chapter_goals",
    targets: ["def_ad_X_matrix"],
    title: { text: "Frobenius 内積の性質（Hermite 内積の公理と Cauchy--Schwarz の不等式）" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/005_exp_conjugation_proof.ts の主張ブロック exp_conjugation_proof_003b_claim_frobenius_inner_product_axioms。labels: frobenius_inner_product_axioms。主張文と証明を保存する。）"]),
      paragraph(["成分計算に使う行列積は ", ref("mat_mult"), "、共役転置は ", ref("def_hermitian_positive_definite"), "、トレースは ", ref("def_trace"), " による。"]),
      paragraph([
        math(String.raw`n\in\mathbb{Z}_{\ge 1}`),
        "、",
        math(String.raw`A=(a_{ij}),\ B=(b_{ij}),\ C=(c_{ij})\in M(n;\mathbb{C})`),
        "、",
        math(String.raw`\lambda\in\mathbb{C}`),
        " とし、",
        math(String.raw`\langle\cdot,\cdot\rangle`),
        "、",
        math(String.raw`\overline{\phantom{z}}`),
        "、",
        math(String.raw`\mathrm{Re}`),
        " は ",
        "〔def_frobenius_inner_product〕", "、複素共役は ", ref("def_complex_conjugate"), "、実部は ", ref("def_real_imag_parts"), " のものとする。次が成り立つ。",
      ]),
      list([
        [
          "(0)（成分表示）",
          math(String.raw`\displaystyle \langle A,B\rangle=\mathrm{tr}(A^{*}B)=\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}`),
          "。",
        ],
        [
          "(1)（共役対称性）",
          math(String.raw`\langle B,A\rangle=\overline{\langle A,B\rangle}`),
          "。",
        ],
        [
          "(2)（第 2 変数についての線型性・第 1 変数についての共役線型性）",
          math(String.raw`\langle A,B+C\rangle=\langle A,B\rangle+\langle A,C\rangle`),
          "、",
          math(String.raw`\langle A,\lambda B\rangle=\lambda\langle A,B\rangle`),
          "、",
          math(String.raw`\langle A+B,C\rangle=\langle A,C\rangle+\langle B,C\rangle`),
          "、",
          math(String.raw`\langle \lambda A,B\rangle=\overline{\lambda}\langle A,B\rangle`),
          "。",
        ],
        [
          "(3)（正定値性）",
          math(String.raw`\displaystyle \langle A,A\rangle=\left(\sum_{i=1}^{n}\sum_{j=1}^{n}|a_{ij}|^2\right)_{\mathbb{C}}`),
          "。特に ",
          math(String.raw`\langle A,A\rangle`),
          " は ",
          ref("inclusion_rr_to_cc"),
          " による非負実数の像であり、",
          math(String.raw`\langle A,A\rangle=0_{\mathbb{C}}\iff A=O`),
          "。また ", ref("def_matrix_norm"), " で定義したノルムについて ",
          math(String.raw`\langle A,A\rangle=\left(\|A\|^2\right)_{\mathbb{C}}`),
          "。",
        ],
        [
          "(4)（Cauchy--Schwarz の不等式）",
          math(String.raw`|\langle A,B\rangle|\le\|A\|\,\|B\|`),
          "（左辺は ",
          ref("def_abs_arg"),
          " の絶対値）。",
        ],
        [
          "(5)（三角不等式）",
          math(String.raw`\|A+B\|\le\|A\|+\|B\|`),
          "。",
        ],
      ]),
      paragraph(["証明"]),
      paragraph([
        "Step 0: 複素共役の基本性質。",
        math(String.raw`z=(x,y),\ w=(u,v)\in\mathbb{C}`),
        " について ",
        ref("definition_of_cc"),
        " の演算を使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\overline{z+w}
&= \overline{(x+u,\ y+v)}
   \quad (\because \mathbb{C} \text{ の加法の定義}) \\
&= (x+u,\ -(y+v))
   \quad (\because \text{複素共役の定義}) \\
&= (x,-y)+(u,-v)
   \quad (\because \mathbb{R} \text{ の符号の計算と } \mathbb{C} \text{ の加法の定義}) \\
&= \overline{z}+\overline{w}
   \quad (\because \text{複素共役の定義})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\overline{z\,w}
&= \overline{(xu-yv,\ xv+yu)}
   \quad (\because \mathbb{C} \text{ の乗法の定義}) \\
&= (xu-yv,\ -(xv+yu))
   \quad (\because \text{複素共役の定義}) \\
&= \left(x u-(-y)(-v),\ x(-v)+(-y)u\right)
   \quad (\because \mathbb{R} \text{ の符号の計算}) \\
&= (x,-y)\cdot(u,-v)
   \quad (\because \mathbb{C} \text{ の乗法の定義}) \\
&= \overline{z}\cdot\overline{w}
   \quad (\because \text{複素共役の定義})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\overline{\overline{z}}
&= \overline{(x,-y)}
   \quad (\because \text{複素共役の定義}) \\
&= (x,y)
   \quad (\because \text{複素共役の定義}) \\
&= z
   \quad (\because z=(x,y))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\overline{z}\,z
&= (x,-y)\cdot(x,y)
   \quad (\because \text{複素共役の定義}) \\
&= (x\cdot x-(-y)\cdot y,\ x\cdot y+(-y)\cdot x)
   \quad (\because \mathbb{C} \text{ の乗法の定義}) \\
&= (x^2+y^2,\ 0)
   \quad (\because \mathbb{R} \text{ の符号の計算}) \\
&= \left(|z|^2\right)_{\mathbb{C}}
   \quad (\because \text{絶対値の基本性質 (2) と } \mathbb{R}\to\mathbb{C} \text{ の包含写像})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{Re}(z)
&= x
   \quad (\because \mathrm{Re} \text{ の定義}) \\
&\le \sqrt{x^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because x\le|x|=\sqrt{x^2}^{\,(\mathbb{R}_{\ge 0})}) \\
&\le \sqrt{x^2+y^2}^{\,(\mathbb{R}_{\ge 0})}
   \quad (\because \sqrt{\cdot} \text{ の単調性と } x^2\le x^2+y^2) \\
&= |z|
   \quad (\because \text{絶対値の基本性質 (1)})
\end{aligned}`,
      ),
      paragraph([
        "が成り立つ（用いた ",
        ref("definition_of_cc"),
        "、",
        ref("abs_basic_properties"),
        "、",
        ref("inclusion_rr_to_cc"),
        "、",
        ref("definition_of_sqrt_r_positive"),
        " は各行の ",
        math(String.raw`(\because\ \cdot)`),
        " に挙げたとおりである）。",
      ]),
      paragraph(["Step 1: (0)。行列の積の定義と ", ref("definition_of_cc"), " の加法・乗法より、"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(A^{*}B\right)
&= \sum_{i=1}^{n}\left(A^{*}B\right)_{ii}
   \quad (\because \mathrm{tr} \text{ の定義}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(A^{*}\right)_{ij}\,b_{ji}
   \quad (\because \text{行列の積の定義}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ji}}\,b_{ji}
   \quad (\because \left(A^{*}\right)_{ij}=\overline{a_{ji}}) \\
&= \sum_{j=1}^{n}\sum_{i=1}^{n}\overline{a_{ji}}\,b_{ji}
   \quad (\because \text{有限和の順序交換}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}
   \quad (\because \text{添字 } i,j \text{ の付け替え})
\end{aligned}`,
      ),
      paragraph(["Step 2: (1)。Step 0 の ", math(String.raw`\overline{z+w}=\overline{z}+\overline{w}`), "、", math(String.raw`\overline{zw}=\overline{z}\,\overline{w}`), "、", math(String.raw`\overline{\overline{z}}=z`), " より、"]),
      displayMath(
        String.raw`\begin{aligned}
\overline{\langle A,B\rangle}
&= \overline{\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{\overline{a_{ij}}\,b_{ij}}
   \quad (\because \overline{\phantom{z}} \text{ は加法的、有限和}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{\overline{a_{ij}}}\cdot\overline{b_{ij}}
   \quad (\because \overline{\phantom{z}} \text{ は乗法的}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{b_{ij}}\,a_{ij}
   \quad (\because \overline{\overline{z}}=z,\ \mathbb{C} \text{ の乗法の可換性}) \\
&= \langle B,A\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      paragraph(["Step 3: (2)。分配律と Step 0 の乗法性より、"]),
      displayMath(
        String.raw`\begin{aligned}
\langle A,B+C\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,(B+C)_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\left(b_{ij}+c_{ij}\right)
   \quad (\because \blkref{def_matrix_sum}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(\overline{a_{ij}}b_{ij}+\overline{a_{ij}}c_{ij}\right)
   \quad (\because \mathbb{C} \text{ の分配律}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}b_{ij}+\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}c_{ij}
   \quad (\because \text{有限和の分割}) \\
&= \langle A,B\rangle+\langle A,C\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\langle A,\lambda B\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,(\lambda B)_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\left(\lambda b_{ij}\right)
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\lambda\left(\overline{a_{ij}}b_{ij}\right)
   \quad (\because \mathbb{C} \text{ の乗法の可換性と結合律}) \\
&= \lambda\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}b_{ij}
   \quad (\because \text{有限和と元の積についての分配律}) \\
&= \lambda\langle A,B\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\langle A+B,C\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{(A+B)_{ij}}\;c_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}+b_{ij}}\;c_{ij}
   \quad (\because \blkref{def_matrix_sum}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(\overline{a_{ij}}+\overline{b_{ij}}\right)c_{ij}
   \quad (\because \text{Step 0 の } \overline{z+w}=\overline{z}+\overline{w}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(\overline{a_{ij}}c_{ij}+\overline{b_{ij}}c_{ij}\right)
   \quad (\because \mathbb{C} \text{ の分配律}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}c_{ij}+\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{b_{ij}}c_{ij}
   \quad (\because \text{有限和の分割}) \\
&= \langle A,C\rangle+\langle B,C\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\langle \lambda A,B\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{(\lambda A)_{ij}}\;b_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{\lambda a_{ij}}\;b_{ij}
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{\lambda}\,\overline{a_{ij}}\,b_{ij}
   \quad (\because \text{Step 0 の } \overline{zw}=\overline{z}\,\overline{w}) \\
&= \overline{\lambda}\sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}
   \quad (\because \text{有限和と元の積についての分配律}) \\
&= \overline{\lambda}\langle A,B\rangle
   \quad (\because \text{(0)})
\end{aligned}`,
      ),
      paragraph(["Step 4: (3)。Step 0 の ", math(String.raw`\overline{z}z=\left(|z|^2\right)_{\mathbb{C}}`), " より、"]),
      displayMath(
        String.raw`\begin{aligned}
\langle A,A\rangle
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,a_{ij}
   \quad (\because \text{(0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\left(|a_{ij}|^2\right)_{\mathbb{C}}
   \quad (\because \text{Step 0 の } \overline{z}z=\left(|z|^2\right)_{\mathbb{C}}) \\
&= \sum_{i=1}^{n}\left(\sum_{j=1}^{n}|a_{ij}|^2\right)_{\mathbb{C}}
   \quad (\because \blkref{real_inclusion_preserves_finite_sum}\ (m\to n,\ r_j\to|a_{ij}|^2)\ \text{を各 } i \text{ の内側の和へ同時適用}) \\
&= \left(\sum_{i=1}^{n}\sum_{j=1}^{n}|a_{ij}|^2\right)_{\mathbb{C}}
   \quad (\because \blkref{real_inclusion_preserves_finite_sum}\ (m\to n,\ j\to i,\ r_i\to\textstyle\sum_{j=1}^{n}|a_{ij}|^2)\ \text{を外側の和へ}) \\
&= \left(\Bigl(\sqrt{\textstyle\sum_{i=1}^{n}\sum_{j=1}^{n}|a_{ij}|^2}^{\,(\mathbb{R}_{\ge 0})}\Bigr)^2\right)_{\mathbb{C}}
   \quad (\because \blkref{definition_of_sqrt_r_positive}\ \text{の}\ y^2=x\ (x\to\textstyle\sum_{i=1}^{n}\sum_{j=1}^{n}|a_{ij}|^2\ \text{。}x\ge 0\ \text{は}\ \blkref{def_matrix_norm}\ \text{の根号の中})\ \text{を右辺から左辺へ}) \\
&= \left(\|A\|^2\right)_{\mathbb{C}}
   \quad (\because \blkref{def_matrix_norm}\ (K=\mathbb{C})\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`\langle A,A\rangle`),
        " は非負実数 ",
        math(String.raw`\|A\|^2`),
        " の ",
        ref("inclusion_rr_to_cc"),
        " による像である。",
        math(String.raw`\langle A,A\rangle=0_{\mathbb{C}}\iff A=O`),
        " は次の同値の鎖による。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\langle A,A\rangle=0_{\mathbb{C}}
&\iff \left(\|A\|^2\right)_{\mathbb{C}}=0_{\mathbb{C}}
   \quad (\because \text{上の鎖の } \langle A,A\rangle=\left(\|A\|^2\right)_{\mathbb{C}}) \\
&\iff \left(\|A\|^2\right)_{\mathbb{C}}=\left(0\right)_{\mathbb{C}}
   \quad (\because 0_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(0)=\left(0\right)_{\mathbb{C}}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ r_{\mathbb{C}}:=\iota_{\mathbb{R}\to\mathbb{C}}(r)\ (r\to 0)) \\
&\iff \|A\|^2=0
   \quad (\because \Rightarrow\ \text{は}\ \blkref{inclusion_rr_to_cc_is_injective}\ (a\to\|A\|^2,\ b\to 0)\text{、}\Leftarrow\ \text{は両辺に}\ \iota_{\mathbb{R}\to\mathbb{C}}\ \text{を施す}) \\
&\iff \|A\|\,\|A\|=0
   \quad (\because \blkref{square_of_real_number_is_product}\ (r\to\|A\|)) \\
&\iff \|A\|=0
   \quad (\because \Rightarrow\ \text{は}\ \blkref{real_product_of_nonzero_is_nonzero}\ (a, b\to\|A\|)\ \text{の対偶、}\Leftarrow\ \text{は}\ \|A\|\,\|A\|=\|A\|\cdot 0\ (\text{右の因子へ}\ \|A\|=0\ \text{を代入})\ =0\ (\blkref{real_times_zero_is_zero}\ (x\to\|A\|))) \\
&\iff A=O
   \quad (\because \blkref{matrix_norm_triangle_inequality}\ (1)\ (K=\mathbb{C}))
\end{aligned}`,
      ),
      paragraph([
        "Step 5: (4)。",
        math(String.raw`u:=\langle A,B\rangle\in\mathbb{C}`),
        " とおく。",
      ]),
      paragraph([
        "場合 1: ",
        math(String.raw`\|B\|=0`),
        " のとき。",
        ref("matrix_norm_triangle_inequality"),
        " (1)（",
        math(String.raw`K=\mathbb{C},\ A\to B`),
        "）の ",
        math(String.raw`\|B\|=0\Rightarrow B=O`),
        " より ",
        math(String.raw`B=O`),
        " であるから",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\,b_{ij}
   \quad (\because u \text{ の定義と (0)}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}\overline{a_{ij}}\cdot 0_{\mathbb{C}}
   \quad (\because B=O \text{ なので各成分 } b_{ij}=0_{\mathbb{C}}) \\
&= \sum_{i=1}^{n}\sum_{j=1}^{n}0_{\mathbb{C}}
   \quad (\because \blkref{complex_times_zero_is_zero}\ (z\to\overline{a_{ij}})\ \text{を各項へ}) \\
&= \sum_{i=1}^{n}0_{\mathbb{C}}
   \quad (\because \blkref{finite_sum_of_complex_zeros}\ (m\to n)\ \text{を各}\ i\ \text{の内側の和へ}) \\
&= 0_{\mathbb{C}}
   \quad (\because \blkref{finite_sum_of_complex_zeros}\ (m\to n)\ \text{を外側の和へ})
\end{aligned}`,
      ),
      paragraph([
        "となる。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|u|
&= |0_{\mathbb{C}}|
   \quad (\because \text{上の鎖 } u=0_{\mathbb{C}}) \\
&= 0
   \quad (\because \text{絶対値の基本性質}) \\
&= \|A\|\cdot 0
   \quad (\because \text{実数の } 0 \text{ との積は } 0) \\
&= \|A\|\,\|B\|
   \quad (\because \|B\|=0)
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`|u|=\|A\|\,\|B\|`),
        "（",
        ref("abs_basic_properties"),
        "）を得る。",
      ]),
      paragraph([
        "場合 2: ",
        math(String.raw`\|B\|>0`),
        " のとき。",
        math(String.raw`\beta:=\|B\|^2\in\mathbb{R}`),
        " とおき、",
        math(String.raw`\beta_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記とする。",
        math(String.raw`\|B\|>0`),
        " より ",
        math(String.raw`\beta=\|B\|\,\|B\|>0`),
        "（",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正）なので ",
        math(String.raw`\beta\neq 0`),
        " であり、",
        ref("real_inclusion_preserves_inverse"),
        "（",
        math(String.raw`r \to \beta`),
        "）により ",
        math(String.raw`\beta_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        " かつ ",
        math(String.raw`\bigl(\beta^{-1}\bigr)_{\mathbb{C}}=\bigl(\beta_{\mathbb{C}}\bigr)^{-1}`),
        " である。",
        ref("def_complex_quotient"),
        "（",
        math(String.raw`z \to \overline{u},\ w \to \beta_{\mathbb{C}}`),
        "）により",
      ]),
      displayMath(String.raw`t:=\frac{\overline{u}}{\beta_{\mathbb{C}}}=\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\in\mathbb{C}`),
      paragraph([
        "とおく。",
        math(String.raw`q:=|u|^2/\|B\|^2\in\mathbb{R}`),
        "（",
        math(String.raw`\mathbb{R}`),
        " の商。",
        math(String.raw`\|B\|^2=\beta\neq 0`),
        "）とおく。",
      ]),
      paragraph([
        "準備（",
        math(String.raw`\overline{t}=u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}`),
        "）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{t}
&= \overline{\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}}
&&(\because\ t\ \text{の定義})\\
&= \overline{\overline{u}}\;\overline{\bigl(\beta_{\mathbb{C}}\bigr)^{-1}}
&&\bigl(\because\ \blkref{complex_conjugate_of_product}\ (z \to \overline{u},\ w \to (\beta_{\mathbb{C}})^{-1})\bigr)\\
&= u\,\overline{\bigl(\beta_{\mathbb{C}}\bigr)^{-1}}
&&(\because\ \text{Step 0 の}\ \overline{\overline{z}}=z\ (z \to u))\\
&= u\,\bigl(\overline{\beta_{\mathbb{C}}}\bigr)^{-1}
&&(\because\ \blkref{complex_conjugate_of_inverse}\ (w \to \beta_{\mathbb{C}}))\\
&= u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_conjugate_of_real_inclusion}\ (r \to \beta))
\end{aligned}`),
      paragraph([
        "準備（",
        math(String.raw`(\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}=q_{\mathbb{C}}`),
        "）。",
      ]),
      displayMath(String.raw`\begin{aligned}
(\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&= \bigl(|u|^2\bigr)_{\mathbb{C}}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_conjugate_times_self}\ (z \to u))\\
&= \bigl(|u|^2\bigr)_{\mathbb{C}}\,\bigl(\beta^{-1}\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_inverse}\ (r \to \beta)\ \text{を右辺から左辺へ})\\
&= \bigl(|u|^2\,\beta^{-1}\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to |u|^2,\ b \to \beta^{-1}))\\
&= \bigl(|u|^2\,(\|B\|^2)^{-1}\bigr)_{\mathbb{C}}
&&(\because\ \beta\ \text{の定義})\\
&= \Bigl(\frac{|u|^2}{\|B\|^2}\Bigr)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{の商}\ x/y = x\,y^{-1}\ \text{を右辺から左辺へ})\\
&= q_{\mathbb{C}}
&&(\because\ q\ \text{の定義})
\end{aligned}`),
      paragraph(["(2)(1) を展開すると"]),
      displayMath(
        String.raw`\begin{aligned}
0 &\le \left\|A-tB\right\|^2 \\
\left(\left\|A-tB\right\|^2\right)_{\mathbb{C}}
&= \langle A-tB,\ A-tB\rangle
   \quad (\because \text{(3)}) \\
&= \langle A,A\rangle-\langle A,tB\rangle-\langle tB,A\rangle+\langle tB,tB\rangle
   \quad (\because \text{(2) を各変数に適用}) \\
&= \langle A,A\rangle-t\langle A,B\rangle-\overline{t}\langle B,A\rangle
   +\overline{t}\,t\,\langle B,B\rangle
   \quad (\because \text{(2)})
\end{aligned}`,
      ),
      paragraph(["三つの積の項を順に計算すると"]),
      displayMath(String.raw`\begin{aligned}
t\langle A,B\rangle
&= t\,u
&&(\because\ u\ \text{の定義})\\
&= \Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\,u
&&(\because\ t\ \text{の定義})\\
&= \overline{u}\,\Bigl(\bigl(\beta_{\mathbb{C}}\bigr)^{-1}u\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \overline{u}\,\Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= q_{\mathbb{C}}
&&(\because\ \text{準備の}\ (\overline{u}\,u)\,(\beta_{\mathbb{C}})^{-1}=q_{\mathbb{C}})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\overline{t}\langle B,A\rangle
&= \overline{t}\;\overline{\langle A,B\rangle}
&&(\because\ \text{(1)})\\
&= \overline{t}\;\overline{u}
&&(\because\ u\ \text{の定義})\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\,\overline{u}
&&(\because\ \text{準備の}\ \overline{t}=u\,(\beta_{\mathbb{C}})^{-1})\\
&= u\,\Bigl(\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\overline{u}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= u\,\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (u\,\overline{u})\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= q_{\mathbb{C}}
&&(\because\ \text{準備の}\ (\overline{u}\,u)\,(\beta_{\mathbb{C}})^{-1}=q_{\mathbb{C}})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\overline{t}\,t\,\langle B,B\rangle
&= \bigl(\overline{t}\,t\bigr)\,\bigl(\|B\|^2\bigr)_{\mathbb{C}}
&&(\because\ \text{(3)}\ (A \to B)\ \text{の}\ \langle B,B\rangle=(\|B\|^2)_{\mathbb{C}})\\
&= \bigl(\overline{t}\,t\bigr)\,\beta_{\mathbb{C}}
&&(\because\ \beta\ \text{の定義})\\
&= \Bigl(\overline{t}\,\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigr)\,\beta_{\mathbb{C}}
&&(\because\ t\ \text{の定義})\\
&= \Bigl(\Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigr)\,\beta_{\mathbb{C}}
&&(\because\ \text{準備の}\ \overline{t}=u\,(\beta_{\mathbb{C}})^{-1})\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigl(\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\,\beta_{\mathbb{C}}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\Bigl(\overline{u}\,\Bigl(\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\beta_{\mathbb{C}}\Bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\bigl(\overline{u}\,1_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (\beta_{\mathbb{C}} \in \mathbb{C}^{\times})\bigr)\\
&= \Bigl(u\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)\,\overline{u}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= u\,\Bigl(\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\overline{u}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= u\,\Bigl(\overline{u}\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (u\,\overline{u})\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (\overline{u}\,u)\,\bigl(\beta_{\mathbb{C}}\bigr)^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= q_{\mathbb{C}}
&&(\because\ \text{準備の}\ (\overline{u}\,u)\,(\beta_{\mathbb{C}})^{-1}=q_{\mathbb{C}})
\end{aligned}`),
      paragraph(["となり、合わせて"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left\|A-tB\right\|^2\right)_{\mathbb{C}}
&= \langle A,A\rangle-t\langle A,B\rangle-\overline{t}\langle B,A\rangle+\overline{t}\,t\,\langle B,B\rangle
&&(\because\ \text{上の展開式})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-t\langle A,B\rangle-\overline{t}\langle B,A\rangle+\overline{t}\,t\,\langle B,B\rangle
&&(\because\ \text{(3) の}\ \langle A,A\rangle=\left(\|A\|^2\right)_{\mathbb{C}})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-q_{\mathbb{C}}-\overline{t}\langle B,A\rangle+\overline{t}\,t\,\langle B,B\rangle
&&(\because\ \text{直前の}\ t\langle A,B\rangle\ \text{の鎖})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-q_{\mathbb{C}}-q_{\mathbb{C}}+\overline{t}\,t\,\langle B,B\rangle
&&(\because\ \text{直前の}\ \overline{t}\langle B,A\rangle\ \text{の鎖})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-q_{\mathbb{C}}-q_{\mathbb{C}}+q_{\mathbb{C}}
&&(\because\ \text{直前の}\ \overline{t}\,t\,\langle B,B\rangle\ \text{の鎖})\\
&= \Bigl(\Bigl(\left(\|A\|^2\right)_{\mathbb{C}}+\bigl(-q_{\mathbb{C}}\bigr)\Bigr)+\bigl(-q_{\mathbb{C}}\bigr)\Bigr)+q_{\mathbb{C}}
&&(\because\ \blkref{def_complex_difference}\ \text{を 2 か所へ})\\
&= \Bigl(\left(\|A\|^2\right)_{\mathbb{C}}+\bigl(-q_{\mathbb{C}}\bigr)\Bigr)+\Bigl(\bigl(-q_{\mathbb{C}}\bigr)+q_{\mathbb{C}}\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律})\\
&= \Bigl(\left(\|A\|^2\right)_{\mathbb{C}}+\bigl(-q_{\mathbb{C}}\bigr)\Bigr)+0_{\mathbb{C}}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to q_{\mathbb{C}})\bigr)\\
&= \left(\|A\|^2\right)_{\mathbb{C}}+\bigl(-q_{\mathbb{C}}\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元})\\
&= \left(\|A\|^2\right)_{\mathbb{C}}-q_{\mathbb{C}}
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ})\\
&= \left(\|A\|^2-q\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_difference}\ (y \to \|A\|^2,\ z \to q))\\
&= \left(\|A\|^2-\frac{|u|^2}{\|B\|^2}\right)_{\mathbb{C}}
&&(\because\ q\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "上の鎖の両端に ",
        ref("inclusion_rr_to_cc_is_injective"),
        "（",
        math(String.raw`a \to \|A-tB\|^2,\ b \to \|A\|^2-\frac{|u|^2}{\|B\|^2}`),
        "）を当てて、実数の等式 ",
        math(String.raw`\|A-tB\|^2=\|A\|^2-|u|^2/\|B\|^2`),
        " を得る。これと ",
        ref("matrix_norm_triangle_inequality"),
        " (1) から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0 &\le \|A-tB\|^2
   \quad (\because \text{ノルムの基本性質（非退化性・斉次性・三角不等式）の (1)}) \\
  &= \|A\|^2-\frac{|u|^2}{\|B\|^2}
   \quad (\because \text{直前の実数の等式})
\end{aligned}`,
      ),
      paragraph(["である。これを移項して"]),
      displayMath(
        String.raw`\begin{aligned}
\frac{|u|^2}{\|B\|^2}
&= \|A\|^2-\left(\|A\|^2-\frac{|u|^2}{\|B\|^2}\right)
   \quad (\because \mathbb{R} \text{ の四則}) \\
&\le \|A\|^2-0
   \quad (\because \text{直前の } 0\le\|A\|^2-|u|^2/\|B\|^2 \text{ と、} \mathbb{R} \text{ で引く数が大きいほど差は小さいこと}) \\
&= \|A\|^2
   \quad (\because \mathbb{R} \text{ の四則})
\end{aligned}`,
      ),
      paragraph(["を得る。したがって"]),
      displayMath(
        String.raw`\begin{aligned}
|u|^2
&= \frac{|u|^2}{\|B\|^2}\cdot\|B\|^2
   \quad (\because \|B\|^2>0 \text{ と } \mathbb{R} \text{ の四則}) \\
&\le \|A\|^2\cdot\|B\|^2
   \quad (\because \text{直前の不等式の両辺に正の数 } \|B\|^2 \text{ を掛ける}) \\
&= \left(\|A\|\,\|B\|\right)^2
   \quad (\because \mathbb{R} \text{ の乗法の可換性と結合性})
\end{aligned}`,
      ),
      paragraph([
        "を得る。",
        math(String.raw`|u|\ge 0`),
        " かつ ",
        math(String.raw`\|A\|\,\|B\|\ge 0`),
        " なので非負実数の平方の単調性（",
        ref("matrix_norm_triangle_inequality"),
        " の証明 Step 0）により ",
        math(String.raw`|u|\le\|A\|\,\|B\|`),
        "。",
      ]),
      paragraph(["Step 6: (5)。(3)(2)(1) より"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\|A+B\|^2\right)_{\mathbb{C}}
&= \langle A+B,\ A+B\rangle
   \quad (\because \text{(3)}) \\
&= \langle A,A\rangle+\langle A,B\rangle+\langle B,A\rangle+\langle B,B\rangle
   \quad (\because \text{(2)}) \\
&= \left(\|A\|^2\right)_{\mathbb{C}}
   + \left(u+\overline{u}\right)
   + \left(\|B\|^2\right)_{\mathbb{C}}
   \quad (\because \text{(1),(3)},\ u=\langle A,B\rangle)
\end{aligned}`,
      ),
      paragraph([
        "ここで ",
        math(String.raw`u=(x,y)`),
        " と書けば",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u+\overline{u}
&= (x,y)+(x,-y)
   \quad (\because u=(x,y) \text{ と複素共役の定義}) \\
&= (2x,\ 0)
   \quad (\because \mathbb{C} \text{ の加法の定義と } \mathbb{R} \text{ の計算}) \\
&= \left(2\,\mathrm{Re}(u)\right)_{\mathbb{C}}
   \quad (\because \mathrm{Re} \text{ の定義と } \mathbb{R}\to\mathbb{C} \text{ の包含写像})
\end{aligned}`,
      ),
      paragraph(["であるから、"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\|A+B\|^2\right)_{\mathbb{C}}
&= \left(\|A\|^2\right)_{\mathbb{C}}
   + \left(u+\overline{u}\right)
   + \left(\|B\|^2\right)_{\mathbb{C}}
   \quad (\because \text{上の 3 段の鎖}) \\
&= \left(\|A\|^2\right)_{\mathbb{C}}
   + \left(2\,\mathrm{Re}(u)\right)_{\mathbb{C}}
   + \left(\|B\|^2\right)_{\mathbb{C}}
   \quad (\because u+\overline{u} \text{ の鎖}) \\
&= \left(\|A\|^2+2\,\mathrm{Re}(u)+\|B\|^2\right)_{\mathbb{C}}
   \quad (\because \iota_{\mathbb{R}\to\mathbb{C}} \text{ は加法を保つ})
\end{aligned}`,
      ),
      paragraph([
        "である。したがって、Step 0 の ",
        math(String.raw`\mathrm{Re}(u)\le|u|`),
        " と Step 5 の (4) を使って",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|A+B\|^2
&= \|A\|^2+2\,\mathrm{Re}(u)+\|B\|^2
   \quad (\because \text{上の鎖と } \blkref{inclusion_rr_to_cc_is_injective}\ (a \to \|A+B\|^2,\ b \to \|A\|^2+2\,\mathrm{Re}(u)+\|B\|^2)) \\
&\le \|A\|^2+2|u|+\|B\|^2
   \quad (\because \text{Step 0 の } \mathrm{Re}(u)\le |u|) \\
&\le \|A\|^2+2\|A\|\,\|B\|+\|B\|^2
   \quad (\because \text{Step 5 の Cauchy--Schwarz の不等式}) \\
&= \left(\|A\|+\|B\|\right)^2
   \quad (\because \mathbb{R} \text{ の分配律})
\end{aligned}`,
      ),
      paragraph([
        "となる。両辺とも非負実数（",
        math(String.raw`0\le\|A+B\|`),
        "、",
        math(String.raw`0\le\|A\|+\|B\|`),
        "。ノルムの非負性）なので、含意の鎖",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\|A+B\|^2\le\left(\|A\|+\|B\|\right)^2
   &&(\because\ \text{上の鎖}) \\
\Longrightarrow\ &\|A+B\|\le\|A\|+\|B\|
   &&(\because\ \text{非負実数の平方の単調性（「ノルムの基本性質（非退化性・斉次性・三角不等式）」の証明 Step 0）を } u=\|A+B\|,\ v=\|A\|+\|B\| \text{ に当てた})
\end{aligned}`,
      ),
      paragraph([
        "により (5) が従う（Step 0 の補題は ",
        ref("matrix_norm_triangle_inequality"),
        " の証明にある）。",
      ]),
    ],
  },
  {
    id: "note_exp_conjugation_proof_008_theorem_exp_ad_series_unused_by_chapter_goals",
    targets: ["matrix_exp_conjugation"],
    title: { tex: String.raw`\exp(\mathrm{ad}_X)(Y) \text{ の級数展開}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/005_exp_conjugation_proof.ts の定理ブロック exp_conjugation_proof_008_theorem_exp_ad_series。labels: brianhall_exc14。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`n\in\mathbb{Z}_{\ge 1}`),
        " とし、",
        math(String.raw`\forall X, Y \in \mathrm{M}(n,\mathbb{C})`),
        " について考える。ここで ",
        math(String.raw`\mathrm{ad}_X:\mathrm{M}(n,\mathbb{C})\to\mathrm{M}(n,\mathbb{C})`),
        " は ",
        ref("def_ad_X_matrix"),
        " の写像 ",
        math(String.raw`Z\mapsto[X,Z]=XZ-ZX`),
        "、",
        math(String.raw`\mathrm{ad}_X^{m}`),
        "（",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        "）は ",
        ref("ad_binomial"),
        " の再帰 ",
        math(String.raw`\mathrm{ad}_X^{0}(Y)=Y,\ \mathrm{ad}_X^{m+1}(Y)=[X,\mathrm{ad}_X^{m}(Y)]`),
        " で定まる ",
        math(String.raw`m`),
        " 重交換子、",
        math(String.raw`\exp(\mathrm{ad}_X):=\exp(\mathrm{ad}_X)`),
        " は ",
        ref("def_exp"),
        " の指数写像を有限次元 ",
        math(String.raw`\mathbb{C}`),
        "-線型空間 ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        "（次元 ",
        math(String.raw`n^2`),
        "、ノルムは ",
        ref("def_matrix_norm"),
        "）の自己準同型 ",
        math(String.raw`\mathrm{ad}_X`),
        " に適用したものとする。このとき右辺の級数は ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        " において収束し、",
      ]),
      displayMath(
        String.raw`\exp(\mathrm{ad}_X)(Y)
= \sum_{n=0}^{\infty} \frac{1}{n!}
  \underbrace{[X,[X,\dots,[X,Y]\dots]]}_{n\text{ times}}
= Y + [X,Y] + \tfrac{1}{2}[X,[X,Y]] + \tfrac{1}{6}[X,[X,[X,Y]]] + \cdots`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`n=0`),
        " のときは ",
        math(String.raw`Y`),
        " とする）。",
      ]),
      paragraph(["証明"]),
      paragraph([
        ref("matrix_exp_conjugation"),
        " を ",
        math(String.raw`K:=\mathbb{C}`),
        " として適用する（同ブロックは Lie 群論を使わず、",
        ref("ad_binomial"),
        "（純代数）と ",
        ref("real_exp_series_converges"),
        "・",
        ref("matrix_norm_submultiplicativity"),
        "・",
        ref("matrix_exp_series_converges"),
        " だけから証明されているので、循環しない）。",
      ]),
      paragraph([
        "Step 1: 記号の一致。",
        ref("ad_binomial"),
        " の再帰の定義より ",
        math(String.raw`m\in\mathbb{Z}_{\ge 0}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}_X^{m}(Y)
&= \underbrace{\left[X,\left[X,\dots,\left[X,Y\right]\dots\right]\right]}_{m\text{ times}}
   \quad (\because \mathrm{ad}_X^m \text{ の再帰的定義}\ \blkref{ad_binomial})
\end{aligned}
\qquad (m=0 \text{ のときは } Y)`,
      ),
      paragraph([
        "であるから、主張の右辺は ",
        math(String.raw`\sum_{m=0}^{\infty}\frac{1}{m!}\mathrm{ad}_X^{m}(Y)`),
        " に他ならない。",
      ]),
      paragraph([
        "Step 2: 収束。",
        ref("matrix_exp_conjugation"),
        " (1) より、級数 ",
        math(String.raw`\sum_{m=0}^{\infty}\frac{1}{m!}\mathrm{ad}_X^{m}(Y)`),
        " は ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        " において収束する。より正確には、同ブロックの証明 Step 6 で有限和 ",
        math(String.raw`P_N=\sum_{m=0}^{N}\frac{1}{m!}\mathrm{ad}_X^{m}(Y)`),
        " が ",
        math(String.raw`\exp(X)Y\exp(-X)`),
        " に収束することが示されている。",
      ]),
      paragraph([
        "Step 3: 等号。",
        ref("matrix_exp_conjugation"),
        " の証明 Step 1 より ",
        math(String.raw`\mathrm{ad}_X\in\mathrm{End}\!\left(\mathrm{M}(n,\mathbb{C})\right)`),
        " であり、",
        ref("def_exp"),
        " と ",
        ref("exp_converges"),
        " により ",
        math(String.raw`\exp(\mathrm{ad}_X)`),
        " が定まって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(\mathrm{ad}_X)(Y)
&= \exp\!\left(\mathrm{ad}_X\right)(Y)
   &&(\because\ \exp(\mathrm{ad}_X):=\exp(\mathrm{ad}_X)\ \text{という本定理の主張での記号の定め方}) \\
&= \lim_{N\to\infty}P_N
   &&(\because\ \text{指数写像の定義}\ \blkref{def_exp}\ \text{と級数の収束}\ \blkref{exp_converges}\ \text{および}\ \blkref{matrix_exp_conjugation}\ \text{の (2) の第 2 の等号。}\ P_N\ \text{は Step 2 の有限和}) \\
&= \sum_{m=0}^{\infty}\frac{1}{m!}\,\mathrm{ad}_X^{m}(Y)
   &&(\because\ \text{無限級数の値は部分和の列の極限であること})
\end{aligned}`,
      ),
      paragraph(["が成り立つ。Step 1 の記号の一致と合わせて主張を得る。"]),
      paragraph([
        "解析（非可算集合 ",
        math(String.raw`\mathbb{R}/\mathbb{C}`),
        " の極限）を使うのは Step 2・Step 3 の極限操作だけであり、その根拠は ",
        ref("matrix_completeness"),
        "（",
        math(String.raw`\mathbb{R}`),
        " の完備性）である。Step 1 は ",
        math(String.raw`\mathrm{M}(n,\mathbb{C})`),
        " の環構造だけを使う純代数的な議論である。",
      ]),
    ],
  },
  {
    id: "note_calc_formulae_definition_maximum_value_of_real_family_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus", "max_eigenvalue_of_V_plus_simple"],
    title: { text: "実数の族の最大値" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_00_09.ts の定義ブロック calc_formulae_definition_maximum_value_of_real_family。labels: def_maximum_value_of_real_family。定義文を保存する。）"]),
      paragraph([
        "集合 ",
        math(String.raw`S`),
        " と、",
        math(String.raw`S`),
        " の元 ",
        math(String.raw`i`),
        " ごとに一つの実数 ",
        math(String.raw`x_i \in \mathbb{R}`),
        " を与える族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " について、実数 ",
        math(String.raw`m \in \mathbb{R}`),
        " が族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " の最大値であるとは、次の二つが成り立つことをいう。",
      ]),
      displayMath(String.raw`\text{(1)}\quad \text{ある}\ i_0 \in S\ \text{について}\ x_{i_0} = m,
\qquad
\text{(2)}\quad \text{すべての}\ i \in S\ \text{について}\ x_i \leq m`),
      paragraph([
        "順序 ",
        math(String.raw`\leq`),
        " は ",
        math(String.raw`\mathbb{R}`),
        " の順序である。",
      ]),
    ],
  },
  {
    id: "note_calc_formulae_claim_maximum_value_of_real_family_is_unique_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus", "max_eigenvalue_of_V_plus_simple"],
    title: { text: "実数の族の最大値は一つしかない" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_00_09.ts の主張ブロック calc_formulae_claim_maximum_value_of_real_family_is_unique。labels: maximum_value_of_real_family_is_unique。主張文と証明を保存する。）"]),
      paragraph([
        "集合 ",
        math(String.raw`S`),
        " 上の実数の族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " について、",
        math(String.raw`m, m' \in \mathbb{R}`),
        " がどちらも ",
        "〔def_maximum_value_of_real_family〕",
        " の意味で族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " の最大値ならば、",
        math(String.raw`m = m'`),
        " である。",
      ]),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`x_{i_0} = m`),
        " となる ",
        math(String.raw`i_0 \in S`),
        " と、",
        math(String.raw`x_{i_0'} = m'`),
        " となる ",
        math(String.raw`i_0' \in S`),
        " を取る。",
      ]),
      displayMath(String.raw`i_0,\ i_0' \in S\ \text{が取れる}
\qquad \bigl(\because\ m, m'\ \text{それぞれについて}\ \text{〔def\_maximum\_value\_of\_real\_family〕}\ \text{の (1)}\bigr)`),
      displayMath(String.raw`\begin{aligned}
m
&= x_{i_0}
&&\bigl(\because\ i_0\ \text{の取り方}\bigr)\\
&\leq m'
&&\bigl(\because\ m'\ \text{について}\ \text{〔def\_maximum\_value\_of\_real\_family〕}\ \text{(2) を}\ i = i_0\ \text{で使う}\bigr)
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
m'
&= x_{i_0'}
&&\bigl(\because\ i_0'\ \text{の取り方}\bigr)\\
&\leq m
&&\bigl(\because\ m\ \text{について}\ \text{〔def\_maximum\_value\_of\_real\_family〕}\ \text{(2) を}\ i = i_0'\ \text{で使う}\bigr)
\end{aligned}`),
      paragraph(["である。よって"]),
      displayMath(String.raw`m = m'
\qquad \bigl(\because\ \text{上の二本の鎖の}\ m \leq m'\ \text{と}\ m' \leq m\ \text{に}\ \mathbb{R}\ \text{の順序の反対称律を使う}\bigr)`),
      paragraph(["である。"]),
    ],
  },
  {
    id: "note_calc_formulae_definition_max_of_real_family_unused_by_chapter_goals",
    targets: ["eigenvalues_of_V_plus", "max_eigenvalue_of_V_plus_simple"],
    title: { text: "実数の族の最大値の記号 max" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_00_09.ts の定義ブロック calc_formulae_definition_max_of_real_family。labels: def_max_of_real_family。定義文を保存する。）"]),
      paragraph([
        "集合 ",
        math(String.raw`S`),
        " 上の実数の族 ",
        math(String.raw`(x_i)_{i \in S}`),
        " が ",
        "〔def_maximum_value_of_real_family〕",
        " の意味の最大値をもつとき、その最大値を",
      ]),
      displayMath(String.raw`\max_{i \in S} x_i \in \mathbb{R}`),
      paragraph([
        "と書く。最大値は ",
        "〔maximum_value_of_real_family_is_unique〕",
        " により一つしかないので、この記号は一つの実数を指す。",
        math(String.raw`S`),
        " が文脈から分かるときは ",
        math(String.raw`\max_{i} x_i`),
        " とも書く。",
      ]),
    ],
  },
  {
    id: "note_evensector_003a_definition_check_index_set_distinct_angles_congruence_and_self_conjugate_unused_by_chapter_goals",
    targets: ["def_check_index_set"],
    title: { tex: String.raw`\check{\mathcal{M}} \text{ の相異なる運動量・共役添字の言い換え・自己共役点}` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_reduction_to_A_theta.ts の定義ブロック evensector_003a_definition_check_index_set（labels: def_check_index_set）の statement の (1) の前半・(3)・(4) と、",
        "添字の周期性を述べる主張に触れた文、証明の (1)（その後半の証明は次の項目に退避してある）・(3)・(4) を退避した。",
        "本文で ",
        ref("def_check_index_set"),
        " を引く箇所は (2) と (5) だけを使う。番号はもとの (1)〜(5) のものを保つ。）",
      ]),
      paragraph([
        "（もとの statement の文）この章で添字の周期性を述べる主張は ",
        "〔half_integer_checkZ_periodicity〕",
        " と ",
        "〔half_integer_checkY_periodicity〕",
        " である。これらは、計算の途中で ",
        math(String.raw`\check{\mathcal{M}}`),
        " の外に現れた添字を ",
        math(String.raw`\check{\mathcal{M}}`),
        " の中へ引き戻すための橋渡しなので、",
        math(String.raw`\mathbb{Z}`),
        " で述べる必要がある。",
      ]),
      list([
        [
          math(
            String.raw`\text{(1) 相異なる } M_{\mathrm{col}} \text{ 個の運動量：}\quad
\mu, \nu \in \check{\mathcal{M}},\ \mu \neq \nu \implies \tilde\theta_\mu \neq \tilde\theta_\nu`,
          ),
        ],
        [
          math(
            String.raw`\text{(3) 共役添字の言い換え：}\quad \left(M_{\mathrm{col}}+1-\mu\right) - \left(1-\mu\right) = M_{\mathrm{col}},
\quad \text{すなわち } 1-\mu \equiv M_{\mathrm{col}}+1-\mu \pmod M_{\mathrm{col}}`,
          ),
        ],
        [
          math(
            String.raw`\text{(4) 自己共役点：}\quad
\mu \in \check{\mathcal{M}},\ M_{\mathrm{col}}+1-\mu = \mu
\iff M_{\mathrm{col}} \text{ が奇数かつ } \mu = \tfrac{M_{\mathrm{col}}+1}{2}`,
          ),
          "。このとき ",
          math(String.raw`\tilde\theta_\mu = \pi`),
          "。",
        ],
      ]),
      paragraph(["証明。"]),
      paragraph([
        "(1) ",
        ref("def_theta_tilde"),
        " より ",
        math(String.raw`\tilde\theta_\mu = \dfrac{2\pi\left(\mu-\frac12\right)}{M_{\mathrm{col}}}`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tilde\theta_\nu - \tilde\theta_\mu
&= \frac{2\pi\left(\nu-\frac12\right)}{M_{\mathrm{col}}} - \frac{2\pi\left(\mu-\frac12\right)}{M_{\mathrm{col}}}
&&\bigl(\because \blkref{def_theta_tilde}\text{ の } \tilde\theta \text{ の定義}\bigr) \\
&= \frac{2\pi}{M_{\mathrm{col}}}\left(\nu - \mu\right)
&&\bigl(\because \text{通分と分配法則}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。",
        ref("pi_is_positive"),
        " の ",
        math(String.raw`0 < \pi`),
        " と ",
        math(String.raw`0 < 2`),
        " から、",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正（",
        math(String.raw`\mathbb{R}`),
        " は順序体 ",
        ref("set_and_algebra_notation"),
        "）なので ",
        math(String.raw`0 < 2\pi`),
        " である。",
        math(String.raw`M_{\mathrm{col}} \geq 2 > 0`),
        " と、",
        math(String.raw`\mathbb{R}`),
        " で正の数の逆数は正（同じく順序体）であることから ",
        math(String.raw`0 < \frac{1}{M_{\mathrm{col}}}`),
        "、これと ",
        math(String.raw`0 < 2\pi`),
        " の積で ",
        math(String.raw`\frac{2\pi}{M_{\mathrm{col}}} > 0`),
        " なので、",
        math(String.raw`\mu \neq \nu`),
        " なら ",
        math(String.raw`\tilde\theta_\mu \neq \tilde\theta_\nu`),
        "。",
      ]),
      paragraph([
        "(3) ",
        math(String.raw`(M_{\mathrm{col}}+1-\mu) - (1-\mu) = M_{\mathrm{col}}`),
        " は展開するだけである。",
        ref("def_delta_M"),
        " の合同の意味により、差が ",
        math(String.raw`M_{\mathrm{col}}`),
        " の倍数であることが ",
        math(String.raw`1-\mu \equiv M_{\mathrm{col}}+1-\mu \pmod M_{\mathrm{col}}`),
        " である。",
      ]),
      paragraph([
        "(4) ",
        math(String.raw`M_{\mathrm{col}}+1-\mu = \mu`),
        " は ",
        math(String.raw`M_{\mathrm{col}}+1 = 2\mu`),
        " と同値であり、これは ",
        math(String.raw`\mu = \frac{M_{\mathrm{col}}+1}{2}`),
        " と同値である。",
        math(String.raw`\mu \in \mathbb{Z}`),
        " なので ",
        math(String.raw`M_{\mathrm{col}}+1`),
        " は偶数、すなわち ",
        math(String.raw`M_{\mathrm{col}}`),
        " は奇数でなければならない。逆に ",
        math(String.raw`M_{\mathrm{col}}`),
        " が奇数なら ",
        math(String.raw`\frac{M_{\mathrm{col}}+1}{2} \in \mathbb{Z}`),
        " であり、",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        " と併せて ",
        math(String.raw`1 \leq \frac{M_{\mathrm{col}}+1}{2} \leq M_{\mathrm{col}}`),
        "（右の不等式は ",
        math(String.raw`M_{\mathrm{col}}+1 \leq 2M_{\mathrm{col}} \iff 1 \leq M_{\mathrm{col}}`),
        "）なので ",
        math(String.raw`\frac{M_{\mathrm{col}}+1}{2} \in \check{\mathcal{M}}`),
        "。このとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tilde\theta_{\frac{M_{\mathrm{col}}+1}{2}}
&= \frac{2\pi\left(\frac{M_{\mathrm{col}}+1}{2}-\frac12\right)}{M_{\mathrm{col}}}
&&\bigl(\because \blkref{def_theta_tilde}\text{ の } \tilde\theta \text{ の定義}\bigr) \\
&= \frac{2\pi\cdot\frac{M_{\mathrm{col}}}{2}}{M_{\mathrm{col}}}
&&\bigl(\because \tfrac{M_{\mathrm{col}}+1}{2}-\tfrac12 = \tfrac{M_{\mathrm{col}}}{2}\bigr) \\
&= \pi
&&\bigl(\because \text{約分}\bigr)
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_evensector_003a_definition_check_index_set_theta_tilde_range_unused_by_chapter_goals",
    targets: ["def_check_index_set"],
    title: { tex: String.raw`\mu \in \check{\mathcal{M}} \implies 0 < \tilde\theta_\mu < 2\pi` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_reduction_to_A_theta.ts の定義ブロック evensector_003a_definition_check_index_set（labels: def_check_index_set）の (1) の後半「",
        math(String.raw`0 < \tilde\theta_\mu < 2\pi`),
        "」と、証明の (1) の最後の 2 段落を退避した。下の「同じ式」と「上の ",
        math(String.raw`0 < \frac{1}{M_{\mathrm{col}}}`),
        "」は、もと本文の ",
        ref("def_check_index_set"),
        " の証明の (1) で、いまは直前の項目に退避した ",
        math(String.raw`\tilde\theta_\nu - \tilde\theta_\mu = \frac{2\pi}{M_{\mathrm{col}}}(\nu-\mu)`),
        " と ",
        math(String.raw`0 < \frac{1}{M_{\mathrm{col}}}`),
        " を指す。）",
      ]),
      paragraph([
        "（もとの (1) の後半）",
        math(String.raw`\mu \in \check{\mathcal{M}} \implies 0 < \tilde\theta_\mu < 2\pi`),
        "。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "同じ式は ",
        math(String.raw`\mu \mapsto \tilde\theta_\mu`),
        " が狭義単調増加であることを与えるので、",
        math(String.raw`1 \leq \mu \leq M_{\mathrm{col}}`),
        " では",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tilde\theta_1
&=\frac{2\pi\left(1-\frac12\right)}{M_{\mathrm{col}}}
&&\left(\because\ \blkref{def_theta_tilde}\text{ の }\tilde\theta\text{ の定義}\right)\\
&=\frac{\pi}{M_{\mathrm{col}}}
&&\left(\because\ \mathbb R\text{ の四則}\right)\\
&\leq\tilde\theta_\mu
&&\left(\because\ 1\leq\mu\text{ と }\mu\mapsto\tilde\theta_\mu\text{ の単調増加}\right)\\
&\leq\tilde\theta_{M_{\mathrm{col}}}
&&\left(\because\ \mu\leq M_{\mathrm{col}}\text{ と }\mu\mapsto\tilde\theta_\mu\text{ の単調増加}\right)\\
&=\frac{2\pi\left(M_{\mathrm{col}}-\frac12\right)}{M_{\mathrm{col}}}
&&\left(\because\ \blkref{def_theta_tilde}\text{ の }\tilde\theta\text{ の定義}\right)\\
&=2\pi-\frac{\pi}{M_{\mathrm{col}}}
&&\left(\because\ \mathbb R\text{ の四則}\right)
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`0 < \pi`),
        " と上の ",
        math(String.raw`0 < \frac{1}{M_{\mathrm{col}}}`),
        " の積で ",
        math(String.raw`0 < \frac{\pi}{M_{\mathrm{col}}}`),
        " かつ ",
        math(String.raw`2\pi - \frac{\pi}{M_{\mathrm{col}}} < 2\pi`),
        " なので ",
        math(String.raw`0 < \tilde\theta_\mu < 2\pi`),
        "。",
      ]),
    ],
  },
  // 2026-12-07 に、代表の指示（Lean で最終定理に繋がらないものを参照用ノートへ移すのは承認を要しない）で、
  // 計算公式の章の 24 ブロックを主張（定義）と証明ごと足した。極座標表現の演算・モノイド・逆元・乗法群、
  // φ_cartesian の同型性と φ_cartesian∘φ_polar = id、偏角の積・商・平方・逆数の範囲、複素平方根の積・2 乗・逆数の公式、
  // 単位円への正規化、cos(arctan)・sin(arctan)、負の数の平方根、ℝ の角度表現である。理由: どれも Lean の具体版を持たず、
  // 本文のどのブロックの主張と証明からも引かれない（引くのはこの 24 ブロックどうしと参照用ノートだけ）。
  // 24 ブロックどうしの参照と、notes/integer_momentum_route_not_adopted.ts での参照は 〔ラベル〕 の文字列に置き換えた。
  {
    id: "note_calc_formulae_002_negative_number_to_sqrt_unused_by_chapter_goals",
    targets: ["definition_of_sqrt_r_positive"],
    title: { tex: "\\text{負数 }\\to\\sqrt{\\cdot}" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_00_09.ts の定理ブロック calc_formulae_002_negative_number_to_sqrt。labels: negative_number_to_sqrt。主張文と証明を保存する。）"]),
      displayMath("x\\in\\mathbb{R}_{<0}"),
      displayMath(String.raw`x=-\sqrt{(-x)^2}^{(\mathbb{R}_{\ge 0})}`),
      paragraph(["証明"]),
      paragraph([
        "準備として ",
        math(String.raw`-x`),
        " が平方根の定義の条件を満たすことを見る。",
      ]),
      displayMath(String.raw`\begin{aligned}
-x
&>-0
&&(\because\ x<0\ \text{と加法の逆元による順序の反転})\\
&=0
&&(\because\ 0\ \text{の加法の逆元は}\ 0)
\end{aligned}`),
      paragraph([
        "であり、とくに ",
        math(String.raw`-x\in\mathbb{R}_{\ge 0}`),
        " である。また、実数の平方は非負なので ",
        math(String.raw`(-x)^2\in\mathbb{R}_{\ge 0}`),
        " である。したがって ",
        math(String.raw`y=-x`),
        " は条件 ",
        math(String.raw`y\in\mathbb{R}_{\ge 0}\ \land\ y^2=(-x)^2`),
        " を満たす。この条件を満たす ",
        math(String.raw`y`),
        " はただ一つであり（",
        ref("sqrt_nonnegative_existence_uniqueness"),
        "）、それが ",
        math(String.raw`\sqrt{(-x)^2}^{(\mathbb{R}_{\ge 0})}`),
        " である（",
        ref("definition_of_sqrt_r_positive"),
        "）。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{(-x)^2}^{(\mathbb{R}_{\ge 0})}
&=-x
&&(\because\ \text{平方根の定義 }\blkref{definition_of_sqrt_r_positive}
\text{ と条件を満たす元の一意性 }\blkref{sqrt_nonnegative_existence_uniqueness})
\end{aligned}`),
      paragraph([
        "である。以上を使って主張を示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
-\sqrt{(-x)^2}^{(\mathbb{R}_{\ge 0})}
&=-(-x)
&&(\because\ \text{準備で得た等式})\\
&=x
&&(\because\ \text{加法の逆元の逆元はもとの元})
\end{aligned}`),
      paragraph([
        "すなわち ",
        math(String.raw`x=-\sqrt{(-x)^2}^{(\mathbb{R}_{\ge 0})}`),
        " である。",
      ]),
    ],
  },
  {
    id: "note_calc_formulae_012b_claim_radial_normalization_exists_unique_unused_by_chapter_goals",
    targets: ["def_unit_circle"],
    title: { text: "非零実数対の単位円への正規化" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_10_19.ts の主張ブロック calc_formulae_012b_claim_radial_normalization_exists_unique。labels: radial_normalization_exists_unique。主張文と証明を保存する。）"]),
      paragraph([ref("def_unit_circle"), " と ", ref("definition_of_sqrt_r_positive"), " を用いる。任意の ", math(String.raw`(x,y)\in\mathbb R^2\setminus\{(0,0)\}`), " に対し、"]),
      displayMath(String.raw`rx_c=x,\quad ry_c=y,\quad r\in\mathbb R_{>0},\quad(x_c,y_c)\in C_{\mathrm{unit}}`),
      paragraph(["を満たす ", math(String.raw`r\in\mathbb R_{>0}`), " と ", math(String.raw`(x_c,y_c)\in\mathbb R^2`), " が一意に存在する。"]),
      paragraph(["証明"]),
      paragraph([math(String.raw`(x,y)\ne(0,0)`), " なので ", math(String.raw`x\ne0`), " または ", math(String.raw`y\ne0`), " である。", math(String.raw`x\ne0`), " のとき"]),
      displayMath(String.raw`\begin{aligned}
x^2+y^2
&\ge x^2
 &&\left(\because\ y^2\ge0\ (\text{実数の平方は非負})\right)\\
&>0
 &&\left(\because\ x\ne0\ (\text{非零実数の平方は正})\right)
\end{aligned}`),
      paragraph([math(String.raw`y\ne0`), " のときも ", math(String.raw`x`), " と ", math(String.raw`y`), " を入れ替えた同じ二行で ", math(String.raw`x^2+y^2>0`), " である。よって"]),
      displayMath(String.raw`r:=\sqrt{x^2+y^2}^{(\mathbb R_{\ge0})}\in\mathbb R_{\ge0}`),
      paragraph(["と定める。"]),
      displayMath(String.raw`\begin{aligned}
r^2
&=x^2+y^2
 &&\left(\because\ r\text{ の定義と正の平方根の平方。}\blkref{definition_of_sqrt_r_positive}\right)\\
&>0
 &&\left(\because\ \text{上の場合分けの結論}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
&r\ne0
 &&\left(\because\ 0^2=0\ne r^2\right)\\
&r>0
 &&\left(\because\ r\ge0\ (\blkref{definition_of_sqrt_r_positive})\text{ かつ }r\ne0\right)
\end{aligned}`),
      paragraph(["であるから、"]),
      displayMath(String.raw`x_c:=\frac{x}{r}\in\mathbb R,\qquad y_c:=\frac{y}{r}\in\mathbb R`),
      paragraph(["と定められる。このとき"]),
      displayMath(String.raw`\begin{aligned}
rx_c
&=r\cdot\frac{x}{r}
 &&\left(\because\ x_c\text{ の定義}\right)\\
&=x
 &&\left(\because\ r>0\text{ なので約分できる}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
ry_c
&=r\cdot\frac{y}{r}
 &&\left(\because\ y_c\text{ の定義}\right)\\
&=y
 &&\left(\because\ r>0\text{ なので約分できる}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
x_c^2+y_c^2
&=\left(\frac{x}{r}\right)^2+\left(\frac{y}{r}\right)^2
 &&\left(\because\ x_c,y_c\text{ の定義}\right)\\
&=\frac{x^2+y^2}{r^2}
 &&\left(\because\ \mathbb R\text{ の四則}\right)\\
&=\frac{x^2+y^2}{x^2+y^2}
 &&\left(\because\ r\text{ の定義と正の平方根の平方。}\blkref{definition_of_sqrt_r_positive}\right)\\
&=1
 &&\left(\because\ x^2+y^2>0\text{ なので約分できる}\right)
\end{aligned}`),
      paragraph(["であり、", ref("def_unit_circle"), " より ", math(String.raw`(x_c,y_c)\in C_{\mathrm{unit}}`), " だから存在する。別の ", math(String.raw`r'\in\mathbb R_{>0}`), " と ", math(String.raw`(x_c',y_c')\in C_{\mathrm{unit}}`), " が条件を満たすなら"]),
      displayMath(String.raw`\begin{aligned}
x^2+y^2
&=(r'x_c')^2+(r'y_c')^2
 &&\left(\because\ \text{条件 }r'x_c'=x,\ r'y_c'=y\right)\\
&=(r')^2\bigl((x_c')^2+(y_c')^2\bigr)
 &&\left(\because\ \mathbb R\text{ の四則}\right)\\
&=(r')^2
 &&\left(\because\ (x_c',y_c')\in C_{\mathrm{unit}}\text{ の定義式 }(x_c')^2+(y_c')^2=1\text{。}\blkref{def_unit_circle}\right)
\end{aligned}`),
      paragraph(["である。したがって"]),
      displayMath(String.raw`\begin{aligned}
r'
&=\sqrt{x^2+y^2}^{(\mathbb R_{\ge0})}
 &&\left(\because\ r'\ge0\text{ かつ }(r')^2=x^2+y^2\text{ を満たすものはただ一つ。}\blkref{sqrt_nonnegative_existence_uniqueness}\text{、}\blkref{definition_of_sqrt_r_positive}\right)\\
&=r
 &&\left(\because\ r\text{ の定義}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
x_c'
&=\frac{x}{r'}
 &&\left(\because\ \text{条件 }r'x_c'=x\text{ の両辺を }r'>0\text{ で割る}\right)\\
&=\frac{x}{r}
 &&\left(\because\ r'=r\right)\\
&=x_c
 &&\left(\because\ x_c\text{ の定義}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
y_c'
&=\frac{y}{r'}
 &&\left(\because\ \text{条件 }r'y_c'=y\text{ の両辺を }r'>0\text{ で割る}\right)\\
&=\frac{y}{r}
 &&\left(\because\ r'=r\right)\\
&=y_c
 &&\left(\because\ y_c\text{ の定義}\right)
\end{aligned}`),
      paragraph(["であり一意である。"]),
    ],
  },
  {
    id: "note_calc_formulae_013_definition_map_cc_to_c_unit_unused_by_chapter_goals",
    targets: ["def_unit_circle"],
    title: { tex: "\\mathbb{C}\\to C_{\\mathrm{unit}}" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_10_19.ts の定義ブロック calc_formulae_013_definition_map_cc_to_c_unit。labels: def_complex_to_unit_circle。定義文を保存する。）"]),
      paragraph([
        ref("definition_of_cc"), " と ", ref("def_unit_circle"), "、", "〔radial_normalization_exists_unique〕", " を用いる。",
        math("c_{\\mathrm{unit}}:\\mathbb{C}\\setminus\\{(0,0)\\}\\to C_{\\mathrm{unit}}"),
        " を以下のように定める。",
      ]),
      displayMath("\\forall (x,y)\\in\\mathbb{C}\\setminus\\{(0,0)\\}"),
      paragraph(["について、上の存在一意性で定まる ", math(String.raw`r,(x_c,y_c)`), " を用いて"]),
      displayMath("c_{\\mathrm{unit}}(x,y):=(x_c,y_c)"),
      paragraph(["と定める。"]),
    ],
  },
  {
    id: "note_calc_formulae_015_claim_cos_arctan_sin_arctan_unused_by_chapter_goals",
    targets: ["def_arctan"],
    title: { tex: "\\cos(\\arctan(x)),\\ \\sin(\\arctan(x))" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_10_19.ts の主張ブロック calc_formulae_015_claim_cos_arctan_sin_arctan。labels: cos_arctan_sin_arctan。主張文を保存する。もとのブロックに別の証明の欄は無い。）"]),
      paragraph([ref("arctan_argument_in_unit_interval"), " の引数の範囲を用いる。"]),
      paragraph([ref("def_arctan"), "、", ref("def_sin"), "、", ref("def_cos"), "、", ref("definition_of_sqrt_r_positive"), " の定義を用いる。"]),
      paragraph([
        math("x\\in\\mathbb{R}"),
        " について、",
        math("-1\\le x/\\sqrt{1+x^2}^{(\\mathbb{R}_{\\ge 0})}\\le 1"),
        " であるから、",
      ]),
      displayMath(String.raw`\begin{aligned}
\cos(\arctan(x))
&=
\cos\left(\arcsin\left(x/\sqrt{1+x^2}^{(\mathbb{R}_{\ge 0})}\right)\right)
&&(\because\ \arctan\ \text{の定義})
\\
&=
\sqrt{
1-\left(
\sin\left(\arcsin\left(x/\sqrt{1+x^2}^{(\mathbb{R}_{\ge 0})}\right)\right)
\right)^2
}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \cos\ \text{の定義})
\\
&=
\sqrt{
1-\left(
x/\sqrt{1+x^2}^{(\mathbb{R}_{\ge 0})}
\right)^2
}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \sin\ \text{は}\ \arcsin\ \text{の逆関数})
\\
&=
\sqrt{1-\frac{x^2}{\left(\sqrt{1+x^2}^{(\mathbb{R}_{\ge 0})}\right)^2}}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \text{商の二乗は二乗の商})
\\
&=
\sqrt{1-\frac{x^2}{1+x^2}}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \text{非負の平方根の二乗はもとの数})
\\
&=
\sqrt{\frac{(1+x^2)-x^2}{1+x^2}}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \text{通分})
\\
&=
\sqrt{\frac{1}{1+x^2}}^{(\mathbb{R}_{\ge 0})}
&&(\because\ \text{加法逆元}\ x^2-x^2=0)
\\
&=
\frac{\sqrt{1}^{(\mathbb{R}_{\ge 0})}}{\sqrt{1+x^2}^{(\mathbb{R}_{\ge 0})}}
&&(\because\ \text{商の平方根は平方根の商})
\\
&=
\frac{1}{\sqrt{1+x^2}^{(\mathbb{R}_{\ge 0})}}
&&(\because\ \blkref{sqrt_of_real_one_is_one})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sin(\arctan(x))
&=
\sin\left(\arcsin\left(x/\sqrt{1+x^2}^{(\mathbb{R}_{\ge 0})}\right)\right)
&&(\because\ \arctan\ \text{の定義})
\\
&=
\frac{x}{\sqrt{1+x^2}^{(\mathbb{R}_{\ge 0})}}
&&(\because\ \sin\ \text{は}\ \arcsin\ \text{の逆関数})
\end{aligned}`),
    ],
  },
  {
    id: "note_calc_formulae_018_definition_angle_representation_of_rr_unused_by_chapter_goals",
    targets: ["angle_equivalence_class", "section_of_angle_representation"],
    title: { tex: "\\mathbb{R}\\text{の角度表現}" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_10_19.ts の定義ブロック calc_formulae_018_definition_angle_representation_of_rr。labels: angle_representation_of_rr。定義文を保存する。）"]),
      paragraph([
        math("\\mathbb{R}"),
        " の（角度表現）を、",
        ref("angle_equivalence_class"),
        " の同値関係 ",
        math("\\sim_{\\mathrm{angle}}"),
        " による商集合 ",
        math("\\mathbb{R}/\\sim_{\\mathrm{angle}}"),
        " に",
      ]),
      displayMath(
        "+:(\\mathbb{R}/\\sim_{\\mathrm{angle}})\\times(\\mathbb{R}/\\sim_{\\mathrm{angle}})\\to\\mathbb{R}/\\sim_{\\mathrm{angle}}",
      ),
      displayMath(
        "([\\theta]_{\\sim_{\\mathrm{angle}}},[\\theta']_{\\sim_{\\mathrm{angle}}})\\mapsto[\\theta+\\theta']_{\\sim_{\\mathrm{angle}}}",
      ),
      displayMath("\\cdot_{\\mathrm{real}}:\\mathbb{R}\\times(\\mathbb{R}/\\sim_{\\mathrm{angle}})\\to\\mathbb{R}/\\sim_{\\mathrm{angle}}"),
      displayMath(
        "(a,[\\theta]_{\\sim_{\\mathrm{angle}}})\\mapsto[a\\cdot s_{[0,2\\pi)}([\\theta]_{\\sim_{\\mathrm{angle}}})]_{\\sim_{\\mathrm{angle}}}",
      ),
      paragraph([
        "を入れたものとして定める。ここで ",
        math("s_{[0,2\\pi)}"),
        " は ",
        ref("section_of_angle_representation"),
        " の切断である。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_claim_polar_multiplication_well_defined_unused_by_chapter_goals",
    targets: ["polar_equivalence_class"],
    title: {
      text: "極座標表現の積は代表元の取り方によらない",
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_20_29.ts の主張ブロック calculation_formulae_claim_polar_multiplication_well_defined。labels: polar_multiplication_well_defined。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`\sim`),
        " を ",
        ref("polar_equivalence_class"),
        " の同値関係とする。",
        math(String.raw`(r,\theta),(\tilde r,\tilde\theta),(r',\theta'),(\tilde r',\tilde\theta')\in\mathbb{R}_{\ge 0}\times\mathbb{R}`),
        " が",
      ]),
      displayMath(String.raw`(r,\theta)\sim(\tilde r,\tilde\theta) \quad\text{かつ}\quad (r',\theta')\sim(\tilde r',\tilde\theta')`),
      paragraph(["を満たすならば"]),
      displayMath(String.raw`(rr',\theta+\theta')\sim(\tilde r\tilde r',\tilde\theta+\tilde\theta')`),
      paragraph(["である。"]),
      paragraph(["証明"]),
      paragraph([
        "以下、",
        ref("polar_equivalence_class"),
        " の同値関係 ",
        math(String.raw`\sim`),
        " と ",
        ref("angle_equivalence_class"),
        " の同値関係 ",
        math(String.raw`\sim_{\mathrm{angle}}`),
        " を用いる。",
        math(String.raw`\mathbb{R}`),
        " は ",
        ref("polar_equivalence_class"),
        " の台集合から受け継いだもので、この証明が使うのは ",
        math(String.raw`\mathbb{R}`),
        " の四則だけである（極限・完備性は使わない）。",
        ref("polar_equivalence_class"),
        " の定義（",
        math(String.raw`(s,\varphi),(s',\varphi')\in\mathbb{R}_{\ge 0}\times\mathbb{R}`),
        " に対して）",
      ]),
      displayMath(
        String.raw`(s,\varphi)\sim(s',\varphi')\overset{\mathrm{def}}{\Longleftrightarrow}
s=s'=0\ \lor\ \left(s=s'\land\varphi\sim_{\mathrm{angle}}\varphi'\right)`,
      ),
      paragraph(["に従って、次の 2 つの場合に分ける。"]),
      paragraph([
        "場合 (a): ",
        math(String.raw`r=\tilde r=0`),
        " または ",
        math(String.raw`r'=\tilde r'=0`),
        " のとき。",
        math(String.raw`r=\tilde r=0`),
        " ならば",
      ]),
      displayMath(String.raw`\begin{aligned}
rr'
&= 0\cdot r'
&&(\because\ r=0)\\
&= 0
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to r'))\\
&= 0\cdot\tilde r'
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to\tilde r')\ \text{を右辺から左辺へ})\\
&= \tilde r\tilde r'
&&(\because\ \tilde r=0)
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`r'=\tilde r'=0`),
        " ならば",
      ]),
      displayMath(String.raw`\begin{aligned}
rr'
&= r\cdot 0
&&(\because\ r'=0)\\
&= 0
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to r))\\
&= \tilde r\cdot 0
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to\tilde r)\ \text{を右辺から左辺へ})\\
&= \tilde r\tilde r'
&&(\because\ \tilde r'=0)
\end{aligned}`),
      paragraph([
        "である。いずれの場合も鎖が ",
        math(String.raw`0`),
        " を通るので、",
        math(String.raw`(rr',\theta+\theta')`),
        " と ",
        math(String.raw`(\tilde r\tilde r',\tilde\theta+\tilde\theta')`),
        " は第 1 成分がともに ",
        math(String.raw`0`),
        " であり、",
        ref("polar_equivalence_class"),
        " の第 1 の選言により ",
        math(String.raw`(rr',\theta+\theta')\sim(\tilde r\tilde r',\tilde\theta+\tilde\theta')`),
        "。",
      ]),
      paragraph([
        "場合 (b): 場合 (a) でないとき。このとき ",
        math(String.raw`(r,\theta)\sim(\tilde r,\tilde\theta)`),
        " の定義における第 1 の選言 ",
        math(String.raw`r=\tilde r=0`),
        " は偽であるから第 2 の選言が成り立ち、",
        math(String.raw`r=\tilde r`),
        " かつ ",
        math(String.raw`\theta\sim_{\mathrm{angle}}\tilde\theta`),
        "。同様に ",
        math(String.raw`r'=\tilde r'`),
        " かつ ",
        math(String.raw`\theta'\sim_{\mathrm{angle}}\tilde\theta'`),
        "。",
      ]),
      paragraph([
        ref("angle_equivalence_class"),
        " より ",
        math(String.raw`n,n'\in\mathbb{Z}`),
        " が存在して ",
        math(String.raw`\theta-\tilde\theta=2n\pi`),
        "、",
        math(String.raw`\theta'-\tilde\theta'=2n'\pi`),
        " であるから、",
      ]),
      displayMath(String.raw`\begin{aligned}
(\theta+\theta')-(\tilde\theta+\tilde\theta')
&= (\theta-\tilde\theta)+(\theta'-\tilde\theta')
&&(\because\ \mathbb{R}\ \text{の和と差の整理})\\
&= 2n\pi+(\theta'-\tilde\theta')
&&(\because\ \theta-\tilde\theta=2n\pi)\\
&= 2n\pi+2n'\pi
&&(\because\ \theta'-\tilde\theta'=2n'\pi)\\
&= 2(n+n')\pi
&&(\because\ \mathbb{R}\ \text{の分配律})
\end{aligned}`),
      paragraph([
        "であり ",
        math(String.raw`n+n'\in\mathbb{Z}`),
        " であるから ",
        math(String.raw`\theta+\theta'\sim_{\mathrm{angle}}\tilde\theta+\tilde\theta'`),
        "（",
        ref("angle_equivalence_class"),
        "）。また",
      ]),
      displayMath(String.raw`\begin{aligned}
rr'
&= \tilde rr'
&&(\because\ r=\tilde r)\\
&= \tilde r\tilde r'
&&(\because\ r'=\tilde r')
\end{aligned}`),
      paragraph([
        "であるから、第 2 の選言により ",
        math(String.raw`(rr',\theta+\theta')\sim(\tilde r\tilde r',\tilde\theta+\tilde\theta')`),
        "。いずれの場合も主張の同値が成り立つ。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_022_definition_operations_on_polar_representation_unused_by_chapter_goals",
    targets: ["polar_equivalence_class"],
    title: {
      text: "極座標表現の演算",
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_20_29.ts の定義ブロック calculation_formulae_022_definition_operations_on_polar_representation。labels: operations_on_polar_representation。定義文を保存する。）"]),
      paragraph([ref("polar_equivalence_class"), " の同値類に対して演算を定める。"]),
      paragraph([
        math(String.raw`\left((\mathbb{R}_{\ge 0}\times\mathbb{R})/\sim\right)`),
        " に二項演算 ",
        math(String.raw`\cdot`),
        " を次で定める。",
      ]),
      displayMath(
        String.raw`\cdot : \left((\mathbb{R}_{\ge 0}\times\mathbb{R})/\sim\right)\times\left((\mathbb{R}_{\ge 0}\times\mathbb{R})/\sim\right)\to\left((\mathbb{R}_{\ge 0}\times\mathbb{R})/\sim\right)`,
      ),
      displayMath(
        String.raw`\left([(r,\theta)]_{\sim},[(r',\theta')]_{\sim}\right)\mapsto[(rr',\theta+\theta')]_{\sim}`,
      ),
      paragraph([
        "右辺が同値類の代表元の取り方によらないことは ",
        "〔polar_multiplication_well_defined〕",
        " による。",
      ]),
      paragraph(["この構造を「極座標表現」と呼ぶ。"]),
    ],
  },
  {
    id: "note_calculation_formulae_claim_monoid_of_polar_representation_unused_by_chapter_goals",
    targets: ["polar_equivalence_class"],
    title: {
      text: "極座標表現は積についてモノイドをなす",
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_20_29.ts の主張ブロック calculation_formulae_claim_monoid_of_polar_representation。labels: monoid_of_polar_representation。主張文と証明を保存する。）"]),
      paragraph([
        "（極座標表現）",
        math(String.raw`=(\mathbb{R}_{\ge 0}\times\mathbb{R})/\sim`),
        "（",
        math(String.raw`\sim`),
        " は ",
        ref("polar_equivalence_class"),
        " の同値関係）は、",
        "〔operations_on_polar_representation〕",
        " の二項演算 ",
        math(String.raw`\cdot`),
        " についてモノイドをなす。すなわち ",
        math(String.raw`\cdot`),
        " は結合律を満たし、",
      ]),
      displayMath(String.raw`e:=[(1,0)]_{\sim}`),
      paragraph(["は ", math(String.raw`\cdot`), " の単位元である。"]),
      paragraph(["証明"]),
      paragraph([
        "二項演算 ",
        math(String.raw`\cdot`),
        " は ",
        "〔operations_on_polar_representation〕",
        " で定め、",
        "〔polar_multiplication_well_defined〕",
        " により代表元の取り方によらない。",
        math(String.raw`\mathbb{R}`),
        " は ",
        ref("polar_equivalence_class"),
        " の台集合から受け継いだもので、この証明が使うのは ",
        math(String.raw`\mathbb{R}`),
        " の積と和の結合律・単位元と、非負の数の積が非負であることだけである。",
      ]),
      paragraph([
        "結合律。",
        math(String.raw`[(r_1,\theta_1)]_{\sim},[(r_2,\theta_2)]_{\sim},[(r_3,\theta_3)]_{\sim}\in(\text{極座標表現})`),
        " に対して、",
      ]),
      displayMath(String.raw`\begin{aligned}
\left([(r_1,\theta_1)]_{\sim}\cdot[(r_2,\theta_2)]_{\sim}\right)\cdot[(r_3,\theta_3)]_{\sim}
&= [(r_1r_2,\theta_1+\theta_2)]_{\sim}\cdot[(r_3,\theta_3)]_{\sim}
&&(\because\ \text{極座標表現の積の定義。}\text{〔operations\_on\_polar\_representation〕})\\
&= [((r_1r_2)r_3,\ (\theta_1+\theta_2)+\theta_3)]_{\sim}
&&(\because\ \text{極座標表現の積の定義。}\text{〔operations\_on\_polar\_representation〕})\\
&= [(r_1(r_2r_3),\ (\theta_1+\theta_2)+\theta_3)]_{\sim}
&&(\because\ \mathbb{R}\ \text{の積の結合律})\\
&= [(r_1(r_2r_3),\ \theta_1+(\theta_2+\theta_3))]_{\sim}
&&(\because\ \mathbb{R}\ \text{の和の結合律})\\
&= [(r_1,\theta_1)]_{\sim}\cdot[(r_2r_3,\theta_2+\theta_3)]_{\sim}
&&(\because\ \text{極座標表現の積の定義。}\text{〔operations\_on\_polar\_representation〕})\\
&= [(r_1,\theta_1)]_{\sim}\cdot\left([(r_2,\theta_2)]_{\sim}\cdot[(r_3,\theta_3)]_{\sim}\right)
&&(\because\ \text{極座標表現の積の定義。}\text{〔operations\_on\_polar\_representation〕})
\end{aligned}`),
      paragraph([
        "が成り立つ。",
        math(String.raw`r_1,r_2,r_3\in\mathbb{R}_{\ge 0}`),
        " の積は ",
        math(String.raw`\mathbb{R}_{\ge 0}`),
        " に属するので、各段の右辺は ",
        math(String.raw`(\text{極座標表現})`),
        " の元である。",
      ]),
      paragraph([
        "単位元。",
        math(String.raw`e=[(1,0)]_{\sim}\in(\text{極座標表現})`),
        "（",
        math(String.raw`1\in\mathbb{R}_{\ge 0}`),
        "）であり、",
        math(String.raw`[(r,\theta)]_{\sim}\in(\text{極座標表現})`),
        " に対して",
      ]),
      displayMath(String.raw`\begin{aligned}
[(r,\theta)]_{\sim}\cdot e
&= [(r,\theta)]_{\sim}\cdot[(1,0)]_{\sim}
&&(\because\ e\ \text{の定め方})\\
&= [(r\cdot 1,\ \theta+0)]_{\sim}
&&(\because\ \text{極座標表現の積の定義。}\text{〔operations\_on\_polar\_representation〕})\\
&= [(r,\ \theta+0)]_{\sim}
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ x\cdot 1 = x\ (x \to r)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= [(r,\theta)]_{\sim}
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to \theta)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`),
      paragraph(["であり、また"]),
      displayMath(String.raw`\begin{aligned}
e\cdot[(r,\theta)]_{\sim}
&= [(1,0)]_{\sim}\cdot[(r,\theta)]_{\sim}
&&(\because\ e\ \text{の定め方})\\
&= [(1\cdot r,\ 0+\theta)]_{\sim}
&&(\because\ \text{極座標表現の積の定義。}\text{〔operations\_on\_polar\_representation〕})\\
&= [(r,\ 0+\theta)]_{\sim}
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ 1\cdot x = x\ (x \to r)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= [(r,\theta)]_{\sim}
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ 0 + x = x\ (x \to \theta)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`),
      paragraph([
        "である。結合律と単位元の 2 つより、",
        math(String.raw`(\text{極座標表現})`),
        " は ",
        math(String.raw`\cdot`),
        " について単位元 ",
        math(String.raw`e`),
        " をもつ結合的な二項演算をもつ、すなわちモノイドをなす。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_claim_polar_zero_class_criterion_unused_by_chapter_goals",
    targets: ["polar_equivalence_class"],
    title: {
      text: "極座標表現の元が半径零の類に等しいことの判定",
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_20_29.ts の主張ブロック calculation_formulae_claim_polar_zero_class_criterion。labels: polar_zero_class_criterion。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`\sim`),
        " を ",
        ref("polar_equivalence_class"),
        " の同値関係とする。",
      ]),
      paragraph([math(String.raw`(r,\theta)\in\mathbb{R}_{\ge 0}\times\mathbb{R}`), " に対して"]),
      displayMath(String.raw`[(r,\theta)]_{\sim}=[(0,0)]_{\sim}\iff r=0`),
      paragraph(["証明"]),
      paragraph([
        ref("polar_equivalence_class"),
        " の同値関係 ",
        math(String.raw`\sim`),
        " を用いる。両向きに分けて示す。",
      ]),
      paragraph([
        "（",
        math(String.raw`\Leftarrow`),
        "）",
        math(String.raw`r=0`),
        " ならば ",
        math(String.raw`(0,\theta)`),
        " と ",
        math(String.raw`(0,0)`),
        " は第 1 成分がともに ",
        math(String.raw`0`),
        " であるから、",
        ref("polar_equivalence_class"),
        " の第 1 の選言により ",
        math(String.raw`(0,\theta)\sim(0,0)`),
        "、すなわち ",
        math(String.raw`[(r,\theta)]_{\sim}=[(0,0)]_{\sim}`),
        "。",
      ]),
      paragraph([
        "（",
        math(String.raw`\Rightarrow`),
        "）",
        math(String.raw`[(r,\theta)]_{\sim}=[(0,0)]_{\sim}`),
        " すなわち ",
        math(String.raw`(r,\theta)\sim(0,0)`),
        " のとき、",
        ref("polar_equivalence_class"),
        " の第 1 の選言が成り立つならば ",
        math(String.raw`r=0`),
        "、第 2 の選言が成り立つならば ",
        math(String.raw`r=0`),
        "（右辺の第 1 成分が ",
        math(String.raw`0`),
        " だから）。いずれの場合も ",
        math(String.raw`r=0`),
        "。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_claim_inverse_in_polar_representation_unused_by_chapter_goals",
    targets: ["polar_equivalence_class"],
    title: {
      text: "極座標表現の半径が正の元は両側の逆元をもつ",
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_20_29.ts の主張ブロック calculation_formulae_claim_inverse_in_polar_representation。labels: inverse_in_polar_representation。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`\sim`),
        " を ",
        ref("polar_equivalence_class"),
        " の同値関係、",
        math(String.raw`\cdot`),
        " を ",
        "〔operations_on_polar_representation〕",
        " の二項演算とし、",
        math(String.raw`(\text{極座標表現})=(\mathbb{R}_{\ge 0}\times\mathbb{R})/\sim`),
        " とする。",
      ]),
      paragraph([
        math(String.raw`(r,\theta)\in\mathbb{R}_{\ge 0}\times\mathbb{R}`),
        "、",
        math(String.raw`r\ne 0`),
        " とし、",
        math(String.raw`e=[(1,0)]_{\sim}`),
        " を ",
        "〔monoid_of_polar_representation〕",
        " の単位元とする。",
        math(String.raw`c:=[(1/r,-\theta)]_{\sim}\in(\text{極座標表現})`),
        " は",
      ]),
      displayMath(String.raw`[(r,\theta)]_{\sim}\cdot c=c\cdot[(r,\theta)]_{\sim}=e`),
      paragraph(["を満たす。"]),
      paragraph(["証明"]),
      paragraph([
        "〔operations_on_polar_representation〕",
        " の二項演算 ",
        math(String.raw`\cdot`),
        " と、",
        "〔monoid_of_polar_representation〕",
        " の単位元 ",
        math(String.raw`e`),
        " を用いる。",
        math(String.raw`\mathbb{R}`),
        " は ",
        ref("polar_equivalence_class"),
        " の台集合から受け継いだもので、この証明が使うのは ",
        math(String.raw`\mathbb{R}`),
        " の四則と順序だけである（極限・完備性は使わない）。",
      ]),
      paragraph([
        math(String.raw`r\in\mathbb{R}_{\ge 0}`),
        " かつ ",
        math(String.raw`r\ne 0`),
        " より ",
        math(String.raw`r>0`),
        " であるから ",
        math(String.raw`1/r\in\mathbb{R}_{>0}\subset\mathbb{R}_{\ge 0}`),
        " が定まり、",
        math(String.raw`c=[(1/r,-\theta)]_{\sim}\in(\text{極座標表現})`),
        "。このとき",
      ]),
      displayMath(String.raw`\begin{aligned}
[(r,\theta)]_{\sim}\cdot[(1/r,-\theta)]_{\sim}
&= [(r\cdot(1/r),\ \theta+(-\theta))]_{\sim}
&&(\because\ \text{極座標表現の積の定義。}\text{〔operations\_on\_polar\_representation〕})\\
&= [(1,\ \theta+(-\theta))]_{\sim}
&&(\because\ r>0\ \text{より}\ r\cdot(1/r)=1)\\
&= [(1,0)]_{\sim}
&&(\because\ -\theta\ \text{は}\ \theta\ \text{の}\ \mathbb{R}\ \text{における加法の逆元})\\
&= e
&&(\because\ e\ \text{の定め方。}\text{〔monoid\_of\_polar\_representation〕})
\end{aligned}`),
      paragraph(["であり、また"]),
      displayMath(String.raw`\begin{aligned}
[(1/r,-\theta)]_{\sim}\cdot[(r,\theta)]_{\sim}
&= [((1/r)\cdot r,\ (-\theta)+\theta)]_{\sim}
&&(\because\ \text{極座標表現の積の定義。}\text{〔operations\_on\_polar\_representation〕})\\
&= [(1,\ (-\theta)+\theta)]_{\sim}
&&(\because\ r>0\ \text{より}\ (1/r)\cdot r=1)\\
&= [(1,0)]_{\sim}
&&(\because\ -\theta\ \text{は}\ \theta\ \text{の}\ \mathbb{R}\ \text{における加法の逆元})\\
&= e
&&(\because\ e\ \text{の定め方。}\text{〔monoid\_of\_polar\_representation〕})
\end{aligned}`),
      paragraph(["である。"]),
    ],
  },
  {
    id: "note_calculation_formulae_claim_right_inverse_in_polar_representation_is_unique_unused_by_chapter_goals",
    targets: ["polar_equivalence_class"],
    title: {
      text: "極座標表現の半径が正の元に右から掛けて単位元になる元はただ一つ",
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_20_29.ts の主張ブロック calculation_formulae_claim_right_inverse_in_polar_representation_is_unique。labels: right_inverse_in_polar_representation_is_unique。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`\sim`),
        " を ",
        ref("polar_equivalence_class"),
        " の同値関係、",
        math(String.raw`\cdot`),
        " を ",
        "〔operations_on_polar_representation〕",
        " の二項演算とし、",
        math(String.raw`(\text{極座標表現})=(\mathbb{R}_{\ge 0}\times\mathbb{R})/\sim`),
        " とする。",
      ]),
      paragraph([
        math(String.raw`(r,\theta)\in\mathbb{R}_{\ge 0}\times\mathbb{R}`),
        "、",
        math(String.raw`r\ne 0`),
        " とし、",
        math(String.raw`e=[(1,0)]_{\sim}`),
        " を ",
        "〔monoid_of_polar_representation〕",
        " の単位元とする。",
        math(String.raw`b\in(\text{極座標表現})`),
        " が",
      ]),
      displayMath(String.raw`[(r,\theta)]_{\sim}\cdot b=e`),
      paragraph(["を満たすならば"]),
      displayMath(String.raw`b=[(1/r,-\theta)]_{\sim}`),
      paragraph(["である。"]),
      paragraph(["証明"]),
      paragraph([
        "〔operations_on_polar_representation〕",
        " の二項演算 ",
        math(String.raw`\cdot`),
        " と、",
        "〔monoid_of_polar_representation〕",
        " の単位元 ",
        math(String.raw`e`),
        " と結合律を用いる。",
        math(String.raw`a:=[(r,\theta)]_{\sim}`),
        "、",
        math(String.raw`c:=[(1/r,-\theta)]_{\sim}`),
        " とおくと、",
        "〔inverse_in_polar_representation〕",
        " より ",
        math(String.raw`c\in(\text{極座標表現})`),
        " かつ ",
        math(String.raw`c\cdot a=e`),
        "。",
      ]),
      paragraph([
        math(String.raw`b\in(\text{極座標表現})`),
        " が ",
        math(String.raw`a\cdot b=e`),
        " を満たすとすると、",
      ]),
      displayMath(String.raw`\begin{aligned}
b
&= e\cdot b
&&(\because\ e\ \text{は}\ \cdot\ \text{の単位元。}\text{〔monoid\_of\_polar\_representation〕})\\
&= (c\cdot a)\cdot b
&&(\because\ c\cdot a=e\text{。}\text{〔inverse\_in\_polar\_representation〕})\\
&= c\cdot(a\cdot b)
&&(\because\ \cdot\ \text{の結合律。}\text{〔monoid\_of\_polar\_representation〕})\\
&= c\cdot e
&&(\because\ a\cdot b=e)\\
&= c
&&(\because\ e\ \text{は}\ \cdot\ \text{の単位元。}\text{〔monoid\_of\_polar\_representation〕})
\end{aligned}`),
      paragraph(["である。"]),
    ],
  },
  {
    id: "note_calculation_formulae_023_claim_multiplicative_group_of_polar_representation_unused_by_chapter_goals",
    targets: ["polar_equivalence_class"],
    title: {
      text: "（極座標表現）の乗法群",
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_20_29.ts の主張ブロック calculation_formulae_023_claim_multiplicative_group_of_polar_representation。labels: multiplicative_group_of_polar_representation。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`\sim`),
        " を ",
        ref("polar_equivalence_class"),
        " の同値関係、",
        math(String.raw`\cdot`),
        " を ",
        "〔operations_on_polar_representation〕",
        " の二項演算とし、",
        math(String.raw`(\text{極座標表現})=(\mathbb{R}_{\ge 0}\times\mathbb{R})/\sim`),
        " とする。",
      ]),
      displayMath(
        String.raw`(\text{極座標表現})^{\times} := (\text{極座標表現})\setminus\{[(0,0)]_{\sim}\}`,
      ),
      paragraph(["は二項演算 ", math(String.raw`\cdot`), " について群をなす。"]),
      paragraph(["証明"]),
      paragraph([
        "〔operations_on_polar_representation〕",
        " の二項演算 ",
        math(String.raw`\cdot`),
        " と、",
        "〔monoid_of_polar_representation〕",
        " の単位元 ",
        math(String.raw`e=[(1,0)]_{\sim}`),
        " を用いる。",
        math(String.raw`\mathbb{R}`),
        " は ",
        ref("polar_equivalence_class"),
        " の台集合から受け継いだもので、この証明が使うのは ",
        math(String.raw`\mathbb{R}`),
        " の四則と順序だけである（極限・完備性は使わない）。",
      ]),
      paragraph([
        "積で閉じること。",
        math(String.raw`[(r,\theta)]_{\sim},[(r',\theta')]_{\sim}\in(\text{極座標表現})^{\times}`),
        " とすると、",
        "〔polar_zero_class_criterion〕",
        " より ",
        math(String.raw`r\ne 0`),
        " かつ ",
        math(String.raw`r'\ne 0`),
        "。",
        math(String.raw`r,r'\in\mathbb{R}_{\ge 0}`),
        " かつ ",
        math(String.raw`r,r'\ne 0`),
        " より ",
        math(String.raw`r>0`),
        " かつ ",
        math(String.raw`r'>0`),
        " であるから ",
        math(String.raw`rr'>0`),
        "、特に ",
        math(String.raw`rr'\ne 0`),
        "。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
[(r,\theta)]_{\sim}\cdot[(r',\theta')]_{\sim}
&= [(rr',\theta+\theta')]_{\sim}
&&(\because\ \text{極座標表現の積の定義。}\text{〔operations\_on\_polar\_representation〕})\\
&\ne [(0,0)]_{\sim}
&&(\because\ rr'\ne 0\ \text{と}\ \text{〔polar\_zero\_class\_criterion〕})
\end{aligned}`),
      paragraph([
        "すなわち積は ",
        math(String.raw`(\text{極座標表現})^{\times}`),
        " に属する。",
      ]),
      paragraph([
        "単位元を含むこと。",
        math(String.raw`1\ne 0`),
        " と ",
        "〔polar_zero_class_criterion〕",
        " より ",
        math(String.raw`e=[(1,0)]_{\sim}\ne[(0,0)]_{\sim}`),
        " であり、",
        math(String.raw`e\in(\text{極座標表現})^{\times}`),
        "。",
      ]),
      paragraph([
        "逆元をもつこと。",
        math(String.raw`[(r,\theta)]_{\sim}\in(\text{極座標表現})^{\times}`),
        " とすると、",
        "〔polar_zero_class_criterion〕",
        " より ",
        math(String.raw`r\ne 0`),
        " であり、",
        math(String.raw`r\in\mathbb{R}_{\ge 0}`),
        " と合わせて ",
        math(String.raw`r>0`),
        " である。",
        "〔inverse_in_polar_representation〕",
        " より ",
        math(String.raw`[(1/r,-\theta)]_{\sim}`),
        " は ",
        math(String.raw`[(r,\theta)]_{\sim}\cdot[(1/r,-\theta)]_{\sim}=[(1/r,-\theta)]_{\sim}\cdot[(r,\theta)]_{\sim}=e`),
        " を満たす。",
        math(String.raw`r>0`),
        " より ",
        math(String.raw`1/r\ne 0`),
        " なので、",
        "〔polar_zero_class_criterion〕",
        " より ",
        math(String.raw`[(1/r,-\theta)]_{\sim}\in(\text{極座標表現})^{\times}`),
        "。",
      ]),
      paragraph([
        "結論。",
        math(String.raw`(\text{極座標表現})^{\times}`),
        " は ",
        math(String.raw`\cdot`),
        " について閉じており、",
        "〔monoid_of_polar_representation〕",
        " より結合律を満たし、単位元 ",
        math(String.raw`e`),
        " を含み、各元が ",
        math(String.raw`(\text{極座標表現})^{\times}`),
        " の中に逆元をもつ。したがって ",
        math(String.raw`(\text{極座標表現})^{\times}`),
        " は ",
        math(String.raw`\cdot`),
        " について群をなす。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_claim_phi_cartesian_after_phi_polar_is_identity_unused_by_chapter_goals",
    targets: ["def_phi_polar", "def_phi_cartesian"],
    title: {
      tex: "\\phi_{\\mathrm{cartesian}}\\circ\\phi_{\\mathrm{polar}}=\\mathrm{id}_{\\mathbb{C}}",
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_20_29.ts の主張ブロック calculation_formulae_claim_phi_cartesian_after_phi_polar_is_identity。labels: phi_cartesian_after_phi_polar_is_identity。主張文と証明を保存する。）"]),
      paragraph([ref("def_phi_polar"), " と ", ref("def_phi_cartesian"), " の写像を用いる。", ref("def_phi_cartesian"), " は正弦・余弦が主値区間でしか定まっていないため未完であり（", math(String.raw`x<0`), " の場合は主値区間の外の角を使う）、この主張もそれが整うまで未完である。"]),
      paragraph([
        math(String.raw`(x,y)\in\mathbb{C}`),
        " について、",
        math(String.raw`(\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}})(x,y)=(x,y)`),
        "。すなわち ",
        math(String.raw`\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}}=\mathrm{id}_{\mathbb{C}}`),
        "。",
      ]),
      paragraph(["証明"]),
      paragraph([
        ref("def_phi_polar"),
        " の場合分けに沿って場合ごとに示す。",
        "場合分けなので全体を 1 つの式変形にはできないが、各場合の中の計算はそれぞれ一続きにする。",
      ]),
      paragraph([
        math(String.raw`x>0`),
        " の場合。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}})(x,y)
&= \phi_{\mathrm{cartesian}}\bigl(\phi_{\mathrm{polar}}(x,y)\bigr)
&&(\because\ \text{写像の合成の定義})\\
&= \phi_{\mathrm{cartesian}}\Bigl(\bigl[\bigl(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}},\ \arctan(y/x)\bigr)\bigr]_{\sim}\Bigr)
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x>0\ \text{の場合。}\blkref{def_phi_polar})\\
&= \Bigl(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\cos(\arctan(y/x)),\ \sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\sin(\arctan(y/x))\Bigr)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= \left(\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}}{\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}},\
\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,(y/x)}{\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ \arctan\ \text{の}\ \cos,\sin\text{。}\text{〔cos\_arctan\_sin\_arctan〕})\\
&= \left(\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{x\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}},\
\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{x\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ x>0\ \text{なので分母と分子に}\ x\ \text{を掛けられる})\\
&= \left(\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{\sqrt{x^2}^{\,\mathbb{R}_{\geq 0}}\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}},\
\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{\sqrt{x^2}^{\,\mathbb{R}_{\geq 0}}\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ x>0\ \text{と平方根の一意性から}\ x=\sqrt{x^2}^{\,\mathbb{R}_{\geq 0}}\text{。}\blkref{definition_of_sqrt_r_positive}\ \blkref{sqrt_nonnegative_existence_uniqueness})\\
&= \left(\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{\sqrt{x^2\bigl(1+(y/x)^2\bigr)}^{\,\mathbb{R}_{\geq 0}}},\
\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{\sqrt{x^2\bigl(1+(y/x)^2\bigr)}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ \text{平方根の一意性から}\ \sqrt{a}\sqrt{b}=\sqrt{ab}\text{。}\blkref{sqrt_nonnegative_existence_uniqueness})\\
&= \left(\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}},\
\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ x^2\bigl(1+(y/x)^2\bigr)=x^2+y^2)\\
&= (x,\ y)
&&(\because\ x>0\ \text{なので}\ \sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\ne0\ \text{で約分できる})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`x<0`),
        " の場合。",
        math(String.raw`y\geq 0`),
        " と ",
        math(String.raw`y<0`),
        " で ",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " の値は違うが、いずれも同じ式に着く。まず ",
        math(String.raw`y\geq 0`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}})(x,y)
&= \phi_{\mathrm{cartesian}}\bigl(\phi_{\mathrm{polar}}(x,y)\bigr)
&&(\because\ \text{写像の合成の定義})\\
&= \phi_{\mathrm{cartesian}}\Bigl(\bigl[\bigl(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}},\ \arctan(y/x)+\pi\bigr)\bigr]_{\sim}\Bigr)
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x<0,\ y\geq0\ \text{の場合。}\blkref{def_phi_polar})\\
&= \Bigl(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\cos\bigl(\arctan(y/x)+\pi\bigr),\ \sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\sin\bigl(\arctan(y/x)+\pi\bigr)\Bigr)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= \Bigl(-\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\cos(\arctan(y/x)),\ -\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\sin(\arctan(y/x))\Bigr)
&&(\because\ \cos(\theta+\pi)=-\cos\theta,\ \sin(\theta+\pi)=-\sin\theta)
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`y<0`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}})(x,y)
&= \phi_{\mathrm{cartesian}}\bigl(\phi_{\mathrm{polar}}(x,y)\bigr)
&&(\because\ \text{写像の合成の定義})\\
&= \phi_{\mathrm{cartesian}}\Bigl(\bigl[\bigl(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}},\ \arctan(y/x)-\pi\bigr)\bigr]_{\sim}\Bigr)
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x<0,\ y<0\ \text{の場合。}\blkref{def_phi_polar})\\
&= \Bigl(\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\cos\bigl(\arctan(y/x)-\pi\bigr),\ \sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\sin\bigl(\arctan(y/x)-\pi\bigr)\Bigr)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= \Bigl(-\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\cos(\arctan(y/x)),\ -\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\sin(\arctan(y/x))\Bigr)
&&(\because\ \cos(\theta-\pi)=-\cos\theta,\ \sin(\theta-\pi)=-\sin\theta)
\end{aligned}`,
      ),
      paragraph([
        "である。いずれの場合も同じ式に着いたので、そこから続けると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\Bigl(-\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\cos(\arctan(y/x)),\ -\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\sin(\arctan(y/x))\Bigr)\\
&\quad= \left(-\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}}{\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}},\
-\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,(y/x)}{\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ \arctan\ \text{の}\ \cos,\sin\text{。}\text{〔cos\_arctan\_sin\_arctan〕})\\
&\quad= \left(-\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{x\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}},\
-\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{x\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ x<0\ \text{なので分母と分子に}\ x\ \text{を掛けられる})\\
&\quad= \left(-\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{-\sqrt{(-x)^2}^{\,\mathbb{R}_{\geq 0}}\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}},\
-\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{-\sqrt{(-x)^2}^{\,\mathbb{R}_{\geq 0}}\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ x<0\ \text{のとき}\ x=-\sqrt{(-x)^2}^{\,\mathbb{R}_{\geq 0}}\text{。}\text{〔negative\_number\_to\_sqrt〕})\\
&\quad= \left(\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{\sqrt{(-x)^2}^{\,\mathbb{R}_{\geq 0}}\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}},\
\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{\sqrt{(-x)^2}^{\,\mathbb{R}_{\geq 0}}\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ \text{分子の負号と分母の負号が相殺する})\\
&\quad= \left(\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{\sqrt{x^2}^{\,\mathbb{R}_{\geq 0}}\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}},\
\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{\sqrt{x^2}^{\,\mathbb{R}_{\geq 0}}\sqrt{1+(y/x)^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ (-x)^2=x^2)\\
&\quad= \left(\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{\sqrt{x^2\bigl(1+(y/x)^2\bigr)}^{\,\mathbb{R}_{\geq 0}}},\
\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{\sqrt{x^2\bigl(1+(y/x)^2\bigr)}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ \text{平方根の一意性から}\ \sqrt{a}\sqrt{b}=\sqrt{ab}\text{。}\blkref{sqrt_nonnegative_existence_uniqueness})\\
&\quad= \left(\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,x}{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}},\
\frac{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\,y}{\sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}}\right)
&&(\because\ x^2\bigl(1+(y/x)^2\bigr)=x^2+y^2)\\
&\quad= (x,\ y)
&&(\because\ x<0\ \text{なので}\ \sqrt{x^2+y^2}^{\,\mathbb{R}_{\geq 0}}\ne0\ \text{で約分できる})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`x=0`),
        " かつ ",
        math(String.raw`y>0`),
        " の場合。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}})(x,y)
&= \phi_{\mathrm{cartesian}}\bigl(\phi_{\mathrm{polar}}(x,y)\bigr)
&&(\because\ \text{写像の合成の定義})\\
&= \phi_{\mathrm{cartesian}}\bigl([(y,\ \pi/2)]_{\sim}\bigr)
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x=0,\ y>0\ \text{の場合。}\blkref{def_phi_polar})\\
&= \bigl(y\cos(\pi/2),\ y\sin(\pi/2)\bigr)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= (y\cdot 0,\ y\cdot 1)
&&(\because\ \cos(\pi/2)=0,\ \sin(\pi/2)=1)\\
&= (0,\ y\cdot 1)
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to y))\\
&= (0,\ y)
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ x\cdot 1 = x\ (x \to y)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= (x,\ y)
&&(\because\ x=0)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`x=0`),
        " かつ ",
        math(String.raw`y<0`),
        " の場合。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}})(x,y)
&= \phi_{\mathrm{cartesian}}\bigl(\phi_{\mathrm{polar}}(x,y)\bigr)
&&(\because\ \text{写像の合成の定義})\\
&= \phi_{\mathrm{cartesian}}\bigl([(-y,\ -\pi/2)]_{\sim}\bigr)
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x=0,\ y<0\ \text{の場合。}\blkref{def_phi_polar})\\
&= \bigl((-y)\cos(-\pi/2),\ (-y)\sin(-\pi/2)\bigr)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= \bigl((-y)\cdot 0,\ (-y)\cdot(-1)\bigr)
&&(\because\ \cos(-\pi/2)=0,\ \sin(-\pi/2)=-1)\\
&= \bigl(0,\ (-y)\cdot(-1)\bigr)
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to -y))\\
&= \bigl(0,\ (-1)\cdot(-y)\bigr)
&&(\because\ \mathbb{R}\ \text{の乗法の可換律（}\blkref{set_and_algebra_notation}\text{）})\\
&= \bigl(0,\ -(-y)\bigr)
&&(\because\ \blkref{real_minus_one_times_is_negation}\ (a\to -y))\\
&= (0,\ y)
&&(\because\ \blkref{real_double_negation}\ (a\to y))\\
&= (x,\ y)
&&(\because\ x=0)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`x=0`),
        " かつ ",
        math(String.raw`y=0`),
        " の場合。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}})(x,y)
&= \phi_{\mathrm{cartesian}}\bigl(\phi_{\mathrm{polar}}(x,y)\bigr)
&&(\because\ \text{写像の合成の定義})\\
&= \phi_{\mathrm{cartesian}}\bigl([(0,\ 0)]_{\sim}\bigr)
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x=0,\ y=0\ \text{の場合。}\blkref{def_phi_polar})\\
&= (0\cdot\cos 0,\ 0\cdot\sin 0)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= (0,\ 0)
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to\cos 0,\ x\to\sin 0)\ \text{を 2 箇所へ適用})\\
&= (x,\ y)
&&(\because\ x=0\ \text{かつ}\ y=0)
\end{aligned}`,
      ),
      paragraph([
        "以上で ",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " の定義のすべての場合について ",
        math(String.raw`(\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}})(x,y)=(x,y)`),
        " が示され、",
        math(String.raw`\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}}=\mathrm{id}_{\mathbb{C}}`),
        " である。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_029_claim_isomorphism_of_phi_cartesian_unused_by_chapter_goals",
    targets: ["def_phi_cartesian"],
    title: {
      tex: "\\phi_{\\mathrm{cartesian}}\\text{の同型性}",
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_20_29.ts の主張ブロック calculation_formulae_029_claim_isomorphism_of_phi_cartesian。labels: isomorphism_of_phi_cartesian。主張文と証明を保存する。）"]),
      paragraph(["（TODO: 原稿注記「体として同型を示す」あり）"]),
      paragraph([
        math(String.raw`A,B\in(\text{極座標表現})`),
        " に対して次が成り立つ。",
      ]),
      list([
        [
          math(
            String.raw`\phi_{\mathrm{cartesian}}(A\cdot B)=\phi_{\mathrm{cartesian}}(A)\cdot\phi_{\mathrm{cartesian}}(B)`,
          ),
          "（モノイド準同型）",
        ],
        [math(String.raw`\phi_{\mathrm{cartesian}}`), " は全単射。"],
      ]),
      paragraph(["証明"]),
      paragraph([
        "モノイド準同型性。",
        math(String.raw`[(r,\theta)]_{\sim}, [(r',\theta')]_{\sim} \in (\text{極座標表現})`),
        " に対して、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\phi_{\mathrm{cartesian}}\bigl([(r,\theta)]_{\sim}\cdot[(r',\theta')]_{\sim}\bigr)
&= \phi_{\mathrm{cartesian}}\bigl([(rr',\theta+\theta')]_{\sim}\bigr)
&&(\because\ \text{〔operations\_on\_polar\_representation〕})\\
&= \bigl(rr'\cos(\theta+\theta'),\ rr'\sin(\theta+\theta')\bigr)
&&(\because\ \blkref{def_phi_cartesian})\\
&= \bigl(rr'(\cos\theta\cos\theta'-\sin\theta\sin\theta'),\ rr'(\cos\theta\sin\theta'+\sin\theta\cos\theta')\bigr)
&&(\because\ \text{三角関数の加法定理})\\
&= \bigl(rr'\cos\theta\cos\theta'-rr'\sin\theta\sin\theta',\ rr'\cos\theta\sin\theta'+rr'\sin\theta\cos\theta'\bigr)
&&(\because\ \mathbb{R}\ \text{の分配律})\\
&= \bigl((r\cos\theta)(r'\cos\theta')-(r\sin\theta)(r'\sin\theta'),\ (r\cos\theta)(r'\sin\theta')+(r\sin\theta)(r'\cos\theta')\bigr)
&&(\because\ \mathbb{R}\ \text{の積の可換律と結合律})\\
&= (r\cos\theta,\ r\sin\theta)\cdot(r'\cos\theta',\ r'\sin\theta')
&&(\because\ \blkref{definition_of_cc}\ \text{の積})\\
&= \phi_{\mathrm{cartesian}}\bigl([(r,\theta)]_{\sim}\bigr)\cdot\phi_{\mathrm{cartesian}}\bigl([(r',\theta')]_{\sim}\bigr)
&&(\because\ \blkref{def_phi_cartesian})
\end{aligned}`,
      ),
      paragraph(["である。"]),
      paragraph([
        "全単射性。",
        "〔phi_cartesian_after_phi_polar_is_identity〕",
        " により ",
        math(String.raw`\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}}=\mathrm{id}_{\mathbb{C}}`),
        " であるから、",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " は全射である。単射性の導出は原文に無く、この証明は未完である。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_032_claim_arg_of_product_unused_by_chapter_goals",
    targets: ["def_abs_arg"],
    title: { text: "複素数の積の偏角" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_032_claim_arg_of_product。labels: arg_of_product_of_complex_numbers。主張文と証明を保存する。）"]),
      paragraph([ref("def_phi_polar"), " と ", ref("section_of_angle_representation"), " を使う。非零性との同値には ", ref("abs_basic_properties"), "、積の計算には ", "〔operations_on_polar_representation〕", " を用いる。"]),
      paragraph([
        math(String.raw`z_1, z_2 \in \mathbb{C}`),
        " について、",
        math(String.raw`r_1, r_2 \in \mathbb{R}_{\geq 0}`),
        "、",
        math(String.raw`\theta_1, \theta_2 \in \mathbb{R}`),
        " を用いて",
        math(String.raw`\phi_{\mathrm{polar}}(z_i) = [(r_i,\theta_i)]_{\sim}`),
        " とし、",
        math(String.raw`\arg^{[0,2\pi)}(z_i) = \theta_i - 2n_i\pi`),
        "（",
        math(String.raw`n_i \in \mathbb{Z}`),
        "）とする。さらに ",
        math(String.raw`r_1 \neq 0`),
        " かつ ",
        math(String.raw`r_2 \neq 0`),
        " とする（",
        ref("def_abs_arg"),
        " と ",
        ref("first_and_second_projections"),
        " により ",
        math(String.raw`r_i = |z_i|`),
        " なので、これは ",
        math(String.raw`z_1 \neq 0`),
        " かつ ",
        math(String.raw`z_2 \neq 0`),
        " と同じことである）。このとき",
      ]),
      displayMath(
        String.raw`\arg^{[0,2\pi)}(z_1 z_2) =
\begin{cases}
\arg^{[0,2\pi)}(z_1) + \arg^{[0,2\pi)}(z_2) & (0 \leq \theta_1+\theta_2-2(n_1+n_2)\pi < 2\pi) \\
\arg^{[0,2\pi)}(z_1) + \arg^{[0,2\pi)}(z_2) - 2\pi & (2\pi \leq \theta_1+\theta_2-2(n_1+n_2)\pi < 4\pi)
\end{cases}`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`r_1 \neq 0`),
        " かつ ",
        math(String.raw`r_2 \neq 0`),
        " を落とすと主張は成り立たない。たとえば ",
        math(String.raw`z_1 = 0`),
        "、",
        math(String.raw`z_2 = (0,1)`),
        " では左辺が ",
        math(String.raw`0`),
        "、右辺が ",
        math(String.raw`\pi/2`),
        " になる。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "証明の中で使うものを 2 つ先に置く。",
      ]),
      paragraph([
        "第一に、",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " は積を保つ。実際 ",
        "〔isomorphism_of_phi_cartesian〕",
        " より ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " は全単射なモノイド準同型であり、かつ ",
        math(String.raw`\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}}=\mathrm{id}_{\mathbb{C}}`),
        "（",
        "〔phi_cartesian_after_phi_polar_is_identity〕",
        "）なので、",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " は ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " の逆写像である。全単射なモノイド準同型の逆写像はモノイド準同型なので",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{polar}}(z_1 z_2)=\phi_{\mathrm{polar}}(z_1)\cdot\phi_{\mathrm{polar}}(z_2)`,
      ),
      paragraph([
        "である。第二に、",
        math(String.raw`r_1 \neq 0`),
        " かつ ",
        math(String.raw`r_2 \neq 0`),
        " なので ",
        math(String.raw`r_1 r_2 \neq 0`),
        " である（実数の積は、因子がどちらも ",
        math(String.raw`0`),
        " でなければ ",
        math(String.raw`0`),
        " でない）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z_1 z_2)
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1 z_2))\right)
&&(\because\ \text{絶対値, 偏角 の}\ \arg^{[0,2\pi)}\ \text{の定義。}\blkref{def_abs_arg})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1)\cdot\phi_{\mathrm{polar}}(z_2))\right)
&&(\because\ \phi_{\mathrm{polar}}\ \text{が積を保つこと})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(r_1,\theta_1)]_{\sim}\cdot[(r_2,\theta_2)]_{\sim})\right)
&&(\because\ r_i,\theta_i\ \text{の取り方})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(r_1 r_2,\theta_1+\theta_2)]_{\sim})\right)
&&(\because\ \text{極座標表現の演算。}\text{〔operations\_on\_polar\_representation〕})\\
&= s_{[0,2\pi)}\!\left([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ r\neq0\ \text{の場合（}\blkref{first_and_second_projections}\text{）と}\ r_1 r_2\neq0)
\end{aligned}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "ここから先は ",
        math(String.raw`\theta_1+\theta_2-2(n_1+n_2)\pi`),
        " の値で 2 つに分かれる。",
      ]),
      paragraph([
        math(String.raw`0 \leq \theta_1+\theta_2-2(n_1+n_2)\pi < 2\pi`),
        " のとき。この不等式は ",
        ref("angle_section_existence_uniqueness"),
        " が一意に定める整数が ",
        math(String.raw`n_1+n_2`),
        " であることを言っているので、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}}\right)
&= \theta_1+\theta_2-2(n_1+n_2)\pi
&&(\because\ \text{角度表現の切断 の定義（}\blkref{section_of_angle_representation}\text{）と、この場合の不等式（}\blkref{angle_section_existence_uniqueness}\text{）})\\
&= (\theta_1-2n_1\pi)+(\theta_2-2n_2\pi)
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= \arg^{[0,2\pi)}(z_1)+(\theta_2-2n_2\pi)
&&(\because\ \arg^{[0,2\pi)}(z_1)=\theta_1-2n_1\pi\ \text{という仮定})\\
&= \arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)
&&(\because\ \arg^{[0,2\pi)}(z_2)=\theta_2-2n_2\pi\ \text{という仮定})
\end{aligned}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        math(String.raw`2\pi \leq \theta_1+\theta_2-2(n_1+n_2)\pi < 4\pi`),
        " のとき。両辺から ",
        math(String.raw`2\pi`),
        " を引けば ",
        math(String.raw`0 \leq \theta_1+\theta_2-2(n_1+n_2+1)\pi < 2\pi`),
        " なので、",
        ref("angle_section_existence_uniqueness"),
        " が一意に定める整数は ",
        math(String.raw`n_1+n_2+1`),
        " である。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}}\right)
&= \theta_1+\theta_2-2(n_1+n_2+1)\pi
&&(\because\ \text{角度表現の切断 の定義（}\blkref{section_of_angle_representation}\text{）と、いま見た不等式（}\blkref{angle_section_existence_uniqueness}\text{）})\\
&= (\theta_1+\theta_2-2(n_1+n_2)\pi)-2\pi
&&(\because\ 2(n_1+n_2+1)\pi=2(n_1+n_2)\pi+2\pi)\\
&= (\theta_1-2n_1\pi)+(\theta_2-2n_2\pi)-2\pi
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= \arg^{[0,2\pi)}(z_1)+(\theta_2-2n_2\pi)-2\pi
&&(\because\ \arg^{[0,2\pi)}(z_1)=\theta_1-2n_1\pi\ \text{という仮定})\\
&= \arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)-2\pi
&&(\because\ \arg^{[0,2\pi)}(z_2)=\theta_2-2n_2\pi\ \text{という仮定})
\end{aligned}`,
      ),
      paragraph([
        "である。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_033_claim_arg_of_quotient_unused_by_chapter_goals",
    targets: ["def_abs_arg"],
    title: { text: "複素数の商の偏角" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_033_claim_arg_of_quotient。labels: arg_of_quotient_of_complex_numbers。主張文と証明を保存する。）"]),
      paragraph([ref("def_phi_polar"), " と ", ref("section_of_angle_representation"), " を使う。非零性との同値には ", ref("abs_basic_properties"), "、積の計算には ", "〔operations_on_polar_representation〕", " を用いる。"]),
      paragraph([
        math(String.raw`z_1, z_2 \in \mathbb{C}`),
        " について、",
        math(String.raw`r_1, r_2 \in \mathbb{R}_{\geq 0}`),
        "、",
        math(String.raw`\theta_1, \theta_2 \in \mathbb{R}`),
        " を用いて ",
        math(String.raw`\phi_{\mathrm{polar}}(z_i) = [(r_i,\theta_i)]_{\sim}`),
        " とし、",
        math(String.raw`\arg^{[0,2\pi)}(z_i) = \theta_i - 2n_i\pi`),
        "（",
        math(String.raw`n_i \in \mathbb{Z}`),
        "）とする。さらに ",
        math(String.raw`r_1 \neq 0`),
        " かつ ",
        math(String.raw`r_2 \neq 0`),
        " とする（",
        ref("def_abs_arg"),
        " と ",
        ref("first_and_second_projections"),
        " により ",
        math(String.raw`r_i = |z_i|`),
        " なので、これは ",
        math(String.raw`z_1 \neq 0`),
        " かつ ",
        math(String.raw`z_2 \neq 0`),
        " と同じことである）。このとき",
      ]),
      displayMath(
        String.raw`\arg^{[0,2\pi)}\!\left(\frac{z_1}{z_2}\right) =
\begin{cases}
\arg^{[0,2\pi)}(z_1) - \arg^{[0,2\pi)}(z_2) & (0 \leq \theta_1-\theta_2-2(n_1-n_2)\pi < 2\pi) \\
\arg^{[0,2\pi)}(z_1) - \arg^{[0,2\pi)}(z_2) + 2\pi & (-2\pi < \theta_1-\theta_2-2(n_1-n_2)\pi < 0)
\end{cases}`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`r_2 \neq 0`),
        " は商 ",
        math(String.raw`z_1/z_2`),
        " が定まるために要る（",
        ref("def_complex_quotient"),
        " は ",
        math(String.raw`z_2 \in \mathbb{C}^{\times}`),
        " で商を定める）。",
        math(String.raw`r_1 \neq 0`),
        " も落とせない。たとえば ",
        math(String.raw`z_1 = 0`),
        "、",
        math(String.raw`z_2 = (0,1)`),
        " では左辺が ",
        math(String.raw`0`),
        "、右辺が ",
        math(String.raw`-\pi/2+2\pi`),
        " になる。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "証明の中で使うものを 4 つ先に置く。",
      ]),
      paragraph([
        "第一に、",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " は積を保つ。実際 ",
        "〔isomorphism_of_phi_cartesian〕",
        " より ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " は全単射なモノイド準同型であり、かつ ",
        math(String.raw`\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}}=\mathrm{id}_{\mathbb{C}}`),
        "（",
        "〔phi_cartesian_after_phi_polar_is_identity〕",
        "）なので、",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " は ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " の逆写像である。全単射なモノイド準同型の逆写像はモノイド準同型なので",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{polar}}(z z')=\phi_{\mathrm{polar}}(z)\cdot\phi_{\mathrm{polar}}(z')`,
      ),
      paragraph([
        "が任意の ",
        math(String.raw`z,z'\in\mathbb{C}`),
        " について成り立つ。",
      ]),
      paragraph([
        "第二に、",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " による逆元の像を求める。",
        math(String.raw`r_2\neq0`),
        " すなわち ",
        math(String.raw`z_2\neq 0`),
        " なので ",
        math(String.raw`z_2^{-1}\in\mathbb{C}`),
        " が定まり（",
        ref("multiplicative_group_of_cc"),
        "）、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\phi_{\mathrm{polar}}(z_2)\cdot\phi_{\mathrm{polar}}(z_2^{-1})
&= \phi_{\mathrm{polar}}(z_2\,z_2^{-1})
&&(\because\ \phi_{\mathrm{polar}}\ \text{が積を保つこと})\\
&= \phi_{\mathrm{polar}}(1_{\mathbb{C}})
&&(\because\ z_2^{-1}\ \text{が}\ z_2\ \text{の逆元であること})\\
&= [(1,0)]_{\sim}
&&(\because\ \text{モノイド準同型の逆写像は単位元を単位元へ写すこと。}[(1,0)]_{\sim}\ \text{は}\ \text{〔monoid\_of\_polar\_representation〕}\ \text{の単位元})
\end{aligned}`,
      ),
      paragraph([
        "である。したがって ",
        math(String.raw`\phi_{\mathrm{polar}}(z_2^{-1})`),
        " は ",
        math(String.raw`\phi_{\mathrm{polar}}(z_2)=[(r_2,\theta_2)]_{\sim}`),
        " に右から掛けて ",
        math(String.raw`[(1,0)]_{\sim}`),
        " になる元であり、",
        math(String.raw`r_2\neq0`),
        " と ",
        "〔right_inverse_in_polar_representation_is_unique〕",
        " により",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{polar}}(z_2^{-1})=[(1/r_2,-\theta_2)]_{\sim}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "第三に、",
        math(String.raw`r_1\neq0`),
        " かつ ",
        math(String.raw`r_2\neq0`),
        " なので ",
        math(String.raw`r_1/r_2\neq0`),
        " である（実数の商は、分子が ",
        math(String.raw`0`),
        " でなければ ",
        math(String.raw`0`),
        " でない）。",
      ]),
      paragraph([
        "第四に、",
        math(String.raw`\arg^{[0,2\pi)}(z_1)=\theta_1-2n_1\pi`),
        " と ",
        math(String.raw`\arg^{[0,2\pi)}(z_2)=\theta_2-2n_2\pi`),
        " はどちらも ",
        math(String.raw`[0,2\pi)`),
        " の元なので（",
        ref("def_abs_arg"),
        "）、その差について",
      ]),
      displayMath(
        String.raw`-2\pi < \theta_1-\theta_2-2(n_1-n_2)\pi < 2\pi`,
      ),
      paragraph([
        "が成り立つ。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\arg^{[0,2\pi)}\!\left(\frac{z_1}{z_2}\right)
&= \arg^{[0,2\pi)}(z_1 z_2^{-1})
&&(\because\ \blkref{def_complex_quotient}\ (z\to z_1,\ w\to z_2))\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1 z_2^{-1}))\right)
&&(\because\ \text{絶対値, 偏角 の}\ \arg^{[0,2\pi)}\ \text{の定義。}\blkref{def_abs_arg})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1)\cdot\phi_{\mathrm{polar}}(z_2^{-1}))\right)
&&(\because\ \phi_{\mathrm{polar}}\ \text{が積を保つこと})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(r_1,\theta_1)]_{\sim}\cdot[(1/r_2,-\theta_2)]_{\sim})\right)
&&(\because\ r_1,\theta_1\ \text{の取り方と、上で見た}\ \phi_{\mathrm{polar}}(z_2^{-1})\ \text{の形})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(r_1\cdot(1/r_2),\ \theta_1+(-\theta_2))]_{\sim})\right)
&&(\because\ \text{極座標表現の演算。}\text{〔operations\_on\_polar\_representation〕})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(r_1/r_2,\ \theta_1-\theta_2)]_{\sim})\right)
&&(\because\ \mathbb{R}\ \text{の商と差の定義})\\
&= s_{[0,2\pi)}\!\left([\theta_1-\theta_2]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ r\neq0\ \text{の場合（}\blkref{first_and_second_projections}\text{）と}\ r_1/r_2\neq0)
\end{aligned}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "ここから先は ",
        math(String.raw`\theta_1-\theta_2-2(n_1-n_2)\pi`),
        " の値で 2 つに分かれる。第四の準備によりこの値は ",
        math(String.raw`(-2\pi,2\pi)`),
        " にあるので、この 2 つで尽きている。",
      ]),
      paragraph([
        math(String.raw`0 \leq \theta_1-\theta_2-2(n_1-n_2)\pi < 2\pi`),
        " のとき。この不等式は ",
        ref("angle_section_existence_uniqueness"),
        " が一意に定める整数が ",
        math(String.raw`n_1-n_2`),
        " であることを言っているので、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([\theta_1-\theta_2]_{\sim_{\mathrm{angle}}}\right)
&= \theta_1-\theta_2-2(n_1-n_2)\pi
&&(\because\ \text{角度表現の切断 の定義（}\blkref{section_of_angle_representation}\text{）と、この場合の不等式（}\blkref{angle_section_existence_uniqueness}\text{）})\\
&= (\theta_1-2n_1\pi)-(\theta_2-2n_2\pi)
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= \arg^{[0,2\pi)}(z_1)-(\theta_2-2n_2\pi)
&&(\because\ \arg^{[0,2\pi)}(z_1)=\theta_1-2n_1\pi\ \text{という仮定})\\
&= \arg^{[0,2\pi)}(z_1)-\arg^{[0,2\pi)}(z_2)
&&(\because\ \arg^{[0,2\pi)}(z_2)=\theta_2-2n_2\pi\ \text{という仮定})
\end{aligned}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        math(String.raw`-2\pi < \theta_1-\theta_2-2(n_1-n_2)\pi < 0`),
        " のとき。各辺に ",
        math(String.raw`2\pi`),
        " を足せば ",
        math(String.raw`0 < \theta_1-\theta_2-2(n_1-n_2-1)\pi < 2\pi`),
        " なので、",
        ref("angle_section_existence_uniqueness"),
        " が一意に定める整数は ",
        math(String.raw`n_1-n_2-1`),
        " である。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([\theta_1-\theta_2]_{\sim_{\mathrm{angle}}}\right)
&= \theta_1-\theta_2-2(n_1-n_2-1)\pi
&&(\because\ \text{角度表現の切断 の定義（}\blkref{section_of_angle_representation}\text{）と、いま見た不等式（}\blkref{angle_section_existence_uniqueness}\text{）})\\
&= (\theta_1-\theta_2-2(n_1-n_2)\pi)+2\pi
&&(\because\ 2(n_1-n_2-1)\pi=2(n_1-n_2)\pi-2\pi)\\
&= (\theta_1-2n_1\pi)-(\theta_2-2n_2\pi)+2\pi
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= \arg^{[0,2\pi)}(z_1)-(\theta_2-2n_2\pi)+2\pi
&&(\because\ \arg^{[0,2\pi)}(z_1)=\theta_1-2n_1\pi\ \text{という仮定})\\
&= \arg^{[0,2\pi)}(z_1)-\arg^{[0,2\pi)}(z_2)+2\pi
&&(\because\ \arg^{[0,2\pi)}(z_2)=\theta_2-2n_2\pi\ \text{という仮定})
\end{aligned}`,
      ),
      paragraph([
        "である。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_034_claim_range_of_args_when_product_arg_is_pi_unused_by_chapter_goals",
    targets: ["def_abs_arg"],
    title: { text: "複素数の積の偏角が π のときの偏角どうしの関係" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_034_claim_range_of_args_when_product_arg_is_pi。labels: range_of_args_of_multiple_of_complex_numbers。主張文と証明を保存する。）"]),
      paragraph([ref("def_phi_polar"), "、", ref("def_abs_arg"), " を使い、半径の非零性と複素数の非零性の同値には ", ref("abs_basic_properties"), " を用いる。"]),
      paragraph([
        math(String.raw`z_1, z_2 \in \mathbb{C}`),
        " について、",
        math(String.raw`r_1, r_2 \in \mathbb{R}_{\geq 0}`),
        "、",
        math(String.raw`\theta_1, \theta_2 \in \mathbb{R}`),
        " を用いて",
        math(String.raw`\phi_{\mathrm{polar}}(z_i) = [(r_i,\theta_i)]_{\sim}`),
        " とし、",
        math(String.raw`\arg^{[0,2\pi)}(z_i) = \theta_i - 2n_i\pi`),
        "（",
        math(String.raw`n_i \in \mathbb{Z}`),
        "）とする。さらに ",
        math(String.raw`r_1 \neq 0`),
        " かつ ",
        math(String.raw`r_2 \neq 0`),
        "（すなわち ",
        math(String.raw`z_1 \neq 0`),
        " かつ ",
        math(String.raw`z_2 \neq 0`),
        "）とし、",
        math(String.raw`\arg^{[0,2\pi)}(z_1 z_2) = \pi`),
        " とする。このとき",
      ]),
      displayMath(
        String.raw`\begin{cases}
\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2) = \pi & (0 \leq \theta_1+\theta_2-2(n_1+n_2)\pi < 2\pi) \\
\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2) = \pi+2\pi & (2\pi \leq \theta_1+\theta_2-2(n_1+n_2)\pi < 4\pi)
\end{cases}`,
      ),
      paragraph([
        "が成り立つ。場合分けの条件に現れる整数は ",
        math(String.raw`n_1+n_2`),
        " であって、条件を満たす整数が存在すること（",
        math(String.raw`\exists m\in\mathbb{Z}`),
        "）ではない。",
        ref("angle_section_existence_uniqueness"),
        " により ",
        math(String.raw`0 \leq \theta_1+\theta_2-2m\pi < 2\pi`),
        " を満たす整数 ",
        math(String.raw`m`),
        " はつねに存在し、同様に ",
        math(String.raw`2\pi \leq \theta_1+\theta_2-2m'\pi < 4\pi`),
        " を満たす整数 ",
        math(String.raw`m'`),
        " もつねに存在する（",
        math(String.raw`m'=m-1`),
        " と取ればよい）ので、存在の形で書くと 2 つの場合がつねに同時に成り立ち、",
        math(String.raw`\pi = \pi+2\pi`),
        " という偽の等式が出てしまう。",
      ]),
      paragraph([
        math(String.raw`r_1 \neq 0`),
        " かつ ",
        math(String.raw`r_2 \neq 0`),
        " が要るのは ",
        "〔arg_of_product_of_complex_numbers〕",
        " を使うためである。",
      ]),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`0 \leq \theta_1+\theta_2-2(n_1+n_2)\pi < 2\pi`),
        " のとき。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)
&= \arg^{[0,2\pi)}(z_1 z_2)
&&(\because\ \text{この場合の不等式と 複素数の積の}\ \arg\ \text{の主張（}\text{〔arg\_of\_product\_of\_complex\_numbers〕}\text{）})\\
&= \pi
&&(\because\ \arg^{[0,2\pi)}(z_1 z_2)=\pi\ \text{という仮定})
\end{aligned}`,
      ),
      paragraph([
        "である。あわせて、この場合の ",
        math(String.raw`\theta_1+\theta_2`),
        " の値も定まる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\theta_1+\theta_2-2(n_1+n_2)\pi
&= (\theta_1-2n_1\pi)+(\theta_2-2n_2\pi)
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= \arg^{[0,2\pi)}(z_1)+(\theta_2-2n_2\pi)
&&(\because\ \arg^{[0,2\pi)}(z_1)=\theta_1-2n_1\pi\ \text{という仮定})\\
&= \arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)
&&(\because\ \arg^{[0,2\pi)}(z_2)=\theta_2-2n_2\pi\ \text{という仮定})\\
&= \pi
&&(\because\ \text{いま示したこと})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`2\pi \leq \theta_1+\theta_2-2(n_1+n_2)\pi < 4\pi`),
        " のとき。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)
&= \left(\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)\right)+0
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to \arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2))\ \text{（}\blkref{set_and_algebra_notation}\text{）}\text{を右辺から左辺へ}\bigr)\\
&= \left(\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)\right)+\left(2\pi+(-2\pi)\right)
&&\bigl(\because\ \blkref{def_real_difference}\ \text{の加法の逆元}\ t + (-t) = 0\ (t \to 2\pi)\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)\right)+\left((-2\pi)+2\pi\right)
&&\bigl(\because\ \mathbb{R}\ \text{の加法の可換律}\ x+y = y+x\ (x \to 2\pi,\ y \to -2\pi)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \left(\left(\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)\right)+(-2\pi)\right)+2\pi
&&\bigl(\because\ \mathbb{R}\ \text{の加法の結合律}\ (x+y)+t = x+(y+t)\ (x \to \arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2),\ y \to -2\pi,\ t \to 2\pi)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\text{を右辺から左辺へ}\bigr)\\
&= \left(\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)-2\pi\right)+2\pi
&&\bigl(\because\ \blkref{def_real_difference}\ y - t = y + (-t)\ (y \to \arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2),\ t \to 2\pi)\ \text{を右辺から左辺へ}\bigr)\\
&= \arg^{[0,2\pi)}(z_1 z_2)+2\pi
&&(\because\ \text{この場合の不等式と 複素数の積の}\ \arg\ \text{の主張（}\text{〔arg\_of\_product\_of\_complex\_numbers〕}\text{）})\\
&= \pi+2\pi
&&(\because\ \arg^{[0,2\pi)}(z_1 z_2)=\pi\ \text{という仮定})
\end{aligned}`,
      ),
      paragraph([
        "である。あわせて、この場合の ",
        math(String.raw`\theta_1+\theta_2`),
        " の値も定まる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\theta_1+\theta_2-2(n_1+n_2+1)\pi
&= (\theta_1+\theta_2-2(n_1+n_2)\pi)-2\pi
&&(\because\ 2(n_1+n_2+1)\pi=2(n_1+n_2)\pi+2\pi)\\
&= (\theta_1-2n_1\pi)+(\theta_2-2n_2\pi)-2\pi
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= \arg^{[0,2\pi)}(z_1)+(\theta_2-2n_2\pi)-2\pi
&&(\because\ \arg^{[0,2\pi)}(z_1)=\theta_1-2n_1\pi\ \text{という仮定})\\
&= \arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)-2\pi
&&(\because\ \arg^{[0,2\pi)}(z_2)=\theta_2-2n_2\pi\ \text{という仮定})\\
&= \pi
&&(\because\ \text{いま示したこと})
\end{aligned}`,
      ),
    ],
  },
  {
    id: "note_calculation_formulae_035_claim_arg_of_square_unused_by_chapter_goals",
    targets: ["def_abs_arg"],
    title: { tex: String.raw`\mathbb{C}\text{の自乗の}\arg` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_035_claim_arg_of_square。labels: range_of_args_of_square_of_complex_numbers。主張文と証明を保存する。）"]),
      paragraph([ref("def_phi_polar"), "、", "〔operations_on_polar_representation〕", "、", ref("section_of_angle_representation"), " を用いる。"]),
      paragraph([
        math(String.raw`z \in \mathbb{C}`),
        " について、",
        math(String.raw`r \in \mathbb{R}_{\geq 0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " を用いて ",
        math(String.raw`\phi_{\mathrm{polar}}(z) = [(r,\theta)]_{\sim}`),
        " とし、",
        math(String.raw`\arg^{[0,2\pi)}(z) = \theta - 2n\pi`),
        "（",
        math(String.raw`n \in \mathbb{Z}`),
        "）とする。このとき",
      ]),
      displayMath(
        String.raw`\arg^{[0,2\pi)}(z^2) =
\begin{cases}
2\arg^{[0,2\pi)}(z) & (0 \leq \arg^{[0,2\pi)}(z) < \pi) \\
2\arg^{[0,2\pi)}(z) - 2\pi & (\pi \leq \arg^{[0,2\pi)}(z) < 2\pi)
\end{cases}`,
      ),
      paragraph([
        "が成り立つ。",
        ref("def_abs_arg"),
        " より ",
        math(String.raw`\arg^{[0,2\pi)}(z) \in [0,2\pi)`),
        " なので、2 つの場合はちょうど一方だけが成り立つ。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "証明の中で使うものを 1 つ先に置く。",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " は積を保つ。実際 ",
        "〔isomorphism_of_phi_cartesian〕",
        " より ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " は全単射なモノイド準同型であり、かつ ",
        math(String.raw`\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}}=\mathrm{id}_{\mathbb{C}}`),
        "（",
        "〔phi_cartesian_after_phi_polar_is_identity〕",
        "）なので、",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " は ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " の逆写像である。全単射なモノイド準同型の逆写像はモノイド準同型なので",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{polar}}(z^2)=\phi_{\mathrm{polar}}(z)\cdot\phi_{\mathrm{polar}}(z)`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "ここから先は ",
        math(String.raw`r`),
        " が ",
        math(String.raw`0`),
        " かどうかで分かれる。",
        ref("first_and_second_projections"),
        " の ",
        math(String.raw`\mathrm{pr}_2`),
        " が ",
        math(String.raw`r=0`),
        " のとき ",
        math(String.raw`[0]_{\sim_{\mathrm{angle}}}`),
        " を返す定義になっているためである。",
      ]),
      paragraph([
        math(String.raw`r = 0`),
        " のとき。まず",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z)
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z))\right)
&&(\because\ \text{絶対値, 偏角 の}\ \arg^{[0,2\pi)}\ \text{の定義（}\blkref{def_abs_arg}\text{）})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(0,\theta)]_{\sim})\right)
&&(\because\ r=0\ \text{という、この場合の仮定})\\
&= s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ r=0\ \text{の場合（}\blkref{first_and_second_projections}\text{）})\\
&= 0
&&(\because\ \blkref{angle_section_of_zero_is_zero})
\end{aligned}`,
      ),
      paragraph([
        "であり、したがって ",
        math(String.raw`0 \leq \arg^{[0,2\pi)}(z) < \pi`),
        "（",
        math(String.raw`0 \leq 0`),
        " は ",
        math(String.raw`\mathbb{R}`),
        " の順序の反射律（",
        ref("set_and_algebra_notation"),
        "）、",
        math(String.raw`0 < \pi`),
        " は ",
        ref("pi_is_positive"),
        "）すなわち第 1 の場合にあたる。一方",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z^2)
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z^2))\right)
&&(\because\ \text{絶対値, 偏角 の}\ \arg^{[0,2\pi)}\ \text{の定義（}\blkref{def_abs_arg}\text{）})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z)\cdot\phi_{\mathrm{polar}}(z))\right)
&&(\because\ \phi_{\mathrm{polar}}\ \text{が積を保つこと（}\text{〔isomorphism\_of\_phi\_cartesian〕}\text{）})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(0,\theta)]_{\sim}\cdot[(0,\theta)]_{\sim})\right)
&&(\because\ r=0\ \text{という、この場合の仮定})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(0\cdot 0,\theta+\theta)]_{\sim})\right)
&&(\because\ \text{極座標表現の演算（}\text{〔operations\_on\_polar\_representation〕}\text{）})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(0,\theta+\theta)]_{\sim})\right)
&&(\because\ \blkref{real_zero_times_is_zero}\ (x\to 0))\\
&= s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ r=0\ \text{の場合（}\blkref{first_and_second_projections}\text{）})\\
&= 0
&&(\because\ \blkref{angle_section_of_zero_is_zero})\\
&= 2\cdot 0
&&(\because\ \blkref{real_times_zero_is_zero}\ (x\to 2)\ \text{を右辺から左辺へ})\\
&= 2\arg^{[0,2\pi)}(z)
&&(\because\ \text{いま見た}\ \arg^{[0,2\pi)}(z)=0)
\end{aligned}`,
      ),
      paragraph([
        "であり、主張の第 1 の場合の等式が成り立つ。",
      ]),
      paragraph([
        math(String.raw`r \neq 0`),
        " のとき。",
        math(String.raw`r \neq 0`),
        " なので ",
        math(String.raw`r \cdot r \neq 0`),
        " である（",
        ref("real_product_of_nonzero_is_nonzero"),
        "（",
        math(String.raw`a \to r,\ b \to r`),
        "））。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z^2)
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z^2))\right)
&&(\because\ \text{絶対値, 偏角 の}\ \arg^{[0,2\pi)}\ \text{の定義（}\blkref{def_abs_arg}\text{）})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z)\cdot\phi_{\mathrm{polar}}(z))\right)
&&(\because\ \phi_{\mathrm{polar}}\ \text{が積を保つこと（}\text{〔isomorphism\_of\_phi\_cartesian〕}\text{）})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(r,\theta)]_{\sim}\cdot[(r,\theta)]_{\sim})\right)
&&(\because\ r,\theta\ \text{の取り方})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(r\cdot r,\theta+\theta)]_{\sim})\right)
&&(\because\ \text{極座標表現の演算（}\text{〔operations\_on\_polar\_representation〕}\text{）})\\
&= s_{[0,2\pi)}\!\left([\theta+\theta]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ r\neq0\ \text{の場合（}\blkref{first_and_second_projections}\text{）と}\ r\cdot r\neq0)
\end{aligned}`,
      ),
      paragraph([
        "である。ここから先は ",
        math(String.raw`\arg^{[0,2\pi)}(z)=\theta-2n\pi`),
        " の値でさらに 2 つに分かれる。",
      ]),
      paragraph([
        math(String.raw`0 \leq \theta-2n\pi < \pi`),
        " のとき。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&0 \leq \theta-2n\pi < \pi\\
\Longrightarrow\ &0 \leq 2(\theta-2n\pi) < 2\pi
&&(\because\ \text{各辺に正の数 }2\text{ を掛けても不等号は保たれる})\\
\Longrightarrow\ &0 \leq (\theta+\theta)-2(2n)\pi < 2\pi
&&(\because\ \mathbb{R}\ \text{の分配律})
\end{aligned}`,
      ),
      paragraph([
        "なので、",
        ref("angle_section_existence_uniqueness"),
        " が一意に定める整数は ",
        math(String.raw`2n`),
        " である。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([\theta+\theta]_{\sim_{\mathrm{angle}}}\right)
&= (\theta+\theta)-2(2n)\pi
&&(\because\ \text{角度表現の切断 の定義（}\blkref{section_of_angle_representation}\text{）と、いま見た不等式（}\blkref{angle_section_existence_uniqueness}\text{）})\\
&= (\theta-2n\pi)+(\theta-2n\pi)
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= \arg^{[0,2\pi)}(z)+(\theta-2n\pi)
&&(\because\ \arg^{[0,2\pi)}(z)=\theta-2n\pi\ \text{という仮定})\\
&= \arg^{[0,2\pi)}(z)+\arg^{[0,2\pi)}(z)
&&(\because\ \arg^{[0,2\pi)}(z)=\theta-2n\pi\ \text{という仮定})\\
&= 1\cdot \arg^{[0,2\pi)}(z)+1\cdot \arg^{[0,2\pi)}(z)
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ 1\cdot x = x\ (x \to \arg^{[0,2\pi)}(z))\ \text{（}\blkref{set_and_algebra_notation}\text{）}\text{を 2 箇所へ右辺から左辺へ適用}\bigr)\\
&= (1+1)\cdot \arg^{[0,2\pi)}(z)
&&\bigl(\because\ \mathbb{R}\ \text{の分配律}\ (x+y)t = xt+yt\ (x \to 1,\ y \to 1,\ t \to \arg^{[0,2\pi)}(z))\ \text{（}\blkref{set_and_algebra_notation}\text{）}\text{を右辺から左辺へ}\bigr)\\
&= 2\arg^{[0,2\pi)}(z)
&&\bigl(\because\ \blkref{def_real_two}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。この場合の条件 ",
        math(String.raw`0 \leq \theta-2n\pi < \pi`),
        " は、仮定 ",
        math(String.raw`\arg^{[0,2\pi)}(z)=\theta-2n\pi`),
        " により主張の第 1 の場合の条件 ",
        math(String.raw`0 \leq \arg^{[0,2\pi)}(z) < \pi`),
        " と同じである。",
      ]),
      paragraph([
        math(String.raw`\pi \leq \theta-2n\pi < 2\pi`),
        " のとき。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\pi \leq \theta-2n\pi < 2\pi\\
\Longrightarrow\ &2\pi \leq 2(\theta-2n\pi) < 4\pi
&&(\because\ \text{各辺に正の数 }2\text{ を掛けても不等号は保たれる})\\
\Longrightarrow\ &2\pi \leq (\theta+\theta)-2(2n)\pi < 4\pi
&&(\because\ \mathbb{R}\ \text{の分配律})\\
\Longrightarrow\ &0 \leq (\theta+\theta)-2(2n)\pi-2\pi < 2\pi
&&(\because\ \text{各辺から }2\pi\text{ を引いても不等号は保たれる})\\
\Longrightarrow\ &0 \leq (\theta+\theta)-2(2n+1)\pi < 2\pi
&&(\because\ 2(2n)\pi+2\pi=2(2n+1)\pi)
\end{aligned}`,
      ),
      paragraph([
        "なので、",
        ref("angle_section_existence_uniqueness"),
        " が一意に定める整数は ",
        math(String.raw`2n+1`),
        " である。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([\theta+\theta]_{\sim_{\mathrm{angle}}}\right)
&= (\theta+\theta)-2(2n+1)\pi
&&(\because\ \text{角度表現の切断 の定義（}\blkref{section_of_angle_representation}\text{）と、いま見た不等式（}\blkref{angle_section_existence_uniqueness}\text{）})\\
&= \left((\theta+\theta)-2(2n)\pi\right)-2\pi
&&(\because\ 2(2n+1)\pi=2(2n)\pi+2\pi)\\
&= (\theta-2n\pi)+(\theta-2n\pi)-2\pi
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= \arg^{[0,2\pi)}(z)+(\theta-2n\pi)-2\pi
&&(\because\ \arg^{[0,2\pi)}(z)=\theta-2n\pi\ \text{という仮定})\\
&= \arg^{[0,2\pi)}(z)+\arg^{[0,2\pi)}(z)-2\pi
&&(\because\ \arg^{[0,2\pi)}(z)=\theta-2n\pi\ \text{という仮定})\\
&= 1\cdot \arg^{[0,2\pi)}(z)+1\cdot \arg^{[0,2\pi)}(z)-2\pi
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ 1\cdot x = x\ (x \to \arg^{[0,2\pi)}(z))\ \text{（}\blkref{set_and_algebra_notation}\text{）}\text{を 2 箇所へ右辺から左辺へ適用}\bigr)\\
&= (1+1)\cdot \arg^{[0,2\pi)}(z)-2\pi
&&\bigl(\because\ \mathbb{R}\ \text{の分配律}\ (x+y)t = xt+yt\ (x \to 1,\ y \to 1,\ t \to \arg^{[0,2\pi)}(z))\ \text{（}\blkref{set_and_algebra_notation}\text{）}\text{を右辺から左辺へ}\bigr)\\
&= 2\arg^{[0,2\pi)}(z)-2\pi
&&\bigl(\because\ \blkref{def_real_two}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。この場合の条件も、仮定 ",
        math(String.raw`\arg^{[0,2\pi)}(z)=\theta-2n\pi`),
        " により主張の第 2 の場合の条件 ",
        math(String.raw`\pi \leq \arg^{[0,2\pi)}(z) < 2\pi`),
        " と同じである。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_036_claim_arg_of_reciprocal_unused_by_chapter_goals",
    targets: ["def_abs_arg"],
    title: { tex: String.raw`\mathbb{C}\text{の逆数の}\arg` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_036_claim_arg_of_reciprocal。labels: range_of_args_of_reciprocal_of_complex_numbers。主張文と証明を保存する。）"]),
      paragraph([ref("def_phi_polar"), " と ", ref("section_of_angle_representation"), " を使い、半径の非零性と複素数の非零性の同値には ", ref("abs_basic_properties"), " を用いる。"]),
      paragraph([
        math(String.raw`z \in \mathbb{C}`),
        " について、",
        math(String.raw`r \in \mathbb{R}_{\geq 0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " を用いて ",
        math(String.raw`\phi_{\mathrm{polar}}(z) = [(r,\theta)]_{\sim}`),
        " とし、",
        math(String.raw`\arg^{[0,2\pi)}(z) = \theta - 2n\pi`),
        "（",
        math(String.raw`n \in \mathbb{Z}`),
        "）とする。さらに ",
        math(String.raw`r \neq 0`),
        " とする（",
        ref("def_abs_arg"),
        " と ",
        ref("first_and_second_projections"),
        " により ",
        math(String.raw`r = |z|`),
        " なので、これは ",
        math(String.raw`z \neq 0`),
        " と同じことである）。このとき",
      ]),
      displayMath(
        String.raw`\arg^{[0,2\pi)}\!\left(\frac{1}{z}\right) =
\begin{cases}
0 & (\arg^{[0,2\pi)}(z)=0) \\
2\pi - \arg^{[0,2\pi)}(z) & (0<\arg^{[0,2\pi)}(z)<2\pi)
\end{cases}`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`r \neq 0`),
        " は逆数 ",
        math(String.raw`1/z`),
        " が定まるために要る（",
        ref("multiplicative_group_of_cc"),
        "）。",
        ref("def_abs_arg"),
        " より ",
        math(String.raw`\arg^{[0,2\pi)}(z) \in [0,2\pi)`),
        " なので、2 つの場合はちょうど一方だけが成り立つ。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "証明の中で使うものを 3 つ先に置く。",
      ]),
      paragraph([
        "第一に、",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " は積を保つ。実際 ",
        "〔isomorphism_of_phi_cartesian〕",
        " より ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " は全単射なモノイド準同型であり、かつ ",
        math(String.raw`\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}}=\mathrm{id}_{\mathbb{C}}`),
        "（",
        "〔phi_cartesian_after_phi_polar_is_identity〕",
        "）なので、",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " は ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " の逆写像である。全単射なモノイド準同型の逆写像はモノイド準同型なので",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{polar}}(z z')=\phi_{\mathrm{polar}}(z)\cdot\phi_{\mathrm{polar}}(z')`,
      ),
      paragraph([
        "が任意の ",
        math(String.raw`z,z'\in\mathbb{C}`),
        " について成り立つ。",
      ]),
      paragraph([
        "第二に、",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " による逆元の像を求める。",
        math(String.raw`r\neq0`),
        " すなわち ",
        math(String.raw`z\neq 0`),
        " なので ",
        math(String.raw`z^{-1}\in\mathbb{C}`),
        " が定まり（",
        ref("multiplicative_group_of_cc"),
        "）、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\phi_{\mathrm{polar}}(z)\cdot\phi_{\mathrm{polar}}(z^{-1})
&= \phi_{\mathrm{polar}}(z\,z^{-1})
&&(\because\ \phi_{\mathrm{polar}}\ \text{が積を保つこと})\\
&= \phi_{\mathrm{polar}}(1_{\mathbb{C}})
&&(\because\ z^{-1}\ \text{が}\ z\ \text{の逆元であること})\\
&= [(1,0)]_{\sim}
&&(\because\ \text{モノイド準同型の逆写像は単位元を単位元へ写すこと。}[(1,0)]_{\sim}\ \text{は}\ \text{〔monoid\_of\_polar\_representation〕}\ \text{の単位元})
\end{aligned}`,
      ),
      paragraph([
        "である。したがって ",
        math(String.raw`\phi_{\mathrm{polar}}(z^{-1})`),
        " は ",
        math(String.raw`\phi_{\mathrm{polar}}(z)=[(r,\theta)]_{\sim}`),
        " に右から掛けて ",
        math(String.raw`[(1,0)]_{\sim}`),
        " になる元であり、",
        math(String.raw`r\neq0`),
        " と ",
        "〔right_inverse_in_polar_representation_is_unique〕",
        " により",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{polar}}(z^{-1})=[(1/r,-\theta)]_{\sim}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "第三に、",
        math(String.raw`r\neq0`),
        " なので ",
        math(String.raw`1/r\neq0`),
        " である（実数の商は、分子が ",
        math(String.raw`0`),
        " でなければ ",
        math(String.raw`0`),
        " でない）。",
      ]),
      paragraph([
        "本体に入る。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\arg^{[0,2\pi)}\!\left(\frac{1}{z}\right)
&= \arg^{[0,2\pi)}(z^{-1})
&&(\because\ \mathbb{C}\text{の乗法群 の}\ z^{-1}=1/z\text{。}\blkref{multiplicative_group_of_cc})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z^{-1}))\right)
&&(\because\ \text{絶対値, 偏角 の}\ \arg^{[0,2\pi)}\ \text{の定義。}\blkref{def_abs_arg})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(1/r,-\theta)]_{\sim})\right)
&&(\because\ \text{上で見た}\ \phi_{\mathrm{polar}}(z^{-1})\ \text{の形})\\
&= s_{[0,2\pi)}\!\left([-\theta]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{第1座標, 第2座標 の}\ r\neq0\ \text{の場合と}\ 1/r\neq0\text{。}\blkref{first_and_second_projections})
\end{aligned}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "ここから先は ",
        math(String.raw`\arg^{[0,2\pi)}(z)=\theta-2n\pi`),
        " の値で 2 つに分かれる。",
        ref("def_abs_arg"),
        " よりこの値は ",
        math(String.raw`[0,2\pi)`),
        " にあるので、この 2 つで尽きている。",
      ]),
      paragraph([
        math(String.raw`\theta-2n\pi = 0`),
        " のとき。このとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
-\theta-2(-n)\pi
&= -(\theta-2n\pi)
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= 0
&&(\because\ \theta-2n\pi = 0\ \text{という、この場合の条件})
\end{aligned}`,
      ),
      paragraph([
        "であり ",
        math(String.raw`0 \leq 0 < 2\pi`),
        " なので、",
        ref("angle_section_existence_uniqueness"),
        " が一意に定める整数は ",
        math(String.raw`-n`),
        " である。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([-\theta]_{\sim_{\mathrm{angle}}}\right)
&= -\theta-2(-n)\pi
&&(\because\ \text{角度表現の切断 の定義と、いま見た不等式。}\blkref{section_of_angle_representation}\ \blkref{angle_section_existence_uniqueness})\\
&= -(\theta-2n\pi)
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= -\arg^{[0,2\pi)}(z)
&&(\because\ \arg^{[0,2\pi)}(z)=\theta-2n\pi\ \text{という仮定})\\
&= -0
&&(\because\ \arg^{[0,2\pi)}(z)=0\ \text{という、この場合の条件})\\
&= 0
&&(\because\ 0\ \text{の加法の逆元は}\ 0)
\end{aligned}`,
      ),
      paragraph([
        "である。この場合の条件 ",
        math(String.raw`\theta-2n\pi=0`),
        " は、仮定 ",
        math(String.raw`\arg^{[0,2\pi)}(z)=\theta-2n\pi`),
        " により主張の第 1 の場合の条件 ",
        math(String.raw`\arg^{[0,2\pi)}(z)=0`),
        " と同じである。",
      ]),
      paragraph([
        math(String.raw`0 < \theta-2n\pi < 2\pi`),
        " のとき。各辺に ",
        math(String.raw`-1`),
        " を掛けて向きを入れ替えると ",
        math(String.raw`-2\pi < -(\theta-2n\pi) < 0`),
        " であり、さらに各辺へ ",
        math(String.raw`2\pi`),
        " を足せば ",
        math(String.raw`0 < -\theta-2(-n-1)\pi < 2\pi`),
        " なので、",
        ref("angle_section_existence_uniqueness"),
        " が一意に定める整数は ",
        math(String.raw`-n-1`),
        " である。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_{[0,2\pi)}\!\left([-\theta]_{\sim_{\mathrm{angle}}}\right)
&= -\theta-2(-n-1)\pi
&&(\because\ \text{角度表現の切断 の定義と、いま見た不等式。}\blkref{section_of_angle_representation}\ \blkref{angle_section_existence_uniqueness})\\
&= \left(-\theta-2(-n)\pi\right)+2\pi
&&(\because\ 2(-n-1)\pi=2(-n)\pi-2\pi)\\
&= -(\theta-2n\pi)+2\pi
&&(\because\ \mathbb{R}\ \text{の加法の結合律・交換律と分配律})\\
&= -\arg^{[0,2\pi)}(z)+2\pi
&&(\because\ \arg^{[0,2\pi)}(z)=\theta-2n\pi\ \text{という仮定})\\
&= 2\pi-\arg^{[0,2\pi)}(z)
&&(\because\ \mathbb{R}\ \text{の加法の交換律と差の定義})
\end{aligned}`,
      ),
      paragraph([
        "である。この場合の条件も、仮定 ",
        math(String.raw`\arg^{[0,2\pi)}(z)=\theta-2n\pi`),
        " により主張の第 2 の場合の条件 ",
        math(String.raw`0<\arg^{[0,2\pi)}(z)<2\pi`),
        " と同じである。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_040_claim_sqrt_commutativity_condition_unused_by_chapter_goals",
    targets: ["def_sqrt_cc"],
    title: { text: "sqrt と積が可換になる条件" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_040_claim_sqrt_commutativity_condition。labels: condition_of_commutativity_of_sqrt_and_product。主張文と証明を保存する。）"]),
      paragraph([ref("def_sqrt_cc"), "、", ref("sqrt_expansion_via_polar"), "、", ref("definition_of_sqrt_r_positive"), "、", ref("def_phi_polar"), "、", ref("def_phi_cartesian"), " を用いる。"]),
      paragraph([
        math(String.raw`z_1, z_2 \in \mathbb{C}`),
        " について、",
      ]),
      displayMath(
        String.raw`\sqrt{z_1 z_2} =
\begin{cases}
\sqrt{z_1}\sqrt{z_2} & (0 \leq \arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2) < 2\pi) \\
-\sqrt{z_1}\sqrt{z_2} & (2\pi \leq \arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2) < 4\pi)
\end{cases}`,
      ),
      paragraph(["証明"]),
      paragraph([
        "証明の中で使うものを 3 つ先に置く。",
      ]),
      paragraph([
        "第一に、",
        "〔isomorphism_of_phi_cartesian〕",
        " より ",
        math(String.raw`\phi_{\mathrm{cartesian}}`),
        " は全単射なモノイド準同型であり、",
        math(String.raw`\phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}}=\mathrm{id}_{\mathbb{C}}`),
        "（",
        "〔phi_cartesian_after_phi_polar_is_identity〕",
        "）なので ",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " はその逆写像である。全単射なモノイド準同型の逆写像はモノイド準同型なので",
      ]),
      displayMath(
        String.raw`\phi_{\mathrm{polar}}(z_1 z_2)=\phi_{\mathrm{polar}}(z_1)\cdot\phi_{\mathrm{polar}}(z_2)`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "第二に、",
        "〔operations_on_polar_representation〕",
        " より",
      ]),
      displayMath(
        String.raw`[(r_1,\theta_1)]_{\sim}\cdot[(r_2,\theta_2)]_{\sim}=[(r_1 r_2,\ \theta_1+\theta_2)]_{\sim}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "第三に、",
        ref("angle_section_existence_uniqueness"),
        " より、各 ",
        math(String.raw`\theta\in\mathbb{R}`),
        " に対して ",
        math(String.raw`0\leq\theta-2n\pi<2\pi`),
        " を満たす ",
        math(String.raw`n\in\mathbb{Z}`),
        " がただ一つ存在する。この一意性により、",
        ref("section_of_angle_representation"),
        " の ",
        math(String.raw`s_{[0,2\pi)}`),
        " について ",
        math(String.raw`s_{[0,2\pi)}([\theta]_{\sim_{\mathrm{angle}}})=\theta-2n\pi`),
        " が成り立つ。",
      ]),
      paragraph([
        "ここから先は ",
        math(String.raw`r_1 r_2`),
        " が ",
        math(String.raw`0`),
        " かどうかで分かれる。",
        ref("first_and_second_projections"),
        " の ",
        math(String.raw`\mathrm{pr}_2`),
        " が ",
        math(String.raw`r=0`),
        " のとき ",
        math(String.raw`[0]_{\sim_{\mathrm{angle}}}`),
        " を返す定義になっているため、",
        math(String.raw`\mathrm{pr}_2([(r,\theta)]_{\sim})=[\theta]_{\sim_{\mathrm{angle}}}`),
        " と書けるのは ",
        math(String.raw`r\neq 0`),
        " のときだけだからである。",
      ]),
      paragraph([
        math(String.raw`r_1=0`),
        " または ",
        math(String.raw`r_2=0`),
        " のとき。まず左辺は",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{z_1 z_2}
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1(\phi_{\mathrm{polar}}(z_1 z_2))}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1 z_2)))\right)\right]_{\sim}\right)
&&(\because\ \text{複素数の}\ \sqrt{\cdot}\ \text{の定義。}\blkref{def_sqrt_cc})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1(\phi_{\mathrm{polar}}(z_1)\cdot\phi_{\mathrm{polar}}(z_2))}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1)\cdot\phi_{\mathrm{polar}}(z_2)))\right)\right]_{\sim}\right)
&&(\because\ \phi_{\mathrm{polar}}\ \text{が積を保つこと。}\text{〔isomorphism\_of\_phi\_cartesian〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1([(r_1,\theta_1)]_{\sim}\cdot[(r_2,\theta_2)]_{\sim})}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}(\mathrm{pr}_2([(r_1,\theta_1)]_{\sim}\cdot[(r_2,\theta_2)]_{\sim}))\right)\right]_{\sim}\right)
&&(\because\ r_1,r_2,\theta_1,\theta_2\ \text{の取り方})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1([(r_1 r_2,\theta_1+\theta_2)]_{\sim})}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}(\mathrm{pr}_2([(r_1 r_2,\theta_1+\theta_2)]_{\sim}))\right)\right]_{\sim}\right)
&&(\because\ \text{極座標表現の積。}\text{〔operations\_on\_polar\_representation〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r_1 r_2}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}([0]_{\sim_{\mathrm{angle}}})\right)\right]_{\sim}\right)
&&(\because\ \text{第1座標, 第2座標 の定義と}\ r_1 r_2=0\ \blkref{first_and_second_projections})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(0,\ \tfrac{1}{2}\cdot s_{[0,2\pi)}([0]_{\sim_{\mathrm{angle}}})\right)\right]_{\sim}\right)
&&(\because\ r_1 r_2=0\ \text{と非負実数の}\ \sqrt{\cdot}\ \text{の定義。}\blkref{definition_of_sqrt_r_positive})\\
&= \left(0\cdot\cos\tfrac{1}{2}s_{[0,2\pi)}([0]_{\sim_{\mathrm{angle}}}),\ 0\cdot\sin\tfrac{1}{2}s_{[0,2\pi)}([0]_{\sim_{\mathrm{angle}}})\right)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= (0,0)
&&(\because\ \blkref{real_zero_times_is_zero}\ \text{を 2 箇所へ}\ (x \to \cos\tfrac{1}{2}s_{[0,2\pi)}([0]_{\sim_{\mathrm{angle}}}),\ x \to \sin\tfrac{1}{2}s_{[0,2\pi)}([0]_{\sim_{\mathrm{angle}}})))
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`r_1=0`),
        " の場合は右辺の第 1 因子が",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{z_1}
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r_1}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{\theta_1}{2}-n_1\pi\right)\right]_{\sim}\right)
&&(\because\ \text{複素数の}\ \sqrt{\cdot}\ \text{の極座標表現による展開。}\blkref{sqrt_expansion_via_polar})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(0,\ \tfrac{\theta_1}{2}-n_1\pi\right)\right]_{\sim}\right)
&&(\because\ r_1=0\ \text{と非負実数の}\ \sqrt{\cdot}\ \text{の定義。}\blkref{definition_of_sqrt_r_positive})\\
&= \left(0\cdot\cos\left(\tfrac{\theta_1}{2}-n_1\pi\right),\ 0\cdot\sin\left(\tfrac{\theta_1}{2}-n_1\pi\right)\right)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= (0,0)
&&(\because\ \blkref{real_zero_times_is_zero}\ \text{を 2 箇所へ}\ (x \to \cos\left(\tfrac{\theta_1}{2}-n_1\pi\right),\ x \to \sin\left(\tfrac{\theta_1}{2}-n_1\pi\right)))
\end{aligned}`),
      paragraph([
        "となる。したがって",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{z_1}\sqrt{z_2}
&= (0,0)\cdot\sqrt{z_2}
&&(\because\ \sqrt{z_1}=(0,0)\ \text{という直前の計算})\\
&= 0_{\mathbb{C}}\sqrt{z_2}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の}\ 0_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(0)=(0,0)\ \text{を右辺から左辺へ})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z\to\sqrt{z_2}))\\
&= (0,0)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の}\ 0_{\mathbb{C}}=\iota_{\mathbb{R}\to\mathbb{C}}(0)=(0,0))
\end{aligned}`),
      paragraph([
        math(String.raw`(0,0)`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " の零元である。",
        math(String.raw`r_2=0`),
        " の場合も第 2 因子について同じ計算になる。したがってこの場合",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{z_1 z_2}
&= (0,0)
&&(\because\ \text{上で計算した左辺})\\
&= \sqrt{z_1}\sqrt{z_2}
&&(\because\ r_1=0\ \text{または}\ r_2=0\ \text{のときの直前の計算})
\end{aligned}`),
      paragraph([
        "この場合が主張のどちらの場合にあたるかも見ておく。",
        math(String.raw`r_1=0`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z_1)
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1))\right)
&&(\because\ \text{絶対値, 偏角 の}\ \arg^{[0,2\pi)}\ \text{の定義。}\blkref{def_abs_arg})\\
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2([(0,\theta_1)]_{\sim})\right)
&&(\because\ r_1=0\ \text{という、この場合の仮定})\\
&= s_{[0,2\pi)}\!\left([0]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{第1座標, 第2座標 の定義。}\blkref{first_and_second_projections})\\
&= 0
&&(\because\ \blkref{angle_section_of_zero_is_zero})
\end{aligned}`),
      paragraph([
        "であり、",
        ref("def_abs_arg"),
        " より ",
        math(String.raw`\arg^{[0,2\pi)}(z_2)\in[0,2\pi)`),
        " なので ",
        math(String.raw`0\leq\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)<2\pi`),
        " すなわち主張の第 1 の場合にあたり、いま示した等式はその場合の等式である。",
        math(String.raw`r_2=0`),
        " の場合も同じである。",
      ]),
      paragraph([
        math(String.raw`r_1\neq 0`),
        " かつ ",
        math(String.raw`r_2\neq 0`),
        " のとき。実数の積は因子がどちらも ",
        math(String.raw`0`),
        " でなければ ",
        math(String.raw`0`),
        " でないので ",
        math(String.raw`r_1 r_2\neq 0`),
        " である。",
        math(String.raw`n_1,n_2\in\mathbb{Z}`),
        " を ",
        math(String.raw`0\leq\theta_1-2n_1\pi<2\pi`),
        "、",
        math(String.raw`0\leq\theta_2-2n_2\pi<2\pi`),
        " を満たすもの（準備の第三によりそれぞれただ一つ存在する）とする。まず左辺は",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{z_1 z_2}
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1(\phi_{\mathrm{polar}}(z_1 z_2))}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1 z_2)))\right)\right]_{\sim}\right)
&&(\because\ \text{複素数の}\ \sqrt{\cdot}\ \text{の定義。}\blkref{def_sqrt_cc})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1(\phi_{\mathrm{polar}}(z_1)\cdot\phi_{\mathrm{polar}}(z_2))}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1)\cdot\phi_{\mathrm{polar}}(z_2)))\right)\right]_{\sim}\right)
&&(\because\ \phi_{\mathrm{polar}}\ \text{が積を保つこと。}\text{〔isomorphism\_of\_phi\_cartesian〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1([(r_1,\theta_1)]_{\sim}\cdot[(r_2,\theta_2)]_{\sim})}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}(\mathrm{pr}_2([(r_1,\theta_1)]_{\sim}\cdot[(r_2,\theta_2)]_{\sim}))\right)\right]_{\sim}\right)
&&(\because\ r_1,r_2,\theta_1,\theta_2\ \text{の取り方})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{\mathrm{pr}_1([(r_1 r_2,\theta_1+\theta_2)]_{\sim})}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}(\mathrm{pr}_2([(r_1 r_2,\theta_1+\theta_2)]_{\sim}))\right)\right]_{\sim}\right)
&&(\because\ \text{極座標表現の積。}\text{〔operations\_on\_polar\_representation〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r_1 r_2}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}\cdot s_{[0,2\pi)}([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}})\right)\right]_{\sim}\right)
&&(\because\ \text{第1座標, 第2座標 の定義と}\ r_1 r_2\neq 0\ \blkref{first_and_second_projections})\\
&= \left(\sqrt{r_1 r_2}^{\,\mathbb{R}_{\geq 0}}\cos\tfrac{1}{2}s_{[0,2\pi)}([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}}),\ \sqrt{r_1 r_2}^{\,\mathbb{R}_{\geq 0}}\sin\tfrac{1}{2}s_{[0,2\pi)}([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}})\right)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})
\end{aligned}`),
      paragraph([
        "である。次に右辺は",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{z_1}\sqrt{z_2}
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r_1}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})\right)\right]_{\sim}\right)\cdot
\phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r_2}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{1}{2}s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})\right)\right]_{\sim}\right)
&&(\because\ \text{複素数の}\ \sqrt{\cdot}\ \text{と第1座標, 第2座標 の定義を}\ r_1,r_2\neq 0\ \text{へ当てた。}\blkref{def_sqrt_cc}\blkref{first_and_second_projections})\\
&= \left(\sqrt{r_1}^{\,\mathbb{R}_{\geq 0}}\cos\tfrac{1}{2}s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}}),\ \sqrt{r_1}^{\,\mathbb{R}_{\geq 0}}\sin\tfrac{1}{2}s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})\right)\cdot
\left(\sqrt{r_2}^{\,\mathbb{R}_{\geq 0}}\cos\tfrac{1}{2}s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}}),\ \sqrt{r_2}^{\,\mathbb{R}_{\geq 0}}\sin\tfrac{1}{2}s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})\right)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= \left(\sqrt{r_1 r_2}^{\,\mathbb{R}_{\geq 0}}\!\left(\cos\tfrac{1}{2}s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})\cos\tfrac{1}{2}s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})-\sin\tfrac{1}{2}s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})\sin\tfrac{1}{2}s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})\right),\right.\\
&\qquad\left.\sqrt{r_1 r_2}^{\,\mathbb{R}_{\geq 0}}\!\left(\cos\tfrac{1}{2}s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})\sin\tfrac{1}{2}s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})+\sin\tfrac{1}{2}s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})\cos\tfrac{1}{2}s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})\right)\right)
&&(\because\ \mathbb{C}\ \text{の積の定義と}\ \sqrt{r_1}^{\,\mathbb{R}_{\geq 0}}\sqrt{r_2}^{\,\mathbb{R}_{\geq 0}}=\sqrt{r_1 r_2}^{\,\mathbb{R}_{\geq 0}})\\
&= \left(\sqrt{r_1 r_2}^{\,\mathbb{R}_{\geq 0}}\cos\tfrac{1}{2}\!\left(s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})+s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})\right),\ \sqrt{r_1 r_2}^{\,\mathbb{R}_{\geq 0}}\sin\tfrac{1}{2}\!\left(s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})+s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})\right)\right)
&&(\because\ \text{三角関数の加法定理})
\end{aligned}`),
      paragraph([
        "である。両者を比べるために、右辺に現れる角を計算する。",
      ]),
      displayMath(String.raw`\begin{aligned}
\tfrac{1}{2}\!\left(s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})+s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})\right)
&= \tfrac{1}{2}\!\left((\theta_1-2n_1\pi)+(\theta_2-2n_2\pi)\right)
&&(\because\ \text{角度切断の一意性を}\ \theta_1,\theta_2\ \text{へ当てた。}\blkref{angle_section_existence_uniqueness})\\
&= \tfrac{1}{2}\!\left(\theta_1+\theta_2-2(n_1+n_2)\pi\right)
&&(\because\ \text{実数の加法の交換律・結合律と分配律})\\
&= \tfrac{\theta_1+\theta_2}{2}-(n_1+n_2)\pi
&&(\because\ \text{実数の分配律})
\end{aligned}`),
      paragraph([
        "また、",
      ]),
      displayMath(String.raw`\begin{aligned}
&0\leq\theta_1-2n_1\pi<2\pi,\qquad 0\leq\theta_2-2n_2\pi<2\pi\\
\Longrightarrow\ &0\leq(\theta_1-2n_1\pi)+(\theta_2-2n_2\pi)<4\pi
&&(\because\ \text{二つの不等式の辺々を加えた})\\
\Longrightarrow\ &0\leq\theta_1+\theta_2-2(n_1+n_2)\pi<4\pi
&&(\because\ \mathbb{R}\ \text{の加法の交換律・結合律と分配律})
\end{aligned}`),
      paragraph(["であるから、ここで場合を 2 つに分ける。"]),
      paragraph([
        math(String.raw`0\leq\theta_1+\theta_2-2(n_1+n_2)\pi<2\pi`),
        " の場合。左辺に現れる角は",
      ]),
      displayMath(String.raw`\begin{aligned}
\tfrac{1}{2}s_{[0,2\pi)}([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}})
&= \tfrac{1}{2}\!\left(\theta_1+\theta_2-2(n_1+n_2)\pi\right)
&&(\because\ \text{角度切断の一意性を}\ \theta=\theta_1+\theta_2,\ n=n_1+n_2\ \text{へ当てた。いまの場合分けがその範囲の条件である。}\blkref{angle_section_existence_uniqueness})\\
&= \tfrac{\theta_1+\theta_2}{2}-(n_1+n_2)\pi
&&(\because\ \text{実数の分配律})
\end{aligned}`),
      paragraph([
        "であり、右辺に現れる角と一致する。したがって左辺と右辺の 2 つの成分がそれぞれ一致し、",
        math(String.raw`\sqrt{z_1 z_2}=\sqrt{z_1}\sqrt{z_2}`),
        " である。",
      ]),
      paragraph([
        math(String.raw`2\pi\leq\theta_1+\theta_2-2(n_1+n_2)\pi<4\pi`),
        " の場合。このとき ",
        math(String.raw`0\leq\theta_1+\theta_2-2(n_1+n_2+1)\pi<2\pi`),
        " なので、左辺に現れる角は",
      ]),
      displayMath(String.raw`\begin{aligned}
\tfrac{1}{2}s_{[0,2\pi)}([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}})
&= \tfrac{1}{2}\!\left(\theta_1+\theta_2-2(n_1+n_2+1)\pi\right)
&&(\because\ \text{角度切断の一意性を}\ \theta=\theta_1+\theta_2,\ n=n_1+n_2+1\ \text{へ当てた。}\blkref{angle_section_existence_uniqueness})\\
&= \tfrac{\theta_1+\theta_2}{2}-(n_1+n_2)\pi-\pi
&&(\because\ \text{実数の分配律})
\end{aligned}`),
      paragraph([
        "である。したがって左辺の 2 つの成分は",
      ]),
      displayMath(String.raw`\begin{aligned}
\cos\tfrac{1}{2}s_{[0,2\pi)}([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}})
&= \cos\left(\left(\tfrac{\theta_1+\theta_2}{2}-(n_1+n_2)\pi\right)-\pi\right)
&&(\because\ \text{いま計算した角})\\
&= -\cos\left(\tfrac{\theta_1+\theta_2}{2}-(n_1+n_2)\pi\right)
&&(\because\ \cos(x-\pi)=-\cos x)\\
&= -\cos\tfrac{1}{2}\!\left(s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})+s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})\right)
&&(\because\ \text{右辺に現れる角の計算})
\end{aligned}`),
      paragraph([
        "および",
      ]),
      displayMath(String.raw`\begin{aligned}
\sin\tfrac{1}{2}s_{[0,2\pi)}([\theta_1+\theta_2]_{\sim_{\mathrm{angle}}})
&= \sin\left(\left(\tfrac{\theta_1+\theta_2}{2}-(n_1+n_2)\pi\right)-\pi\right)
&&(\because\ \text{いま計算した角})\\
&= -\sin\left(\tfrac{\theta_1+\theta_2}{2}-(n_1+n_2)\pi\right)
&&(\because\ \sin(x-\pi)=-\sin x)\\
&= -\sin\tfrac{1}{2}\!\left(s_{[0,2\pi)}([\theta_1]_{\sim_{\mathrm{angle}}})+s_{[0,2\pi)}([\theta_2]_{\sim_{\mathrm{angle}}})\right)
&&(\because\ \text{右辺に現れる角の計算})
\end{aligned}`),
      paragraph([
        "となり、2 つの成分がどちらも符号を変えたものになるので ",
        math(String.raw`\sqrt{z_1 z_2}=-\sqrt{z_1}\sqrt{z_2}`),
        " である。",
      ]),
      paragraph([
        "最後に、場合分けの条件を主張の形へ書き直す。",
        math(String.raw`r_1\neq 0`),
        " かつ ",
        math(String.raw`r_2\neq 0`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z_1)+\arg^{[0,2\pi)}(z_2)
&= s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_1))\right)+s_{[0,2\pi)}\!\left(\mathrm{pr}_2(\phi_{\mathrm{polar}}(z_2))\right)
&&(\because\ \text{絶対値, 偏角 の}\ \arg^{[0,2\pi)}\ \text{の定義。}\blkref{def_abs_arg})\\
&= s_{[0,2\pi)}\!\left([\theta_1]_{\sim_{\mathrm{angle}}}\right)+s_{[0,2\pi)}\!\left([\theta_2]_{\sim_{\mathrm{angle}}}\right)
&&(\because\ \text{第1座標, 第2座標 の定義と}\ r_1,r_2\neq 0\ \blkref{first_and_second_projections})\\
&= (\theta_1-2n_1\pi)+(\theta_2-2n_2\pi)
&&(\because\ \text{角度切断の一意性。}\blkref{angle_section_existence_uniqueness})\\
&= \theta_1+\theta_2-2(n_1+n_2)\pi
&&(\because\ \text{実数の加法の交換律・結合律と分配律})
\end{aligned}`),
      paragraph(["なので、2 つの場合分けの条件は主張の 2 つの場合の条件と一致する。"]),
    ],
  },
  {
    id: "note_calculation_formulae_041_claim_sqrt_squared_is_original_unused_by_chapter_goals",
    targets: ["def_sqrt_cc"],
    title: { text: "sqrt の2乗は元に戻る" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_041_claim_sqrt_squared_is_original。labels: sqrt_squared_is_original。主張文と証明を保存する。）"]),
      paragraph([ref("sqrt_expansion_via_polar"), "、", "〔operations_on_polar_representation〕", "、", ref("definition_of_sqrt_r_positive"), "、", ref("square_of_real_number_is_product"), " を用いる。", ref("def_sqrt_cc"), " と ", ref("def_phi_cartesian"), " は正弦・余弦が主値区間でしか定まっていないため未完であり、この主張もそれらが整うまで未完である。"]),
      paragraph([math(String.raw`z \in \mathbb{C}`), " について、", math(String.raw`\sqrt{z}\sqrt{z}=z`)]),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`(r,\theta)\in\mathbb{R}_{\ge 0}\times\mathbb{R}`),
        " を ",
        math(String.raw`\phi_{\mathrm{polar}}(z)=[(r,\theta)]_{\sim}`),
        " なる代表元とし（",
        ref("def_phi_polar"),
        "、",
        ref("polar_equivalence_class"),
        "）、",
        math(String.raw`n\in\mathbb{Z}`),
        " を ",
        math(String.raw`0\leq\theta-2n\pi<2\pi`),
        " を満たすものとする（",
        ref("angle_section_existence_uniqueness"),
        " により各 ",
        math(String.raw`\theta\in\mathbb{R}`),
        " に対してただ一つ存在する）。",
      ]),
      paragraph([
        "求めたい値から始める。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{z}\sqrt{z}
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{\theta}{2}-n\pi\right)\right]_{\sim}\right)
   \cdot\phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{\theta}{2}-n\pi\right)\right]_{\sim}\right)
&&(\because\ \text{複素数の}\ \sqrt{\cdot}\ \text{の極座標表現による展開。}\blkref{sqrt_expansion_via_polar})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{\theta}{2}-n\pi\right)\right]_{\sim}
   \cdot\left[\left(\sqrt{r}^{\,\mathbb{R}_{\geq 0}},\ \tfrac{\theta}{2}-n\pi\right)\right]_{\sim}\right)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{が積を保つこと。}\text{〔isomorphism\_of\_phi\_cartesian〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{r}^{\,\mathbb{R}_{\geq 0}}\cdot\sqrt{r}^{\,\mathbb{R}_{\geq 0}},\ \left(\tfrac{\theta}{2}-n\pi\right)+\left(\tfrac{\theta}{2}-n\pi\right)\right)\right]_{\sim}\right)
&&(\because\ \text{極座標表現の演算。}\text{〔operations\_on\_polar\_representation〕})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\left(\sqrt{r}^{\,\mathbb{R}_{\geq 0}}\right)^2,\ \left(\tfrac{\theta}{2}-n\pi\right)+\left(\tfrac{\theta}{2}-n\pi\right)\right)\right]_{\sim}\right)
&&(\because\ \blkref{square_of_real_number_is_product}\ (r \to \sqrt{r}^{\,\mathbb{R}_{\geq 0}})\ \text{を右辺から左辺へ})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(r,\ \left(\tfrac{\theta}{2}-n\pi\right)+\left(\tfrac{\theta}{2}-n\pi\right)\right)\right]_{\sim}\right)
&&(\because\ \blkref{definition_of_sqrt_r_positive}\ (x \to r)\ \text{の}\ y^2 = x)\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(r,\ \left(\tfrac{\theta}{2}+\tfrac{\theta}{2}\right)-\left(n\pi+n\pi\right)\right)\right]_{\sim}\right)
&&(\because\ \mathbb{R}\ \text{の和の交換律と結合律})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(r,\ \theta-2n\pi\right)\right]_{\sim}\right)
&&(\because\ \tfrac{\theta}{2}+\tfrac{\theta}{2}=\theta,\ n\pi+n\pi=2n\pi)\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(r,\ \theta\right)\right]_{\sim}\right)
&&(\because\ (r,\theta-2n\pi)\sim(r,\theta)\ \text{である。}(\theta-2n\pi)-\theta=2(-n)\pi,\ -n\in\mathbb{Z}\ \blkref{angle_equivalence_class}\ \blkref{polar_equivalence_class})\\
&= \phi_{\mathrm{cartesian}}\!\left(\phi_{\mathrm{polar}}(z)\right)
&&(\because\ r,\theta\ \text{の取り方。}\blkref{def_phi_polar}\ \blkref{polar_equivalence_class})\\
&= z
&&(\because\ \phi_{\mathrm{cartesian}}\circ\phi_{\mathrm{polar}}=\mathrm{id}_{\mathbb{C}}\ \text{〔phi\_cartesian\_after\_phi\_polar\_is\_identity〕})
\end{aligned}`),
    ],
  },
  {
    id: "note_calculation_formulae_042_claim_square_of_sqrt_unused_by_chapter_goals",
    targets: ["def_sqrt_cc"],
    title: { tex: String.raw`z = \pm\sqrt{z^2}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_042_claim_square_of_sqrt。labels: square_of_sqrt。主張文と証明を保存する。）"]),
      paragraph([math(String.raw`z \in \mathbb{C}`), " について、"]),
      displayMath(
        String.raw`z = \begin{cases}
\sqrt{z^2} & (0 \leq \arg^{[0,2\pi)}(z) < \pi) \\
-\sqrt{z^2} & (\pi \leq \arg^{[0,2\pi)}(z) < 2\pi)
\end{cases}`,
      ),
      paragraph(["証明"]),
      paragraph([
        "証明の中で使う記号を先に置く。",
        math(String.raw`\alpha:=\arg^{[0,2\pi)}(z)\in\mathbb{R}`),
        " と書く（",
        ref("def_abs_arg"),
        "）。主張の場合分けは ",
        math(String.raw`\alpha`),
        " の値によるものである。",
      ]),
      paragraph([
        math(String.raw`0\leq\alpha<\pi`),
        " の場合。このとき ",
        math(String.raw`0\leq\alpha+\alpha<2\pi`),
        " なので、",
        "〔condition_of_commutativity_of_sqrt_and_product〕",
        " は ",
        math(String.raw`z_1=z_2=z`),
        " について第 1 の場合を与える。",
      ]),
      displayMath(String.raw`\begin{aligned}
z
&=\sqrt{z}\sqrt{z}
&&(\because\ \text{〔sqrt\_squared\_is\_original〕}\ \text{を右辺から左辺へ})\\
&=\sqrt{z\cdot z}
&&(\because\ \text{〔condition\_of\_commutativity\_of\_sqrt\_and\_product〕}\ \text{の第 1 の場合（}z_1=z_2=z\text{）を右辺から左辺へ})\\
&=\sqrt{z^2}
&&(\because\ z\cdot z=z^{2})
\end{aligned}`),
      paragraph([
        math(String.raw`\pi\leq\alpha<2\pi`),
        " の場合。このとき ",
        math(String.raw`2\pi\leq\alpha+\alpha<4\pi`),
        " なので、",
        "〔condition_of_commutativity_of_sqrt_and_product〕",
        " は ",
        math(String.raw`z_1=z_2=z`),
        " について第 2 の場合、すなわち ",
        math(String.raw`\sqrt{z\cdot z}=-\sqrt{z}\sqrt{z}`),
        " を与える。",
      ]),
      displayMath(String.raw`\begin{aligned}
z
&=\sqrt{z}\sqrt{z}
&&(\because\ \text{〔sqrt\_squared\_is\_original〕}\ \text{を右辺から左辺へ})\\
&=-\bigl(-\sqrt{z}\sqrt{z}\bigr)
&&(\because\ \mathbb{C}\ \text{の元}\ w\ \text{について}\ -(-w)=w)\\
&=-\sqrt{z\cdot z}
&&(\because\ \text{〔condition\_of\_commutativity\_of\_sqrt\_and\_product〕}\ \text{の第 2 の場合（}z_1=z_2=z\text{）を右辺から左辺へ})\\
&=-\sqrt{z^2}
&&(\because\ z\cdot z=z^{2})
\end{aligned}`),
      paragraph([
        "2 つの場合は ",
        math(String.raw`\alpha\in[0,2\pi)`),
        " を尽くしているので、主張を得る。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_043_claim_sqrt_of_reciprocal_unused_by_chapter_goals",
    targets: ["def_sqrt_cc"],
    title: { tex: String.raw`\mathbb{C}\text{の逆数の}\sqrt{\cdot}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_043_claim_sqrt_of_reciprocal。labels: inverse_of_sqrt_cc。主張文と証明を保存する。）"]),
      paragraph([ref("def_sqrt_cc"), "、", "〔sqrt_squared_is_original〕", "、", ref("sqrt_expansion_via_polar"), "、", ref("definition_of_sqrt_r_positive"), "、", ref("def_phi_cartesian"), "、", ref("inclusion_rr_to_cc"), "、", "〔range_of_args_of_reciprocal_of_complex_numbers〕", " を用いる。零での値の計算には ", ref("def_arctan"), "、", ref("def_sin"), "、", ref("def_cos"), " の関数が現れ、その値に ", ref("arctan_zero"), "、", ref("cosine_zero"), "、", ref("sine_zero"), " を用いる。"]),
      paragraph([math(String.raw`z \in \mathbb{C},\ z \neq 0`), " について、"]),
      displayMath(
        String.raw`\sqrt{\frac{1}{z}} =
\begin{cases}
\dfrac{1}{\sqrt{z}} & (\arg^{[0,2\pi)}(z) = 0) \\[6pt]
-\dfrac{1}{\sqrt{z}} & (0 < \arg^{[0,2\pi)}(z) < 2\pi)
\end{cases}`,
      ),
      paragraph(["証明"]),
      paragraph([
        "証明の中で使うものを 4 つ先に置く。",
      ]),
      paragraph([
        "第一に、",
        math(String.raw`(r,\theta)\in\mathbb{R}_{\ge 0}\times\mathbb{R}`),
        " を ",
        math(String.raw`\phi_{\mathrm{polar}}(z)=[(r,\theta)]_{\sim}`),
        " なる代表元とし（",
        ref("def_phi_polar"),
        "、",
        ref("polar_equivalence_class"),
        "）、",
        math(String.raw`n\in\mathbb{Z}`),
        " を ",
        math(String.raw`0\leq\theta-2n\pi<2\pi`),
        " を満たすものとする（",
        ref("angle_section_existence_uniqueness"),
        "）。このとき ",
        math(String.raw`\arg^{[0,2\pi)}(z)=\theta-2n\pi`),
        " である（",
        ref("def_abs_arg"),
        "）。",
      ]),
      paragraph([
        "第二に、仮定 ",
        math(String.raw`z\neq 0`),
        " により逆数 ",
        math(String.raw`1/z`),
        " が定まる（",
        ref("multiplicative_group_of_cc"),
        "）。",
      ]),
      paragraph([
        "第三に、",
        math(String.raw`\sqrt{z}\neq 0_{\mathbb{C}}`),
        " である。実際 ",
        math(String.raw`\sqrt{z}=0_{\mathbb{C}}`),
        " とすると",
      ]),
      displayMath(String.raw`\begin{aligned}
z
&= \sqrt{z}\sqrt{z}
&&(\because\ \text{sqrt の2乗は元に戻る。}\text{〔sqrt\_squared\_is\_original〕})\\
&= 0_{\mathbb{C}}\cdot 0_{\mathbb{C}}
&&(\because\ \text{この場合の仮定を 2 箇所へ適用})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z\to 0_{\mathbb{C}}))
\end{aligned}`),
      paragraph([
        "となって ",
        math(String.raw`z\neq 0`),
        " に反する。したがって逆数 ",
        math(String.raw`1/\sqrt{z}`),
        " が定まる（",
        ref("multiplicative_group_of_cc"),
        "）。",
      ]),
      paragraph([
        "第四に、",
        math(String.raw`\sqrt{1_{\mathbb{C}}}=1_{\mathbb{C}}`),
        " である。まず ",
        math(String.raw`\phi_{\mathrm{polar}}`),
        " の値を求める。",
      ]),
      displayMath(String.raw`\begin{aligned}
\phi_{\mathrm{polar}}(1_{\mathbb{C}})
&= \phi_{\mathrm{polar}}((1,0))
&&(\because\ 1_{\mathbb{C}}=(1,0),\ \blkref{definition_of_cc}\ \blkref{inclusion_rr_to_cc})\\
&= \left[\left(\sqrt{1^2+0^2}^{\,\mathbb{R}_{\ge 0}},\ \arctan(0/1)\right)\right]_{\sim}
&&(\because\ \phi_{\mathrm{polar}}\ \text{の定義の}\ x>0\ \text{の場合。}\blkref{def_phi_polar})\\
&= \left[\left(\sqrt{1+0^2}^{\,\mathbb{R}_{\ge 0}},\ \arctan(0/1)\right)\right]_{\sim}
&&\bigl(\because\ \blkref{power_of_real_one_is_one}\ \text{の}\ m \to 2\bigr)\\
&= \left[\left(\sqrt{1+0\cdot 0}^{\,\mathbb{R}_{\ge 0}},\ \arctan(0/1)\right)\right]_{\sim}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ \text{の}\ r \to 0\bigr)\\
&= \left[\left(\sqrt{1+0}^{\,\mathbb{R}_{\ge 0}},\ \arctan(0/1)\right)\right]_{\sim}
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)\\
&= \left[\left(\sqrt{1}^{\,\mathbb{R}_{\ge 0}},\ \arctan(0/1)\right)\right]_{\sim}
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to 1)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \left[\left(1,\ \arctan(0/1)\right)\right]_{\sim}
&&(\because\ \blkref{sqrt_of_real_one_is_one})\\
&= \left[\left(1,\ \arctan 0\right)\right]_{\sim}
&&\bigl(\because\ \blkref{real_zero_divided_is_zero}\ (x \to 1\text{。}1 \neq 0\ \text{は体 }\mathbb{R}\ (\blkref{set_and_algebra_notation})\ \text{の公理}\ 0 \neq 1)\bigr)\\
&= \left[\left(1,\ 0\right)\right]_{\sim}
&&(\because\ \blkref{arctan_zero})
\end{aligned}`),
      paragraph([
        "である。この代表元の偏角 ",
        math(String.raw`0`),
        " に対する整数（",
        ref("angle_section_existence_uniqueness"),
        " が ",
        math(String.raw`\theta\to 0`),
        " について一意に定めるもの）は、",
        ref("angle_section_integer_of_zero_is_zero"),
        " より ",
        math(String.raw`0`),
        " である。したがって",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{1_{\mathbb{C}}}
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(\sqrt{1}^{\,\mathbb{R}_{\ge 0}},\ \tfrac{0}{2}-0\cdot\pi\right)\right]_{\sim}\right)
&&(\because\ \text{複素数の}\ \sqrt{\cdot}\ \text{の極座標表現による展開。}\blkref{sqrt_expansion_via_polar})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(1,\ \tfrac{0}{2}-0\cdot\pi\right)\right]_{\sim}\right)
&&(\because\ \blkref{sqrt_of_real_one_is_one})\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(1,\ 0-0\cdot\pi\right)\right]_{\sim}\right)
&&\bigl(\because\ \blkref{real_zero_divided_is_zero}\ (x \to 2\text{。}2\ \text{は}\ \blkref{def_real_two}\ \text{の}\ 1 + 1\text{、}2 \neq 0\ \text{は}\ \blkref{real_two_is_nonzero})\bigr)\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(1,\ 0-0\right)\right]_{\sim}\right)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to \pi)\bigr)\\
&= \phi_{\mathrm{cartesian}}\!\left(\left[\left(1,\ 0\right)\right]_{\sim}\right)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\bigr)\\
&= (1\cdot\cos 0,\ 1\cdot\sin 0)
&&(\because\ \phi_{\mathrm{cartesian}}\ \text{の定義。}\blkref{def_phi_cartesian})\\
&= (1\cdot 1,\ 1\cdot\sin 0)
&&(\because\ \blkref{cosine_zero})\\
&= (1\cdot 1,\ 1\cdot 0)
&&(\because\ \blkref{sine_zero})\\
&= (1,\ 0)
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ 1\cdot x = x\ (x \to 1\text{、}x \to 0)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\text{を 2 箇所へ}\bigr)\\
&= 1_{\mathbb{C}}
&&(\because\ 1_{\mathbb{C}}=(1,0),\ \blkref{definition_of_cc}\ \blkref{inclusion_rr_to_cc})
\end{aligned}`),
      paragraph([
        "である。",
      ]),
      paragraph([
        math(String.raw`\arg^{[0,2\pi)}(z)=0`),
        " の場合。まず 2 つの偏角の和を求める。",
      ]),
      displayMath(String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z)+\arg^{[0,2\pi)}\!\left(\frac{1}{z}\right)
&= 0+\arg^{[0,2\pi)}\!\left(\frac{1}{z}\right)
&&(\because\ \text{この場合の仮定})\\
&= 0+0
&&(\because\ \mathbb{C}\ \text{の逆数の}\ \arg\ \text{の第 1 の場合。}\text{〔range\_of\_args\_of\_reciprocal\_of\_complex\_numbers〕})\\
&= 0
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to 0)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`),
      paragraph([
        "であり ",
        math(String.raw`0\leq 0<2\pi`),
        " なので、以下では ",
        "〔condition_of_commutativity_of_sqrt_and_product〕",
        " の第 1 の場合が当たる。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{\frac{1}{z}}
&= 1_{\mathbb{C}}\cdot\sqrt{\frac{1}{z}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は}\ \mathbb{C}\ \text{の積の単位元}\ 1_{\mathbb{C}}\cdot w = w\ (w \to \sqrt{1/z})\ \text{（}\blkref{complex_numbers_form_a_field}\text{）を右辺から左辺へ}\bigr)\\
&= \left(\frac{1}{\sqrt{z}}\cdot\sqrt{z}\right)\cdot\sqrt{\frac{1}{z}}
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ w^{-1}w = 1_{\mathbb{C}}\ (w \to \sqrt{z}\text{。}\sqrt{z} \in \mathbb{C}^{\times}\ \text{は準備の第三}\text{、}1/\sqrt{z} = (\sqrt{z})^{-1})\ \text{を右辺から左辺へ}\bigr)\\
&= \frac{1}{\sqrt{z}}\cdot\left(\sqrt{z}\cdot\sqrt{\frac{1}{z}}\right)
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律}\ (uv)w = u(vw)\ (u \to 1/\sqrt{z},\ v \to \sqrt{z},\ w \to \sqrt{1/z})\ \text{（}\blkref{complex_numbers_form_a_field}\text{）}\bigr)\\
&= \frac{1}{\sqrt{z}}\cdot\sqrt{z\cdot\frac{1}{z}}
&&\bigl(\because\ \text{〔condition\_of\_commutativity\_of\_sqrt\_and\_product〕}\ \text{の第 1 の場合}\ (z_1 \to z,\ z_2 \to 1/z)\ \text{を右辺から左辺へ}\bigr)\\
&= \frac{1}{\sqrt{z}}\cdot\sqrt{1_{\mathbb{C}}}
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ ww^{-1} = 1_{\mathbb{C}}\ (w \to z\text{。}z \in \mathbb{C}^{\times}\ \text{は準備の第二}\text{、}1/z = z^{-1})\bigr)\\
&= \frac{1}{\sqrt{z}}\cdot 1_{\mathbb{C}}
&&(\because\ \text{準備の第四})\\
&= \frac{1}{\sqrt{z}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は}\ \mathbb{C}\ \text{の積の単位元}\ w\cdot 1_{\mathbb{C}} = w\ (w \to 1/\sqrt{z})\ \text{（}\blkref{complex_numbers_form_a_field}\text{）}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`0<\arg^{[0,2\pi)}(z)<2\pi`),
        " の場合。まず 2 つの偏角の和を求める。",
      ]),
      displayMath(String.raw`\begin{aligned}
\arg^{[0,2\pi)}(z)+\arg^{[0,2\pi)}\!\left(\frac{1}{z}\right)
&= \arg^{[0,2\pi)}(z)+\left(2\pi-\arg^{[0,2\pi)}(z)\right)
&&(\because\ \mathbb{C}\ \text{の逆数の}\ \arg\ \text{の第 2 の場合。}\text{〔range\_of\_args\_of\_reciprocal\_of\_complex\_numbers〕})\\
&= \arg^{[0,2\pi)}(z)+\left(2\pi+\left(-\arg^{[0,2\pi)}(z)\right)\right)
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 2\pi,\ z \to \arg^{[0,2\pi)}(z))\bigr)\\
&= \arg^{[0,2\pi)}(z)+\left(\left(-\arg^{[0,2\pi)}(z)\right)+2\pi\right)
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律}\ x + y = y + x\ (x \to 2\pi,\ y \to -\arg^{[0,2\pi)}(z))\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \left(\arg^{[0,2\pi)}(z)+\left(-\arg^{[0,2\pi)}(z)\right)\right)+2\pi
&&\bigl(\because\ \mathbb{R}\ \text{の加法の結合律}\ (x + y) + t = x + (y + t)\ (x \to \arg^{[0,2\pi)}(z),\ y \to -\arg^{[0,2\pi)}(z),\ t \to 2\pi)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&= 0+2\pi
&&\bigl(\because\ \mathbb{R}\ \text{の加法の逆元}\ x + (-x) = 0\ (x \to \arg^{[0,2\pi)}(z))\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 2\pi
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ 0 + x = x\ (x \to 2\pi)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`),
      paragraph([
        "であり ",
        math(String.raw`2\pi\leq 2\pi<4\pi`),
        " なので、以下では ",
        "〔condition_of_commutativity_of_sqrt_and_product〕",
        " の第 2 の場合が当たる。",
      ]),
      displayMath(String.raw`\begin{aligned}
\sqrt{\frac{1}{z}}
&= 1_{\mathbb{C}}\cdot\sqrt{\frac{1}{z}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は}\ \mathbb{C}\ \text{の積の単位元}\ 1_{\mathbb{C}}\cdot w = w\ (w \to \sqrt{1/z})\ \text{（}\blkref{complex_numbers_form_a_field}\text{）を右辺から左辺へ}\bigr)\\
&= \left(\frac{1}{\sqrt{z}}\cdot\sqrt{z}\right)\cdot\sqrt{\frac{1}{z}}
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ w^{-1}w = 1_{\mathbb{C}}\ (w \to \sqrt{z}\text{。}\sqrt{z} \in \mathbb{C}^{\times}\ \text{は準備の第三}\text{、}1/\sqrt{z} = (\sqrt{z})^{-1})\ \text{を右辺から左辺へ}\bigr)\\
&= \frac{1}{\sqrt{z}}\cdot\left(\sqrt{z}\cdot\sqrt{\frac{1}{z}}\right)
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律}\ (uv)w = u(vw)\ (u \to 1/\sqrt{z},\ v \to \sqrt{z},\ w \to \sqrt{1/z})\ \text{（}\blkref{complex_numbers_form_a_field}\text{）}\bigr)\\
&= \frac{1}{\sqrt{z}}\cdot\left(-\left(-\left(\sqrt{z}\cdot\sqrt{\frac{1}{z}}\right)\right)\right)
&&\bigl(\because\ \blkref{double_negation_in_cc}\ (z \to \sqrt{z}\cdot\sqrt{1/z})\ \text{を右辺から左辺へ}\bigr)\\
&= \frac{1}{\sqrt{z}}\cdot\left(-\sqrt{z\cdot\frac{1}{z}}\right)
&&\bigl(\because\ \text{〔condition\_of\_commutativity\_of\_sqrt\_and\_product〕}\ \text{の第 2 の場合}\ (z_1 \to z,\ z_2 \to 1/z)\ \text{を右辺から左辺へ}\bigr)\\
&= \frac{1}{\sqrt{z}}\cdot\left(-\sqrt{1_{\mathbb{C}}}\right)
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ ww^{-1} = 1_{\mathbb{C}}\ (w \to z\text{。}z \in \mathbb{C}^{\times}\ \text{は準備の第二}\text{、}1/z = z^{-1})\bigr)\\
&= \frac{1}{\sqrt{z}}\cdot\left(-1_{\mathbb{C}}\right)
&&(\because\ \text{準備の第四})\\
&= -\left(\frac{1}{\sqrt{z}}\cdot 1_{\mathbb{C}}\right)
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to 1/\sqrt{z},\ w \to 1_{\mathbb{C}})\bigr)\\
&= -\frac{1}{\sqrt{z}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は}\ \mathbb{C}\ \text{の積の単位元}\ w\cdot 1_{\mathbb{C}} = w\ (w \to 1/\sqrt{z})\ \text{（}\blkref{complex_numbers_form_a_field}\text{）}\bigr)
\end{aligned}`),
    ],
  },
  {
    id: "note_calculation_formulae_044_claim_reciprocal_of_sqrt_unused_by_chapter_goals",
    targets: ["def_sqrt_cc"],
    title: { tex: String.raw`\mathbb{C}\text{の}\sqrt{\cdot}\text{の逆数}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_30_44.ts の主張ブロック calculation_formulae_044_claim_reciprocal_of_sqrt。labels: sqrt_cc_of_inverse。主張文と証明を保存する。）"]),
      paragraph(["偏角は ", ref("def_abs_arg"), " のものとする。"]),
      paragraph([
        math(String.raw`z \in \mathbb{C},\ z \neq 0`),
        " について、",
      ]),
      displayMath(
        String.raw`(\sqrt{z})^{-1} = \frac{1}{\sqrt{z}} =
\begin{cases}
\sqrt{1/z} & (\arg^{[0,2\pi)}(z) = 0) \\
-\sqrt{1/z} & (0 < \arg^{[0,2\pi)}(z) < 2\pi)
\end{cases}`,
      ),
      paragraph(["証明"]),
      paragraph([
        "証明の中で使うものを 1 つ先に置く。",
        math(String.raw`z \neq 0`),
        " なので ",
        "〔inverse_of_sqrt_cc〕",
        " の準備の第三と同じ議論により ",
        math(String.raw`\sqrt{z}\neq 0`),
        " であり、",
        math(String.raw`\mathbb{C}`),
        " の乗法群（",
        ref("multiplicative_group_of_cc"),
        "）の中で ",
        math(String.raw`\sqrt{z}`),
        " の逆元 ",
        math(String.raw`(\sqrt{z})^{-1}`),
        " が定まる。",
        math(String.raw`1/\sqrt{z}`),
        " はこの逆元の別の書き方である。",
      ]),
      paragraph([
        math(String.raw`\arg^{[0,2\pi)}(z) = 0`),
        " の場合。",
      ]),
      displayMath(String.raw`\begin{aligned}
(\sqrt{z})^{-1}
&= \frac{1}{\sqrt{z}}
&&(\because\ 1/\sqrt{z}\ \text{は逆元}\ (\sqrt{z})^{-1}\ \text{の別の書き方である})\\
&= \sqrt{\frac{1}{z}}
&&(\because\ \mathbb{C}\ \text{の逆数の}\ \sqrt{\cdot}\ \text{の第 1 の場合。}\text{〔inverse\_of\_sqrt\_cc〕})
\end{aligned}`),
      paragraph([
        math(String.raw`0 < \arg^{[0,2\pi)}(z) < 2\pi`),
        " の場合。",
      ]),
      displayMath(String.raw`\begin{aligned}
(\sqrt{z})^{-1}
&= \frac{1}{\sqrt{z}}
&&(\because\ 1/\sqrt{z}\ \text{は逆元}\ (\sqrt{z})^{-1}\ \text{の別の書き方である})\\
&= -\left(-\frac{1}{\sqrt{z}}\right)
&&(\because\ -(-w)=w)\\
&= -\sqrt{\frac{1}{z}}
&&(\because\ \mathbb{C}\ \text{の逆数の}\ \sqrt{\cdot}\ \text{の第 2 の場合。}\text{〔inverse\_of\_sqrt\_cc〕})
\end{aligned}`),
    ],
  },
  {
    id: "note_projection_claim_epsilon_anticommutes_with_site_sigma_y_unused_by_chapter_goals",
    targets: ["global_spin_flip_kronecker_form"],
    title: { tex: String.raw`\varepsilon \text{ と } \sigma_k^y \text{ は反可換}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/partition_function_projection_and_jordan_wigner.ts の主張ブロック projection_claim_epsilon_anticommutes_with_site_sigma_y。labels: epsilon_anticommutes_with_site_sigma_y。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " とし、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " と ",
        ref("def_site_pauli_matrices"),
        " の ",
        math(String.raw`\sigma_k^y`),
        " について",
      ]),
      displayMath(String.raw`\varepsilon\,\sigma_k^{y} = -\bigl(\sigma_k^{y}\,\varepsilon\bigr)`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書く。",
        ref("global_spin_flip_kronecker_form"),
        " より ",
        math(String.raw`\varepsilon`),
        " の第 ",
        math(String.raw`i`),
        " 因子は ",
        math(String.raw`x_i := \sigma^x`),
        "、",
        ref("def_site_pauli_matrices"),
        " より ",
        math(String.raw`\sigma_k^{y}`),
        " の第 ",
        math(String.raw`i`),
        " 因子は ",
        math(String.raw`y_k := \sigma^{y}`),
        "、",
        math(String.raw`y_i := I`),
        "（",
        math(String.raw`i \neq k`),
        "）である。",
        math(String.raw`i \neq k`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
y_ix_i
&= I\sigma^x
&&(\because\ x_i, y_i\ \text{の定義})\\
&= \sigma^x
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \sigma^xI
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= x_iy_i
&&(\because\ x_i, y_i\ \text{の定義})
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`y_kx_k = \sigma^{y}\sigma^x = -(\sigma^x\sigma^{y}) = -(x_ky_k)`),
        "（",
        ref("pauli_matrix_products"),
        "）である。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon\,\sigma_k^{y} + \sigma_k^{y}\,\varepsilon
&= (\sigma^x\boxtimes\cdots\boxtimes\sigma^x)(I\boxtimes\cdots\boxtimes\overbrace{\sigma^{y}}^{k\text{th}}\boxtimes\cdots\boxtimes I) + (I\boxtimes\cdots\boxtimes\overbrace{\sigma^{y}}^{k\text{th}}\boxtimes\cdots\boxtimes I)(\sigma^x\boxtimes\cdots\boxtimes\sigma^x)
&&(\because\ \blkref{global_spin_flip_kronecker_form}\ \text{と}\ \blkref{def_site_pauli_matrices})\\
&= O
&&(\because\ \blkref{tensor_anticommutation_from_single_site}\ (X \to \varepsilon,\ Y \to \sigma_k^{y},\ j \to k))
\end{aligned}`),
      paragraph([
        "であり、",
        ref("matrix_equals_negation_if_sum_is_zero"),
        " を ",
        math(String.raw`X \to \varepsilon\,\sigma_k^{y}`),
        "、",
        math(String.raw`Y \to \sigma_k^{y}\,\varepsilon`),
        " で引いて主張を得る。",
      ]),
    ],
  },
  {
    id: "note_bridge_010_claim_epsilon_commutes_with_V1_unused_by_chapter_goals",
    targets: ["epsilon_commutes_with_bond_sum"],
    title: { tex: String.raw`\varepsilon \text{ は } V_1 \text{ と可換}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/partition_function_projection_and_jordan_wigner.ts の主張ブロック bridge_010_claim_epsilon_commutes_with_V1。labels: epsilon_commutes_with_V1。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " と ",
        ref("def_transfer_matrix"),
        " の ",
        math(String.raw`V_1`),
        "（結合定数 ",
        math(String.raw`K_1 \in \mathbb{R}_{>0}`),
        "）について ",
        math(String.raw`\varepsilon V_1 = V_1\varepsilon`),
        " が成り立つ。",
      ]),
      paragraph(["証明"]),
      paragraph([
        math(String.raw`D := \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z`),
        "、",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記とする。",
        ref("epsilon_commutes_with_bond_sum"),
        " より ",
        math(String.raw`\varepsilon D = D\varepsilon`),
        "、これと ",
        ref("commuting_with_scalar_multiple"),
        "（",
        math(String.raw`G \to \varepsilon,\ c \to (K_1)_{\mathbb{C}},\ X \to D`),
        "）より ",
        math(String.raw`\varepsilon\bigl((K_1)_{\mathbb{C}}D\bigr) = \bigl((K_1)_{\mathbb{C}}D\bigr)\varepsilon`),
        " である。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon V_1
&= \varepsilon\exp\bigl((K_1)_{\mathbb{C}}D\bigr)
&&(\because\ \blkref{first_transfer_matrix_pauli_form})\\
&= \exp\bigl((K_1)_{\mathbb{C}}D\bigr)\varepsilon
&&(\because\ \blkref{commuting_matrix_commutes_with_exp}\ (A \to \varepsilon,\ B \to (K_1)_{\mathbb{C}}D))\\
&= V_1\varepsilon
&&(\because\ \blkref{first_transfer_matrix_pauli_form})
\end{aligned}`),
    ],
  },
  {
    id: "note_bridge_claim_epsilon_projector_commutes_with_V1_unused_by_chapter_goals",
    targets: ["epsilon_projector_commutes_with_epsilon_commuting_matrix"],
    title: { tex: String.raw`P^{(+)} \text{ は } V_1 \text{ と可換}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/partition_function_projection_and_jordan_wigner.ts の主張ブロック bridge_claim_epsilon_projector_commutes_with_V1。labels: epsilon_projector_commutes_with_V1。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}`),
        " と ",
        ref("def_transfer_matrix"),
        " の ",
        math(String.raw`V_1`),
        "（結合定数 ",
        math(String.raw`K_1 \in \mathbb{R}_{>0}`),
        "）",
        "について ",
        math(String.raw`P^{(+)}V_1 = V_1P^{(+)}`),
        " が成り立つ。",
      ]),
      paragraph(["証明"]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}V_1
&= V_1P^{(+)}
&&(\because\ \blkref{epsilon_projector_commutes_with_epsilon_commuting_matrix}\ (X \to V_1),\ \text{その仮定は}\ \text{〔epsilon\_commutes\_with\_V1〕})
\end{aligned}`),
    ],
  },
  {
    id: "note_bridge_claim_epsilon_projector_commutes_with_V1_plus_unused_by_chapter_goals",
    targets: ["epsilon_projector_commutes_with_epsilon_commuting_matrix"],
    title: { tex: String.raw`P^{(+)} \text{ は } V_1^{(+)} \text{ と可換}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/partition_function_projection_and_jordan_wigner.ts の主張ブロック bridge_claim_epsilon_projector_commutes_with_V1_plus。labels: epsilon_projector_commutes_with_V1_plus。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}`),
        " と ",
        ref("def_V1_plus"),
        " の ",
        math(String.raw`V_1^{(+)}`),
        "について ",
        math(String.raw`P^{(+)}V_1^{(+)} = V_1^{(+)}P^{(+)}`),
        " が成り立つ。",
      ]),
      paragraph(["証明"]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}V_1^{(+)}
&= V_1^{(+)}P^{(+)}
&&(\because\ \blkref{epsilon_projector_commutes_with_epsilon_commuting_matrix}\ (X \to V_1^{(+)}),\ \text{その仮定は}\ \blkref{epsilon_commutes_with_V1_plus})
\end{aligned}`),
    ],
  },
  {
    id: "note_transfer_matrix_004_claim_even_eigenspace_is_complex_subspace_unused_by_chapter_goals",
    targets: ["def_even_eigenvectors_of_epsilon"],
    title: { tex: String.raw`\mathcal{F}^{(+)}\text{ の複素部分線型空間性}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/thermodynamic_limit_column_limit_and_closed_form.ts の主張ブロック transfer_matrix_004_claim_even_eigenspace_is_complex_subspace。labels: even_eigenspace_is_complex_subspace。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_even_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(+)}\subseteq\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " を考える。この集合は零ベクトルを含み、複素数ベクトルの和と複素スカラー倍について閉じる。すなわち、",
      ]),
      displayMath(String.raw`0\in\mathcal{F}^{(+)}`),
      paragraph(["であり、任意の ", math(String.raw`f,g\in\mathcal{F}^{(+)}`), " と ", math(String.raw`a\in\mathbb{C}`), " に対して、"]),
      displayMath(String.raw`f+g\in\mathcal{F}^{(+)},\qquad af\in\mathcal{F}^{(+)}`),
      paragraph(["が成り立つ。したがって ", math(String.raw`\mathcal{F}^{(+)}`), " は ", math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`), " の複素部分線型空間である。"]),
      paragraph(["証明"]),
      paragraph([
        ref("mat_mult"),
        " の行列と数ベクトルの積、および ",
        ref("complex_numbers_form_a_field"),
        " の複素数の演算法則を用いる。複素数ベクトルの演算は成分ごとに定め、任意の ",
        math(String.raw`u,v\in\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        "、",
        math(String.raw`a\in\mathbb{C}`),
        "、",
        math(String.raw`r\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " に対して ",
        math(String.raw`[u+v]_r:=u_r+v_r`),
        " および ",
        math(String.raw`[au]_r:=au_r`),
        " とする。まず零ベクトルを考える。任意の ",
        math(String.raw`r\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について、",
      ]),
      displayMath(String.raw`\begin{aligned}
[\varepsilon 0]_r
&=\sum_{s=1}^{2^{M_{\mathrm{col}}}}\varepsilon_{rs}0
&&\left(\because\ \blkref{mat_mult}\right)\\
&=\sum_{s=1}^{2^{M_{\mathrm{col}}}}0
&&\left(\because\ \blkref{complex_times_zero_is_zero}\ (z\to\varepsilon_{rs})\ \text{を各項へ}\right)\\
&=0
&&\left(\because\ \blkref{finite_sum_of_complex_zeros}\ (m\to 2^{M_{\mathrm{col}}})\right).
\end{aligned}`),
      paragraph([
        "全ての成分が一致するので ",
        math(String.raw`\varepsilon 0=0`),
        " である。よって ",
        ref("def_even_eigenvectors_of_epsilon"),
        " から ",
        math(String.raw`0\in\mathcal{F}^{(+)}`),
        " である。",
      ]),
      paragraph([
        "次に ",
        math(String.raw`f,g\in\mathcal{F}^{(+)}`),
        " とする。",
        ref("def_even_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`\varepsilon f=f`),
        " かつ ",
        math(String.raw`\varepsilon g=g`),
        " である。任意の ",
        math(String.raw`r\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について、",
      ]),
      displayMath(String.raw`\begin{aligned}
[\varepsilon(f+g)]_r
&=\sum_{s=1}^{2^{M_{\mathrm{col}}}}\varepsilon_{rs}(f_s+g_s)
&&\left(\because\ \blkref{mat_mult}\right)\\
&=\sum_{s=1}^{2^{M_{\mathrm{col}}}}(\varepsilon_{rs}f_s+\varepsilon_{rs}g_s)
&&\left(\because\ \blkref{complex_numbers_form_a_field}\text{ の分配律}\right)\\
&=\sum_{s=1}^{2^{M_{\mathrm{col}}}}\varepsilon_{rs}f_s+\sum_{s=1}^{2^{M_{\mathrm{col}}}}\varepsilon_{rs}g_s
&&\left(\because\ \text{有限和を項ごとに分ける}\right)\\
&=[\varepsilon f]_r+[\varepsilon g]_r
&&\left(\because\ \blkref{mat_mult}\right)\\
&=f_r+g_r
&&\left(\because\ \varepsilon f=f\ \text{かつ}\ \varepsilon g=g\right)\\
&=[f+g]_r
&&\left(\because\ \text{複素数ベクトルの和の定義}\right).
\end{aligned}`),
      paragraph([
        "全ての成分が一致するので ",
        math(String.raw`\varepsilon(f+g)=f+g`),
        " である。よって ",
        ref("def_even_eigenvectors_of_epsilon"),
        " から ",
        math(String.raw`f+g\in\mathcal{F}^{(+)}`),
        " である。",
      ]),
      paragraph([
        "最後に ",
        math(String.raw`a\in\mathbb{C}`),
        " と ",
        math(String.raw`f\in\mathcal{F}^{(+)}`),
        " を取る。",
        ref("def_even_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`\varepsilon f=f`),
        " である。任意の ",
        math(String.raw`r\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について、",
      ]),
      displayMath(String.raw`\begin{aligned}
[\varepsilon(af)]_r
&=\sum_{s=1}^{2^{M_{\mathrm{col}}}}\varepsilon_{rs}(af_s)
&&\left(\because\ \blkref{mat_mult}\right)\\
&=\sum_{s=1}^{2^{M_{\mathrm{col}}}}(\varepsilon_{rs}a)f_s
&&\left(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\right)\\
&=\sum_{s=1}^{2^{M_{\mathrm{col}}}}(a\varepsilon_{rs})f_s
&&\left(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\right)\\
&=\sum_{s=1}^{2^{M_{\mathrm{col}}}}a(\varepsilon_{rs}f_s)
&&\left(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\right)\\
&=a\sum_{s=1}^{2^{M_{\mathrm{col}}}}\varepsilon_{rs}f_s
&&\left(\because\ \blkref{complex_numbers_form_a_field}\text{ の分配律を有限回適用}\right)\\
&=a[\varepsilon f]_r
&&\left(\because\ \blkref{mat_mult}\right)\\
&=af_r
&&\left(\because\ \varepsilon f=f\right)\\
&=[af]_r
&&\left(\because\ \text{複素数ベクトルのスカラー倍の定義}\right).
\end{aligned}`),
      paragraph([
        "全ての成分が一致するので ",
        math(String.raw`\varepsilon(af)=af`),
        " である。よって ",
        ref("def_even_eigenvectors_of_epsilon"),
        " から ",
        math(String.raw`af\in\mathcal{F}^{(+)}`),
        " である。零ベクトル・和・複素スカラー倍についての三つの結果から、主張を得る。",
      ]),
    ],
  },
  {
    id: "note_transfer_matrix_000f_claim_global_spin_flip_jordan_wigner_representation_unused_by_chapter_goals",
    targets: ["def_global_spin_flip_matrix"],
    title: { text: "全スピン反転行列の Jordan–Wigner 表示" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/partition_function_projection_and_jordan_wigner.ts の主張ブロック transfer_matrix_000f_claim_global_spin_flip_jordan_wigner_representation。labels: global_spin_flip_jordan_wigner_representation。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        " とする。",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`Z_1,\dots,Z_{M_{\mathrm{col}}}`),
        "、",
        ref("def_jordan_wigner_Y_matrices"),
        " の ",
        math(String.raw`Y_1,\dots,Y_{M_{\mathrm{col}}}`),
        "、および ",
        ref("def_global_spin_flip_matrix"),
        " の全スピン反転行列 ",
        math(String.raw`\varepsilon`),
        " について、",
      ]),
      displayMath(
        String.raw`\varepsilon=i^{M_{\mathrm{col}}}(Z_1Y_1)(Z_2Y_2)\cdots(Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}})\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "が成り立つ。右辺は ",
        math(String.raw`Z_mY_m`),
        " の積であって、和ではない。",
      ]),
      paragraph(["証明"]),
      paragraph([
        ref("def_pauli_matrices"),
        " の Pauli 行列の成分表示、",
        ref("mat_mult"),
        " の行列積、および ",
        ref("complex_numbers_form_a_field"),
        " の複素数の四則から、",
      ]),
      displayMath(String.raw`\begin{aligned}
\sigma^z\sigma^y
&=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because\ \blkref{def_pauli_matrices})\\
&=\begin{pmatrix}0&-i\\-i&0\end{pmatrix}
&&(\because\ 2\times2\text{ 行列の積の定義。}\blkref{mat_mult})\\
&=-i\begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because\ \mathbb{C}\text{ の四則})\\
&=-i\,\sigma^x
&&(\because\ \blkref{def_pauli_matrices})
\end{aligned}`),
      paragraph([
        "を得る。次に任意の ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " を固定する。まず ",
        math(String.raw`r\in\{0,1,\dots,M_{\mathrm{col}}\}`),
        " に対して ",
        math(String.raw`P_r:=\sigma_1^x\cdots\sigma_r^x\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)`),
        " と置き、",
        math(String.raw`P_0:=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}`),
        " とする。",
        ref("def_site_pauli_matrices"),
        " と ",
        ref("kronecker_product_rule"),
        " を用いる有限帰納法で、次の表示を示す。後で一因子の複素スカラーを外へ出すときは ",
        ref("kronecker_multilinear"),
        " の各因子についての線型性を用いる。",
      ]),
      displayMath(String.raw`P_r=
\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}
\qquad(0\leq r\leq M_{\mathrm{col}})`),
      paragraph(["を示す。初項では"]),
      displayMath(String.raw`\begin{aligned}
P_0
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}
&&(\because\ P_0\text{ の定義})\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}}
&&(\because\ \text{単位因子のクロネッカー積。}\blkref{kronecker_product_rule})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`0\leq r<M_{\mathrm{col}}`),
        " で帰納法の仮定が成り立つとする。このとき",
      ]),
      displayMath(String.raw`\begin{aligned}
P_{r+1}
&=P_r\sigma_{r+1}^x
&&(\because\ P_{r+1}\text{ の定義})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}\right)\sigma_{r+1}^x
&&(\because\ \text{帰納法の仮定})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}\right)
\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{r}
\boxtimes\sigma^x\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r-1}\right)
&&(\because\ \text{サイト行列の定義。}\blkref{def_site_pauli_matrices})\\
&=\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{r}
\boxtimes(I\sigma^x)\boxtimes
\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-r-1}
&&(\because\ \text{クロネッカー積の積の規則。}\blkref{kronecker_product_rule})\\
&=\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r+1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r-1}
&&(\because\ AI=IA=A)
\end{aligned}`),
      paragraph([
        "となる。よって有限帰納法により上の ",
        math(String.raw`P_r`),
        " の表示がすべての ",
        math(String.raw`0\leq r\leq M_{\mathrm{col}}`),
        " で成り立つ。特に ",
        ref("def_jordan_wigner_Z_matrices"),
        " と ",
        ref("def_jordan_wigner_Y_matrices"),
        " から、",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_m
&=P_{m-1}\sigma_m^z
&&(\because\ Z_m\text{ の定義。}\blkref{def_jordan_wigner_Z_matrices})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)\sigma_m^z
&&(\because\ P_{m-1}\text{ の表示})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)
\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{サイト行列の定義。}\blkref{def_site_pauli_matrices})\\
&=\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{m-1}
\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \text{クロネッカー積の積の規則。}\blkref{kronecker_product_rule})\\
&=\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ AI=IA=A)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&=P_{m-1}\sigma_m^y
&&(\because\ Y_m\text{ の定義。}\blkref{def_jordan_wigner_Y_matrices})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)\sigma_m^y
&&(\because\ P_{m-1}\text{ の表示})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)
\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{サイト行列の定義。}\blkref{def_site_pauli_matrices})\\
&=\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{m-1}
\boxtimes(I\sigma^y)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \text{クロネッカー積の積の規則。}\blkref{kronecker_product_rule})\\
&=\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ AI=IA=A)
\end{aligned}`),
      paragraph(["を得る。したがって"]),
      displayMath(String.raw`\begin{aligned}
Z_mY_m
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{直前の }Z_m,Y_m\text{ のクロネッカー積表示})\\
&=\overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}
\boxtimes(\sigma^z\sigma^y)\boxtimes
\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \text{クロネッカー積の積の規則。}\blkref{kronecker_product_rule})\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes(\sigma^z\sigma^y)\boxtimes
\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \sigma^x\sigma^x=I.\ \blkref{pauli_matrix_products})\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes(\sigma^z\sigma^y)\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ II=I)\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes(-i\,\sigma^x)\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \text{上の }\sigma^z\sigma^y=-i\sigma^x)\\
&=-i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\sigma^x\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{クロネッカー積の線型性。}\blkref{kronecker_multilinear})\\
&=-i\,\sigma_m^x
&&(\because\ \text{サイト行列の定義。}\blkref{def_site_pauli_matrices})
\end{aligned}`),
      paragraph([
        math(String.raw`m=1`),
        " では先頭の ",
        math(String.raw`m-1`),
        " 因子を空積、",
        math(String.raw`m=M_{\mathrm{col}}`),
        " では末尾の ",
        math(String.raw`M_{\mathrm{col}}-m`),
        " 因子を空積と読む。ここで ",
        math(String.raw`Q_0:=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}`),
        "、",
        math(String.raw`Q_r:=(Z_1Y_1)\cdots(Z_rY_r)\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)`),
        " と置く。",
        math(String.raw`Q_r=(-i)^rP_r`),
        " を ",
        math(String.raw`r=0,\dots,M_{\mathrm{col}}`),
        " について有限帰納法で示す。初項は",
      ]),
      displayMath(String.raw`\begin{aligned}
Q_0
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}
&&(\because\ Q_0\text{ の定義})\\
&=(-i)^0I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}
&&(\because\ (-i)^0=1)\\
&=(-i)^0P_0
&&(\because\ P_0\text{ の定義})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`0\leq r<M_{\mathrm{col}}`),
        " で帰納法の仮定が成り立つとすると、因子を並べ替えずに",
      ]),
      displayMath(String.raw`\begin{aligned}
Q_{r+1}
&=Q_r(Z_{r+1}Y_{r+1})
&&(\because\ Q_{r+1}\text{ の定義})\\
&=(-i)^rP_r(Z_{r+1}Y_{r+1})
&&(\because\ \text{帰納法の仮定})\\
&=(-i)^rP_r(-i\,\sigma_{r+1}^x)
&&(\because\ Z_{r+1}Y_{r+1}=-i\sigma_{r+1}^x)\\
&=(-i)^r\bigl(P_r(-i\,\sigma_{r+1}^x)\bigr)
&&(\because\ \text{左側のスカラー倍と行列積の両立})\\
&=(-i)^r\bigl((-i)(P_r\sigma_{r+1}^x)\bigr)
&&(\because\ \text{右側のスカラー倍と行列積の両立})\\
&=\bigl((-i)^r(-i)\bigr)(P_r\sigma_{r+1}^x)
&&(\because\ \text{スカラー倍の結合律})\\
&=(-i)^{r+1}P_r\sigma_{r+1}^x
&&(\because\ \text{冪の再帰})\\
&=(-i)^{r+1}P_{r+1}
&&(\because\ P_{r+1}\text{ の定義})
\end{aligned}`),
      paragraph([
        "となる。したがって有限帰納法の終端 ",
        math(String.raw`r=M_{\mathrm{col}}`),
        " で ",
        math(String.raw`Q_{M_{\mathrm{col}}}=(-i)^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}`),
        " を得る。ゆえに",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon
&=\sigma_1^x\sigma_2^x\cdots\sigma_{M_{\mathrm{col}}}^x
&&(\because\ \text{全スピン反転行列の定義。}\blkref{def_global_spin_flip_matrix})\\
&=P_{M_{\mathrm{col}}}
&&(\because\ P_{M_{\mathrm{col}}}\text{ の定義})\\
&=1^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}
&&(\because\ 1^{M_{\mathrm{col}}}=1)\\
&=(i(-i))^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}
&&(\because\ i(-i)=1)\\
&=i^{M_{\mathrm{col}}}(-i)^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}
&&(\because\ \mathbb{C}\text{ の乗法の可換律と冪の法則})\\
&=i^{M_{\mathrm{col}}}Q_{M_{\mathrm{col}}}
&&(\because\ \text{有限帰納法の終端})\\
&=i^{M_{\mathrm{col}}}(Z_1Y_1)(Z_2Y_2)\cdots(Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}})
&&(\because\ Q_{M_{\mathrm{col}}}\text{ の定義})
\end{aligned}`),
      paragraph(["ゆえに主張が示された。"]),
    ],
  },
  {
    id: "note_transfer_matrix_000j_claim_first_dual_coupling_relation_unused_by_chapter_goals",
    targets: ["def_first_dual_coupling_constant"],
    title: { text: "第一の結合定数と双対結合定数の双対関係" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/partition_function_projection_and_jordan_wigner.ts の主張ブロック transfer_matrix_000j_claim_first_dual_coupling_relation。labels: first_dual_coupling_relation。主張文と証明を保存する。）"]),
      paragraph([
        ref("def_first_dual_coupling_constant"),
        " の ",
        math(String.raw`K_1,K_1^*\in\mathbb{R}_{>0}`),
        " に対して、",
      ]),
      displayMath(String.raw`\sinh(2K_1)\sinh(2K_1^*)=1`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明"]),
      paragraph([
        "（実対数による ",
        math(String.raw`\mathbb{R}`),
        " 脱出）この証明では、",
        ref("def_positive_coupling_tanh"),
        " の実数値の双曲線正接、",
        ref("def_real_logarithm_positive"),
        " の実対数、",
        ref("def_cosh_sinh"),
        " の双曲線関数の定義、および ",
        ref("cosh_sinh_basic_properties"),
        " の実双曲線関数の基本性質を用いる。まず、各分母が零でないことを確認する。",
      ]),
      displayMath(String.raw`\begin{aligned}
K_1\in\mathbb{R}_{>0}
&\Longrightarrow \cosh K_1>\sinh K_1>0
&&\left(\because\ \blkref{cosh_sinh_basic_properties}\text{ の (3)}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh K_1>\sinh K_1>0
&\Longrightarrow \sinh K_1\ne0\ \land\ \cosh K_1\ne0
&&\left(\because\ \mathbb{R}\text{ の正の元は零でない}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh K_1\ne0\ \land\ \cosh K_1\ne0
&\Longrightarrow \sinh K_1\cosh K_1\ne0
&&\left(\because\ \mathbb{R}\text{ は体である}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_1\in\mathbb{R}_{>0}
&\Longrightarrow 0<\tanh K_1<1
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0<\tanh K_1
&\Longrightarrow \tanh K_1\in\mathbb{R}_{>0}
&&\left(\because\ \mathbb{R}_{>0}\text{ の定義}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\tanh K_1\in\mathbb{R}_{>0}
&\Longrightarrow \tanh K_1\ne0
&&\left(\because\ \mathbb{R}\text{ の正の元は零でない}\right)
\end{aligned}`),
      paragraph(["双対結合定数の定義を指数関数へ戻すと、"]),
      displayMath(String.raw`\begin{aligned}
K_1^*&=-\frac12\log(\tanh K_1)
&&\left(\because\ \blkref{def_first_dual_coupling_constant}\right)\\
2K_1^*&=-\log(\tanh K_1)
&&\left(\because\ \mathbb{R}\text{ の等式の両辺を }2\text{ 倍}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
&\exp\!\left(-\log(\tanh K_1)\right)\tanh K_1\\
&\qquad=\exp\!\left(-\log(\tanh K_1)\right)\exp\!\left(\log(\tanh K_1)\right)
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{ の }\exp(\log y)=y\right)\\
&\qquad=\exp\!\left(-\log(\tanh K_1)+\log(\tanh K_1)\right)
&&\left(\because\ \exp(x)\exp(y)=\exp(x+y)\ \blkref{scalar_exp_product}\right)\\
&\qquad=\exp(0)
&&\left(\because\ \mathbb{R}\text{ の加法逆元}\right)\\
&\qquad=1
&&\left(\because\ \exp(0)=1\ \blkref{scalar_exp_zero}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp\!\left(-\log(\tanh K_1)\right)
&=\frac1{\tanh K_1}
&&\left(\because\ \text{直前の等式の両辺を }\tanh K_1\ne0\text{ で割る}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp(2K_1^*)
&=\exp\!\left(-\log(\tanh K_1)\right)
&&\left(\because\ 2K_1^*=-\log(\tanh K_1)\right)\\
&=\frac{1}{\tanh K_1}
&&\left(\because\ \text{直前の等式}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-2K_1^*&=\log(\tanh K_1)
&&\left(\because\ 2K_1^*=-\log(\tanh K_1)\text{ の両辺を符号反転}\right)\\
\exp(-2K_1^*)&=\exp(\log(\tanh K_1))
&&\left(\because\ \text{等しい実数への指数関数の適用}\right)\\
&=\tanh K_1
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{ の }\exp(\log y)=y\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh(2K_1^*)
&=\frac{\exp(2K_1^*)-\exp(-2K_1^*)}{2}
&&\left(\because\ \blkref{def_cosh_sinh}\right)\\
&=\frac{\frac1{\tanh K_1}-\exp(-2K_1^*)}{2}
&&\left(\because\ \exp(2K_1^*)=\frac1{\tanh K_1}\right)\\
&=\frac{\frac1{\tanh K_1}-\tanh K_1}{2}
&&\left(\because\ \exp(-2K_1^*)=\tanh K_1\right)\\
&=\frac12\left(\frac1{\tanh K_1}-\tanh K_1\right)
&&\left(\because\ \mathbb{R}\text{ の分配法則}\right)
\end{aligned}`),
      paragraph(["一方、倍角の双曲線正弦は定義から"]),
      displayMath(String.raw`\begin{aligned}
2\sinh K_1\cosh K_1
&=2\frac{\exp(K_1)-\exp(-K_1)}2\frac{\exp(K_1)+\exp(-K_1)}2
&&\left(\because\ \blkref{def_cosh_sinh}\right)\\
&=\frac12\left(\exp(K_1)-\exp(-K_1)\right)\left(\exp(K_1)+\exp(-K_1)\right)
&&\left(\because\ 2\cdot\frac12\cdot\frac12=\frac12\right)\\
&=\frac{\exp(K_1)^2-\exp(-K_1)^2}{2}
&&\left(\because\ (a-b)(a+b)=a^2-b^2\right)\\
&=\frac{\exp(2K_1)-\exp(-2K_1)}2
&&\left(\because\ \exp(x)\exp(y)=\exp(x+y)\ \blkref{scalar_exp_product}\right)\\
&=\sinh(2K_1)
&&\left(\because\ \blkref{def_cosh_sinh}\right)
\end{aligned}`),
      paragraph(["したがって、"]),
      displayMath(String.raw`\begin{aligned}
\sinh(2K_1)\sinh(2K_1^*)
&=2\sinh K_1\cosh K_1\sinh(2K_1^*)
&&\left(\because\ \sinh(2K_1)=2\sinh K_1\cosh K_1\right)\\
&=2\sinh K_1\cosh K_1\cdot\frac12\left(\frac1{\tanh K_1}-\tanh K_1\right)
&&\left(\because\ \sinh(2K_1^*)=\frac12\left(\frac1{\tanh K_1}-\tanh K_1\right)\right)\\
&=\sinh K_1\cosh K_1\left(\frac1{\tanh K_1}-\tanh K_1\right)
&&\left(\because\ 2\cdot\frac12=1\right)\\
&=\sinh K_1\cosh K_1\left(\frac1{\sinh K_1/\cosh K_1}-\frac{\sinh K_1}{\cosh K_1}\right)
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)\\
&=\sinh K_1\cosh K_1\left(\frac{\cosh K_1}{\sinh K_1}-\frac{\sinh K_1}{\cosh K_1}\right)
&&\left(\because\ \sinh K_1\ne0\ \land\ \cosh K_1\ne0\right)\\
&=\sinh K_1\cosh K_1\frac{(\cosh K_1)^2-(\sinh K_1)^2}{\sinh K_1\cosh K_1}
&&\left(\because\ \mathbb{R}\text{ の分数の通分}\right)\\
&=(\cosh K_1)^2-(\sinh K_1)^2
&&\left(\because\ \sinh K_1\cosh K_1\ne0\right)\\
&=1
&&\left(\because\ \blkref{cosh_sinh_basic_properties}\text{ の (2)}\right)
\end{aligned}`),
      paragraph(["ゆえに第一の結合定数と双対結合定数の双対関係が示された。"]),
    ],
  },
  {
    id: "note_det_A_theta_tilde_unused_by_chapter_goals",
    targets: ["det_A_theta_tilde"],
    title: { tex: String.raw`\det A(\tilde\theta_\mu)=1\text{ と固有値の積}` },
    origin: { path: "structured-latex/content/015_A_theta_tilde_diagonalization.ts", ordinal: 8 },
    body: [
      NOT_ADOPTED,
      paragraph(["後段が使う第二の等式と実数の二乗の式は本文に残る。以下の行列式と固有値の積は、その後段から引用されない。"]),
      paragraph([ref("def_transfer_matrix_symbols"), " の記号のもと ", math(String.raw`K_1,K_2\in\mathbb{R}_{>0}`), "、", math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq2}`), "、", math(String.raw`\mu\in\check{\mathcal M}`), " について、"]),
      displayMath(String.raw`\det A(\tilde\theta_\mu)=1,\qquad \lambda_{+,\mu}\lambda_{-,\mu}=1`),
      paragraph(["第1の式は複素数の等式、第2の式は ", ref("eigenvector_of_A_theta_tilde"), " の実数値の固有値の等式である。"]),
      paragraph([
        "準備。",
        math(String.raw`\theta := \tilde\theta_\mu`),
        " と略記する。",
        ref("def_theta_tilde"),
        " より ",
        math(String.raw`\theta \in \mathbb{R}`),
        " である。",
        math(String.raw`c_1, s_1, c_2, c_2^*, s_2^* \in \mathbb{R}`),
        " は ",
        ref("def_indexed_hyperbolic_abbreviations"),
        " の略記、",
        math(String.raw`u := \cos\theta \in \mathbb{R}`),
        "・",
        math(String.raw`v := \sin\theta \in \mathbb{R}`),
        " は ",
        ref("euler_formula_cos_sin"),
        " の前置きのとおり全実数上の ",
        math(String.raw`\cos, \sin`),
        " の値（全実数上への拡張は未整備）、",
        math(String.raw`a_0 := c_1u - s_1c_2 \in \mathbb{R}`),
        "、",
        math(String.raw`r := \left|\gamma_2(\theta)\right| \in \mathbb{R}`),
        "（",
        ref("def_abs_arg"),
        "）とおく。",
        math(String.raw`i = (0_{\mathbb{R}}, 1_{\mathbb{R}})`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位、",
        math(String.raw`e_+ := \exp(i\theta) \in \mathbb{C}`),
        "・",
        math(String.raw`e_- := \exp(-i\theta) \in \mathbb{C}`),
        " とする。",
        math(String.raw`e_-`),
        " の ",
        math(String.raw`-i\theta`),
        " は、",
        ref("euler_formula_cos_sin"),
        "・",
        ref("exp_of_negative_i_real_as_cos_minus_i_sin"),
        "・",
        ref("def_A_theta"),
        " の読みのとおり ",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`-(i\theta)`),
        " である。実数が ",
        math(String.raw`\mathbb{C}`),
        " の式に現れるときは、",
        ref("def_gamma1_gamma2_of_theta"),
        " の書き方に従い ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`x_{\mathbb{C}}`),
        " として読み、像の記号を省く。",
        math(String.raw`x, y \in \mathbb{R}`),
        " について ",
        math(String.raw`x_{\mathbb{C}}y_{\mathbb{C}} = (xy)_{\mathbb{C}}`),
        "（",
        ref("real_inclusion_preserves_product"),
        "）、",
        math(String.raw`x_{\mathbb{C}} + y_{\mathbb{C}} = (x+y)_{\mathbb{C}}`),
        "（",
        ref("real_inclusion_preserves_sum"),
        "）、",
        math(String.raw`x_{\mathbb{C}} - y_{\mathbb{C}} = (x-y)_{\mathbb{C}}`),
        "（",
        ref("real_inclusion_preserves_difference"),
        "）なので、実数の和・差・積の像は像の和・差・積である。",
        math(String.raw`\mathbb{C}`),
        " の和と積の結合律・可換律・分配律・単位元・零元・加法逆元・乗法の逆元は ",
        ref("complex_numbers_form_a_field"),
        " による。",
        math(String.raw`w \neq 0_{\mathbb{C}}`),
        " について ",
        math(String.raw`w^{-1}`),
        " はその乗法の逆元（",
        ref("multiplicative_group_of_cc"),
        " の逆元と同じ元）、商は ",
        ref("def_complex_quotient"),
        " の ",
        math(String.raw`z/w = z\,w^{-1}`),
        " である。",
        math(String.raw`2_{\mathbb{C}} = (2,0)`),
        "、",
        math(String.raw`i = (0,1)`),
        "、",
        math(String.raw`2_{\mathbb{C}}\,i = (2\cdot 0 - 0\cdot 1,\ 2\cdot 1 + 0\cdot 0) = (0,2)`),
        "（",
        ref("definition_of_cc"),
        " の積）は、いずれも成分の一つが ",
        math(String.raw`0`),
        " でないので ",
        math(String.raw`0_{\mathbb{C}} = (0,0)`),
        " と異なり、逆元を持つ。",
      ]),
      paragraph([
        "第一に、",
        math(String.raw`-(-z) = z`),
        "（",
        math(String.raw`z \in \mathbb{C}`),
        "）、",
        math(String.raw`ii = -1_{\mathbb{C}}`),
        "、",
        math(String.raw`e_+e_- = 1_{\mathbb{C}}`),
        "、",
        math(String.raw`x, y \in \mathbb{C}`),
        " についての ",
        math(String.raw`(x - iy)(x + iy) = x^2 + y^2`),
        " と ",
        math(String.raw`(x - y)^2 = x^2 - 2_{\mathbb{C}}(xy) + y^2`),
        "、",
        math(String.raw`u + iv = e_+`),
        "、",
        math(String.raw`u^2 + v^2 = 1_{\mathbb{C}}`),
        " を示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
-(-z)
&= (-1_{\mathbb{C}})\bigl((-1_{\mathbb{C}})z\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ})\\
&= \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)z
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \bigl((-1)(-1)\bigr)_{\mathbb{C}}\,z
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= 1_{\mathbb{C}}\,z
&&(\because\ \mathbb{R}\ \text{の四則})\\
&= z
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
ii
&= (0,1)(0,1)
&&(\because\ \blkref{def_imaginary_unit})\\
&= (0\cdot 0 - 1\cdot 1,\ 0\cdot 1 + 1\cdot 0)
&&(\because\ \blkref{definition_of_cc}\ \text{の積})\\
&= (-1, 0)
&&(\because\ \mathbb{R}\ \text{の四則})\\
&= -1_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{を右辺から左辺へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
e_+e_-
&= \exp(i\theta)\exp(-i\theta)
&&(\because\ e_\pm\ \text{の定義})\\
&= \exp\bigl(i\theta + (-i\theta)\bigr)
&&(\because\ \blkref{scalar_exp_product}\ \text{を}\ K = \mathbb{C}\ \text{で})\\
&= \exp(0_{\mathbb{C}})
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法逆元})\\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{scalar_exp_zero}\ \text{を}\ K = \mathbb{C}\ \text{で})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(x - iy)(x + iy)
&= \bigl(x + (-(iy))\bigr)(x + iy)
&&(\because\ \blkref{def_complex_difference})\\
&= \bigl(x + (-1_{\mathbb{C}})(iy)\bigr)(x + iy)
&&(\because\ \blkref{multiply_by_minus_one})\\
&= x(x + iy) + \bigl((-1_{\mathbb{C}})(iy)\bigr)(x + iy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律（外側の積へ）})\\
&= \bigl(xx + x(iy)\bigr) + \Bigl(\bigl((-1_{\mathbb{C}})(iy)\bigr)x + \bigl((-1_{\mathbb{C}})(iy)\bigr)(iy)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を 2 箇所へ（内側の積へ）})\\
&= xx + x(iy) + \bigl((-1_{\mathbb{C}})(iy)\bigr)x + \bigl((-1_{\mathbb{C}})(iy)\bigr)(iy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ})\\
&= xx + (iy)x + (-1_{\mathbb{C}})\bigl((iy)x\bigr) + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= xx + \Bigl((iy)x + (-1_{\mathbb{C}})\bigl((iy)x\bigr)\Bigr) + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&= xx + \Bigl((iy)x + \bigl(-((iy)x)\bigr)\Bigr) + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})\\
&= xx + 0_{\mathbb{C}} + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法逆元})\\
&= xx + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})\\
&= xx + (-1_{\mathbb{C}})\bigl((ii)(yy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= xx + (-1_{\mathbb{C}})\bigl((-1_{\mathbb{C}})(yy)\bigr)
&&(\because\ \text{上の}\ ii = -1_{\mathbb{C}})\\
&= xx + \bigl(-(-(yy))\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ右辺から左辺へ})\\
&= xx + yy
&&(\because\ \text{上の}\ -(-z) = z)\\
&= x^2 + y^2
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 2 箇所へ右辺から左辺へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(x - y)^2
&= (x - y)(x - y)
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz)\\
&= \bigl(x + (-y)\bigr)\bigl(x + (-y)\bigr)
&&(\because\ \blkref{def_complex_difference}\ \text{を 2 箇所へ})\\
&= \bigl(x + (-1_{\mathbb{C}})y\bigr)\bigl(x + (-1_{\mathbb{C}})y\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ})\\
&= x\bigl(x + (-1_{\mathbb{C}})y\bigr) + \bigl((-1_{\mathbb{C}})y\bigr)\bigl(x + (-1_{\mathbb{C}})y\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律（外側の積へ）})\\
&= \Bigl(xx + x\bigl((-1_{\mathbb{C}})y\bigr)\Bigr) + \Bigl(\bigl((-1_{\mathbb{C}})y\bigr)x + \bigl((-1_{\mathbb{C}})y\bigr)\bigl((-1_{\mathbb{C}})y\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を 2 箇所へ（内側の積へ）})\\
&= xx + x\bigl((-1_{\mathbb{C}})y\bigr) + \bigl((-1_{\mathbb{C}})y\bigr)x + \bigl((-1_{\mathbb{C}})y\bigr)\bigl((-1_{\mathbb{C}})y\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ})\\
&= xx + (-1_{\mathbb{C}})(xy) + (-1_{\mathbb{C}})(xy) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)(yy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= xx + \bigl((-1_{\mathbb{C}})(xy) + (-1_{\mathbb{C}})(xy)\bigr) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)(yy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&= xx + \bigl((-1_{\mathbb{C}}) + (-1_{\mathbb{C}})\bigr)(xy) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)(yy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を右辺から左辺へ})\\
&= xx + \bigl((-1) + (-1)\bigr)_{\mathbb{C}}(xy) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)(yy)
&&(\because\ \blkref{real_inclusion_preserves_finite_sum}\ \text{を}\ m = 2\ \text{で})\\
&= xx + \bigl((-1) + (-1)\bigr)_{\mathbb{C}}(xy) + \bigl((-1)(-1)\bigr)_{\mathbb{C}}(yy)
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= xx + \bigl((-1)\cdot 2\bigr)_{\mathbb{C}}(xy) + 1_{\mathbb{C}}(yy)
&&(\because\ \mathbb{R}\ \text{の四則を 2 箇所へ})\\
&= xx + \bigl((-1_{\mathbb{C}})\,2_{\mathbb{C}}\bigr)(xy) + 1_{\mathbb{C}}(yy)
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ})\\
&= xx + (-1_{\mathbb{C}})\bigl(2_{\mathbb{C}}(xy)\bigr) + 1_{\mathbb{C}}(yy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= xx + (-1_{\mathbb{C}})\bigl(2_{\mathbb{C}}(xy)\bigr) + yy
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= xx + \bigl(-\bigl(2_{\mathbb{C}}(xy)\bigr)\bigr) + yy
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})\\
&= xx - 2_{\mathbb{C}}(xy) + yy
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ})\\
&= x^2 - 2_{\mathbb{C}}(xy) + y^2
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 2 箇所へ右辺から左辺へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
u + iv
&= \frac{e_+ + e_-}{2} + i\,\frac{e_+ - e_-}{2i}
&&(\because\ \blkref{euler_formula_cos_sin}\ \text{を 2 箇所へ})\\
&= (e_+ + e_-)\,2_{\mathbb{C}}^{-1} + i\bigl((e_+ - e_-)(2_{\mathbb{C}}i)^{-1}\bigr)
&&(\because\ \blkref{def_complex_quotient}\ (z\to e_+ + e_-,\ w\to2_{\mathbb{C}}),\ (z\to e_+ - e_-,\ w\to2_{\mathbb{C}}i))\\
&= (e_+ + e_-)\,2_{\mathbb{C}}^{-1} + (e_+ - e_-)\bigl(i\,(2_{\mathbb{C}}i)^{-1}\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= (e_+ + e_-)\,2_{\mathbb{C}}^{-1} + (e_+ - e_-)\bigl(i\,(2_{\mathbb{C}}^{-1}i^{-1})\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の逆元の一意性より}\ (2_{\mathbb{C}}i)^{-1} = 2_{\mathbb{C}}^{-1}i^{-1})\\
&= (e_+ + e_-)\,2_{\mathbb{C}}^{-1} + (e_+ - e_-)\bigl(2_{\mathbb{C}}^{-1}(i\,i^{-1})\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= (e_+ + e_-)\,2_{\mathbb{C}}^{-1} + (e_+ - e_-)\bigl(2_{\mathbb{C}}^{-1}1_{\mathbb{C}}\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の逆元})\\
&= (e_+ + e_-)\,2_{\mathbb{C}}^{-1} + (e_+ - e_-)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= \bigl((e_+ + e_-) + (e_+ - e_-)\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律}\ \text{を右辺から左辺へ})\\
&= \Bigl((e_+ + e_-) + \bigl(e_+ + (-e_-)\bigr)\Bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{def_complex_difference})\\
&= \Bigl(e_+ + e_+ + \bigl(e_- + (-e_-)\bigr)\Bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・可換律})\\
&= \bigl(e_+ + e_+ + 0_{\mathbb{C}}\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法逆元})\\
&= \bigl(e_+ + e_+\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})\\
&= \bigl(1_{\mathbb{C}}e_+ + 1_{\mathbb{C}}e_+\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元}\ \text{を右辺から左辺へ})\\
&= \bigl((1_{\mathbb{C}} + 1_{\mathbb{C}})e_+\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律}\ \text{を右辺から左辺へ})\\
&= \bigl((1 + 1)_{\mathbb{C}}e_+\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{real_inclusion_preserves_finite_sum}\ \text{を}\ m = 2\ \text{で})\\
&= \bigl(2_{\mathbb{C}}e_+\bigr)\,2_{\mathbb{C}}^{-1}
&&(\because\ \blkref{def_real_two}\ \text{を右辺から左辺へ（}2_{\mathbb{C}}\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ (2)_{\mathbb{C}}\text{）})\\
&= e_+\bigl(2_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= e_+\,1_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の逆元})\\
&= e_+
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
u^2 + v^2
&= (u - iv)(u + iv)
&&(\because\ \text{上の}\ (x - iy)(x + iy) = x^2 + y^2\ \text{を}\ x = u,\ y = v\ \text{で右辺から左辺へ})\\
&= e_-\,(u + iv)
&&(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\ \text{を右辺から左辺へ})\\
&= e_-\,e_+
&&(\because\ \text{上の}\ u + iv = e_+)\\
&= e_+e_-
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= 1_{\mathbb{C}}
&&(\because\ \text{上の}\ e_+e_- = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "第二に、",
        math(String.raw`\gamma_2(\theta)`),
        "・",
        math(String.raw`\gamma_2(-\theta)`),
        " とその積を ",
        math(String.raw`a_0, v`),
        " で書く。",
        math(String.raw`\gamma_2(-\theta)`),
        " は ",
        ref("def_gamma1_gamma2_of_theta"),
        " が述べる ",
        math(String.raw`A(\theta)`),
        " の ",
        math(String.raw`(2,1)`),
        " 成分 ",
        math(String.raw`-\gamma_2(-\theta)`),
        " と ",
        ref("def_A_theta"),
        " の ",
        math(String.raw`(2,1)`),
        " 成分を比べて得る（",
        ref("def_A_theta"),
        " の ",
        math(String.raw`(2,1)`),
        " 成分は、その定義に書いた読みのとおり、先頭の ",
        math(String.raw`-i`),
        " を ",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`-i`),
        " とし、四つの因子の積を左から順に括ったものである）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta)
&= i\,e_+\,s_2^*\bigl(c_1u - iv - s_1c_2\bigr)
&&(\because\ \blkref{def_gamma1_gamma2_of_theta})\\
&= i\,e_+\,s_2^*\bigl((c_1u - s_1c_2) - iv\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・可換律})\\
&= i\,e_+\,s_2^*\bigl(a_0 - iv\bigr)
&&(\because\ a_0\ \text{の定義})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma_2(-\theta)
&= -\bigl(-\gamma_2(-\theta)\bigr)
&&(\because\ \text{上の}\ -(-z) = z)\\
&= -A(\theta)_{2,1}
&&(\because\ \blkref{def_gamma1_gamma2_of_theta}\ \text{の}\ (2,1)\ \text{成分})\\
&= -\Bigl(\Bigl(\bigl((-i)e_-\bigr)s_2^*\Bigr)(c_1u + iv - s_1c_2)\Bigr)
&&(\because\ \blkref{def_A_theta}\ \text{の}\ (2,1)\ \text{成分})\\
&= -\Bigl(\Bigl(\bigl(-(i\,e_-)\bigr)s_2^*\Bigr)(c_1u + iv - s_1c_2)\Bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to e_-)\bigr)\\
&= -\Bigl(\Bigl(-\bigl((i\,e_-)s_2^*\bigr)\Bigr)(c_1u + iv - s_1c_2)\Bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ (-x)y = -(xy)\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ x \to i\,e_-,\ y \to s_2^*\bigr)\\
&= -\Bigl(-\Bigl(\bigl((i\,e_-)s_2^*\bigr)(c_1u + iv - s_1c_2)\Bigr)\Bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ (-x)y = -(xy)\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ x \to (i\,e_-)s_2^*,\ y \to c_1u + iv - s_1c_2\bigr)\\
&= i\,e_-\,s_2^*\bigl(c_1u + iv - s_1c_2\bigr)
&&(\because\ \text{上の}\ -(-z) = z)\\
&= i\,e_-\,s_2^*\bigl((c_1u - s_1c_2) + iv\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・可換律})\\
&= i\,e_-\,s_2^*\bigl(a_0 + iv\bigr)
&&(\because\ a_0\ \text{の定義})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta)\gamma_2(-\theta)
&= \bigl(i\,e_+\,s_2^*(a_0 - iv)\bigr)\gamma_2(-\theta)
&&(\because\ \text{上の}\ \gamma_2(\theta)\ \text{の表示})\\
&= \bigl(i\,e_+\,s_2^*(a_0 - iv)\bigr)\bigl(i\,e_-\,s_2^*(a_0 + iv)\bigr)
&&(\because\ \text{上の}\ \gamma_2(-\theta)\ \text{の表示})\\
&= (ii)(e_+e_-)(s_2^*s_2^*)\bigl((a_0 - iv)(a_0 + iv)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= (-1_{\mathbb{C}})(e_+e_-)(s_2^*s_2^*)\bigl((a_0 - iv)(a_0 + iv)\bigr)
&&(\because\ \text{上の}\ ii = -1_{\mathbb{C}})\\
&= (-1_{\mathbb{C}})\,1_{\mathbb{C}}\,(s_2^*s_2^*)\bigl((a_0 - iv)(a_0 + iv)\bigr)
&&(\because\ \text{上の}\ e_+e_- = 1_{\mathbb{C}})\\
&= (-1_{\mathbb{C}})(s_2^*s_2^*)\bigl((a_0 - iv)(a_0 + iv)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= (-1_{\mathbb{C}})(s_2^*s_2^*)\bigl(a_0^2 + v^2\bigr)
&&(\because\ \text{上の}\ (x - iy)(x + iy) = x^2 + y^2\ \text{を}\ x = a_0,\ y = v\ \text{で})\\
&= (-1_{\mathbb{C}})\Bigl((s_2^*s_2^*)\bigl(a_0^2 + v^2\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl(a_0^2 + v^2\bigr)\Bigr)
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を右辺から左辺へ})\\
&= -\Bigl((s_2^*)^2\bigl(a_0^2 + v^2\bigr)\Bigr)
&&(\because\ \blkref{multiply_by_minus_one})
\end{aligned}`),
      paragraph([
        "第三に、",
        ref("cosh_sinh_basic_properties"),
        " (2) と ",
        ref("duality_c2_star_eq_s2_star_c2"),
        " から ",
        math(String.raw`c_1, s_1, c_2, c_2^*, s_2^*`),
        " の間の ",
        math(String.raw`\mathbb{R}`),
        " の関係を三つ作る（",
        math(String.raw`2K_1, 2K_2^* \in \mathbb{R}`),
        " は ",
        ref("def_transfer_matrix_symbols"),
        " の結合定数と第二の双対結合定数の 2 倍である）。",
      ]),
      displayMath(String.raw`\begin{aligned}
c_1^2 - s_1^2
&= (\cosh 2K_1)^2 - (\sinh 2K_1)^2
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})\\
&= 1
&&(\because\ \blkref{cosh_sinh_basic_properties}\ (2)\ \text{を}\ x = 2K_1\ \text{で})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(c_2^*)^2 - (s_2^*)^2
&= (\cosh 2K_2^*)^2 - (\sinh 2K_2^*)^2
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})\\
&= 1
&&(\because\ \blkref{cosh_sinh_basic_properties}\ (2)\ \text{を}\ x = 2K_2^*\ \text{で})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_2s_2^*
&= s_2^*c_2
&&(\because\ \mathbb{R}\ \text{の積の可換律})\\
&= c_2^*
&&(\because\ \blkref{duality_c2_star_eq_s2_star_c2})
\end{aligned}`),
      paragraph([
        "第 2 の等式は、主張の左辺から次のとおりである（",
        math(String.raw`\mathbb{C}`),
        " の等式）。",
      ]),
      displayMath(String.raw`\begin{aligned}
&\gamma_1(\theta)^2 + \gamma_2(\theta)\gamma_2(-\theta) \\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 + \gamma_2(\theta)\gamma_2(-\theta)
&&(\because\ \blkref{def_gamma1_gamma2_of_theta})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 + \Bigl(-\bigl((s_2^*)^2(a_0^2 + v^2)\bigr)\Bigr)
&&(\because\ \text{上の}\ \gamma_2(\theta)\gamma_2(-\theta)\ \text{の鎖})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl(a_0^2 + v^2\bigr)
&&(\because\ \blkref{def_complex_difference})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl(a_0^2 + (1 - u^2)\bigr)
&&(\because\ \text{上の}\ u^2 + v^2 = 1_{\mathbb{C}}\ \text{を移項した}\ v^2 = 1 - u^2)\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\Bigl(a_0^2 + \bigl(1 + (-u^2)\bigr)\Bigr)
&&(\because\ \blkref{def_complex_difference})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl(a_0^2 + 1 + (-u^2)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl(a_0^2 + 1 - u^2\bigr)
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl((c_1u - s_1c_2)^2 + 1 - u^2\bigr)
&&(\because\ a_0\ \text{の定義})\\
&\quad= (c_1c_2^*)^2 - 2_{\mathbb{C}}\bigl((c_1c_2^*)(s_1s_2^*u)\bigr) + (s_1s_2^*u)^2 \\
&\qquad\quad - (s_2^*)^2\Bigl((c_1u)^2 - 2_{\mathbb{C}}\bigl((c_1u)(s_1c_2)\bigr) + (s_1c_2)^2 + 1 - u^2\Bigr)
&&(\because\ \text{上の}\ (x - y)^2 = x^2 - 2_{\mathbb{C}}(xy) + y^2\ \text{を 2 箇所へ})\\
&\quad= (c_1c_2^*)(c_1c_2^*) - 2_{\mathbb{C}}\bigl((c_1c_2^*)(s_1s_2^*u)\bigr) + (s_1s_2^*u)(s_1s_2^*u) \\
&\qquad\quad - (s_2^*s_2^*)\Bigl((c_1u)(c_1u) - 2_{\mathbb{C}}\bigl((c_1u)(s_1c_2)\bigr) + (s_1c_2)(s_1c_2) + 1 - uu\Bigr)
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 6 箇所へ})\\
&\quad= (c_1c_1)(c_2^*c_2^*) - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + (s_1s_1)(s_2^*s_2^*)(uu) \\
&\qquad\quad - (s_2^*s_2^*)\bigl((c_1c_1)(uu) - 2_{\mathbb{C}}c_1s_1c_2u + (s_1s_1)(c_2c_2) + 1 - uu\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - (s_2^*)^2\bigl(c_1^2u^2 - 2_{\mathbb{C}}c_1s_1c_2u + s_1^2c_2^2 + 1 - u^2\bigr)
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 11 箇所へ右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad + \Bigl(-\bigl((s_2^*)^2(c_1^2u^2 - 2_{\mathbb{C}}c_1s_1c_2u + s_1^2c_2^2 + 1 - u^2)\bigr)\Bigr)
&&(\because\ \blkref{def_complex_difference})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad + \Bigl(-\Bigl((s_2^*)^2\bigl(c_1^2u^2 + (-(2_{\mathbb{C}}c_1s_1c_2u)) + s_1^2c_2^2 + 1 + (-u^2)\bigr)\Bigr)\Bigr)
&&(\because\ \blkref{def_complex_difference}\ \text{を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl(c_1^2u^2 + (-1_{\mathbb{C}})(2_{\mathbb{C}}c_1s_1c_2u) + s_1^2c_2^2 + 1 + (-1_{\mathbb{C}})u^2\bigr)\Bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 3 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad + \Bigl((-1_{\mathbb{C}})\bigl((s_2^*)^2(c_1^2u^2)\bigr) + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl((-1_{\mathbb{C}})(2_{\mathbb{C}}c_1s_1c_2u)\bigr)\Bigr) \\
&\qquad\qquad + (-1_{\mathbb{C}})\bigl((s_2^*)^2(s_1^2c_2^2)\bigr) + (-1_{\mathbb{C}})\bigl((s_2^*)^2\cdot 1\bigr) + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl((-1_{\mathbb{C}})u^2\bigr)\Bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl((s_2^*)^2(c_1^2u^2)\bigr) + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl((-1_{\mathbb{C}})(2_{\mathbb{C}}c_1s_1c_2u)\bigr)\Bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl((s_2^*)^2(s_1^2c_2^2)\bigr) + (-1_{\mathbb{C}})\bigl((s_2^*)^2\cdot 1\bigr) + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl((-1_{\mathbb{C}})u^2\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl(2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})\bigl((s_2^*)^2\cdot 1\bigr) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl(2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + \bigl((-1)(-1)\bigr)_{\mathbb{C}}\bigl(2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1)(-1)\bigr)_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + 1_{\mathbb{C}}\bigl(2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + 1_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \mathbb{R}\ \text{の四則を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + 2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + \bigl(-(c_1^2(s_2^*)^2u^2)\bigr) + 2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u + \bigl(-(s_1^2c_2^2(s_2^*)^2)\bigr) + \bigl(-(s_2^*)^2\bigr) + (s_2^*)^2u^2
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 3 箇所へ右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u - s_1^2c_2^2(s_2^*)^2 - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{def_complex_difference}\ \text{を 3 箇所へ右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1c_2(s_2^*s_2^*)u - s_1^2(c_2c_2)(s_2^*s_2^*) - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 3 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1(c_2s_2^*)s_2^*u - s_1^2\bigl((c_2s_2^*)(c_2s_2^*)\bigr) - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1(c_2s_2^*)s_2^*u - s_1^2(c_2s_2^*)^2 - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1c_2^*s_2^*u - s_1^2(c_2^*)^2 - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \text{上の}\ c_2s_2^* = c_2^*\ \text{を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u - s_1^2(c_2^*)^2 - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 + \bigl(-(2_{\mathbb{C}}c_1c_2^*s_1s_2^*u)\bigr) + s_1^2(s_2^*)^2u^2 + \bigl(-(c_1^2(s_2^*)^2u^2)\bigr) + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u \\
&\qquad\quad + \bigl(-(s_1^2(c_2^*)^2)\bigr) + \bigl(-(s_2^*)^2\bigr) + (s_2^*)^2u^2
&&(\because\ \blkref{def_complex_difference}\ \text{を 4 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 + (-1_{\mathbb{C}})(2_{\mathbb{C}}c_1c_2^*s_1s_2^*u) + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 4 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 + \bigl((-1_{\mathbb{C}})(2_{\mathbb{C}}c_1c_2^*s_1s_2^*u) + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u\bigr) + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 + \bigl(-(2_{\mathbb{C}}c_1c_2^*s_1s_2^*u) + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u\bigr) + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 + 0_{\mathbb{C}} + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr)
 + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u))\\
&\quad= c_1^2(c_2^*)^2 + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr)
 + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})\\
&\quad= c_1^2(c_2^*)^2 + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2
 + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2
 + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + 1_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 + \bigl((-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + s_1^2\bigl((s_2^*)^2u^2\bigr) + \bigl((-1_{\mathbb{C}})c_1^2\bigr)\bigl((s_2^*)^2u^2\bigr) + 1_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を 3 箇所へ}\ (c_1^2(s_2^*)^2u^2\ \text{の項には 2 回}))\\
&\quad= c_1^2(c_2^*)^2 + \bigl((-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl(s_1^2\bigl((s_2^*)^2u^2\bigr) + \bigl((-1_{\mathbb{C}})c_1^2\bigr)\bigl((s_2^*)^2u^2\bigr) + 1_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl(s_1^2 + (-1_{\mathbb{C}})c_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を右辺から左辺へ}\ ((c_2^*)^2\ \text{の 2 項に 1 回}、(s_2^*)^2u^2\ \text{の 3 項に 2 回}))\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl((-1_{\mathbb{C}})c_1^2 + s_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の可換律})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl((-1_{\mathbb{C}})c_1^2 + 1_{\mathbb{C}}s_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl((-1_{\mathbb{C}})c_1^2 + \bigl((-1)(-1)\bigr)_{\mathbb{C}}s_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \mathbb{R}\ \text{の四則}\ 1 = (-1)(-1))\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl((-1_{\mathbb{C}})c_1^2 + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)s_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl((-1_{\mathbb{C}})c_1^2 + (-1_{\mathbb{C}})\bigl((-1_{\mathbb{C}})s_1^2\bigr) + 1_{\mathbb{C}}\Bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl((-1_{\mathbb{C}})\bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr) + 1_{\mathbb{C}}\Bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を右辺から左辺へ})\\
&\quad= \bigl(c_1^2 + (-s_1^2)\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl((-1_{\mathbb{C}})\bigl(c_1^2 + (-s_1^2)\bigr) + 1_{\mathbb{C}}\Bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ右辺から左辺へ})\\
&\quad= \bigl(c_1^2 - s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl((-1_{\mathbb{C}})\bigl(c_1^2 - s_1^2\bigr) + 1_{\mathbb{C}}\Bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{def_complex_difference}\ \text{を 2 箇所へ右辺から左辺へ})\\
&\quad= 1_{\mathbb{C}}(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1_{\mathbb{C}})1_{\mathbb{C}} + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \text{上の}\ c_1^2 - s_1^2 = 1\ \text{を 2 箇所へ})\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1_{\mathbb{C}}) + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を 2 箇所へ})\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1) + 1\bigr)_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to -1,\ b \to 1))\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + 0_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \mathbb{R}\ \text{の四則}\ (-1) + 1 = 0)\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero})\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})\\
&\quad= (c_2^*)^2 + \bigl(-(s_2^*)^2\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})\\
&\quad= (c_2^*)^2 - (s_2^*)^2
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ})\\
&\quad= 1
&&(\because\ \text{上の}\ (c_2^*)^2 - (s_2^*)^2 = 1)
\end{aligned}`),
      paragraph(["第 1 の等式は、主張の左辺から次のとおりである。"]),
      displayMath(String.raw`\begin{aligned}
\det A(\theta)
&= \det\begin{pmatrix}
   \gamma_1(\theta) & \gamma_2(\theta) \\
   -\gamma_2(-\theta) & \gamma_1(\theta)
   \end{pmatrix}
&&(\because\ \blkref{def_gamma1_gamma2_of_theta})\\
&= \gamma_1(\theta)\gamma_1(\theta) - \gamma_2(\theta)\bigl(-\gamma_2(-\theta)\bigr)
&&(\because\ \blkref{def_det_two_by_two})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(-\bigl(\gamma_2(\theta)(-\gamma_2(-\theta))\bigr)\Bigr)
&&(\because\ \blkref{def_complex_difference})\\
&= \gamma_1(\theta)\gamma_1(\theta) + (-1_{\mathbb{C}})\Bigl(\gamma_2(\theta)\bigl((-1_{\mathbb{C}})\gamma_2(-\theta)\bigr)\Bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl(\gamma_2(\theta)\gamma_2(-\theta)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= \gamma_1(\theta)\gamma_1(\theta) + 1_{\mathbb{C}}\bigl(\gamma_2(\theta)\gamma_2(-\theta)\bigr)
&&(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \gamma_2(\theta)\gamma_2(-\theta)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= \gamma_1(\theta)^2 + \gamma_2(\theta)\gamma_2(-\theta)
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を右辺から左辺へ})\\
&= 1
&&(\because\ \text{上の第 2 の等式の鎖})
\end{aligned}`),
      paragraph([
        "第 3 の等式。",
        ref("eigenvector_of_A_theta_tilde"),
        " より ",
        math(String.raw`\lambda_{\pm,\mu} = \gamma_1(\theta) \pm r \in \mathbb{R}`),
        "、",
        ref("relation_of_gamma_2_theta_tilde"),
        " (2) より ",
        math(String.raw`\gamma_2(\theta)\gamma_2(-\theta) = (-r^2)_{\mathbb{C}}`),
        " である。まず ",
        math(String.raw`\mathbb{C}`),
        " の中で",
      ]),
      displayMath(String.raw`\begin{aligned}
(\lambda_{+,\mu}\lambda_{-,\mu})_{\mathbb{C}}
&= (\lambda_{+,\mu})_{\mathbb{C}}\,(\lambda_{-,\mu})_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ})\\
&= \bigl(\gamma_1(\theta) + r\bigr)_{\mathbb{C}}\,\bigl(\gamma_1(\theta) - r\bigr)_{\mathbb{C}}
&&(\because\ \blkref{eigenvector_of_A_theta_tilde})\\
&= \bigl(\gamma_1(\theta)_{\mathbb{C}} + r_{\mathbb{C}}\bigr)\bigl(\gamma_1(\theta) - r\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to \gamma_1(\theta),\ b \to r)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(\gamma_1(\theta) + r\bigr)\bigl(\gamma_1(\theta) - r\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_difference}\ (y \to \gamma_1(\theta),\ z \to r)\ \text{を右辺から左辺へ。この行から}\ \gamma_1(\theta)\ \text{の像の記号を省き、}\ r\ \text{の像の記号は書き戻す行の直前まで省く}\bigr)\\
&= \bigl(\gamma_1(\theta) + r\bigr)\bigl(\gamma_1(\theta) + (-r)\bigr)
&&(\because\ \blkref{def_complex_difference})\\
&= \bigl(\gamma_1(\theta) + r\bigr)\gamma_1(\theta) + \bigl(\gamma_1(\theta) + r\bigr)(-r)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律（外側の積へ）})\\
&= \bigl(\gamma_1(\theta)\gamma_1(\theta) + r\gamma_1(\theta)\bigr) + \bigl(\gamma_1(\theta)(-r) + r(-r)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を 2 箇所へ（内側の積へ）})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(r\gamma_1(\theta) + \bigl(\gamma_1(\theta)(-r) + r(-r)\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(\bigl(r\gamma_1(\theta) + \gamma_1(\theta)(-r)\bigr) + r(-r)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(\bigl(r\gamma_1(\theta) + \gamma_1(\theta)\bigl((-1_{\mathbb{C}})r\bigr)\bigr) + r\bigl((-1_{\mathbb{C}})r\bigr)\Bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(\bigl(r\gamma_1(\theta) + (-1_{\mathbb{C}})\bigl(r\gamma_1(\theta)\bigr)\bigr) + (-1_{\mathbb{C}})(rr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(\Bigl(r\gamma_1(\theta) + \bigl(-\bigl(r\gamma_1(\theta)\bigr)\bigr)\Bigr) + \bigl(-(rr)\bigr)\Bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ右辺から左辺へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl(0_{\mathbb{C}} + (-(rr))\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法逆元})\\
&= \bigl(\gamma_1(\theta)\gamma_1(\theta) + 0_{\mathbb{C}}\bigr) + \bigl(-(rr)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl(-(rr)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(-\bigl((rr)_{\mathbb{C}}\bigr)\Bigr)
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{。この行から}\ r\ \text{の像の記号を書き戻す})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \Bigl(-\bigl((r^2)_{\mathbb{C}}\bigr)\Bigr)
&&(\because\ \blkref{square_of_real_number_is_product}\ \text{を右辺から左辺へ})\\
&= \gamma_1(\theta)\gamma_1(\theta) + (-1_{\mathbb{C}})(r^2)_{\mathbb{C}}
&&(\because\ \blkref{multiply_by_minus_one})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl((-1)r^2\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{（}-1_{\mathbb{C}}\ \text{は略記}\ (-1)_{\mathbb{C}}\text{）})\\
&= \gamma_1(\theta)\gamma_1(\theta) + \bigl(-r^2\bigr)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{の四則}\ (-1)x = -x)\\
&= \gamma_1(\theta)^2 + \bigl(-r^2\bigr)_{\mathbb{C}}
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を右辺から左辺へ})\\
&= \gamma_1(\theta)^2 + \gamma_2(\theta)\gamma_2(-\theta)
&&(\because\ \blkref{relation_of_gamma_2_theta_tilde}\ (2)\ \text{を右辺から左辺へ})\\
&= 1_{\mathbb{C}}
&&(\because\ \text{上の第 2 の等式の鎖})
\end{aligned}`),
      paragraph(["であり、これを実数の対として読むと"]),
      displayMath(String.raw`\begin{aligned}
(\lambda_{+,\mu}\lambda_{-,\mu},\ 0)
&= (\lambda_{+,\mu}\lambda_{-,\mu})_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= 1_{\mathbb{C}}
&&(\because\ \text{直前の鎖})\\
&= (1,\ 0)
&&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`),
      paragraph([
        "となる。",
        ref("definition_of_cc"),
        " の台集合 ",
        math(String.raw`\mathbb{R}^2`),
        " の元は成分がすべて等しいときに限り等しいので、第 1 成分を比べて ",
        math(String.raw`\lambda_{+,\mu}\lambda_{-,\mu} = 1`),
        "（",
        math(String.raw`\mathbb{R}`),
        " の等式）を得る。",
      ]),
    ],
  },

  {
    id: "note_eigenvalue_exclusivity_unused_by_chapter_goals",
    targets: ["eigenvector_of_A_theta_tilde"],
    title: { tex: String.raw`A(\tilde\theta_\mu) \text{ の固有値が二つに限ること}` },
    body: [
      NOT_ADOPTED,
      paragraph(["後段が使う固有値の式と固有ベクトルは本文に残す。固有値がこの二つに限ることと相異なることは後段の根拠として引かれない。"]),
      paragraph([math(String.raw`K_1,K_2\in\mathbb{R}_{>0}`), "、", math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq2}`), "、", math(String.raw`\mu\in\check{\mathcal M}`), " について、", math(String.raw`\lambda_{\pm,\mu}:=\gamma_1(\tilde\theta_\mu)\pm|\gamma_2(\tilde\theta_\mu)|`), " とおく。"]),
      paragraph([math(String.raw`\lambda\in\mathbb C`), " が ", math(String.raw`A(\tilde\theta_\mu)`), " の固有値であるのは ", math(String.raw`\lambda=\lambda_{+,\mu}`), " または ", math(String.raw`\lambda=\lambda_{-,\mu}`), " のときに限る。また ", math(String.raw`\lambda_{+,\mu}\ne\lambda_{-,\mu}`), " が成り立つ。"]),
      paragraph([
        "以下 ",
        math(String.raw`\theta := \tilde\theta_\mu`),
        "、",
        math(String.raw`g_1 := \gamma_1(\theta) \in \mathbb{R}`),
        "、",
        math(String.raw`a := \gamma_2(\theta) \in \mathbb{C}`),
        "、",
        math(String.raw`b := \gamma_2(-\theta) \in \mathbb{C}`),
        "、",
        math(String.raw`r := |a| \in \mathbb{R}_{>0}`),
        " と略記する（",
        ref("gamma_2_theta_tilde_nonzero"),
        " より ",
        math(String.raw`a \neq 0`),
        " なので ",
        math(String.raw`r > 0`),
        "）。",
        ref("relation_of_gamma_2_theta_tilde"),
        " より ",
        math(String.raw`b = -\bar a`),
        "、",
        math(String.raw`ab = (-r^2)_{\mathbb{C}}`),
        "、",
        math(String.raw`\sqrt{-ab} = r`),
        "、",
        math(String.raw`\sqrt{ab} = ir`),
        " である。",
        math(String.raw`\mathbb{C}`),
        " の式の中に現れる実数 ",
        math(String.raw`g_1, r`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`(g_1)_{\mathbb{C}}, r_{\mathbb{C}} \in \mathbb{C}`),
        " として読み、",
        ref("def_gamma1_gamma2_of_theta"),
        " の読みと同じく像の記号を省く。",
        "ただし ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " の括弧の中の式は ",
        math(String.raw`\mathbb{R}`),
        " の式として読む（例えば ",
        math(String.raw`(-r^2)_{\mathbb{C}}`),
        " は実数 ",
        math(String.raw`-r^2`),
        " の像である）。",
      ]),
      paragraph([
        "Step 1（固有値がこの 2 つに限ること）。",
        ref("def_gamma1_gamma2_of_theta"),
        " より ",
        math(String.raw`A(\theta) = \begin{pmatrix} g_1 & a \\ -b & g_1\end{pmatrix}`),
        " である。",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        "（",
        ref("def_identity_matrix"),
        "）とおき、",
        math(String.raw`\lambda \in \mathbb{C}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\lambda \text{ は } A(\theta) \text{ の固有値} \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ A(\theta)v = \lambda v
   &&\bigl(\because \blkref{def_eigenvalue}\bigr) \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ A(\theta)v - \lambda v = 0
   &&\bigl(\because \blkref{matrix_difference_zero_iff_equal}\text{ を } 2 \text{ 行 } 1 \text{ 列の行列 } A(\theta)v,\ \lambda v \text{ に適用}\bigr) \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ A(\theta)v - \lambda (Iv) = 0
   &&\bigl(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ を } 2 \text{ 行 } 1 \text{ 列の行列 } v \text{ に適用}\bigr) \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ A(\theta)v - (\lambda I)v = 0
   &&\bigl(\because \blkref{scalar_multiple_factors_out_of_left_factor}\text{ を } a := \lambda,\ A := I,\ B := v \text{ に適用し、右辺から左辺へ}\bigr) \\
&\iff \exists\, v \in \mathbb{C}^2,\ v \neq 0 \ \text{かつ}\ \left(A(\theta) - \lambda I\right)v = 0
   &&\bigl(\because \blkref{matrix_difference_mul_vector}\bigr) \\
&\iff \det\left(A(\theta) - \lambda I\right) = 0
   &&\bigl(\because \text{〔nonzero\_kernel\_iff\_det\_zero\_two\_by\_two〕}\text{ を } B := A(\theta) - \lambda I \text{ に適用}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "準備として、",
        math(String.raw`\lambda, x, y \in \mathbb{C}`),
        " についての因数分解の恒等式を確かめる。差は ",
        ref("def_complex_difference"),
        " の差、",
        math(String.raw`-z`),
        " は ",
        ref("multiply_by_minus_one"),
        " の符号反転（",
        math(String.raw`-1_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r = -1`),
        "）、",
        math(String.raw`z^2`),
        " は ",
        ref("square_of_complex_number_is_product"),
        " の二乗、",
        math(String.raw`2_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r = 2`),
        "、",
        math(String.raw`0_{\mathbb{C}}`),
        " は ",
        ref("complex_numbers_form_a_field"),
        " の加法の単位元である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\lambda - (x+y))(\lambda - (x-y))
&= \left(\lambda + \left(-\left(x+y\right)\right)\right)\left(\lambda + \left(-\left(x-y\right)\right)\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to \lambda,\ w \to x+y\text{ と } z \to \lambda,\ w \to x-y\text{ の 2 か所へ})) \\
&= \lambda\left(\lambda + \left(-\left(x-y\right)\right)\right) + \left(-\left(x+y\right)\right)\left(\lambda + \left(-\left(x-y\right)\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の右からの分配律}) \\
&= \left(\lambda\lambda + \lambda\left(-\left(x-y\right)\right)\right) + \left(\left(-\left(x+y\right)\right)\lambda + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の左からの分配律を 2 か所へ}) \\
&= \left(\left(\lambda\lambda + \lambda\left(-\left(x-y\right)\right)\right) + \left(-\left(x+y\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の結合律を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(\lambda\left(-\left(x-y\right)\right) + \left(-\left(x+y\right)\right)\lambda\right)\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の結合律}) \\
&= \left(\lambda\lambda + \left(\left(-\left(x-y\right)\right)\lambda + \left(-\left(x+y\right)\right)\lambda\right)\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= \left(\lambda\lambda + \left(\left(-\left(x-y\right)\right) + \left(-\left(x+y\right)\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の右からの分配律を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(\left(-1_{\mathbb{C}}\right)\left(x-y\right) + \left(-1_{\mathbb{C}}\right)\left(x+y\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{multiply_by_minus_one}\ (z \to x-y\text{ と } z \to x+y\text{ の 2 か所へ})) \\
&= \left(\lambda\lambda + \left(\left(-1_{\mathbb{C}}\right)\left(\left(x-y\right) + \left(x+y\right)\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の左からの分配律を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(-\left(\left(x-y\right) + \left(x+y\right)\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{multiply_by_minus_one}\ (z \to (x-y)+(x+y))\text{ を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(-\left(\left(x+y\right) + \left(x-y\right)\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の可換律}) \\
&= \left(\lambda\lambda + \left(-\left(2_{\mathbb{C}}x\right)\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{sum_plus_difference_is_twice_first_in_cc}\ (a \to x,\ b \to y)) \\
&= \left(\lambda\lambda + \left(-\left(\left(2_{\mathbb{C}}x\right)\lambda\right)\right)\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to 2_{\mathbb{C}}x,\ w \to \lambda)) \\
&= \left(\lambda\lambda - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to \lambda\lambda,\ w \to (2_{\mathbb{C}}x)\lambda)\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(-\left(x+y\right)\right)\left(-\left(x-y\right)\right)
   \quad (\because \blkref{square_of_complex_number_is_product}\ (z \to \lambda)\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(-\left(\left(x+y\right)\left(-\left(x-y\right)\right)\right)\right)
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to x+y,\ w \to -(x-y))) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(-\left(-\left(\left(x+y\right)\left(x-y\right)\right)\right)\right)
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to x+y,\ w \to x-y)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(x+y\right)\left(x-y\right)
   \quad (\because \blkref{double_negation_in_cc}\ (z \to (x+y)(x-y))) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(x\left(x-y\right) + y\left(x-y\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の右からの分配律}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(x\left(x+\left(-y\right)\right) + y\left(x+\left(-y\right)\right)\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to x,\ w \to y)\text{ を 2 か所へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(xx + x\left(-y\right)\right) + \left(yx + y\left(-y\right)\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の左からの分配律を 2 か所へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(xx + \left(-\left(xy\right)\right)\right) + \left(yx + \left(-\left(yy\right)\right)\right)\right)
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to x,\ w \to y\text{ と } z \to y,\ w \to y\text{ の 2 か所へ})) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(xx + \left(-\left(xy\right)\right)\right) + yx\right) + \left(-\left(yy\right)\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の結合律を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(xx - xy\right) + yx\right) - yy\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to xx,\ w \to xy\text{ と } z \to (xx - xy) + yx,\ w \to yy\text{ の 2 か所へ})\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(x^2 - xy\right) + yx\right) - y^2\right)
   \quad (\because \blkref{square_of_complex_number_is_product}\ (z \to x\text{ と } z \to y\text{ の 2 か所へ})\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(x^2 - xy\right) + xy\right) - y^2\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(\left(x^2 + \left(-\left(xy\right)\right)\right) + xy\right) - y^2\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to x^2,\ w \to xy)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(x^2 + \left(\left(-\left(xy\right)\right) + xy\right)\right) - y^2\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の結合律}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(\left(x^2 + 0_{\mathbb{C}}\right) - y^2\right)
   \quad (\because \blkref{negation_plus_self_is_zero_in_cc}\ (\text{主張の } x \to xy)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}x\right)\lambda\right) + \left(x^2 - y^2\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の単位元})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`1_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r = 1`),
        "（",
        ref("complex_numbers_form_a_field"),
        " の積の単位元）である。そこで",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\det\left(A(\theta) - \lambda I\right)
&= \det\begin{pmatrix}
     A(\theta)_{11} - (\lambda I)_{11} & A(\theta)_{12} - (\lambda I)_{12} \\
     A(\theta)_{21} - (\lambda I)_{21} & A(\theta)_{22} - (\lambda I)_{22}
   \end{pmatrix}
   \quad (\because \blkref{def_matrix_difference}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda I_{11} & A(\theta)_{12} - \lambda I_{12} \\
     A(\theta)_{21} - \lambda I_{21} & A(\theta)_{22} - \lambda I_{22}
   \end{pmatrix}
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda \delta_{11} & A(\theta)_{12} - \lambda \delta_{12} \\
     A(\theta)_{21} - \lambda \delta_{21} & A(\theta)_{22} - \lambda \delta_{22}
   \end{pmatrix}
   \quad (\because \blkref{def_identity_matrix}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda \cdot 1_{\mathbb{C}} & A(\theta)_{12} - \lambda \cdot 0_{\mathbb{C}} \\
     A(\theta)_{21} - \lambda \cdot 0_{\mathbb{C}} & A(\theta)_{22} - \lambda \cdot 1_{\mathbb{C}}
   \end{pmatrix}
   \quad (\because \blkref{def_kronecker_delta}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} - \lambda \cdot 0_{\mathbb{C}} \\
     A(\theta)_{21} - \lambda \cdot 0_{\mathbb{C}} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の乗法の単位元 }\lambda\cdot 1_{\mathbb{C}} = \lambda\text{ を 2 成分へ同時適用}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} - 0_{\mathbb{C}} \\
     A(\theta)_{21} - 0_{\mathbb{C}} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}\ (z \to \lambda)\text{ を 2 成分へ同時適用}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} + \left(-0_{\mathbb{C}}\right) \\
     A(\theta)_{21} + \left(-0_{\mathbb{C}}\right) & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \blkref{def_complex_difference}\ (z \to A(\theta)_{12},\ w \to 0_{\mathbb{C}}\text{ と }z \to A(\theta)_{21},\ w \to 0_{\mathbb{C}}\text{ の 2 成分へ同時適用})) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} + \left(-1_{\mathbb{C}}\right)0_{\mathbb{C}} \\
     A(\theta)_{21} + \left(-1_{\mathbb{C}}\right)0_{\mathbb{C}} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \blkref{multiply_by_minus_one}\ (z \to 0_{\mathbb{C}})\text{ を 2 成分へ同時適用}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} + 0_{\mathbb{C}} \\
     A(\theta)_{21} + 0_{\mathbb{C}} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}\ (z \to -1_{\mathbb{C}})\text{ を 2 成分へ同時適用}) \\
&= \det\begin{pmatrix}
     A(\theta)_{11} - \lambda & A(\theta)_{12} \\
     A(\theta)_{21} & A(\theta)_{22} - \lambda
   \end{pmatrix}
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の単位元 }z + 0_{\mathbb{C}} = z\ (z \to A(\theta)_{12}\text{ と }z \to A(\theta)_{21}\text{ の 2 成分へ同時適用})) \\
&= \det\begin{pmatrix} g_1-\lambda & a \\ -b & g_1-\lambda\end{pmatrix}
   \quad (\because \blkref{def_gamma1_gamma2_of_theta}) \\
&= (g_1-\lambda)(g_1-\lambda) - a\cdot(-b)
   \quad (\because \blkref{def_det_two_by_two}) \\
&= (g_1-\lambda)(g_1-\lambda) + \left(-\left(a(-b)\right)\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to (g_1-\lambda)(g_1-\lambda),\ w \to a(-b))) \\
&= (g_1-\lambda)(g_1-\lambda) + \left(-\left(-\left(ab\right)\right)\right)
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to a,\ w \to b)) \\
&= (g_1-\lambda)(g_1-\lambda) + ab
   \quad (\because \blkref{double_negation_in_cc}\ (z \to ab)) \\
&= \left(g_1+(-\lambda)\right)\left(g_1+(-\lambda)\right) + ab
   \quad (\because \blkref{def_complex_difference}\ (z \to g_1,\ w \to \lambda)\text{ を 2 か所へ}) \\
&= \left(g_1\left(g_1+(-\lambda)\right) + (-\lambda)\left(g_1+(-\lambda)\right)\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の右からの分配律}) \\
&= \left(\left(g_1g_1 + g_1(-\lambda)\right) + \left((-\lambda)g_1 + (-\lambda)(-\lambda)\right)\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の左からの分配律を 2 か所へ}) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left((-\lambda)g_1 + (-\lambda)(-\lambda)\right)\right) + ab
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to g_1,\ w \to \lambda)) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(\left(-\left(\lambda g_1\right)\right) + \left(-\left(\lambda(-\lambda)\right)\right)\right)\right) + ab
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to \lambda,\ w \to g_1\text{ と } z \to \lambda,\ w \to -\lambda\text{ の 2 か所へ})) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(\left(-\left(\lambda g_1\right)\right) + \left(-\left(-\left(\lambda\lambda\right)\right)\right)\right)\right) + ab
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to \lambda,\ w \to \lambda)) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(\left(-\left(\lambda g_1\right)\right) + \lambda\lambda\right)\right) + ab
   \quad (\because \blkref{double_negation_in_cc}\ (z \to \lambda\lambda)) \\
&= \left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(\left(-\left(g_1\lambda\right)\right) + \lambda\lambda\right)\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\ (\lambda g_1 = g_1\lambda)) \\
&= \left(\left(\left(g_1g_1 + \left(-\left(g_1\lambda\right)\right)\right) + \left(-\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の結合律を右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(\left(-\left(g_1\lambda\right)\right) + \left(-\left(g_1\lambda\right)\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の結合律}) \\
&= \left(\left(g_1g_1 + \left(\left(-1_{\mathbb{C}}\right)\left(g_1\lambda\right) + \left(-1_{\mathbb{C}}\right)\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \blkref{multiply_by_minus_one}\ (z \to g_1\lambda)\text{ を 2 か所へ}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(g_1\lambda + g_1\lambda\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の左からの分配律を右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(1_{\mathbb{C}}\left(g_1\lambda\right) + 1_{\mathbb{C}}\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の単位元を 2 か所へ右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(\left(1_{\mathbb{C}} + 1_{\mathbb{C}}\right)\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の右からの分配律を右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(2_{\mathbb{C}}\left(g_1\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \blkref{one_plus_one_is_two_in_cc}) \\
&= \left(\left(g_1g_1 + \left(-1_{\mathbb{C}}\right)\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}) \\
&= \left(\left(g_1g_1 + \left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right)\right) + \lambda\lambda\right) + ab
   \quad (\because \blkref{multiply_by_minus_one}\ (z \to (2_{\mathbb{C}}g_1)\lambda)\text{ を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(g_1g_1 + \left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right)\right)\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の可換律}) \\
&= \left(\lambda\lambda + \left(\left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right) + g_1g_1\right)\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の可換律}) \\
&= \left(\left(\lambda\lambda + \left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right)\right) + g_1g_1\right) + ab
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の結合律を右辺から左辺へ}) \\
&= \left(\lambda\lambda + \left(-\left(\left(2_{\mathbb{C}}g_1\right)\lambda\right)\right)\right) + \left(g_1g_1 + ab\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の結合律}) \\
&= \left(\lambda\lambda - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1g_1 + ab\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to \lambda\lambda,\ w \to (2_{\mathbb{C}}g_1)\lambda)\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + ab\right)
   \quad (\because \blkref{square_of_complex_number_is_product}\ (z \to \lambda\text{ と } z \to g_1\text{ の 2 か所へ})\text{ を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left(-r^2\right)_{\mathbb{C}}\right)
   \quad (\because \blkref{relation_of_gamma_2_theta_tilde}\ (2)\ (ab = (-|a|^2)_{\mathbb{C}},\ r = |a|)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left((-1)\,r^2\right)_{\mathbb{C}}\right)
   \quad (\because \mathbb{R}\ \text{で}\ (-1)x = -x\ \text{（}\mathbb{R}\ \text{は体 }\blkref{set_and_algebra_notation}\text{）}\text{の}\ x \to r^2\ \text{を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + (-1)_{\mathbb{C}}\left(r^2\right)_{\mathbb{C}}\right)
   \quad (\because \blkref{real_inclusion_preserves_product}\ (a \to -1,\ b \to r^2)\ \text{を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left(-1_{\mathbb{C}}\right)\left(r^2\right)_{\mathbb{C}}\right)
   \quad (\because \blkref{inclusion_rr_to_cc}\ \text{の}\ -1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1) = (-1)_{\mathbb{C}}\ \text{を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left(-1_{\mathbb{C}}\right)\left(r_{\mathbb{C}}\right)^2\right)
   \quad (\because \blkref{real_inclusion_preserves_power}\ (r \to r,\ m \to 2)) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 + \left(-\left(r_{\mathbb{C}}\right)^2\right)\right)
   \quad (\because \blkref{multiply_by_minus_one}\ (z \to (r_{\mathbb{C}})^2)\ \text{を右辺から左辺へ}) \\
&= \left(\lambda^2 - \left(2_{\mathbb{C}}g_1\right)\lambda\right) + \left(g_1^2 - \left(r_{\mathbb{C}}\right)^2\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to g_1^2,\ w \to (r_{\mathbb{C}})^2)\ \text{を右辺から左辺へ}) \\
&= (\lambda - (g_1+r))(\lambda - (g_1-r))
   \quad (\because \text{準備の因数分解の恒等式}\ (x \to (g_1)_{\mathbb{C}},\ y \to r_{\mathbb{C}})\text{ を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\mathbb{C}`),
        " は体（",
        ref("complex_numbers_form_a_field"),
        "）ゆえ零因子を持たないから、この積が ",
        math(String.raw`0`),
        " になるのは ",
        math(String.raw`\lambda = g_1 \pm r`),
        " のときに限る。",
        ref("relation_of_gamma_2_theta_tilde"),
        " (4) の ",
        math(String.raw`\sqrt{-ab} = r`),
        " より、これは statement の ",
        math(String.raw`\lambda_{\pm,\mu}`),
        " に一致する。",
        math(String.raw`r > 0`),
        " なので ",
        math(String.raw`\lambda_{+,\mu} - \lambda_{-,\mu} = 2r \neq 0`),
        "。",
      ]),
    ],
  },
  {
    id: "note_row_limit_and_max_eigenvalue_claim_sandwich_and_limit_in_N_row_unused_by_chapter_goals",
    targets: ["partition_function_sandwich", "limit_of_log_Z_in_N_row"],
    title: {
      tex: String.raw`c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \leq Z \leq 2^{M_{\mathrm{col}}}c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \text{ と } \lim_{N_{\mathrm{row}}\to\infty}\frac{1}{M_{\mathrm{col}}N_{\mathrm{row}}}\log Z = \frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})`,
    },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/thermodynamic_limit_row_limit_and_max_eigenvalue.ts の主張ブロック row_limit_and_max_eigenvalue_claim_sandwich_and_limit_in_N_row。labels: partition_function_sandwich_and_limit_in_N_row。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "（",
        ref("def_partition_function_2d_ising"),
        " の定義域が ",
        math(String.raw`\mathbb{R}_{>0}\times\mathbb{R}_{>0}`),
        " であるため）、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`d := 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        "（",
        ref("def_power_of_integer"),
        " の冪。",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より ",
        math(String.raw`\mathbb{Z}_{\geq 1}`),
        " の元）とする。",
        ref("def_symmetrized_transfer_matrix"),
        " の ",
        math(String.raw`W = V_1^{1/2}\,V_2\,V_1^{1/2} \in \mathrm{Mat}(d,\mathbb{C})`),
        "（成分はすべて実数。",
        ref("W_is_real_symmetric_positive_definite"),
        "。成分が ",
        math(String.raw`\mathbb{R}`),
        " に住むのは、",
        ref("def_exp"),
        " の行列の指数関数の値であるため。指数評価による脱出）、その成分を実数として並べた ",
        ref("def_W_real"),
        " の ",
        math(String.raw`W_{\mathbb{R}} \in \mathrm{Mat}(d,\mathbb{R})`),
        "、",
        ref("def_rayleigh_sup"),
        " の",
      ]),
      displayMath(
        String.raw`c(M_{\mathrm{col}}) = \sup\left\{\, x^\top W_{\mathbb{R}} x \ \middle|\ x \in \mathbb{R}^{d},\ \|x\| = 1 \,\right\} \in \mathbb{R}_{>0}`,
      ),
      paragraph([
        "（",
        math(String.raw`\mathbb{R}`),
        " に住むのは、上限の存在を ",
        math(String.raw`\mathbb{R}`),
        " の完備性から得るため。完備性による脱出）について、",
        ref("def_partition_function_2d_ising"),
        " の ",
        math(String.raw`Z(K_1,K_2) \in \mathbb{R}_{>0}`),
        "（行数 ",
        math(String.raw`N_{\mathrm{row}}`),
        " に依る。",
        math(String.raw`\mathbb{R}`),
        " に住むのは、実数の指数関数の値の有限和であるため。指数評価による脱出）は次を満たす。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \ \leq\ Z(K_1,K_2)\ \leq\ 2^{M_{\mathrm{col}}}\,c(M_{\mathrm{col}})^{N_{\mathrm{row}}} \qquad (N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1})`),
          "（不等号は ",
          math(String.raw`\mathbb{R}`),
          " の順序。",
          math(String.raw`2^{M_{\mathrm{col}}}`),
          " は ",
          math(String.raw`2_{\mathbb{R}} := 1_{\mathbb{R}} +_{\mathbb{R}} 1_{\mathbb{R}}`),
          " の ",
          ref("def_power_of_real_number"),
          " の冪 ",
          math(String.raw`2_{\mathbb{R}}^{\,M_{\mathrm{col}}} \in \mathbb{R}`),
          " の略記で、",
          math(String.raw`\mathbb{Z}`),
          " の元 ",
          math(String.raw`d`),
          " とは別の元である）",
        ],
        [
          math(String.raw`\text{(2)}\quad \lim_{N_{\mathrm{row}} \to \infty}\frac{1}{M_{\mathrm{col}}\,N_{\mathrm{row}}}\log Z(K_1,K_2) = \frac{1}{M_{\mathrm{col}}}\log c(M_{\mathrm{col}})`),
          "（",
          math(String.raw`\log`),
          " は正の実数上の実対数で、値は ",
          math(String.raw`\mathbb{R}`),
          " に住む。実対数と極限による脱出。左辺の分母の ",
          math(String.raw`M_{\mathrm{col}}\,N_{\mathrm{row}}`),
          " は ",
          ref("inclusion_zz_to_rr"),
          " の ",
          math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\,\iota_{\mathbb{Z}\to\mathbb{R}}(N_{\mathrm{row}}) \in \mathbb{R}`),
          " の、右辺の ",
          math(String.raw`M_{\mathrm{col}}`),
          " は ",
          math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}) \in \mathbb{R}`),
          " の略記で、",
          ref("limit_of_log_Z_in_N_row"),
          " と同じ）",
        ],
      ]),
      paragraph(["証明"]),
      paragraph([
        "(1) ",
        ref("partition_function_sandwich"),
        " そのものである。",
      ]),
      paragraph([
        "(2) ",
        ref("limit_of_log_Z_in_N_row"),
        " そのものである（その証明は (1) の挟み撃ちから始まる）。",
      ]),
    ],
  },
  {
    id: "note_closing_005_definition_open_chain_spin_energy_integrality_unused_by_chapter_goals",
    targets: ["def_open_chain_spin_energy", "inclusion_zz_to_rr"],
    title: { text: "1 次元開鎖のエネルギーは整数の像である" },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと本文の定義 closing_005_definition_open_chain_spin_energy（labels: def_open_chain_spin_energy）の式に書いていた「E(s) ∈ ℤ」。E(s) は s(m) ∈ {-1,1} ⊂ ℝ の ℝ の積の有限和なので ℝ の元であり、「∈ ℤ」は ℤ と ℝ の元を写像なしに同一視していた。本文の定義を「∈ ℝ」に直し、整数であることを ι_{ℤ→ℝ} の像として述べ直してここに置く。）"]),
      paragraph(["主張"]),
      paragraph([
        ref("def_open_chain_spin_energy"),
        " の記号（",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mathfrak{M}`),
        "、",
        math(String.raw`E`),
        "）と ",
        ref("inclusion_zz_to_rr"),
        " の ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}`),
        " を用いる。各 ",
        math(String.raw`s\in\mathfrak{M}`),
        " について、",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(n) = E(s)`),
        " となる ",
        math(String.raw`n\in\mathbb{Z}`),
        " がある。",
      ]),
      paragraph(["証明"]),
      paragraph([
        "各 ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " について、",
        math(String.raw`s(m)=1`),
        " なら ",
        math(String.raw`z_m := 1_{\mathbb{Z}}`),
        "、",
        math(String.raw`s(m)=-1`),
        " なら ",
        math(String.raw`z_m := -1_{\mathbb{Z}}`),
        " と置く。",
        ref("inclusion_zz_to_rr_of_one"),
        " と ",
        ref("inclusion_zz_to_rr"),
        " の ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(-n) := -\iota_{\mathbb{Z}\to\mathbb{R}}(n)`),
        " より ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(z_m) = s(m)`),
        " である。",
        math(String.raw`n := \sum_{m=1}^{M_{\mathrm{col}}-1} z_m z_{m+1} \in \mathbb{Z}`),
        " と置くと",
      ]),
      displayMath(String.raw`\begin{aligned}
E(s)
&= \sum_{m=1}^{M_{\mathrm{col}}-1}s(m)\,s(m+1)
&&\bigl(\because\ \blkref{def_open_chain_spin_energy}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\iota_{\mathbb{Z}\to\mathbb{R}}(z_m)\,\iota_{\mathbb{Z}\to\mathbb{R}}(z_{m+1})
&&\bigl(\because\ \iota_{\mathbb{Z}\to\mathbb{R}}(z_m) = s(m)\ \text{を各項へ}\bigr)\\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\iota_{\mathbb{Z}\to\mathbb{R}}(z_m z_{m+1})
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_product}\ \text{を各項へ}\bigr)\\
&= \iota_{\mathbb{Z}\to\mathbb{R}}(n)
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum}\ \text{を項の数についての帰納法で}\bigr)
\end{aligned}`),
      paragraph(["である。"]),
    ],
  },
  {
    id: "note_eigenvector_of_max_eigenvalue_trace_positive_implies_even_eigenvector_unused_by_chapter_goals",
    targets: ["max_eigenvector_in_even_sector"],
    title: { tex: String.raw`\mathrm{tr}(\varepsilon V^{(+)})>0\text{ から }\mathrm{im}\,\check Q_{(1,\dots,1)}\subseteq\mathcal F^{(+)}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと eigenvalue_problem_eigenvector_of_max_eigenvalue.ts の主張 max_eigenvector_in_even_sector_via_trace_of_epsilon_V_plus。以下は本文にあった主張と証明。）"]),
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("check_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\check{Q}_{(1,\dots,1)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        ref("def_even_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(+)} \subseteq \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " について、次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}
\ \in\ \mathbb{R}_{>0}`),
          "（右辺が ",
          math(String.raw`\mathbb{R}`),
          " に住むのは、",
          ref("def_exp"),
          " の ",
          math(String.raw`\exp`),
          " と ",
          ref("def_cosh_sinh"),
          " の ",
          math(String.raw`\cosh, \sinh`),
          " の値が ",
          ref("real_exp_series_converges"),
          " の級数の極限で定まるため。指数評価による脱出）",
        ],
        [
          math(String.raw`\text{(2)}\quad \mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`),
        ],
      ]),
      paragraph([
        "(1) ",
        ref("trace_of_epsilon_V_plus"),
        " そのものである。",
      ]),
      paragraph([
        "(2) ",
        math(String.raw`\eta_{(1,\dots,1)} \in \{+1,-1\}`),
        " は ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1) の符号（",
        math(String.raw`+1, -1`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`1_{\mathbb{C}}`),
        " と ",
        math(String.raw`-1_{\mathbb{C}}`),
        "。",
        ref("max_eigenvector_in_even_sector"),
        " の証明の準備と同じ読み方）とし、",
        math(String.raw`r := \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}} \in \mathbb{R}`),
        " とおく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
& \mathrm{tr}\!\left(\varepsilon V^{(+)}\right) = r_{\mathbb{C}}\ \text{かつ}\ r \in \mathbb{R}_{>0}
&&(\because\ \text{(1)（}\blkref{trace_of_epsilon_V_plus}\text{）とその等号と } \in \mathbb{R}_{>0} \text{ の読み方}) \\
\Longrightarrow\ & \mathrm{tr}\!\left(\varepsilon V^{(+)}\right) > 0
&&(\because\ \blkref{trace_of_epsilon_V_plus_via_check_eigenvalues}\text{ の } \mathbb{C} \text{ の元の } z > 0 \text{ の定め方}\ (z \to \mathrm{tr}(\varepsilon V^{(+)})\text{、存在する実数として } r \text{ を取る})) \\
\Longrightarrow\ & \eta_{(1,\dots,1)} = +1
&&(\because\ \blkref{trace_of_epsilon_V_plus_via_check_eigenvalues}\ \text{(3) の同値の}\ \Longleftarrow)
\end{aligned}`,
      ),
      paragraph([
        "次に ",
        math(String.raw`\varepsilon\check{Q}_{(1,\dots,1)} = \check{Q}_{(1,\dots,1)}`),
        " を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\check{Q}_{(1,\dots,1)}
&= \eta_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}
&&(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\ \text{(1)}\ (\epsilon \to (1,\dots,1))) \\
&= 1_{\mathbb{C}}\check{Q}_{(1,\dots,1)}
&&(\because\ \text{上の含意の鎖の } \eta_{(1,\dots,1)} = +1) \\
&= \check{Q}_{(1,\dots,1)}
&&(\because\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`y \in \mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        " を取ると、",
        math(String.raw`y = \check{Q}_{(1,\dots,1)}x`),
        " なる ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " が取れる（数ベクトルは ",
        ref("mat_mult"),
        " の ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{(1,\dots,1)}y
&= \check{Q}_{(1,\dots,1)}\left(\check{Q}_{(1,\dots,1)}x\right)
&&(\because\ y = \check{Q}_{(1,\dots,1)}x \text{ の取り方}) \\
&= \left(\check{Q}_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}\right)x
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_{(1,\dots,1)}x
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(1) の}\ \check{Q}_\epsilon^2 = \check{Q}_\epsilon\ (\epsilon \to (1,\dots,1))) \\
&= y
&&(\because\ y = \check{Q}_{(1,\dots,1)}x \text{ の取り方})
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\check{Q}_{(1,\dots,1)}y\right)
&&(\because\ \text{直前の鎖の } \check{Q}_{(1,\dots,1)}y = y) \\
&= \left(\varepsilon\check{Q}_{(1,\dots,1)}\right)y
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_{(1,\dots,1)}y
&&(\because\ \text{上の鎖の } \varepsilon\check{Q}_{(1,\dots,1)} = \check{Q}_{(1,\dots,1)}) \\
&= y
&&(\because\ \text{直前の鎖の } \check{Q}_{(1,\dots,1)}y = y)
\end{aligned}`,
      ),
      paragraph([
        "なので、",
        ref("def_even_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`y \in \mathcal{F}^{(+)}`),
        "。",
        math(String.raw`y`),
        " は ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        " の任意の元なので ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`),
        " である。これは ",
        ref("max_eigenvector_in_even_sector"),
        " (4) と同じ結論である。",
      ]),
    ],
  },
  {
    id: "note_lambda_separation_unused_by_chapter_goals",
    targets: ["lambda_eq_exp_gamma_theta_tilde"],
    title: { tex: String.raw`\lambda_{+,\mu} > 1 > \lambda_{-,\mu} > 0` },
    origin: { path: "structured-latex/content/eigenvalue_problem_diagonalization_and_exponential_form.ts", ordinal: 11 },
    body: [
      NOT_ADOPTED,
      paragraph(["半整数角度の固有値の分離。本文の指数表示の主張にあった後半と証明の Step 3 を移した。"]),
      paragraph([
        math(String.raw`K_1,K_2\in\mathbb R_{>0}`), "、",
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`), "、",
        math(String.raw`\mu\in\check{\mathcal M}`), " とする。",
        math(String.raw`t:=\gamma(\tilde\theta_\mu)>0`), " は ",
        ref("gamma_theta_tilde_mu_positive"), " から従う。",
        ref("lambda_eq_exp_gamma_theta_tilde"), " の指数表示より ",
        math(String.raw`\lambda_{+,\mu}=\exp(t),\;\lambda_{-,\mu}=\exp(-t)`), " である。",
      ]),
      displayMath(String.raw`\lambda_{+,\mu} > 1 > \lambda_{-,\mu} > 0`),
      paragraph([
        "Step 3（分離）。まず ",
        math(String.raw`-t < 0`),
        " を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&0 < t
&&(\because\ \blkref{gamma_theta_tilde_mu_positive})\\
&\Longrightarrow\ 0 + (-t) < t + (-t)
&&(\because\ \mathbb{R}\ \text{の順序は両辺に同じ数を足しても保たれる})\\
&\Longrightarrow\ -t < 0
&&(\because\ \mathbb{R}\ \text{の四則})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\lambda_{+,\mu}
&= \exp(t)
&&(\because\ \blkref{lambda_eq_exp_gamma_theta_tilde})\\
&> \exp(0)
&&(\because\ \blkref{real_exp_strictly_increasing}\ \text{を}\ 0 < t\ \text{に適用})\\
&= 1
&&(\because\ \blkref{scalar_exp_zero}\ (K = \mathbb{R}))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
1
&= \exp(0)
&&(\because\ \blkref{scalar_exp_zero}\ (K = \mathbb{R}))\\
&> \exp(-t)
&&(\because\ \blkref{real_exp_strictly_increasing}\ \text{を}\ -t < 0\ \text{に適用})\\
&= \lambda_{-,\mu}
&&(\because\ \blkref{lambda_eq_exp_gamma_theta_tilde})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\lambda_{-,\mu}
&= \exp(-t)
&&(\because\ \blkref{lambda_eq_exp_gamma_theta_tilde})\\
&> 0
&&(\because\ \blkref{real_exp_positive}\ \text{を}\ x = -t\ \text{に適用})
\end{aligned}`,
      ),
      paragraph([
        "三つを合わせて ",
        math(String.raw`\lambda_{+,\mu} > 1 > \lambda_{-,\mu} > 0`),
        " であり、",
        math(String.raw`\mathbb{R}`),
        " の順序の推移律より ",
        math(String.raw`\lambda_{+,\mu} > \lambda_{-,\mu}`),
        "、すなわち 2 つの固有値は分離している。",
      ]),
    ],
  },
  {
    id: "note_finite_matrix_claim_nonzero_kernel_iff_determinant_zero_two_by_two_unused_by_chapter_goals",
    targets: ["def_det_two_by_two"],
    title: { tex: String.raw`2 \times 2 \text{ 行列が } 0 \text{ でないベクトルを } 0 \text{ へ送ることと行列式が } 0 \text{ であることの同値}` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/000_calculation_formulae_45_46.ts の主張ブロック finite_matrix_claim_nonzero_kernel_iff_determinant_zero_two_by_two。labels: nonzero_kernel_iff_det_zero_two_by_two。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`B \in \mathrm{Mat}(2,\mathbb{C})`),
        " について、",
      ]),
      displayMath(String.raw`\left(\exists\, v \in \mathbb{C}^2,\quad v \neq 0 \ \text{かつ}\ Bv = 0\right)
\iff \det B = 0`),
      paragraph([
        "が成り立つ。",
        math(String.raw`Bv`),
        " は ",
        ref("mat_mult"),
        "、",
        math(String.raw`\det B`),
        " は ",
        ref("def_det_two_by_two"),
        " による。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "（⇒）",
        math(String.raw`v = (v_1, v_2)^{\mathsf T} \in \mathbb{C}^2`),
        " が ",
        math(String.raw`v \neq 0`),
        " かつ ",
        math(String.raw`Bv = 0`),
        " を満たすとする。",
        ref("mat_mult"),
        " より ",
        math(String.raw`(Bv)_1 = B_{11}v_1 + B_{12}v_2`),
        "、",
        math(String.raw`(Bv)_2 = B_{21}v_1 + B_{22}v_2`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\det B \cdot v_1
&= \left(B_{11}B_{22} - B_{12}B_{21}\right)v_1
   &&\bigl(\because \blkref{def_det_two_by_two}\bigr) \\
&= B_{11}B_{22}v_1 - B_{12}B_{21}v_1
   &&\bigl(\because \text{分配律}\bigr) \\
&= B_{22}B_{11}v_1 - B_{12}B_{21}v_1
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= B_{22}B_{11}v_1 - B_{12}B_{21}v_1 + \left(B_{22}B_{12}v_2 - B_{22}B_{12}v_2\right)
   &&\bigl(\because x - x = 0\ (x := B_{22}B_{12}v_2)\bigr) \\
&= B_{22}B_{11}v_1 - B_{12}B_{21}v_1 + \left(B_{22}B_{12}v_2 - B_{12}B_{22}v_2\right)
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= B_{22}B_{11}v_1 + B_{22}B_{12}v_2 - B_{12}B_{21}v_1 - B_{12}B_{22}v_2
   &&\bigl(\because \mathbb{C}\text{ の加法の交換律と結合律}\bigr) \\
&= B_{22}\left(B_{11}v_1 + B_{12}v_2\right) - B_{12}\left(B_{21}v_1 + B_{22}v_2\right)
   &&\bigl(\because \text{分配律}\bigr) \\
&= B_{22}(Bv)_1 - B_{12}(Bv)_2
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{22}\cdot 0 - B_{12}\cdot 0
   &&\bigl(\because Bv = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\det B \cdot v_2
&= \left(B_{11}B_{22} - B_{12}B_{21}\right)v_2
   &&\bigl(\because \blkref{def_det_two_by_two}\bigr) \\
&= B_{11}B_{22}v_2 - B_{12}B_{21}v_2
   &&\bigl(\because \text{分配律}\bigr) \\
&= B_{11}B_{22}v_2 - B_{21}B_{12}v_2
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= B_{11}B_{22}v_2 - B_{21}B_{12}v_2 + \left(B_{11}B_{21}v_1 - B_{11}B_{21}v_1\right)
   &&\bigl(\because x - x = 0\ (x := B_{11}B_{21}v_1)\bigr) \\
&= B_{11}B_{22}v_2 - B_{21}B_{12}v_2 + \left(B_{11}B_{21}v_1 - B_{21}B_{11}v_1\right)
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= B_{11}B_{21}v_1 + B_{11}B_{22}v_2 - B_{21}B_{11}v_1 - B_{21}B_{12}v_2
   &&\bigl(\because \mathbb{C}\text{ の加法の交換律と結合律}\bigr) \\
&= B_{11}\left(B_{21}v_1 + B_{22}v_2\right) - B_{21}\left(B_{11}v_1 + B_{12}v_2\right)
   &&\bigl(\because \text{分配律}\bigr) \\
&= B_{11}(Bv)_2 - B_{21}(Bv)_1
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{11}\cdot 0 - B_{21}\cdot 0
   &&\bigl(\because Bv = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`v \neq 0`),
        " なので、",
        math(String.raw`v_i \neq 0`),
        " となる ",
        math(String.raw`i \in \{1, 2\}`),
        " がある。上の 2 本の鎖のうちその ",
        math(String.raw`i`),
        " の鎖から ",
        math(String.raw`\det B \cdot v_i = 0`),
        " である。",
        math(String.raw`\mathbb{C}`),
        " は体（",
        ref("complex_numbers_form_a_field"),
        "）ゆえ零因子を持たないので、",
        math(String.raw`\det B = 0`),
        " または ",
        math(String.raw`v_i = 0`),
        " であり、後者は ",
        math(String.raw`v_i \neq 0`),
        " に反する。よって ",
        math(String.raw`\det B = 0`),
        " である。",
      ]),
      paragraph([
        "（⇐）",
        math(String.raw`\det B = 0`),
        " とする。",
        math(String.raw`B`),
        " の 1 行目 ",
        math(String.raw`(B_{11}, B_{12})`),
        " と 2 行目 ",
        math(String.raw`(B_{21}, B_{22})`),
        " が零であるかどうかで、次の 3 つの場合に分ける。3 つの場合は互いに重ならず、すべての ",
        math(String.raw`B`),
        " を尽くす。",
      ]),
      paragraph([
        "1 行目が零でない場合（",
        math(String.raw`(B_{11}, B_{12}) \neq (0, 0)`),
        "）。",
        math(String.raw`v := (B_{12},\ -B_{11})^{\mathsf T}`),
        " と置く。",
        math(String.raw`B_{12} \neq 0`),
        " または ",
        math(String.raw`-B_{11} \neq 0`),
        " なので ",
        math(String.raw`v \neq 0`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_1
&= B_{11}B_{12} + B_{12}\left(-B_{11}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{11}B_{12} - B_{12}B_{11}
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr) \\
&= B_{11}B_{12} - B_{11}B_{12}
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= 0
   &&\bigl(\because x - x = 0\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_2
&= B_{21}B_{12} + B_{22}\left(-B_{11}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{21}B_{12} - B_{22}B_{11}
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr) \\
&= B_{12}B_{21} - B_{11}B_{22}
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= -\left(B_{11}B_{22} - B_{12}B_{21}\right)
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr) \\
&= -\det B
   &&\bigl(\because \blkref{def_det_two_by_two}\bigr) \\
&= -0
   &&\bigl(\because \det B = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "1 行目が零で 2 行目が零でない場合（",
        math(String.raw`B_{11} = B_{12} = 0`),
        " かつ ",
        math(String.raw`(B_{21}, B_{22}) \neq (0, 0)`),
        "）。",
        math(String.raw`v := (B_{22},\ -B_{21})^{\mathsf T}`),
        " と置く。",
        math(String.raw`B_{22} \neq 0`),
        " または ",
        math(String.raw`-B_{21} \neq 0`),
        " なので ",
        math(String.raw`v \neq 0`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_1
&= B_{11}B_{22} + B_{12}\left(-B_{21}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= 0\cdot B_{22} + 0\cdot\left(-B_{21}\right)
   &&\bigl(\because B_{11} = B_{12} = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_2
&= B_{21}B_{22} + B_{22}\left(-B_{21}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{21}B_{22} - B_{22}B_{21}
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr) \\
&= B_{21}B_{22} - B_{21}B_{22}
   &&\bigl(\because \mathbb{C}\text{ の乗法の可換律}\bigr) \\
&= 0
   &&\bigl(\because x - x = 0\bigr)
\end{aligned}`,
      ),
      paragraph([
        "1 行目も 2 行目も零の場合（",
        math(String.raw`B_{11} = B_{12} = B_{21} = B_{22} = 0`),
        "）。",
        math(String.raw`v := (1,\ 0)^{\mathsf T}`),
        " と置く。",
        math(String.raw`1 \neq 0`),
        " なので ",
        math(String.raw`v \neq 0`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_1
&= B_{11}\cdot 1 + B_{12}\cdot 0
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= 0\cdot 1 + 0\cdot 0
   &&\bigl(\because B_{11} = B_{12} = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_2
&= B_{21}\cdot 1 + B_{22}\cdot 0
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= 0\cdot 1 + 0\cdot 0
   &&\bigl(\because B_{21} = B_{22} = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{ の四則}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "どの場合も ",
        math(String.raw`v \neq 0`),
        " かつ ",
        math(String.raw`Bv = 0`),
        " となる ",
        math(String.raw`v \in \mathbb{C}^2`),
        " がある。",
      ]),
    ],
  },
  {
    id: "note_evensector_claim_half_integer_phase_periodicity_unused_by_chapter_goals",
    targets: ["def_theta_tilde"],
    title: { tex: String.raw`\tilde\theta_\mu \text{ の添字をずらした位相 } \exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C}) = \exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/eigenvalue_problem_reduction_to_A_theta.ts の主張ブロック evensector_claim_half_integer_phase_periodicity。labels: half_integer_phase_periodicity。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        "、",
        math(String.raw`\mu\in\mathbb Z`),
        "、",
        math(String.raw`j\in\mathbb Z`),
        " とする。",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu\in\mathbb R`),
        " と像の記号 ",
        math(String.raw`a_{\mathbb R}`),
        "（",
        math(String.raw`a\in\mathbb Z`),
        "）、",
        ref("inclusion_rr_to_cc"),
        " の ",
        math(String.raw`r_{\mathbb C}`),
        "（",
        math(String.raw`r\in\mathbb R`),
        "）を用いる。主張の ",
        math(String.raw`-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C},\ -i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}`),
        " は、",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）を掛けた ",
        math(String.raw`(-i)\,(\cdot)_{\mathbb C}`),
        " の意味である（",
        ref("def_half_integer_checkZ"),
        "・",
        ref("def_half_integer_checkY"),
        " の係数と同じ読み）。このとき",
      ]),
      displayMath(String.raw`\exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C}) = \exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})`),
      paragraph([
        "が成り立つ。証明は全実数上の ",
        math(String.raw`\cos,\sin`),
        " の ",
        math(String.raw`2\pi`),
        " 周期性（",
        math(String.raw`x\in\mathbb R`),
        "、",
        math(String.raw`n\in\mathbb Z`),
        " について ",
        math(String.raw`\cos(x+2\pi n_{\mathbb R})=\cos x`),
        "、",
        math(String.raw`\sin(x+2\pi n_{\mathbb R})=\sin x`),
        "）を使う。全実数への拡張は ",
        ref("euler_formula_cos_sin"),
        " の前置きのとおり未整備なので、この主張はその拡張を前提とする。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "添字をずらした角度を求める。",
        ref("def_theta_tilde"),
        " より ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\tilde\theta_{\mu+M_{\mathrm{col}}}
&=\frac{2\pi\left((\mu+M_{\mathrm{col}})_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \tilde\theta\text{ の定義を }\mu+M_{\mathrm{col}}\in\mathbb Z\text{ で。}\blkref{def_theta_tilde}\bigr)\\
&=\frac{2\pi\left((\mu_{\mathbb R}+(M_{\mathrm{col}})_{\mathbb R})-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum}\ (a \to \mu,\ b \to M_{\mathrm{col}})\bigr)\\
&=\frac{2\pi\left(\left((M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R}\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の交換律}\bigr)\\
&=\frac{2\pi\left(\left((M_{\mathrm{col}})_{\mathbb R}+\mu_{\mathbb R}\right)+\left(-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\bigr)\\
&=\frac{2\pi\left((M_{\mathrm{col}})_{\mathbb R}+\left(\mu_{\mathbb R}+\left(-\tfrac12\right)\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の結合律}\bigr)\\
&=\frac{2\pi\left((M_{\mathrm{col}})_{\mathbb R}+\left(\mu_{\mathbb R}-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\text{ を右辺から左辺へ}\bigr)\\
&=\frac{2\pi\left(\left(\mu_{\mathbb R}-\tfrac12\right)+(M_{\mathrm{col}})_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の交換律}\bigr)\\
&=\frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)+2\pi(M_{\mathrm{col}})_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の分配法則}\bigr)\\
&=\frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}+\frac{2\pi(M_{\mathrm{col}})_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}\text{ を分母とする分数の和}\bigr)\\
&=\tilde\theta_\mu+\frac{2\pi(M_{\mathrm{col}})_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \tilde\theta_\mu\text{ の定義。}\blkref{def_theta_tilde}\bigr)\\
&=\tilde\theta_\mu+2\pi
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}\text{ による約分}\bigr)
\end{aligned}`),
      paragraph(["これに ", math(String.raw`j_{\mathbb R}`), " を掛けると"]),
      displayMath(String.raw`\begin{aligned}
j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}}
&=j_{\mathbb R}\left(\tilde\theta_\mu+2\pi\right)
&&\bigl(\because\ \text{上の鎖}\bigr)\\
&=j_{\mathbb R}\tilde\theta_\mu+j_{\mathbb R}\cdot2\pi
&&\bigl(\because\ \mathbb R\text{ の分配法則}\bigr)\\
&=j_{\mathbb R}\tilde\theta_\mu+2\pi j_{\mathbb R}
&&\bigl(\because\ \mathbb R\text{ の積の交換律}\bigr)
\end{aligned}`),
      paragraph(["となる。これを使って、主張の左辺から"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C})
&=\exp\bigl(-\bigl(i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z\to(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C})\bigr) \\
&=(\cos(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}}))_{\mathbb C}-i(\sin(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}}))_{\mathbb C}
&&\bigl(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\text{ を }\theta=j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}}\text{ で}\bigr) \\
&=(\cos(j_{\mathbb R}\tilde\theta_\mu+2\pi j_{\mathbb R}))_{\mathbb C}-i(\sin(j_{\mathbb R}\tilde\theta_\mu+2\pi j_{\mathbb R}))_{\mathbb C}
&&\bigl(\because\ \text{上の鎖を 2 箇所へ同時代入}\bigr) \\
&=(\cos(j_{\mathbb R}\tilde\theta_\mu))_{\mathbb C}-i(\sin(j_{\mathbb R}\tilde\theta_\mu+2\pi j_{\mathbb R}))_{\mathbb C}
&&\bigl(\because\ j\in\mathbb Z\text{ と }\cos\text{ の }2\pi\text{ 周期性}\ (x\to j_{\mathbb R}\tilde\theta_\mu,\ n\to j)\bigr) \\
&=(\cos(j_{\mathbb R}\tilde\theta_\mu))_{\mathbb C}-i(\sin(j_{\mathbb R}\tilde\theta_\mu))_{\mathbb C}
&&\bigl(\because\ j\in\mathbb Z\text{ と }\sin\text{ の }2\pi\text{ 周期性}\ (x\to j_{\mathbb R}\tilde\theta_\mu,\ n\to j)\bigr) \\
&=\exp\bigl(-\bigl(i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\text{ を }\theta=j_{\mathbb R}\tilde\theta_\mu\text{ で（右辺から左辺へ）}\bigr) \\
&=\exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z\to(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})\text{ を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
  },
  {
    id: "note_evensector_003_claim_half_integer_checkZ_periodicity_unused_by_chapter_goals",
    targets: ["def_half_integer_checkZ"],
    title: { tex: String.raw`\check{Z}_\mu \text{ の添字周期性 } \check{Z}_{\mu+M_{\mathrm{col}}} = \check{Z}_\mu` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/eigenvalue_problem_reduction_to_A_theta.ts の主張ブロック evensector_003_claim_half_integer_checkZ_periodicity。labels: half_integer_checkZ_periodicity。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        "、",
        math(String.raw`\mu\in\mathbb Z`),
        " とする。",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu`),
        " と、",
        ref("def_half_integer_checkZ"),
        " の Fourier 行列について、",
        math(String.raw`\check{Z}_{\mu+M_{\mathrm{col}}} = \check{Z}_\mu`),
        " が成り立つ。この主張は ",
        "〔half_integer_phase_periodicity〕",
        " を通じて、全実数上の ",
        math(String.raw`\cos,\sin`),
        " の ",
        math(String.raw`2\pi`),
        " 周期性（未整備）を前提とする。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        math(String.raw`j\in\{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        " について ",
        math(String.raw`j_{\mathbb Z}\in\mathbb Z`),
        " であり、",
        ref("def_theta_tilde"),
        " の記号で ",
        math(String.raw`(j_{\mathbb Z})_{\mathbb R}=j_{\mathbb R}`),
        " である。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Z}_{\mu+M_{\mathrm{col}}}
&=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C})Z_{j_{\mathbb Z}}
&&\left(\because\ \blkref{def_half_integer_checkZ}\text{ を }\mu+M_{\mathrm{col}}\in\mathbb Z\text{ で}\right)\\
&=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(-i(j_{\mathbb R}\tilde\theta_{\mu})_{\mathbb C})Z_{j_{\mathbb Z}}
&&\left(\because\ \text{〔half\_integer\_phase\_periodicity〕}\text{ を整数 }j_{\mathbb Z}\text{ で全項へ同時適用}\right)\\
&=\check{Z}_{\mu}
&&\left(\because\ \blkref{def_half_integer_checkZ}\text{ を }\mu\text{ で}\right)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
  },
  {
    id: "note_evensector_003_claim_half_integer_checkY_periodicity_unused_by_chapter_goals",
    targets: ["def_half_integer_checkY"],
    title: { tex: String.raw`\check{Y}_\mu \text{ の添字周期性 } \check{Y}_{\mu+M_{\mathrm{col}}} = \check{Y}_\mu` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/eigenvalue_problem_reduction_to_A_theta.ts の主張ブロック evensector_003_claim_half_integer_checkY_periodicity。labels: half_integer_checkY_periodicity。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        "、",
        math(String.raw`\mu\in\mathbb Z`),
        " とする。",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu`),
        " と、",
        ref("def_half_integer_checkY"),
        " の Fourier 行列について、",
        math(String.raw`\check{Y}_{\mu+M_{\mathrm{col}}} = \check{Y}_\mu`),
        " が成り立つ。この主張は ",
        "〔half_integer_phase_periodicity〕",
        " を通じて、全実数上の ",
        math(String.raw`\cos,\sin`),
        " の ",
        math(String.raw`2\pi`),
        " 周期性（未整備）を前提とする。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        math(String.raw`j\in\{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        " について ",
        math(String.raw`j_{\mathbb Z}\in\mathbb Z`),
        " であり、",
        ref("def_theta_tilde"),
        " の記号で ",
        math(String.raw`(j_{\mathbb Z})_{\mathbb R}=j_{\mathbb R}`),
        " である。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Y}_{\mu+M_{\mathrm{col}}}
&=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(-i(j_{\mathbb R}\tilde\theta_{\mu+M_{\mathrm{col}}})_{\mathbb C})Y_{j_{\mathbb Z}}
&&\left(\because\ \blkref{def_half_integer_checkY}\text{ を }\mu+M_{\mathrm{col}}\in\mathbb Z\text{ で}\right)\\
&=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(-i(j_{\mathbb R}\tilde\theta_{\mu})_{\mathbb C})Y_{j_{\mathbb Z}}
&&\left(\because\ \text{〔half\_integer\_phase\_periodicity〕}\text{ を整数 }j_{\mathbb Z}\text{ で全項へ同時適用}\right)\\
&=\check{Y}_{\mu}
&&\left(\because\ \blkref{def_half_integer_checkY}\text{ を }\mu\text{ で}\right)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
  },
  {
    id: "note_evensector_003_definition_half_integer_modes_unused_by_chapter_goals",
    targets: ["def_theta_tilde"],
    title: { tex: String.raw`\tilde\theta_\mu \text{ の共役添字恒等式 } \tilde\theta_{1-\mu} = -\tilde\theta_\mu` },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/eigenvalue_problem_diagonalization_and_exponential_form.ts の主張ブロック evensector_003_definition_half_integer_modes。labels: def_half_integer_modes。主張文と証明を保存する。）"]),
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        "、",
        math(String.raw`\mu\in\mathbb Z`),
        " とする。",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`\tilde\theta_\mu`),
        " について、旧複合主張の番号を保った次の恒等式が成り立つ。",
      ]),
      displayMath(String.raw`\text{(3) 共役添字：}\quad \tilde\theta_{1-\mu} = -\tilde\theta_\mu`),
      paragraph(["証明。"]),
      paragraph([
        "(3) 共役添字について示す。",
        ref("def_theta_tilde"),
        " より ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        " である。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tilde\theta_{1-\mu}
&=\frac{2\pi\left((1-\mu)_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \tilde\theta\text{ の定義を }1-\mu\in\mathbb Z\text{ で。}\blkref{def_theta_tilde}\bigr)\\
&=\frac{2\pi\left((\iota_{\mathbb Z\to\mathbb R}(1)-\mu_{\mathbb R})-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_difference}\ (a \to 1_{\mathbb Z},\ b \to \mu)\text{。}\blkref{def_theta_tilde}\bigr)\\
&=\frac{2\pi\left((1_{\mathbb R}-\mu_{\mathbb R})-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\ \text{の}\ \iota_{\mathbb Z\to\mathbb R}(1_{\mathbb Z}) = 1_{\mathbb R}\bigr)\\
&=\frac{2\pi\left(\left(1_{\mathbb R}+(-\mu_{\mathbb R})\right)-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 1_{\mathbb R},\ z \to \mu_{\mathbb R})\bigr)\\
&=\frac{2\pi\left(\left(1_{\mathbb R}+(-\mu_{\mathbb R})\right)+\left(-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 1_{\mathbb R}+(-\mu_{\mathbb R}),\ z \to \tfrac12)\bigr)\\
&=\frac{2\pi\left(1_{\mathbb R}+\left((-\mu_{\mathbb R})+\left(-\tfrac12\right)\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の結合律}\bigr)\\
&=\frac{2\pi\left(1_{\mathbb R}+\left(\left(-\tfrac12\right)+(-\mu_{\mathbb R})\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の交換律}\bigr)\\
&=\frac{2\pi\left(\left(1_{\mathbb R}+\left(-\tfrac12\right)\right)+(-\mu_{\mathbb R})\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の加法の結合律を右辺から左辺へ}\bigr)\\
&=\frac{2\pi\left(\left(1_{\mathbb R}-\tfrac12\right)+(-\mu_{\mathbb R})\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 1_{\mathbb R},\ z \to \tfrac12)\text{ を右辺から左辺へ}\bigr)\\
&=\frac{2\pi\left((1_{\mathbb R}-\tfrac12)-\mu_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 1_{\mathbb R}-\tfrac12,\ z \to \mu_{\mathbb R})\text{ を右辺から左辺へ}\bigr)\\
&=\frac{2\pi\left(\tfrac12-\mu_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ 1_{\mathbb R}-\tfrac12=\tfrac12\bigr)\\
&=\frac{2\pi\left(-\left(\mu_{\mathbb R}-\tfrac12\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ で }\tfrac12-\mu_{\mathbb R}=-\left(\mu_{\mathbb R}-\tfrac12\right)\bigr)\\
&=-\frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{ の積と }(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}\text{ を分母とする分数から }-1\text{ をくくり出す}\bigr)\\
&=-\tilde\theta_\mu
&&\bigl(\because\ \tilde\theta_\mu\text{ の定義。}\blkref{def_theta_tilde}\bigr)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
  },
  {
    id: "note_evensector_003b_claim_conjugate_index_of_check_Z_Y_part3_unused_by_chapter_goals",
    targets: ["conjugate_index_of_check_Z_Y"],
    title: { tex: String.raw`\check{Z}_{M_{\mathrm{col}}+1-\mu} = \check{Z}_{1-\mu},\ \check{Y}_{M_{\mathrm{col}}+1-\mu} = \check{Y}_{1-\mu}` },
    body: [
      NOT_ADOPTED,
      paragraph([
        "（もと content/eigenvalue_problem_diagonalization_and_exponential_form.ts の主張ブロック evensector_003b_claim_conjugate_index_of_check_Z_Y（labels: conjugate_index_of_check_Z_Y）の statement の (3) と、",
        "それに続けて (3) と〔def_half_integer_modes〕による書き換えを述べた段落、(2) と〔def_half_integer_modes〕の関係を述べた段落、証明の (3) を退避した。",
        "本文の ",
        ref("conjugate_index_of_check_Z_Y"),
        " を引く箇所は (1)(2) だけを使う。）",
      ]),
      paragraph([
        "（もとの (3)）",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " について ",
        math(String.raw`\check{Z}_{M_{\mathrm{col}}+1-\mu} = \check{Z}_{1-\mu},\qquad \check{Y}_{M_{\mathrm{col}}+1-\mu} = \check{Y}_{1-\mu}`),
        "。",
      ]),
      paragraph([
        "とくに (3) により、",
        "〔def_half_integer_modes〕",
        " (3) の共役添字 ",
        math(String.raw`1-\mu`),
        "（これは ",
        math(String.raw`\mu \geq 2`),
        " では ",
        math(String.raw`\check{\mathcal{M}}`),
        " の外に出る）を、つねに ",
        math(String.raw`\check{\mathcal{M}}`),
        " の元である ",
        math(String.raw`M_{\mathrm{col}}+1-\mu`),
        " で置き換えてよい。**以降つねにそうする。**",
      ]),
      paragraph([
        "(2) は ",
        "〔def_half_integer_modes〕",
        " (3) の ",
        math(String.raw`\tilde\theta_{1-\mu} = -\tilde\theta_\mu`),
        " が果たしていた役割を、",
        math(String.raw`\check{\mathcal{M}}`),
        " の内側で果たす（位相としては ",
        math(String.raw`\tilde\theta_{M_{\mathrm{col}}+1-\mu}`),
        " は ",
        math(String.raw`-\tilde\theta_\mu`),
        " と ",
        math(String.raw`2\pi`),
        " しか違わない）。",
      ]),
      paragraph(["証明。"]),
      paragraph([
        "(3) ",
        "〔half_integer_checkZ_periodicity〕",
        " と ",
        "〔half_integer_checkY_periodicity〕",
        "（添字の周期性）を添字 ",
        math(String.raw`1-\mu \in \mathbb{Z}`),
        " に適用すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Z}_{M_{\mathrm{col}}+1-\mu}
&=\check{Z}_{(1-\mu)+M_{\mathrm{col}}}
&&\bigl(\because (1-\mu)+M_{\mathrm{col}}=M_{\mathrm{col}}+1-\mu\bigr)\\
&=\check{Z}_{1-\mu}
&&\bigl(\because \text{〔half\_integer\_checkZ\_periodicity〕}\bigr),\\[2pt]
\check{Y}_{M_{\mathrm{col}}+1-\mu}
&=\check{Y}_{(1-\mu)+M_{\mathrm{col}}}
&&\bigl(\because (1-\mu)+M_{\mathrm{col}}=M_{\mathrm{col}}+1-\mu\bigr)\\
&=\check{Y}_{1-\mu}
&&\bigl(\because \text{〔half\_integer\_checkY\_periodicity〕}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "この適用では、添字の周期性を ", math(String.raw`\check{\mathcal{M}}`),
        " の外の添字 ", math(String.raw`1-\mu`),
        " に用いている。添字の周期性を ", math(String.raw`\mu\in\mathbb Z`),
        " で述べたことが、この橋渡しを可能にする。",
      ]),
    ],
  },
]);
