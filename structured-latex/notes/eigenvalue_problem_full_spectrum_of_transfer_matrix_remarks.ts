import { defineNotes, paragraph, math, ref } from "../schema.ts";

export default defineNotes([
  {
    id: "note_full_spectrum_sector_weight_values",
    targets: ["full_spectrum_of_symmetrized_transfer_matrix"],
    title: { tex: String.raw`\chi^{(\pm)}_\epsilon \text{ の値}` },
    body: [paragraph([
      math(String.raw`\chi^{(\pm)}_\epsilon`),
      " の値は ",
      ref("explicit_values_of_sector_weights"),
      "。",
    ])],
  },
  {
    id: "note_full_spectrum_sector_eigenvalue_formulas",
    targets: ["full_spectrum_of_symmetrized_transfer_matrix"],
    title: { tex: String.raw`\check\Lambda_\epsilon,\hat\Lambda_\epsilon \text{ の出典}` },
    body: [paragraph([
      math(String.raw`\check\Lambda_\epsilon`),
      " は ",
      ref("eigenvalues_of_V_plus"),
      "、",
      math(String.raw`\hat\Lambda_\epsilon`),
      " は ",
      ref("eigenvalues_of_V_minus"),
      " の式である。",
    ])],
  },
  {
    id: "note_trace_power_full_spectrum_notation",
    targets: ["trace_of_W_power_via_full_spectrum"],
    title: { tex: String.raw`\mathrm{tr}(W^n) \text{ の記号の参照}` },
    body: [paragraph([
      ref("full_spectrum_of_symmetrized_transfer_matrix"),
      " の記号のもと。",
    ])],
  },
  {
    id: "note_trace_four_term_binary_word_count_notation",
    targets: ["trace_of_W_power_four_term_formula"],
    title: { tex: String.raw`|\epsilon| \text{ の記号の参照}` },
    body: [paragraph([
      math(String.raw`|\epsilon|`),
      " は ",
      ref("explicit_values_of_sector_weights"),
      " のもので、",
    ])],
  },
  {
    id: "note_trace_four_term_plus_eigenvalue_notation",
    targets: ["trace_of_W_power_four_term_formula"],
    title: { tex: String.raw`\check\Lambda_\epsilon \text{ の置き方}` },
    body: [paragraph([
      ref("eigenvalues_of_V_plus"),
      " の ",
      math(String.raw`\check\Lambda_\epsilon`),
      " の置き方。",
    ])],
  },
  {
    id: "note_trace_four_term_hat_eta_projector_relation",
    targets: ["trace_of_W_power_four_term_formula"],
    title: { tex: String.raw`\hat\eta_\epsilon \text{ と } \hat Q_\epsilon \text{ の関係}` },
    body: [paragraph([
      math(String.raw`\hat\eta_\epsilon`),
      " と ",
      math(String.raw`\hat Q_\epsilon`),
      " の関係は ",
      ref("epsilon_eigenvalue_on_hat_Q"),
      " に従う。",
    ])],
  },
]);
