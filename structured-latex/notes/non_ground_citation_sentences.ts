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
]);
