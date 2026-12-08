import { defineNotes, paragraph, math, ref } from "../schema.ts";

// 章「V^{(+)} の固有値」（content/eigenvalue_problem_eigenvalues_of_V_plus.ts）の本文から移した補足。文書本体ではない。
// 主張・証明の正しさに要らない先読みの注・主張の末尾の注を、言い換えずに写してある。

export default defineNotes([
  {
    id: "note_evenEigen_006_claim_eigenvalues_of_check_Vprime_left_multiplication_form",
    targets: ["eigenvalues_of_check_Vprime"],
    title: { tex: String.raw`\text{Step 3' の左からの形を後で使う箇所}` },
    body: [
      paragraph([
        "（もと証明の Step 3' の鎖の後の段落「を得る。」に続けて置いていた注。）",
      ]),
      paragraph([
        "**この左からの形（",
        math(String.raw`\check{Q}_\epsilon`),
        " を固有方程式の両辺に左から掛ける使い方）が ",
        ref("max_eigenvalue_of_V_plus_simple"),
        " (3) で必要になる。**",
      ]),
    ],
  },
  {
    id: "note_evenEigen_004_claim_trace_of_check_number_operator_product_mixed_factors",
    targets: ["trace_of_check_number_operator_product"],
    title: { tex: String.raw`\check{n}_\mu \text{ と } I - \check{n}_\mu \text{ の混在を許す理由}` },
    body: [
      paragraph([
        "（もと主張の末尾に置いていた注。）",
      ]),
      paragraph([
        "**因子として ",
        math(String.raw`\check{n}_\mu`),
        " と ",
        math(String.raw`I - \check{n}_\mu`),
        " の混在を許しているのが要点である。** これにより ",
        ref("check_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\mathrm{tr}\!\left(\check{Q}_\epsilon\right) = 1`),
        " が、",
        math(String.raw`\prod_{\mu \notin T}\left(I - \check{n}_\mu\right)`),
        " を部分集合の和へ展開して二項定理で足し上げる、という手順を経ずに直接得られる（",
        math(String.raw`k = M_{\mathrm{col}}`),
        " の場合）。",
      ]),
    ],
  },
]);
