import { defineNotes, paragraph, math, ref } from "../schema.ts";

// 章「最大固有値の固有ベクトル」（content/eigenvalue_problem_eigenvector_of_max_eigenvalue.ts）の本文から移した補足。文書本体ではない。
// 主張の正しさに要らない先読みの注を、言い換えずに写してある。

export default defineNotes([
  {
    id: "note_closing_002_claim_epsilon_eigenvalue_on_check_Q_undetermined_sign",
    targets: ["epsilon_eigenvalue_on_check_Q"],
    title: { tex: String.raw`\eta_{(1,\dots,1)} \text{ を決める主張}` },
    body: [
      paragraph([
        "（もと主張の (4) の後に置いていた注。）",
      ]),
      paragraph([
        "**この段階では ",
        math(String.raw`\eta_{(1,\dots,1)}`),
        " の値は決まっていない。** それを決めるのが ",
        ref("trace_of_epsilon_V_plus"),
        " と ",
        ref("max_eigenvector_in_even_sector"),
        " である。",
      ]),
    ],
  },
]);
