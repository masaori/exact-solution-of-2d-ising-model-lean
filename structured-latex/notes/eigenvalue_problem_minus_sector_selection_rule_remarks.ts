import { defineNotes, paragraph, math, ref } from "../schema.ts";

// 章「ε の固有値 −1 の側の選択則」（content/eigenvalue_problem_minus_sector_selection_rule.ts）の
// 補足。文書本体ではない。

export default defineNotes([
  {
    id: "note_minus_sector_selection_rule_def_odd_sector_eigenvalues_are_eigenvalues",
    targets: ["def_odd_sector_eigenvalues_of_V_minus"],
    title: { tex: String.raw`\mathcal{E}^{(-)} \text{ の元は } V^{(-)} \text{ の固有値}` },
    body: [paragraph([
      ref("def_eigenvalue"),
      " より、",
      math(String.raw`\mathcal{E}^{(-)}`),
      " の元はどれも ",
      math(String.raw`V^{(-)}`),
      " の固有値である（",
      math(String.raw`\mathcal{F}^{(-)}`),
      " に入るという条件を外したものが ",
      ref("def_eigenvalue"),
      " の条件である）。",
    ])],
  },
]);
