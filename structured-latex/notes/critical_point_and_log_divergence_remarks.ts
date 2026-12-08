import { defineNotes, paragraph, ref } from "../schema.ts";

// 章「臨界点と対数発散」（content/critical_point_and_log_divergence.ts）の本文の注のうち、
// 主張と証明の正しさに要らない補足（出典・断り）を移したもの。文書本体ではない。

export default defineNotes([
  {
    id: "note_critical_007_claim_gamma_derivatives_in_kappa_isotropic_setting",
    targets: ["gamma_derivatives_in_kappa"],
    title: { tex: String.raw`\text{等方な場合との関係}` },
    body: [
      paragraph([
        "（もと主張の冒頭の句。以下は本文にあったときの文のまま。）",
      ]),
      paragraph([
        ref("isotropic_gamma_in_kappa"),
        " の等方な場合について、",
      ]),
    ],
  },
]);
