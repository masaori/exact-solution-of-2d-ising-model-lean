import { defineNotes, paragraph, ref } from "../schema.ts";

// 章「転送行列による表示」（content/partition_function_transfer_matrix_representation.ts）の本文の注のうち、
// 主張と証明の正しさに要らない補足（出典・断り）を移したもの。文書本体ではない。

export default defineNotes([
  {
    id: "note_transfer_matrix_claim_site_sigma_z_product_diagonal_entry_symbol_source",
    targets: ["site_sigma_z_product_diagonal_entry"],
    title: { tex: String.raw`\text{記号の出典}` },
    body: [
      paragraph([
        "（もと主張の末尾の「が成り立つ。」の後の文。以下は本文にあったときの文のまま。）",
      ]),
      paragraph([
        "記号は ",
        ref("sigma_z_diagonal_action"),
        " のものである。",
      ]),
    ],
  },
]);
