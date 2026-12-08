import { defineNotes, paragraph, ref } from "../schema.ts";

// 章「cosh, sinh の加法定理と、正弦およびそれを含む積分の評価」（content/020_critical_point.ts）の本文の注のうち、
// 主張と証明の正しさに要らない補足（出典・断り）を移したもの。文書本体ではない。

export default defineNotes([
  {
    id: "note_critical_claim_sinh_addition_formula_symbol_source",
    targets: ["sinh_addition_formula"],
    title: { tex: String.raw`\text{記号 }E_x\text{ の出典}` },
    body: [
      paragraph([
        "（もと証明の冒頭の「記号 E_x, E_{-x}, E_y, E_{-y} は」の後の句。以下は本文にあったときの文のまま。）",
      ]),
      paragraph([
        ref("cosh_addition_formula"),
        " の証明と同じく、",
      ]),
    ],
  },
]);
