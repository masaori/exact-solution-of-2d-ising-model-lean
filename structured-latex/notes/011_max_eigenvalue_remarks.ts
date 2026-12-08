import { defineNotes, math, paragraph, ref } from "../schema.ts";

export default defineNotes([
  {
    id: "note_maxeig_claim_real_bilinear_value_of_symmetric_matrix_is_symmetric_scope",
    targets: ["real_bilinear_value_of_symmetric_matrix_is_symmetric"],
    title: { text: "対称な実数の行列の双線型形式を使う範囲" },
    body: [
      paragraph([
        math(String.raw`\mathbb{R}`),
        " を使うのは、",
        ref("psd_cauchy_schwarz"),
        " と熱力学極限の章で、成分が実数の値をとる行列にこの主張を使うためである。証明は ",
        math(String.raw`\mathbb{R}`),
        " の乗法の可換律・結合律と有限和だけを使い、極限・完備性を使わない。",
      ]),
    ],
  },
]);
