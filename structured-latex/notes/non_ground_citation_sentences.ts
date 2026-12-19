import { defineNotes, paragraph, math } from "../schema.ts";
import type { Label } from "../schema.ts";

// 本文から外した、根拠でない引用を含む文。文書本体ではない。
//
// 2026-12-13 に、ゴール台帳の本文の段のルール「引用は、その文・その段が引用先の内容を使うときだけ置く。
// 後の主張の予告、ほかの主張の紹介、「〜は用いない」の断り、別の主張の証明の説明は、引用を含む文ごと参照用ノートに置く」で、
// 本文から外した文を、もとのブロックごとに置く。引用先のラベルは 〔ラベル〕 の文字列で書く。

const MOVED = paragraph<Label>([
  "【本文から外した文。理由: 引用先の内容をその文・その段が使わない（根拠でない引用）ため。】",
]);

export default defineNotes([
  {
    id: "note_matrix_exp_conjugation_completeness_ancestry",
    targets: ["matrix_exp_conjugation"],
    title: { text: "行列指数関数の収束が依拠する完備性" },
    body: [
      MOVED,
      paragraph([
        "証明の前置きから外した説明: ",
        math(String.raw`S_N(X)\to\exp(X)`),
        " と ",
        math(String.raw`S_N(-X)\to\exp(-X)`),
        " の収束と、後で使う実指数級数の剰余 ",
        math(String.raw`R_N(a)\to 0`),
        " の根拠は実数の完備性（〔matrix_completeness〕および〔real_exp_series_converges〕）へ遡る。",
      ]),
    ],
  },
  {
    id: "note_norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four_sqrt_explanation",
    targets: ["norm_squared_of_sum_of_unit_vector_and_its_epsilon_real_image_is_at_most_four"],
    title: { text: "ノルムの平方根の存在" },
    body: [
      MOVED,
      paragraph(["主張の結論に続けていた説明: ノルムの平方根は〔definition_of_sqrt_r_positive〕のもので、その存在に実数の完備性を使う（〔sqrt_nonnegative_existence_uniqueness〕）。証明は極限を使わず、実数の四則演算・順序・有限和、冪の性質〔power_of_real_one_is_one〕、ノルムの定義〔def_matrix_norm〕などを使う。"]),
    ],
  },
  {
    id: "note_real_matrix_fixed_vector_stays_fixed_after_normalization_norm_existence",
    targets: ["real_matrix_fixed_vector_stays_fixed_after_normalization"],
    title: { text: "ノルムの存在" },
    body: [
      MOVED,
      paragraph(["主張の結論に続けていた説明: ‖v‖ の存在に実数の完備性を使う（〔sqrt_nonnegative_existence_uniqueness〕）。証明は実数の四則演算、ノルムの正値性〔norm_of_normalized_real_vector_is_one〕、行列とベクトルの積のスカラー倍との可換性〔real_matrix_vector_product_commutes_with_real_scalar_multiple〕を使い、極限を使わない。"]),
    ],
  },
  {
    id: "note_real_bilinear_value_of_normalized_vector_explanatory_sentences",
    targets: ["real_bilinear_value_of_normalized_vector"],
    title: { text: "実数を使う理由とノルムの存在" },
    body: [
      MOVED,
      paragraph([
        "主張の結論に続けていた説明: 実数を使うのは、熱力学極限の章で成分が実数の値をとる行列とベクトルにこの主張を使うためである。",
        "ノルムの存在には実数の完備性を使う（〔sqrt_nonnegative_existence_uniqueness〕）。",
        "証明は実数の四則演算と〔def_power_of_real_number〕から従う〔square_of_real_number_is_product〕だけを使い、極限を使わない、と記していた。",
      ]),
    ],
  },
  {
    id: "note_minus_sector_claim_commutator_of_H_minus_and_hat_Z_Y_antiperiodic_comparison",
    targets: ["commutator_of_H_minus_and_hat_Z_Y"],
    title: { text: "(+) の側の延長との比較" },
    body: [
      MOVED,
      paragraph(["周期的な延長 ", math(String.raw`Y_0^{\sharp},\ Z_{M_{\mathrm{col}}+1}^{\sharp}`), " の断りに続けていた比較（ブロックの名前を文字で書いていた）: (+) の側の 〔commutator_of_H_and_check_Z_Y〕 の反周期的な延長とは、境界の符号だけが違う。"]),
    ],
  },
  {
    id: "note_evensectorT_claim_T_V_plus_is_conjugation_non_ground_citation",
    targets: ["T_V_plus_is_conjugation"],
    title: { text: "積の読み方の出どころ" },
    body: [
      MOVED,
      paragraph(["証明の「", math(String.raw`g\cdot h\cdot g^{-1}`), " は ", math(String.raw`(gh)g^{-1}`), " と読む」に続けていた断り: 〔linearity_of_T〕 の証明と同じ読み方。"]),
    ],
  },
  {
    id: "note_transfer_matrix_003_claim_V1_in_Z_Y_epsilon_non_ground_citation",
    targets: ["V1_in_Z_Y_epsilon"],
    title: { text: "exp の分解を用いないこと" },
    body: [
      MOVED,
      paragraph(["証明の方針に続けていた断り: したがって 〔theorem_exp_product〕 のような ", math(String.raw`\exp`), " の分解は用いない。"]),
    ],
  },
  {
    id: "note_maxeig_claim_W_real_is_positive_semidefinite_non_ground_citation",
    targets: ["W_real_is_positive_semidefinite"],
    title: { text: "半正定値の意味" },
    body: [
      MOVED,
      paragraph(["主張の ", math(String.raw`u^\top W_{\mathbb{R}} u \geq 0`), " に続けていた言い換え: 〔psd_cauchy_schwarz〕 の意味で半正定値。"]),
    ],
  },
  {
    id: "note_column_limit_and_closed_form_claim_c_plus_sandwich_and_double_limit_non_ground_citation",
    targets: ["c_plus_value_c_sandwich_and_double_limit_of_log_Z"],
    title: { text: "(3) の証明が使うもの" },
    body: [
      MOVED,
      paragraph(["証明の (3) に続けていた説明: 〔onsager_exact_solution〕 の証明は (2) の挟み込みを 〔onsager_free_energy_expression〕 と合わせて使う。"]),
    ],
  },
  {
    id: "note_evensector_003b_claim_conjugate_index_of_check_Z_Y_non_ground_citation",
    targets: ["conjugate_index_of_check_Z_Y"],
    title: { text: "共役添字の置き換え" },
    body: [
      MOVED,
      paragraph([
        "主張の後に置いていた文: とくに (3) により、〔def_half_integer_modes〕 (3) の共役添字 ", math(String.raw`1-\mu`),
        "（これは ", math(String.raw`\mu \geq 2`), " では ", math(String.raw`\check{\mathcal{M}}`), " の外に出る）を、つねに ",
        math(String.raw`\check{\mathcal{M}}`), " の元である ", math(String.raw`M_{\mathrm{col}}+1-\mu`), " で置き換えてよい。以降つねにそうする。",
      ]),
      paragraph([
        "(2) は 〔def_half_integer_modes〕 (3) の ", math(String.raw`\tilde\theta_{1-\mu} = -\tilde\theta_\mu`), " が果たしていた役割を、",
        math(String.raw`\check{\mathcal{M}}`), " の内側で果たす（位相としては ", math(String.raw`\tilde\theta_{M_{\mathrm{col}}+1-\mu}`), " は ",
        math(String.raw`-\tilde\theta_\mu`), " と ", math(String.raw`2\pi`), " しか違わない）。",
      ]),
    ],
  },
  {
    id: "note_evenEigen_006_claim_eigenvalues_of_check_Vprime_non_ground_citation",
    targets: ["eigenvalues_of_check_Vprime"],
    title: { text: "左から掛ける形を使う所" },
    body: [
      MOVED,
      paragraph(["証明の Step 3' の後に置いていた予告: この左からの形（", math(String.raw`\check{Q}_\epsilon`), " を固有方程式の両辺に左から掛ける使い方）が 〔max_eigenvalue_of_V_plus_simple〕 (3) で必要になる。"]),
    ],
  },
  {
    id: "note_closing_002_claim_epsilon_eigenvalue_on_check_Q_non_ground_citation",
    targets: ["epsilon_eigenvalue_on_check_Q"],
    title: { text: "η の値を決める主張" },
    body: [
      MOVED,
      paragraph(["主張の後に置いていた予告: この段階では ", math(String.raw`\eta_{(1,\dots,1)}`), " の値は決まっていない。それを決めるのが 〔trace_of_epsilon_V_plus〕 と 〔max_eigenvector_in_even_sector〕 である。"]),
    ],
  },
  {
    id: "note_freeenergy_001_claim_gamma1_lower_bound_all_theta_non_ground_citation",
    targets: ["gamma1_lower_bound_all_theta"],
    title: { text: "cos の上界の範囲" },
    body: [
      MOVED,
      paragraph(["前提の ", math(String.raw`\cos\theta \leq 1\ (\theta \in \mathbb{R})`), " に続けていた断り: 本文の 〔cosine_at_most_one〕 は ", math(String.raw`\theta \in [-\pi/2, \pi/2]`), " に限る。"]),
    ],
  },
  {
    id: "note_critical_007_claim_gamma_derivatives_in_kappa_non_ground_citation",
    targets: ["gamma_derivatives_in_kappa"],
    title: { text: "等方な場合との関係" },
    body: [
      MOVED,
      paragraph(["主張の冒頭に置いていた句: 〔isotropic_gamma_in_kappa〕 の等方な場合について。主張は ", math(String.raw`S(\theta,\kappa)`), " と ", math(String.raw`\gamma(\theta,\kappa)`), " を自分で定めるので、この句の引用先の内容を使わない。"]),
    ],
  },
  {
    id: "note_closing_010_theorem_onsager_exact_solution_non_ground_citation",
    targets: ["onsager_exact_solution"],
    title: { text: "実数解析を使った段" },
    body: [
      MOVED,
      paragraph(["証明の最後に置いていた文: 実数解析（Riemann 積分）を使ったのは 〔riemann_sum_to_integral〕 を経由する最後の等号だけである（〔remark_real_analysis_escape_point〕）。それ以外の段はすべて有限サイズの複素行列の積・和・トレースと、有限個の実数の不等式で書かれている。"]),
    ],
  },
  {
    id: "note_evenfermi_002_claim_periodicity_non_ground_citation",
    targets: ["periodicity_of_check_fermi"],
    title: { text: "添字集合の外を扱うほかの主張" },
    body: [
      MOVED,
      paragraph([math(String.raw`\check{\mathcal{M}}`), " の外の添字を扱う主張には、この (2) のほかに 〔half_integer_checkZ_periodicity〕 と 〔half_integer_checkY_periodicity〕 がある。"]),
    ],
  },
  {
    id: "note_maxeig_claim_real_bilinear_value_of_symmetric_matrix_is_symmetric_non_ground_citation",
    targets: ["real_bilinear_value_of_symmetric_matrix_is_symmetric"],
    title: { text: "実数で述べる理由" },
    body: [
      MOVED,
      paragraph([math(String.raw`\mathbb{R}`), " を使うのは、〔psd_cauchy_schwarz〕 と熱力学極限の章で、成分が実数の値をとる行列にこの主張を使うためである。"]),
    ],
  },
  {
    id: "note_critical_claim_sinh_addition_formula_non_ground_citation",
    targets: ["sinh_addition_formula"],
    title: { text: "記号の置き方の出どころ" },
    body: [
      MOVED,
      paragraph(["証明の記号 ", math(String.raw`E_{x}, E_{-x}, E_{y}, E_{-y}`), " の置き方に添えていた句: 〔cosh_addition_formula〕 の証明と同じく。"]),
    ],
  },
  {
    id: "note_transfer_matrix_claim_site_sigma_z_product_diagonal_entry_non_ground_citation",
    targets: ["site_sigma_z_product_diagonal_entry"],
    title: { text: "記号の出どころ" },
    body: [
      MOVED,
      paragraph(["主張の最後に置いていた文: 記号は 〔sigma_z_diagonal_action〕 のものである。本文では、記号を定める定義のブロックを引く文に替えた。"]),
    ],
  },
  {
    id: "note_maxeig_claim_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero_non_ground_citation",
    targets: ["sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero"],
    title: { text: "零ベクトルの書き方の出どころ" },
    body: [
      MOVED,
      paragraph(["主張の ", math(String.raw`x = 0`), " の意味の説明に添えていた句: 〔def_rayleigh_sup〕・〔W_real_is_positive_definite〕 と同じ。"]),
    ],
  },
  {
    id: "note_evenEigen_007_claim_trace_of_check_Vprime_non_ground_citation",
    targets: ["trace_of_check_Vprime"],
    title: { text: "正値性の段で使わない事実" },
    body: [
      MOVED,
      paragraph(["証明の Step 4 の冒頭に置いていた文: 〔gamma_theta_tilde_mu_positive〕 より ", math(String.raw`\gamma(\tilde\theta_\mu) \in \mathbb{R}_{>0}`), " である。Step 4 の鎖は 〔cosh_at_least_one〕 を使い、すべての実数で成り立つので、この事実を使わない。"]),
    ],
  },
  {
    id: "note_evenEigen_004_claim_trace_of_check_number_operator_product_non_ground_citation",
    targets: ["trace_of_check_number_operator_product"],
    title: { text: "因子の混在を許す理由" },
    body: [
      MOVED,
      paragraph([
        "主張の後に置いていた文: 因子として ", math(String.raw`\check{n}_\mu`), " と ", math(String.raw`I - \check{n}_\mu`),
        " の混在を許しているのが要点である。これにより 〔check_joint_eigenspace_decomposition〕 の ", math(String.raw`\mathrm{tr}\!\left(\check{Q}_\epsilon\right) = 1`),
        " が、", math(String.raw`\prod_{\mu \notin T}\left(I - \check{n}_\mu\right)`), " を部分集合の和へ展開して二項定理で足し上げる、という手順を経ずに直接得られる（",
        math(String.raw`k = M_{\mathrm{col}}`), " の場合）。",
      ]),
    ],
  },
  {
    id: "note_Athetatilde_004_claim_eigenvector_non_ground_citation",
    targets: ["eigenvector_of_A_theta_tilde"],
    title: { text: "場合分けが要らないことの断り" },
    body: [
      MOVED,
      paragraph(["主張の末尾にあった断り: 〔gamma_2_theta_tilde_nonzero〕 により ", math(String.raw`\gamma_2(\tilde\theta_\mu) \neq 0`), " なので、場合分けは要らない。"]),
    ],
  },
  {
    id: "note_evenfermi_008_claim_T_eq_non_ground_citation",
    targets: ["T_V_plus_eq_T_check_Vprime"],
    title: { text: "積の読み方の出どころ" },
    body: [
      MOVED,
      paragraph(["証明の「", math(String.raw`g \cdot h \cdot g^{-1}`), " と ", math(String.raw`\check{V}'\,W\,(\check{V}')^{-1}`), " は、左から順に ", math(String.raw`(gh)g^{-1}`), "・", math(String.raw`(\check{V}'W)(\check{V}')^{-1}`), " と読む」から外した句: 〔linearity_of_T〕 の証明と同じく。"]),
    ],
  },
  {
    id: "note_minus_sector_claim_T_V_minus_eq_T_hat_Vprime_non_ground_citation",
    targets: ["T_V_minus_eq_T_hat_Vprime"],
    title: { text: "積の読み方の出どころ" },
    body: [
      MOVED,
      paragraph(["証明の「", math(String.raw`g \cdot h \cdot g^{-1}`), " と ", math(String.raw`\hat{V}'\,W\,(\hat{V}')^{-1}`), " は、左から順に ", math(String.raw`(gh)g^{-1}`), "・", math(String.raw`(\hat{V}'W)(\hat{V}')^{-1}`), " と読む」から外した句: 〔linearity_of_T〕 の証明と同じく。"]),
    ],
  },
  {
    id: "note_evensectorT_005_claim_T_actions_non_ground_citation",
    targets: ["T_actions_on_check_Z_Y"],
    title: { text: "記号の置き方の出どころ" },
    body: [
      MOVED,
      paragraph([
        "証明の冒頭の記号の置き方から外した句: ", math(String.raw`G_1`), "・", math(String.raw`G_2`), " の前の「〔extract_taylor_coefficient_of_check_Z_Y〕 の証明と同じく」と、",
        math(String.raw`X`), " の前の「〔V1_plus_half_invertible〕 の証明と同じく」。",
      ]),
    ],
  },
  {
    id: "note_minus_sector_claim_T_actions_on_hat_Z_Y_non_ground_citation",
    targets: ["T_actions_on_hat_Z_Y"],
    title: { text: "記号の置き方の出どころ" },
    body: [
      MOVED,
      paragraph([
        "証明の冒頭の記号の置き方から外した句: ", math(String.raw`G_1`), "・", math(String.raw`G_2`), " の前の「〔extract_taylor_coefficient_of_hat_Z_Y〕 の証明と同じく」と、",
        math(String.raw`X`), " の前の「〔V1_minus_half_invertible〕 の証明と同じく」。",
      ]),
    ],
  },
  {
    id: "note_minus_sector_claim_anticommutator_of_hat_psi_non_ground_citation",
    targets: ["anticommutator_of_hat_psi"],
    title: { text: "記号 t の出どころ" },
    body: [
      MOVED,
      paragraph(["証明の準備の ", math(String.raw`t \neq 0_{\mathbb C}`), " に続けていた断り: （〔diagonalization_of_A_theta_zero_mode_signed〕 の証明の準備の ", math(String.raw`t`), " と同じ元）。"]),
    ],
  },
  {
    id: "note_minus_sector_selection_rule_theorem_value_of_max_odd_sector_eigenvalue_of_V_minus_non_ground_citation",
    targets: ["value_of_max_odd_sector_eigenvalue_of_V_minus"],
    title: { text: "準備の出どころ" },
    body: [
      MOVED,
      paragraph(["証明の準備の ", math(String.raw`\hat\Lambda_{\epsilon^{\circ}} = P\exp(\hat{g}(\epsilon^{\circ}))`), " の前から外した句: 〔max_odd_sector_eigenvalue_of_V_minus〕 の証明の準備と同じく。"]),
    ],
  },
  {
    id: "note_minus_sector_claim_iH_minus_is_real_symmetric_non_ground_citation",
    targets: ["iH_minus_is_real_symmetric"],
    title: { text: "G の置き方の出どころと、S_1^{(+)} との比較" },
    body: [
      MOVED,
      paragraph(["主張の ", math(String.raw`G`), " の置き方から外した句: 〔iH_is_real_symmetric〕 と同じく。"]),
      paragraph([
        "主張の ", math(String.raw`G`), " の置き方の後に置いていた、ほかの定義との比較の文: 〔def_S1_plus〕 の ",
        math(String.raw`S_1^{(+)}`), " との違いは ", math(String.raw`(K_1)_{\mathbb{C}}G`), " の項の符号だけである。",
      ]),
    ],
  },
  {
    id: "note_calc_formulae_claim_inclusion_zz_to_rr_preserves_product_non_ground_citation",
    targets: ["inclusion_zz_to_rr_preserves_product"],
    title: { text: "帰納法の組み立ての出どころ" },
    body: [
      MOVED,
      paragraph(["証明の帰納法の組み立てに添えていた句: 〔inclusion_zz_to_rr_preserves_sum〕 の証明と同じく。"]),
    ],
  },
  {
    id: "note_calc_formulae_claim_arcsin_of_one_is_half_pi_non_ground_citation",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { text: "外部文献に委ねる二点の出どころ" },
    body: [
      MOVED,
      paragraph(["証明の準備の「外部文献に委ねるのはこの二点だけ」に続けていた句: 〔arcsin_is_bijection〕 の証明の準備と同じものである。"]),
    ],
  },
  {
    id: "note_calculation_formulae_claim_cos_of_negated_real_non_ground_citation",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { text: "偶性・奇性を導き直す理由" },
    body: [
      MOVED,
      paragraph([
        "主張の後に置いていた文: 〔euler_formula_cos_sin〕 の証明は ", math(String.raw`\cos`), " の偶性と ", math(String.raw`\sin`),
        " の奇性を名前だけで使っており、この主張はそれを 〔euler_formula_cos_sin〕 の主張から導き直したものである（偶性・奇性を前提から外すものではない）。",
      ]),
    ],
  },
  {
    id: "note_calculation_formulae_claim_sin_of_negated_real_non_ground_citation",
    targets: ["real_cos_sin_and_pi_used_without_proof"],
    title: { text: "偶性・奇性を導き直す理由" },
    body: [
      MOVED,
      paragraph([
        "主張の後に置いていた文: 〔euler_formula_cos_sin〕 の証明は ", math(String.raw`\cos`), " の偶性と ", math(String.raw`\sin`),
        " の奇性を名前だけで使っており、この主張はそれを 〔euler_formula_cos_sin〕 の主張から導き直したものである（偶性・奇性を前提から外すものではない）。",
      ]),
    ],
  },
  {
    id: "note_critical_claim_sinh_at_most_argument_times_cosh_non_ground_citation",
    targets: ["sinh_at_most_argument_times_cosh"],
    title: { text: "cosh の連続性の出どころ" },
    body: [
      MOVED,
      paragraph([
        "証明の ", math(String.raw`\cosh`), " の連続性に添えていた句: 〔sinh_at_least_argument〕 の証明と同じく。本文では、",
        math(String.raw`\cosh`), " の微分可能性（〔cosh_derivative〕）と微分の公式（〔remark_real_analysis_facts_R3_R4〕）を引く文に替えた。",
      ]),
    ],
  },
  {
    id: "note_exp_conjugation_proof_005_definition_ad_X_Ad_g_matrix_non_ground_citation",
    targets: ["def_ad_X_matrix"],
    title: { text: "記号の出どころ" },
    body: [
      MOVED,
      paragraph([
        "定義の ", math(String.raw`\mathrm{M}(n,\mathbb{C}) := \mathrm{Mat}(n,\mathbb{C})`),
        " に添えていた句: 〔def_frobenius_inner_product〕 のもの。本文では、記号 ", math(String.raw`\mathrm{Mat}(n,\mathbb{C})`),
        " を定める 〔mat_mult〕 を引く文に替えた。",
      ]),
    ],
  },
  {
    id: "note_exp_conjugation_proof_010_theorem_matrix_exp_conjugation_non_ground_citation",
    targets: ["matrix_exp_conjugation"],
    title: { text: "有限和の分配律の出どころ" },
    body: [
      MOVED,
      paragraph([
        "証明の Step 3 の ", math(String.raw`Q_N`), " の展開の行の根拠に添えていた引用: 〔ad_binomial〕 の証明 Step 0。この行は有限和の分配律だけを使うので、本文では ",
        "〔finite_sum_of_matrices_distributes_in_left_factor〕・〔finite_sum_of_matrices_distributes_in_right_factor〕 を引く形に替えた。",
      ]),
    ],
  },
  {
    id: "note_TV1_hatZ_hatY_006_claim_exp_conjugation_non_ground_citation",
    targets: ["exp_X_Y_exp_-X"],
    title: { text: "Lie 群論に依らないことと、実数の解析を使う箇所" },
    body: [
      MOVED,
      paragraph([
        "証明の冒頭に置いていた文: 本主張は行列環 ", math(String.raw`\mathrm{Mat}(d,\mathbb{C})`),
        " 上の主張であり、Lie 群・Lie 環の理論を使わずに証明できる。〔matrix_exp_conjugation〕 は 〔ad_binomial〕（純代数的な ad 展開公式）と 〔real_exp_series_converges〕・〔matrix_norm_submultiplicativity〕・〔matrix_exp_series_converges〕（指数級数の絶対収束と行列ノルムの劣乗法性）だけから証明されており、Lie 群論には依存しない。",
      ]),
      paragraph([
        "証明の最後に置いていた文: なお、本証明で非可算集合 ", math(String.raw`\mathbb{R}/\mathbb{C}`),
        " の解析（極限）を使うのは 〔matrix_exp_conjugation〕 の内部の収束議論だけであり、その根拠は 〔matrix_completeness〕（",
        math(String.raw`\mathbb{R}`), " の完備性）である。",
      ]),
    ],
  },
  {
    id: "note_transfer_matrix_001_definition_symbols_non_ground_citation",
    targets: ["def_transfer_matrix_symbols"],
    title: { text: "Jordan--Wigner 表示と双対関係の出典" },
    body: [
      MOVED,
      paragraph([
        "定義の先頭段落で記号の出典として挙げていた句: 〔global_spin_flip_jordan_wigner_representation〕 で示した全スピン反転行列の Jordan--Wigner 表示（本文では、",
        math(String.raw`Z_m, Y_m, \varepsilon`),
        " を定めた定義 〔def_jordan_wigner_Z_matrices〕・〔def_jordan_wigner_Y_matrices〕・〔def_global_spin_flip_matrix〕 を挙げる形に替えた）。",
      ]),
      paragraph(["第一の双対結合定数の出典に続けていた文: 第一の双対関係は 〔first_dual_coupling_relation〕 で示したものを用いる。"]),
      paragraph(["第二の双対結合定数の出典に続けていた句: 第二の双対関係は 〔second_dual_coupling_relation〕 で示したものに加え、"]),
      paragraph([
        "記号の一覧から外した句（記号を定めるのに使わない主張の紹介）: 〔first_transfer_matrix_pauli_form〕 で示した V_1 のパウリ行列表示、〔second_transfer_matrix_pauli_form〕 で示した V_2 のパウリ行列表示、" +
          "〔kronecker_product_rule〕 の (2) で示した二次の単位行列のクロネッカー積、（双曲線関数の添字つき略記の）その正値性は 〔indexed_hyperbolic_abbreviations_positive〕 で示したものを用いる。",
      ]),
    ],
  },
  {
    id: "note_bridge_definition_V1_pm_square_root_non_ground_citation",
    targets: ["def_V1_plus_square_root"],
    title: { text: "i/2 の読みの比較" },
    body: [
      MOVED,
      paragraph([
        "定義の ", math(String.raw`\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1} \in \mathbb{C}`),
        " に添えていた比較の句: （〔cosh_sinh_coefficient_conversion_for_check〕 の ", math(String.raw`\tfrac{i}{2}`), " と同じ）",
      ]),
    ],
  },
  {
    id: "note_evensector_003a_definition_check_index_set_non_ground_citation",
    targets: ["def_check_index_set"],
    title: { text: "ℤ 全体で定める記号と添字の周期性の主張の紹介" },
    body: [
      MOVED,
      paragraph([
        "「以降の主張は、とくに断らない限り ", math(String.raw`\mu, \nu \in \check{\mathcal{M}}`),
        " について述べる」に続けていた文: この章で ", math(String.raw`\mu \in \mathbb{Z}`),
        " 全体について定める記号は、〔def_delta_M〕 の ", math(String.raw`\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}`),
        "（", math(String.raw`\mu, \nu \in \mathbb{Z}`), "）、〔def_theta_tilde〕 の ", math(String.raw`\tilde\theta_\mu`),
        "、〔def_half_integer_checkZ〕 の ", math(String.raw`\check Z_\mu`),
        "、〔def_half_integer_checkY〕 の ", math(String.raw`\check Y_\mu`),
        " である。この章で添字の周期性を述べる主張は 〔half_integer_checkZ_periodicity〕 と 〔half_integer_checkY_periodicity〕 である。これらは、計算の途中で ",
        math(String.raw`\check{\mathcal{M}}`), " の外に現れた添字を ", math(String.raw`\check{\mathcal{M}}`),
        " の中へ引き戻すための橋渡しなので、", math(String.raw`\mathbb{Z}`), " で述べる必要がある。",
      ]),
    ],
  },
  {
    id: "note_minus_sector_definition_hat_index_set_non_ground_citation",
    targets: ["def_hat_index_set"],
    title: { text: "ℤ 全体で定めた記号の紹介" },
    body: [
      MOVED,
      paragraph([
        "「この章のここから後の主張は、とくに断らない限り ", math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        " について述べる」に続けていた文: ", math(String.raw`\mu \in \mathbb{Z}`),
        " 全体について定めた記号は、〔def_delta_M〕 の ", math(String.raw`\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}`),
        "、〔def_theta_integer_momentum〕 の ", math(String.raw`\theta_\mu`),
        "、〔def_integer_momentum_hatZ〕 の ", math(String.raw`\hat Z_\mu`),
        "、〔def_integer_momentum_hatY〕 の ", math(String.raw`\hat Y_\mu`), " である。",
      ]),
    ],
  },
  {
    id: "note_maxeig_W_is_real_symmetric_positive_definite_non_ground_citation",
    targets: ["W_is_real_symmetric_positive_definite"],
    title: { text: "iH_is_real_symmetric の Step 3 との比較" },
    body: [
      MOVED,
      paragraph([
        "Step 1 の冒頭の I の置き方に添えていた句: 〔iH_is_real_symmetric〕 の Step 3 と同じく",
      ]),
      paragraph(["S_2 の実対称性の文に添えていた括弧: （実対称性を示すのはその Step 3）"]),
    ],
  },
  {
    id: "note_evensectorT_000_remark_overview_non_ground_citation",
    targets: ["def_check_index_set"],
    title: { text: "Ž・Y̌ の添字の周期性の紹介" },
    body: [
      MOVED,
      paragraph([
        "偶セクターの T の章の概観の「添字の量化について」から外した句（以下の主張が使わない周期性の紹介）: 〔half_integer_checkZ_periodicity〕 の添字周期性 ",
        math(String.raw`\check{Z}_{\mu+M_{\mathrm{col}}} = \check{Z}_\mu`),
        " により本質的に相異なる添字は ",
        math(String.raw`M_{\mathrm{col}}`),
        " 個である。",
      ]),
    ],
  },
  {
    id: "note_minus_sector_claim_T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y_non_ground_citation",
    targets: ["T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y"],
    title: { text: "P̂_μ^{-1} の置き方の比較" },
    body: [
      MOVED,
      paragraph(["P̂_μ^{-1} の説明の括弧の終わりに添えていた句: 〔commutation_V_minus_hat_psi〕 の準備 4 と同じもの"]),
    ],
  },
  {
    id: "note_Athetatilde_000_remark_overview_eigenvalue_separation",
    targets: ["lambda_eq_exp_gamma_theta_tilde"],
    title: { text: "A(θ̃_μ) の 2 つの固有値の分離" },
    body: [
      MOVED,
      paragraph([
        "A(θ̃_μ) の章の概観から外した文（引いていた主張の分離の文は、最終定理が使わないので参照用ノート claim_items_unused_by_final_theorems.ts へ移した）: また ",
        math(String.raw`\gamma_2(\tilde\theta_\mu) \neq 0`),
        " の帰結として ",
        math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
        " が常に成り立ち、2 つの固有値は必ず分離する（〔lambda_eq_exp_gamma_theta_tilde〕）。",
      ]),
    ],
  },
  {
    id: "note_chapter_organization_momentum_pi_mode",
    targets: ["def_hat_index_set"],
    title: { text: "SML の q = π のモード" },
    body: [
      MOVED,
      paragraph([
        "章の構成の SML との対応から外した句（θ_{M/2} = π を述べた項目は、最終定理が使わないので参照用ノートへ移した）: ",
        math(String.raw`q=\pi`),
        " は ",
        math(String.raw`M`),
        " が偶数のときの ",
        math(String.raw`\mu=M/2`),
        " に当たり、自分自身と対になる（〔integer_momentum_special_values〕・〔def_hat_index_set〕）。",
        math(String.raw`M`),
        " が奇数のとき、周期側の波数に ",
        math(String.raw`\pi`),
        " は入らない。",
      ]),
    ],
  },
]);
