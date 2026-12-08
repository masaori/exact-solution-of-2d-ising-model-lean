import { defineNotes, paragraph, math, ref } from "../schema.ts";

export default defineNotes([
  {
    id: "note_maxeig_claim_sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero_zero_vector_notation",
    targets: ["sum_of_nonnegative_vector_and_its_epsilon_real_image_is_nonzero"],
    title: { text: "零ベクトルの表記の出典" },
    body: [
      paragraph([
        math(String.raw`\mathbb{R}^{d}`),
        " の元 ",
        math(String.raw`x`),
        " について ",
        math(String.raw`x = 0`),
        " は、すべての ",
        math(String.raw`k \in \{1,\dots,d\}`),
        " で ",
        math(String.raw`x_k = 0`),
        " であることを表す。",
        ref("def_rayleigh_sup"),
        "・",
        ref("W_real_is_positive_definite"),
        " と同じ。",
      ]),
    ],
  },
  {
    id: "note_closing_010_theorem_onsager_exact_solution_transfer_matrix_setting",
    targets: ["onsager_exact_solution"],
    title: { text: "転送行列による表示と同じ設定" },
    body: [
      paragraph([
        "設定についての元の補足: 「",
        ref("partition_function_via_transfer_matrix"),
        " と同じ設定（結合定数 ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "）のもとで、」。",
      ]),
    ],
  },
  {
    id: "note_closing_010_theorem_onsager_exact_solution_real_analysis_escape",
    targets: ["onsager_exact_solution"],
    title: { text: "実数解析を使う箇所" },
    body: [
      paragraph([
        "**実数解析（Riemann 積分）を使ったのは ",
        ref("riemann_sum_to_integral"),
        " を経由する最後の等号だけである**（",
        ref("remark_real_analysis_escape_point"),
        "）。それ以外の段はすべて有限サイズの複素行列の積・和・トレースと、",
        "有限個の実数の不等式で書かれている。",
      ]),
    ],
  },
  {
    id: "note_column_limit_and_closed_form_claim_c_plus_sandwich_and_double_limit_proof_outline",
    targets: ["c_plus_value_c_sandwich_and_double_limit_of_log_Z"],
    title: { text: "二重極限を得る証明の補足" },
    body: [
      paragraph([
        "その証明は (2) の挟み込みを ",
        ref("onsager_free_energy_expression"),
        " と合わせて使う。",
      ]),
    ],
  },
]);
