import { defineNotes, paragraph, math, ref } from "../schema.ts";

// 章「ε の固有値 +1 の固有空間への射影と Jordan–Wigner 表示」（content/partition_function_projection_and_jordan_wigner.ts）の本文の注のうち、
// 主張と証明の正しさに要らない補足（出典・断り）を移したもの。文書本体ではない。

export default defineNotes([
  {
    id: "note_transfer_matrix_003_claim_V1_in_Z_Y_epsilon_exp_product_not_used",
    targets: ["V1_in_Z_Y_epsilon"],
    title: { tex: String.raw`\exp\text{ の分解を用いないことの断り}` },
    body: [
      paragraph([
        "（もと証明の方針の「主張が従う」の後の括弧書き。以下は本文にあったときの文のまま。）",
      ]),
      paragraph([
        "（したがって ",
        ref("theorem_exp_product"),
        " のような ",
        math(String.raw`\exp`),
        " の分解は用いない）",
      ]),
    ],
  },
]);
