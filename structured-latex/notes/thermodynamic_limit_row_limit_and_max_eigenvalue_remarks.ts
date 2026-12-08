import { defineNotes, paragraph, ref } from "../schema.ts";

export default defineNotes([
  {
    id: "note_maxeig_claim_W_real_is_positive_semidefinite_meaning",
    targets: ["W_real_is_positive_semidefinite"],
    title: { text: "半正定値という呼び方" },
    body: [
      paragraph([
        "行列の呼称について: ",
        "（",
        ref("psd_cauchy_schwarz"),
        " の意味で半正定値）。",
      ]),
    ],
  },
]);
