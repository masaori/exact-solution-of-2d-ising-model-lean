import { defineNotes, paragraph, math, displayMath, ref } from "../schema.ts";

// 章「ε の固有値 −1 の側の V^{(−)} とその対角化」（content/eigenvalue_problem_minus_sector_diagonalization.ts）の
// 補足。文書本体ではない。

export default defineNotes([
  {
    id: "note_general_theta_eigenvector_abs_positive",
    targets: ["eigenvector_of_A_general_theta"],
    title: { tex: String.raw`r=|\gamma_2(\theta)| \text{ の正値性}` },
    body: [paragraph([
      math(String.raw`a:=\gamma_2(\theta)\neq 0`), " ならば ",
      ref("abs_basic_properties"), " (2) より ",
      math(String.raw`r:=|a|\neq 0`), " である。",
      ref("def_complex_absolute_value"), " の ",
      math(String.raw`r\geq 0`), " と合わせて ",
      math(String.raw`r>0`), " を得る。",
    ])],
  },
  {
    id: "note_constant_c_odd_sector_s1_notation_source",
    targets: ["constant_c_value_odd_sector"],
    title: { tex: String.raw`S_1 \text{ の表記}` },
    body: [paragraph([
      ref("iH_minus_is_real_symmetric"), " の ",
      math(String.raw`S_1 := S_1^{(-)}`), "。",
    ])],
  },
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
      "番号は (1) から振った。(1) の |γ_2(θ)| > 0 は ", ref("relation_of_gamma_2_theta_tilde"),
      " の (3) にあたる。",
    ])],
  },
  {
    id: "note_gamma_2_at_zero_mode_nonzero_iff_off_diagonal",
    targets: ["gamma_2_at_zero_mode_nonzero_iff"],
    title: { tex: String.raw`A(\theta_{M_{\mathrm{col}}}) \text{ の非対角成分が消えるのは } K_1 = K_2^* \text{ のときに限る}` },
    body: [
      paragraph([
        ref("def_gamma1_gamma2_of_theta"),
        " より、零モードの ",
        math(String.raw`A(\theta_{M_{\mathrm{col}}})`),
        " の非対角成分は ",
        math(String.raw`\gamma_2(\theta_{M_{\mathrm{col}}})`),
        " と ",
        math(String.raw`-\gamma_2(-\theta_{M_{\mathrm{col}}})`),
        " である。二つは同時に消えるか、同時に消えない。",
        math(String.raw`\theta := \theta_{M_{\mathrm{col}}}`),
        " と略記する。",
        math(String.raw`\gamma_2(\theta) = 0_{\mathbb C}`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(-\theta)
&= -\overline{\gamma_2(\theta)}
&&\bigl(\because\ \blkref{relation_of_gamma_2_general_theta}\ (1)\bigr)\\
&= -\overline{0_{\mathbb{C}}}
&&(\because\ \gamma_2(\theta) = 0_{\mathbb{C}})\\
&= -0_{\mathbb{C}}
&&(\because\ \blkref{complex_conjugate_of_real_inclusion}\ \text{を}\ r = 0\ \text{で})\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ \text{と}\ \blkref{complex_times_zero_is_zero}\bigr)
\end{aligned}`),
      paragraph([
        "であり、",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb C}`),
        " なら ",
        ref("abs_basic_properties"),
        " (2) より ",
        math(String.raw`|\gamma_2(\theta)| > 0`),
        " なので、",
        ref("relation_of_gamma_2_general_theta"),
        " (2) の ",
        math(String.raw`\gamma_2(\theta)\gamma_2(-\theta) = \left(-|\gamma_2(\theta)|^2\right)_{\mathbb C} \neq 0_{\mathbb C}`),
        " から ",
        math(String.raw`\gamma_2(-\theta) \neq 0_{\mathbb C}`),
        " である。したがって非対角成分が消えることは ",
        math(String.raw`\gamma_2(\theta) = 0_{\mathbb C}`),
        " と同値で、",
        ref("gamma_2_at_zero_mode_nonzero_iff"),
        " によりそれは ",
        math(String.raw`e(0) = 0`),
        " と同値である。",
      ]),
      displayMath(String.raw`\begin{aligned}
&e(0) = 0\\
&\iff 2\left(K_2^* - K_1\right) = 0
&&(\because\ \blkref{def_zero_mode_energy})\\
&\iff K_2^* - K_1 = 0
&&(\because\ \mathbb{R}\ \text{で}\ 2 \neq 0\ \text{の逆数を両辺に掛ける})\\
&\iff K_1 = K_2^*
&&(\because\ \mathbb{R}\ \text{で両辺に}\ K_1\ \text{を足す・引く})
\end{aligned}`),
      paragraph([
        "よって零モードの ",
        math(String.raw`A(\theta_{M_{\mathrm{col}}})`),
        " の非対角成分が消えるのは ",
        math(String.raw`K_1 = K_2^*`),
        " のときに限る。本文の証明はこの言い換えを使わないので、ここに置いた。",
      ]),
    ],
  },
  {
    id: "note_periodicity_of_hat_fermi_comparison",
    targets: ["periodicity_of_hat_fermi"],
    title: { text: "整数運動量の共役添字での値と半整数運動量の側の主張" },
    body: [paragraph([
      "(+) の側の ", ref("periodicity_of_check_fermi"),
      " (3) の整数運動量版である。共役添字が ",
      math(String.raw`M_{\mathrm{col}} + 1 - \mu`), " から ",
      ref("def_hat_index_set"), " の ", math(String.raw`\bar\mu`),
      " に替わり、零モード ", math(String.raw`\mu = M_{\mathrm{col}}`),
      " では ", math(String.raw`\bar\mu = \mu`), " になる。",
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
  {
    id: "note_minus_sector_gamma_2_at_zero_mode_is_i_sinh_sign_and_reading",
    targets: ["gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy"],
    title: { tex: String.raw`\gamma_2(\pm\theta_{M_{\mathrm{col}}}) \text{ の右辺の符号と } -i(\cdot)_{\mathbb C} \text{ の読み}` },
    body: [
      paragraph([
        "右辺は ",
        math(String.raw`e(0)`),
        " の符号を保つ（",
        ref("gamma_2_at_zero_mode_nonzero_iff"),
        " が述べる ",
        math(String.raw`\gamma_2(\theta_{M_{\mathrm{col}}})`),
        " が ",
        math(String.raw`0_{\mathbb C}`),
        " かどうかだけでなく、その値を ",
        math(String.raw`e(0)`),
        " で書く）。",
      ]),
      paragraph([
        "証明の位相の式の ",
        math(String.raw`-i(\cdot)_{\mathbb C}`),
        " の読みは ",
        ref("exp_of_negative_i_two_pi_integer_is_one"),
        " と同じである。",
      ]),
    ],
  },
  {
    id: "note_zero_mode_signed_diagonalization_comparison",
    targets: ["diagonalization_of_A_theta_zero_mode_signed"],
    title: { tex: String.raw`P_0, D_0 \text{ と一般角度の対角化の記法}` },
    body: [
      paragraph([
        math(String.raw`\sqrt{M_{\mathrm{col}}} \in \mathbb{R}`),
        " と分母の読みは ",
        ref("diagonalization_P_D_general_theta"),
        " の ",
        math(String.raw`P_A(\theta)`),
        " と同じで、分数は ",
        ref("def_complex_quotient"),
        " の商である。",
      ]),
      paragraph([
        "右の等式の右辺は ",
        math(String.raw`\bigl(P_0D_0\bigr)P_0^{-1}`),
        " と読む（",
        ref("diagonalization_P_D_general_theta"),
        " と同じ読み方）。",
      ]),
      paragraph([
        ref("diagonalization_P_D_general_theta"),
        " の証明の Step 1 と同じく、",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        "（", math(String.raw`n \to M_{\mathrm{col}}`), "）と ",
        ref("sqrt_of_positive_real_is_positive"),
        " より ", math(String.raw`\sqrt{M_{\mathrm{col}}} > 0`), " である。",
      ]),
    ],
  },
]);
