import { defineNotes, paragraph, math, displayMath, ref } from "../schema.ts";

// 章「ε の固有値 −1 の側の V^{(−)} とその対角化」（content/eigenvalue_problem_minus_sector_diagonalization.ts）の
// 補足。文書本体ではない。

export default defineNotes([
  {
    id: "note_minus_sector_gamma2_integer_momentum_zero_mode_exception",
    targets: ["gamma_2_theta_integer_momentum_nonzero"],
    title: { text: "非零性の主張から除く零モード" },
    body: [paragraph([
      "零モード ",
      math(String.raw`\mu = M_{\mathrm{col}}`),
      " では ",
      math(String.raw`\theta_{M_{\mathrm{col}}} = 2\pi`),
      "（", ref("integer_momentum_special_values"), "）で ",
      math(String.raw`\sin\theta_{M_{\mathrm{col}}} = 0`),
      "、", math(String.raw`\cos\theta_{M_{\mathrm{col}}} = 1`),
      " となり、この主張は成り立たないことがある（零モードは後の主張で別に扱う）。",
    ])],
  },
  {
    id: "note_minus_sector_gamma_2_zero_mode_off_diagonal_critical_coupling",
    targets: ["gamma_2_at_zero_mode_nonzero_iff"],
    title: { tex: String.raw`A(\theta_{M_{\mathrm{col}}}) \text{ の非対角成分}` },
    body: [
      paragraph([
        "すなわち零モードの ",
        math(String.raw`A(\theta_{M_{\mathrm{col}}})`),
        " の非対角成分が消えるのは ",
        math(String.raw`K_1 = K_2^*`),
        " のときに限る。",
      ]),
    ],
  },
  {
    id: "note_integer_momentum_phase_periodicity_comparison",
    targets: ["integer_momentum_phase_periodicity"],
    title: { text: "整数運動量の位相と半整数運動量の位相" },
    body: [paragraph([
      "(+) の側の ", ref("half_integer_phase_antiperiodicity"), " の右辺が ",
      math(String.raw`-1_{\mathbb C}`), " であるのに対し、整数運動量では ",
      math(String.raw`1_{\mathbb C}`), " になる。",
    ])],
  },
  {
    id: "note_relation_of_gamma_2_general_theta_comparison",
    targets: ["relation_of_gamma_2_general_theta"],
    title: { text: "一般角度の関係式と半整数運動量の関係式" },
    body: [paragraph([
      "(+) の側の ", ref("relation_of_gamma_2_theta_tilde"),
      " の (1)・(2) の等式を、", math(String.raw`\tilde\theta_\mu`),
      " に限らない一般の実数 ", math(String.raw`\theta`),
      " について述べたものである。",
    ])],
  },
  {
    id: "note_relation_of_gamma_2_nonzero_general_theta_numbering",
    targets: ["relation_of_gamma_2_nonzero_general_theta"],
    title: { text: "一般角度の式の番号" },
    body: [paragraph([
      "(3)〜(5) の番号は ", ref("relation_of_gamma_2_theta_tilde"),
      " の番号に合わせた。",
    ])],
  },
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
