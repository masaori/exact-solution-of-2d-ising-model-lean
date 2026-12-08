import { defineNotes, paragraph, ref } from "../schema.ts";

// 章「A_θ への帰着」（content/eigenvalue_problem_reduction_to_A_theta.ts）の本文の注のうち、
// 主張と証明の正しさに要らない補足（出典の括弧書き）を移したもの。文書本体ではない。

export default defineNotes([
  {
    id: "note_evensectorT_claim_T_V_plus_is_conjugation_reading_of_triple_product",
    targets: ["T_V_plus_is_conjugation"],
    title: { tex: String.raw`g\cdot h\cdot g^{-1}\text{ の読み方の出典}` },
    body: [
      paragraph([
        "（もと証明の準備の「",
        ref("def_T_g"),
        " の g·h·g^{-1} は (gh)g^{-1} と読む」の後の括弧書き。以下は本文にあったときの文のまま。）",
      ]),
      paragraph([
        "（",
        ref("linearity_of_T"),
        " の証明と同じ読み方）",
      ]),
    ],
  },
]);
