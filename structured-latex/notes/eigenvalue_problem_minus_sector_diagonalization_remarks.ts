import { defineNotes, paragraph, math, displayMath, ref } from "../schema.ts";

// 章「ε の固有値 −1 の側の V^{(−)} とその対角化」（content/eigenvalue_problem_minus_sector_diagonalization.ts）の
// 補足。文書本体ではない。

export default defineNotes([
  {
    id: "note_minus_sector_definition_zero_mode_energy_relation_to_kappa",
    targets: ["def_zero_mode_energy", "def_kappa"],
    title: { tex: String.raw`e(0) = -\kappa` },
    body: [
      paragraph([
        ref("def_zero_mode_energy"),
        " の零モードの符号つきエネルギー ",
        math(String.raw`e(0) = 2(K_2^* - K_1)`),
        " は、文書順で後ろの章の ",
        ref("def_kappa"),
        " の ",
        math(String.raw`\kappa = 2K_1 - 2K_2^*`),
        " と符号だけが違う。",
      ]),
      displayMath(String.raw`\begin{aligned}
e(0)
&= 2(K_2^* - K_1)
&&(\because\ \blkref{def_zero_mode_energy}) \\
&= -(2K_1 - 2K_2^*)
&&(\because\ \mathbb{R}\text{ の分配法則と差の定義}) \\
&= -\kappa
&&(\because\ \blkref{def_kappa})
\end{aligned}`),
      paragraph([
        "したがって ",
        ref("gamma_at_zero_is_abs_zero_mode_energy"),
        " の ",
        math(String.raw`\gamma(0) = |e(0)|`),
        " は ",
        math(String.raw`\gamma(0) = |\kappa|`),
        " とも書ける。また ",
        ref("gamma_2_at_zero_mode_nonzero_iff"),
        " の ",
        math(String.raw`e(0) \neq 0`),
        " は ",
        math(String.raw`\kappa \neq 0`),
        " と同じであり、",
        ref("critical_point_iff_kappa_zero"),
        " により、零モードの ",
        math(String.raw`A(\theta_{M_{\mathrm{col}}})`),
        " の非対角成分が消えるのは臨界点 ",
        math(String.raw`\sinh 2K_1 \sinh 2K_2 = 1`),
        " に限る。",
      ]),
      paragraph([
        "符号を ",
        math(String.raw`\kappa`),
        " と逆にとったのは、Schultz–Mattis–Lieb（1964）の (3.36) の ",
        math(String.raw`\varepsilon_0 = 2(K_1^* - K_2)`),
        " に合わせたためである（",
        math(String.raw`K_1`),
        " と ",
        math(String.raw`K_2`),
        " の役割を入れ替えて読む）。Kaufman（1949）の ",
        math(String.raw`\gamma_0`),
        " は ",
        math(String.raw`-e(0) = \kappa`),
        " にあたる。",
        "本文で ",
        math(String.raw`\kappa`),
        " を使わないのは、",
        ref("def_kappa"),
        " が文書順でこの章より後ろにあるからである。",
      ]),
    ],
  },
]);
