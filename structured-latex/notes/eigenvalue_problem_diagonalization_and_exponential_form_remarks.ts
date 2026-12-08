import { defineNotes, paragraph, math, ref } from "../schema.ts";

// 章「対角化と指数関数の形」（content/eigenvalue_problem_diagonalization_and_exponential_form.ts）の本文の注のうち、
// 主張と証明の正しさに要らない補足（出典の括弧書き・断り）を移したもの。文書本体ではない。

export default defineNotes([
  {
    id: "note_freeenergy_001_claim_gamma1_lower_bound_all_theta_cosine_at_most_one_range",
    targets: ["gamma1_lower_bound_all_theta"],
    title: { tex: String.raw`\text{本文の }\cos\theta\leq 1\text{ の範囲についての断り}` },
    body: [
      paragraph([
        "（もと主張の末尾の括弧書き。以下は本文にあったときの文のまま。）",
      ]),
      paragraph([
        "（本文の ",
        ref("cosine_at_most_one"),
        " は ",
        math(String.raw`\theta \in [-\pi/2, \pi/2]`),
        " に限る）",
      ]),
    ],
  },
]);
