import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * Part "Eigenvalue problem", chapter "Reduction to the 2×2 matrices A(θ̃_μ) by the discrete Fourier transform". The items that the chapter plan (`tools/chapter-plan.ts`)
 * assigns to this chapter are arranged in dependency order within the chapter. The last block of the chapter claims the goal formula of this chapter.
 */

export default defineBlocks([
  {
    id: "heading_part_eigenvalue_problem",
    kind: "heading",
    level: 1,
    title: { text: "Eigenvalue problem" },
    labels: [],
  },
  {
    id: "heading_chapter_reduction_to_A_theta",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`\text{Reduction to the }2\times2\text{ matrix }A(\tilde\theta_\mu)\text{ by the discrete Fourier transform}` },
    labels: [],
  },
  {
    id: "transfer_matrix_008_definition_delta_M",
    kind: "definition",
    origin: { path: "_old/typst/parts/004_転送行列/007_definition_クロネッカーのデルタ_delta_M.typ", ordinal: 8 },
    title: { tex: String.raw`\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)} \text{}` },
    labels: ["def_delta_M"],
    lean: ["Ising2D.deltaMod"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{N}_{\geq 1}`),
        " and ",
        math(String.raw`\mu,\nu \in \mathbb{Z}`),
        ".",
      ]),
      displayMath(
        String.raw`\delta^{M_{\mathrm{col}}} : \mathbb{Z}\times\mathbb{Z}\longrightarrow\mathbb{C},\qquad
\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)} :=
\begin{cases}
1 & (\mu \equiv \nu \pmod{M_{\mathrm{col}}}) \\
0 & (\mu \not\equiv \nu \pmod{M_{\mathrm{col}}})
\end{cases}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-09-20: M を正の自然数、μ,ν を整数として明記し、δ^M の定義域と値域を ℤ×ℤ→ℂ とした。Lean の M : ℕ, M ≠ 0 および SageMath の正の M という検査範囲に仮定を同期した。合同条件は変えていない。",
      ],
    },
  },
  {
    id: "transfer_matrix_009_claim_exp_sum",
    kind: "claim",
    origin: { path: "_old/typst/parts/004_転送行列/008_claim_指数関数の和とクロネッカーのデルタの関係.typ", ordinal: 9 },
    title: null,
    labels: ["exp_sum"],
    lean: ["Ising2D.expPhasePositive_sum"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{N}_{\geq 1}`),
        " is fixed; for ",
        math(String.raw`k \in \mathbb{Z}`),
        ",",
      ]),
      displayMath(
        String.raw`\sum_{j=1}^{M_{\mathrm{col}}} \exp\!\left(\frac{2\pi i j k}{M_{\mathrm{col}}}\right) = M_{\mathrm{col}}\,\delta^{(M_{\mathrm{col}})}_{(k,0)}`,
      ),
      paragraph([
        "This formula omits the symbols of the images. The summation variable ",
        math(String.raw`j`),
        " runs over the natural numbers from ",
        math(String.raw`1`),
        " to ",
        math(String.raw`M_{\mathrm{col}}`),
        ". Write the standard inclusion of the natural numbers into the integers of ",
        ref("def_theta_tilde"),
        " as ",
        math(String.raw`\iota_{\mathbb N\to\mathbb Z}`),
        ", the inclusion of ",
        ref("inclusion_zz_to_rr"),
        " as ",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}`),
        ", and the image under ",
        ref("inclusion_rr_to_cc"),
        " as ",
        math(String.raw`r_{\mathbb C}`),
        " (",
        math(String.raw`r\in\mathbb R`),
        "). With ",
        math(String.raw`j_{\mathbb Z} := \iota_{\mathbb N\to\mathbb Z}(j)`),
        ", ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb Z} := \iota_{\mathbb N\to\mathbb Z}(M_{\mathrm{col}})`),
        ", ",
        math(String.raw`j_{\mathbb R} := \iota_{\mathbb Z\to\mathbb R}(j_{\mathbb Z})`),
        ", ",
        math(String.raw`k_{\mathbb R} := \iota_{\mathbb Z\to\mathbb R}(k)`),
        ", ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R} := \iota_{\mathbb Z\to\mathbb R}((M_{\mathrm{col}})_{\mathbb Z})`),
        " and ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb C} := ((M_{\mathrm{col}})_{\mathbb R})_{\mathbb C}`),
        ", the term on the left-hand side stands for ",
        math(String.raw`\exp\bigl(i\,(2\pi j_{\mathbb R}k_{\mathbb R}/(M_{\mathrm{col}})_{\mathbb R})_{\mathbb C}\bigr)`),
        " and the right-hand side stands for ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(k,0)}`),
        ". Here ",
        math(String.raw`\pi\in\mathbb R`),
        " is the number pi of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        ", ",
        math(String.raw`2\in\mathbb R`),
        " is the real number defined in ",
        ref("def_real_two"),
        ", ",
        math(String.raw`i`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        ", ",
        math(String.raw`\exp`),
        " is the complex exp of ",
        ref("def_scalar_exp"),
        ", ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}_{(k,0)}\in\mathbb C`),
        " is the value of ",
        ref("def_delta_M"),
        ", and the product on the right-hand side and the sum on the left-hand side are those of ",
        math(String.raw`\mathbb C`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Since ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb Z} \in \mathbb{Z}_{\geq 1}`),
        ", ",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        " gives ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R} \geq 1_{\mathbb R} > 0_{\mathbb R}`),
        " (", ref("real_zero_less_than_one"), ")",
        ", and hence ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R} \neq 0_{\mathbb R}`),
        ". A fraction ",
        math(String.raw`y/z`),
        " is, by ",
        ref("def_real_quotient"),
        ", ",
        math(String.raw`y\,z^{-1}`),
        ".",
        math(String.raw`k \equiv 0 \pmod{M_{\mathrm{col}}}`),
        ": we distinguish cases according to whether this holds or not.",
      ]),
      paragraph([
        math(String.raw`(a)\; k \equiv 0 \pmod{M_{\mathrm{col}}}`),
        ". We have ",
        math(String.raw`k = l\,(M_{\mathrm{col}})_{\mathbb Z}`),
        " for some ",
        math(String.raw`l \in \mathbb{Z}`),
        "; fix it and write ",
        math(String.raw`l_{\mathbb R} := \iota_{\mathbb Z\to\mathbb R}(l)`),
        ". For each ",
        math(String.raw`j`),
        ", the real number in the exponent is",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{2\pi j_{\mathbb R}k_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&= \frac{2\pi j_{\mathbb R}\,\iota_{\mathbb Z\to\mathbb R}\bigl(l\,(M_{\mathrm{col}})_{\mathbb Z}\bigr)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ k = l\,(M_{\mathrm{col}})_{\mathbb Z}\bigr) \\
&= \frac{2\pi j_{\mathbb R}\bigl(l_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\bigr)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_product}\ (a \to l,\ b \to (M_{\mathrm{col}})_{\mathbb Z})\bigr) \\
&= \Bigl(2\pi j_{\mathbb R}\bigl(l_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\bigr)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\bigr) \\
&= \bigl(2\pi\,(l_{\mathbb R}j_{\mathbb R})\bigr)\bigl((M_{\mathrm{col}})_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}^{-1}\bigr)
&&(\because\ \mathbb R\ \text{: associativity and commutativity of the product}) \\
&= \bigl(2\pi\,(l_{\mathbb R}j_{\mathbb R})\bigr)\,1_{\mathbb R}
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{: multiplicative inverse}\ ((M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R})\bigr) \\
&= 2\pi\,(l_{\mathbb R}j_{\mathbb R})
&&(\because\ 1_{\mathbb R}\ \text{is the multiplicative identity of}\ \mathbb R\ \text{}) \\
&= 2\pi\,\iota_{\mathbb Z\to\mathbb R}(l\,j_{\mathbb Z})
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_product}\ (a \to l,\ b \to j_{\mathbb Z})\ \text{from right to left}\bigr)
\end{aligned}`,
      ),
      paragraph(["Using this,"]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{j=1}^{M_{\mathrm{col}}} \exp\!\left(i\left(\frac{2\pi j_{\mathbb R}k_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C}\right)
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp\!\left(i\bigl(2\pi\,\iota_{\mathbb Z\to\mathbb R}(l\,j_{\mathbb Z})\bigr)_{\mathbb C}\right)
&&(\because\ \text{the chain above, applied to each term}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} 1_{\mathbb C}
&&\bigl(\because\ \blkref{exp_of_i_two_pi_integer_is_one}\ (n \to l\,j_{\mathbb Z})\ \text{applied to each term}\bigr) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} (1_{\mathbb R})_{\mathbb C}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{: abbreviation}\ 1_{\mathbb C} = (1_{\mathbb R})_{\mathbb C}\bigr) \\
&= \sum_{j'=1}^{(M_{\mathrm{col}})_{\mathbb Z}} (1_{\mathbb R})_{\mathbb C}
&&\bigl(\because\ \text{reindex the sum by}\ j' := j_{\mathbb Z}\ \text{; }\blkref{def_theta_tilde}\ \text{: since}\ \iota_{\mathbb N\to\mathbb Z}\ \text{preserves the unit and sums, it sends}\ j = 1, \dots, M_{\mathrm{col}}\ \text{to}\ j' = 1, \dots, (M_{\mathrm{col}})_{\mathbb Z}\ \text{in order}\bigr) \\
&= \Bigl(\sum_{j'=1}^{(M_{\mathrm{col}})_{\mathbb Z}} 1_{\mathbb R}\Bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to (M_{\mathrm{col}})_{\mathbb Z},\ j \to j',\ r_{j'} \to 1_{\mathbb R})\bigr) \\
&= \bigl((M_{\mathrm{col}})_{\mathbb R}\,1_{\mathbb R}\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{finite_sum_of_constant_real_number}\ (m \to (M_{\mathrm{col}})_{\mathbb Z},\ r \to 1_{\mathbb R})\bigr) \\
&= \bigl((M_{\mathrm{col}})_{\mathbb R}\bigr)_{\mathbb C}
&&(\because\ 1_{\mathbb R}\ \text{is the multiplicative identity of}\ \mathbb R\ \text{}) \\
&= (M_{\mathrm{col}})_{\mathbb C}\,1_{\mathbb C}
&&\bigl(\because\ 1_{\mathbb C}\ \text{is the multiplicative identity of}\ \mathbb C\ \text{}\ (\blkref{complex_numbers_form_a_field})\ \text{, from right to left}\bigr) \\
&= (M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(k,0)}
&&(\because\ k \equiv 0 \pmod{M_{\mathrm{col}}}\ \text{, so}\ \delta^{(M_{\mathrm{col}})}_{(k,0)} = 1_{\mathbb C}\ \text{, }\blkref{def_delta_M})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`(b)\; k \not\equiv 0 \pmod{M_{\mathrm{col}}}`),
        ". Set ",
        math(String.raw`x := 2\pi k_{\mathbb R}/(M_{\mathrm{col}})_{\mathbb R} \in \mathbb{R}`),
        " and ",
        math(String.raw`r := \exp(i\,x_{\mathbb C}) \in \mathbb{C}`),
        ". First, we write the term for each ",
        math(String.raw`j`),
        " as a power of ",
        math(String.raw`r`),
        " (",
        ref("def_power_of_complex_number"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
j_{\mathbb R}\,x
&= j_{\mathbb R}\bigl((2\pi k_{\mathbb R})(M_{\mathrm{col}})_{\mathbb R}^{-1}\bigr)
&&\bigl(\because\ x\ \text{: its definition, and}\ \blkref{def_real_quotient}\bigr) \\
&= (2\pi j_{\mathbb R}k_{\mathbb R})(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&(\because\ \mathbb R\ \text{: associativity and commutativity of the product}) \\
&= \frac{2\pi j_{\mathbb R}k_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{from right to left}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\exp\!\left(i\left(\frac{2\pi j_{\mathbb R}k_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C}\right)
&= \exp\bigl(i\,(j_{\mathbb R}\,x)_{\mathbb C}\bigr)
&&(\because\ \text{the preceding chain}) \\
&= \exp\bigl(i\,\bigl((j_{\mathbb R})_{\mathbb C}\,x_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to j_{\mathbb R},\ b \to x)\ \text{from right to left}\bigr) \\
&= \exp\bigl((j_{\mathbb R})_{\mathbb C}\,(i\,x_{\mathbb C})\bigr)
&&\bigl(\because\ \mathbb C\ \text{: associativity and commutativity of the product}\ (\blkref{complex_numbers_form_a_field})\bigr) \\
&= \exp(i\,x_{\mathbb C})^{\,j_{\mathbb Z}}
&&\bigl(\because\ \blkref{complex_exp_of_natural_number_multiple_is_power}\ (n \to j_{\mathbb Z},\ z \to i\,x_{\mathbb C})\bigr) \\
&= r^{\,j_{\mathbb Z}}
&&(\because\ r\ \text{: its definition})
\end{aligned}`,
      ),
      paragraph([
        "Second, we show ",
        math(String.raw`r^{(M_{\mathrm{col}})_{\mathbb Z}} = 1_{\mathbb C}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(M_{\mathrm{col}})_{\mathbb R}\,x
&= (M_{\mathrm{col}})_{\mathbb R}\bigl((2\pi k_{\mathbb R})(M_{\mathrm{col}})_{\mathbb R}^{-1}\bigr)
&&\bigl(\because\ x\ \text{: its definition, and}\ \blkref{def_real_quotient}\bigr) \\
&= (2\pi k_{\mathbb R})\bigl((M_{\mathrm{col}})_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}^{-1}\bigr)
&&(\because\ \mathbb R\ \text{: associativity and commutativity of the product}) \\
&= (2\pi k_{\mathbb R})\,1_{\mathbb R}
&&\bigl(\because\ \blkref{def_real_quotient}\ \text{: multiplicative inverse}\ ((M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R})\bigr) \\
&= 2\pi k_{\mathbb R}
&&(\because\ 1_{\mathbb R}\ \text{is the multiplicative identity of}\ \mathbb R\ \text{})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
r^{(M_{\mathrm{col}})_{\mathbb Z}}
&= \exp(i\,x_{\mathbb C})^{(M_{\mathrm{col}})_{\mathbb Z}}
&&(\because\ r\ \text{: its definition}) \\
&= \exp\bigl(((M_{\mathrm{col}})_{\mathbb R})_{\mathbb C}\,(i\,x_{\mathbb C})\bigr)
&&\bigl(\because\ \blkref{complex_exp_of_natural_number_multiple_is_power}\ (n \to (M_{\mathrm{col}})_{\mathbb Z},\ z \to i\,x_{\mathbb C})\ \text{from right to left}\bigr) \\
&= \exp\bigl(i\,\bigl(((M_{\mathrm{col}})_{\mathbb R})_{\mathbb C}\,x_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \mathbb C\ \text{: associativity and commutativity of the product}\ (\blkref{complex_numbers_form_a_field})\bigr) \\
&= \exp\bigl(i\,((M_{\mathrm{col}})_{\mathbb R}\,x)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to (M_{\mathrm{col}})_{\mathbb R},\ b \to x)\bigr) \\
&= \exp\bigl(i\,(2\pi k_{\mathbb R})_{\mathbb C}\bigr)
&&(\because\ \text{the preceding chain}) \\
&= 1_{\mathbb C}
&&\bigl(\because\ \blkref{exp_of_i_two_pi_integer_is_one}\ (n \to k)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Third, we show ",
        math(String.raw`r \neq 1_{\mathbb C}`),
        " by contradiction. Assume ",
        math(String.raw`r = 1_{\mathbb C}`),
        ". By Euler's formula of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " and the product and sum of ",
        ref("inclusion_rr_to_cc"),
        ", ",
        ref("def_imaginary_unit"),
        ", and ",
        ref("definition_of_cc"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(1_{\mathbb R},\ 0_{\mathbb R})
&= 1_{\mathbb C}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr) \\
&= r
&&(\because\ \text{assumption}) \\
&= \exp(i\,x_{\mathbb C})
&&(\because\ r\ \text{: its definition}) \\
&= (\cos x)_{\mathbb C} + i\,(\sin x)_{\mathbb C}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: Euler's formula}\ (\theta \to x)\bigr) \\
&= (\cos x,\ 0_{\mathbb R}) + (0_{\mathbb R},\ 1_{\mathbb R})(\sin x,\ 0_{\mathbb R})
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{at two places, }\blkref{def_imaginary_unit}\bigr) \\
&= (\cos x,\ 0_{\mathbb R}) + \bigl(0_{\mathbb R}\sin x - 1_{\mathbb R}0_{\mathbb R},\ 0_{\mathbb R}0_{\mathbb R} + 1_{\mathbb R}\sin x\bigr)
&&\bigl(\because\ \blkref{definition_of_cc}\ \text{: product}\bigr) \\
&= \bigl(\cos x + (0_{\mathbb R}\sin x - 1_{\mathbb R}0_{\mathbb R}),\ 0_{\mathbb R} + (0_{\mathbb R}0_{\mathbb R} + 1_{\mathbb R}\sin x)\bigr)
&&\bigl(\because\ \blkref{definition_of_cc}\ \text{: sum}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "and, since two elements of the underlying set of ",
        ref("definition_of_cc"),
        ", ",
        math(String.raw`\mathbf{C} = \mathbf{R}^2`),
        ", are equal exactly when their components are equal, comparing the first components gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\cos x
&= \cos x + 0_{\mathbb R}
&&(\because\ 0_{\mathbb R}\ \text{is the additive identity of}\ \mathbb R\ \text{}\ (\blkref{set_and_algebra_notation})\ \text{, from right to left}) \\
&= \cos x + (0_{\mathbb R} - 0_{\mathbb R})
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0_{\mathbb R})\ \text{from right to left}\bigr) \\
&= \cos x + (0_{\mathbb R} - 1_{\mathbb R}0_{\mathbb R})
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to 1_{\mathbb R})\ \text{from right to left}\bigr) \\
&= \cos x + (0_{\mathbb R}\sin x - 1_{\mathbb R}0_{\mathbb R})
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to \sin x)\ \text{from right to left}\bigr) \\
&= 1_{\mathbb R}
&&(\because\ \text{first component of the preceding chain})
\end{aligned}`,
      ),
      paragraph([
        "follows. By the points where the cosine equals 1 of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " (",
        math(String.raw`\theta \to x`),
        "), we have ",
        math(String.raw`x = 2\pi\,m_{\mathbb R}`),
        " for some ",
        math(String.raw`m \in \mathbb{Z}`),
        " (",
        math(String.raw`m_{\mathbb R} := \iota_{\mathbb Z\to\mathbb R}(m)`),
        "). Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2\pi k_{\mathbb R}
&= (M_{\mathrm{col}})_{\mathbb R}\,x
&&(\because\ \text{the second real chain, from right to left}) \\
&= (M_{\mathrm{col}})_{\mathbb R}\,(2\pi\,m_{\mathbb R})
&&(\because\ x = 2\pi\,m_{\mathbb R}) \\
&= 2\pi\,\bigl(m_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\bigr)
&&(\because\ \mathbb R\ \text{: associativity and commutativity of the product}) \\
&= 2\pi\,\iota_{\mathbb Z\to\mathbb R}\bigl(m\,(M_{\mathrm{col}})_{\mathbb Z}\bigr)
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_product}\ (a \to m,\ b \to (M_{\mathrm{col}})_{\mathbb Z})\ \text{from right to left}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Here ",
        ref("pi_is_positive"),
        " gives ",
        math(String.raw`0 < \pi`),
        "; ",
        ref("def_real_two"),
        " gives ",
        math(String.raw`2 = 1 + 1`),
        ", and ",
        ref("set_and_algebra_notation"),
        " gives, in the ordered field ",
        math(String.raw`\mathbb R`),
        ", ",
        math(String.raw`0 < 1`),
        ", from which ",
        math(String.raw`0 < 2`),
        " follows. By ",
        ref("real_product_of_positives_is_positive"),
        ", ",
        math(String.raw`0 < 2\pi`),
        " and therefore ",
        math(String.raw`2\pi \neq 0`),
        ", so multiplying both sides by ",
        math(String.raw`(2\pi)^{-1}`),
        " gives ",
        math(String.raw`k_{\mathbb R} = \iota_{\mathbb Z\to\mathbb R}(m\,(M_{\mathrm{col}})_{\mathbb Z})`),
        ". Setting ",
        math(String.raw`a := k - m\,(M_{\mathrm{col}})_{\mathbb Z} \in \mathbb{Z}`),
        ", ",
        ref("inclusion_zz_to_rr_preserves_difference"),
        " gives ",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}(a) = k_{\mathbb R} - \iota_{\mathbb Z\to\mathbb R}(m\,(M_{\mathrm{col}})_{\mathbb Z}) = 0_{\mathbb R}`),
        ". If ",
        math(String.raw`a \geq 1`),
        ", then ",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        " gives ",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}(a) \geq 1_{\mathbb R} > 0_{\mathbb R}`),
        " (", ref("real_zero_less_than_one"), ")",
        ", a contradiction. If ",
        math(String.raw`a \leq -1`),
        ", then ",
        math(String.raw`0 - a \geq 1`),
        ", so the same claim gives ",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}(0 - a) \geq 1_{\mathbb R}`),
        "; but ",
        ref("inclusion_zz_to_rr_preserves_difference"),
        " and ",
        ref("inclusion_zz_to_rr"),
        " with ",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}) = 0_{\mathbb R}`),
        " give ",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}(0 - a) = 0_{\mathbb R} - 0_{\mathbb R} = 0_{\mathbb R}`),
        " (",
        ref("real_minus_zero_is_self"),
        "), a contradiction. Hence ",
        math(String.raw`a = 0`),
        ", that is, ",
        math(String.raw`k = m\,(M_{\mathrm{col}})_{\mathbb Z}`),
        ", which contradicts ",
        math(String.raw`k \not\equiv 0 \pmod{M_{\mathrm{col}}}`),
        ". Therefore ",
        math(String.raw`r \neq 1_{\mathbb C}`),
        ", and ",
        ref("finite_geometric_sum_in_cc"),
        " gives ",
        math(String.raw`1_{\mathbb C} - r \in \mathbb{C}^{\times}`),
        ". Using these,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{j=1}^{M_{\mathrm{col}}} \exp\!\left(i\left(\frac{2\pi j_{\mathbb R}k_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C}\right)
&= \sum_{j=1}^{M_{\mathrm{col}}} r^{\,j_{\mathbb Z}}
&&(\because\ \text{the first chain, applied to each term}) \\
&= \sum_{j'=1}^{(M_{\mathrm{col}})_{\mathbb Z}} r^{\,j'}
&&\bigl(\because\ \text{reindex the sum by}\ j' := j_{\mathbb Z}\ \text{; }\blkref{def_theta_tilde}\ \text{: since}\ \iota_{\mathbb N\to\mathbb Z}\ \text{preserves the unit and sums, it sends}\ j = 1, \dots, M_{\mathrm{col}}\ \text{to}\ j' = 1, \dots, (M_{\mathrm{col}})_{\mathbb Z}\ \text{in order}\bigr) \\
&= \frac{r\,\bigl(1_{\mathbb C} - r^{(M_{\mathrm{col}})_{\mathbb Z}}\bigr)}{1_{\mathbb C} - r}
&&\bigl(\because\ \blkref{finite_geometric_sum_in_cc}\ (n \to (M_{\mathrm{col}})_{\mathbb Z},\ j \to j'\text{; the third step gives}\ r \neq 1_{\mathbb C})\bigr) \\
&= \frac{r\,(1_{\mathbb C} - 1_{\mathbb C})}{1_{\mathbb C} - r}
&&(\because\ \text{the second step gives}\ r^{(M_{\mathrm{col}})_{\mathbb Z}} = 1_{\mathbb C}) \\
&= \frac{r\,\bigl(1_{\mathbb C} + (-1_{\mathbb C})\bigr)}{1_{\mathbb C} - r}
&&\bigl(\because\ \blkref{def_complex_difference}\bigr) \\
&= \frac{r\,0_{\mathbb C}}{1_{\mathbb C} - r}
&&\bigl(\because\ \mathbb C\ \text{: additive inverse}\ (\blkref{complex_numbers_form_a_field})\bigr) \\
&= \frac{0_{\mathbb C}}{1_{\mathbb C} - r}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to r)\bigr) \\
&= 0_{\mathbb C}\,(1_{\mathbb C} - r)^{-1}
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to 0_{\mathbb C},\ w \to 1_{\mathbb C} - r)\bigr) \\
&= 0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\ (z \to (1_{\mathbb C} - r)^{-1})\bigr) \\
&= (M_{\mathrm{col}})_{\mathbb C}\,0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to (M_{\mathrm{col}})_{\mathbb C})\ \text{from right to left}\bigr) \\
&= (M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(k,0)}
&&(\because\ k \not\equiv 0 \pmod{M_{\mathrm{col}}}\ \text{, so}\ \delta^{(M_{\mathrm{col}})}_{(k,0)} = 0_{\mathbb C}\ \text{, }\blkref{def_delta_M})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-09-20: M を正の自然数として明記し、約分に使う M≠0 の根拠を補った。Lean の M : ℕ, hM : M ≠ 0 および SageMath の M = 1,...,12 という検査範囲に仮定を同期した。主張の数学的内容は変えていない。",
        "2026-12-13: 代表の指示（実数の cos・sin・π は real_cos_sin_and_pi_used_without_proof の性質を持ち込み、複素数の exp の性質は代数的に導く）で証明を組み直した。像の記号の読みを主張に書いた（式は不変）。(a) は cos 2πlj = 1・sin 2πlj = 0 の行を exp_of_i_two_pi_integer_is_one に、(b) は r ≠ 1 を Euler の公式の第 1 成分と余弦が 1 になる点からの背理法に、r^j = exp(…) を complex_exp_of_natural_number_multiple_is_power に、等比数列の和を finite_geometric_sum_in_cc に、r^M = 1 を exp_of_i_two_pi_integer_is_one に替えた。",
        "2026-12-13: 主張の像の記号の読みに、π が real_cos_sin_and_pi_used_without_proof の円周率、2 が def_real_two の実数であること、ι_{ℕ→ℤ} が def_theta_tilde の標準包含であることを書いた。(b) の finite_geometric_sum_in_cc を引く前に、自然数の添字 j を整数の添字 j' := j_ℤ（1 から (M_col)_ℤ まで）へ付け替える行を足した。",
        "2026-12-13: (a) の鎖でも、real_inclusion_preserves_finite_sum（m → (M_col)_ℤ）を引く前に、自然数の添字 j を整数の添字 j' := j_ℤ（1 から (M_col)_ℤ まで）へ付け替える行を (b) と同じく足した。",
      ],
    },
  },
  {
    id: "Z_Y_anticommutation_001_claim_anticommutation_relations_Z_and_Y",
    kind: "claim",
    standing: "mainTheorem",
    origin: {
      path: "_old/typst/parts/006_ZとYの反交換関係/000_claim_Z_muとZ_nuとY_muとY_nuの反交換関係.typ",
      ordinal: 1,
    },
    title: { tex: String.raw`Z\text{ and }Y\text{: anticommutation relations}` },
    labels: ["anticommutator_of_Z_and_Y"],
    lean: ["Ising2D.anticomm_Z_Z", "Ising2D.anticomm_Z_Y", "Ising2D.anticomm_Y_Y"],
    statement: [
      displayMath(
        String.raw`[Z_\mu, Z_\nu]_+ = 2I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})} \delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}, \quad
[Z_\mu, Y_\nu]_+ = 0, \quad
[Y_\mu, Y_\nu]_+ = 2I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})} \delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}`,
      ),
    ],
    proof: [
      paragraph([
        "We fix the notation. Let ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        "), and let ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " be the identity matrix of ",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2^{M_{\mathrm{col}}}`),
        ". By ",
        ref("kronecker_product_rule"),
        " (2),",
        math(String.raw`\ I\boxtimes\cdots\boxtimes I = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " (the left-hand side is the Kronecker product of ",
        math(String.raw`M_{\mathrm{col}}`),
        " factors). ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z \in \mathrm{Mat}(2,\mathbb{C})`),
        " are the Pauli matrices defined in ",
        ref("def_pauli_matrices"),
        ".",
      ]),
      paragraph([
        "On the indices. The matrices ",
        math(String.raw`Z_m, Y_m`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        " are defined for ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", and are extended with period ",
        math(String.raw`M_{\mathrm{col}}`),
        " by ",
        math(String.raw`Z_{M_{\mathrm{col}}+1} := Z_1`),
        " and ",
        math(String.raw`Y_{M_{\mathrm{col}}+1} := Y_1`),
        ". Hence ",
        math(String.raw`Z_\mu, Y_\nu`),
        " are determined only by the residue classes of the indices modulo ",
        math(String.raw`M_{\mathrm{col}}`),
        ", and we may take the representatives ",
        math(String.raw`\mu,\nu \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". In this range, ",
        math(String.raw`\mu \equiv \nu \pmod M_{\mathrm{col}} \iff \mu = \nu`),
        ", so",
      ]),
      displayMath(
        String.raw`\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)} =
\begin{cases}
1 & (\mu = \nu) \\
0 & (\mu \neq \nu)
\end{cases}
\qquad (\mu,\nu \in \{1,\dots,M_{\mathrm{col}}\})
\qquad\bigl(\because\ \blkref{def_delta_M}\text{: definition}\bigr)`,
      ),
      paragraph([
        "Representation by Kronecker products. For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", since ",
        math(String.raw`\sigma_k^a`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        " is the Kronecker product whose ",
        math(String.raw`k`),
        "-th factor alone is ",
        math(String.raw`\sigma^a`),
        " and whose other factors are ",
        math(String.raw`I`),
        ", and by ",
        ref("kronecker_product_rule"),
        " (1) (the product of Kronecker products is the site-wise product) and ",
        math(String.raw`I\sigma^a = \sigma^a I = \sigma^a`),
        ",",
      ]),
      displayMath(
        String.raw`\sigma_1^x\cdots\sigma_{m-1}^x\,\sigma_m^a
= \overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(m-1)\text{th}}
\boxtimes\overbrace{\sigma^a}^{m\text{th}}
\boxtimes\overbrace{I}^{(m+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}
\quad (a \in \{x,y,z\})`,
      ),
      paragraph([
        "holds. In particular, by the definition in ",
        ref("def_transfer_matrix_symbols"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_\mu &= \overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}
&&\bigl(\because\ \blkref{def_transfer_matrix_symbols}\text{: definition of }Z_\mu\text{, and reading the preceding representation with }a=z\text{}\bigr)\\
Y_\mu &= \overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}
&&\bigl(\because\ \blkref{def_transfer_matrix_symbols}\text{: definition of }Y_\mu\text{, and reading the preceding representation with }a=y\text{}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(When ",
        math(String.raw`\mu = 1`),
        ", there is no factor to the left of the 1st factor.) In this edge case, too, the representation agrees with the definition by the following chain.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_1
&= \sigma^z\boxtimes I\boxtimes\cdots\boxtimes I
&&\bigl(\because\ \text{reading the Kronecker product representation above with }\mu=1\text{}\bigr)\\
&= \sigma_1^z
&&\bigl(\because\ \blkref{def_transfer_matrix_symbols}\text{: definition of }\sigma_1^z\text{}\bigr)\\[2mm]
Y_1
&= \sigma^y\boxtimes I\boxtimes\cdots\boxtimes I
&&\bigl(\because\ \text{reading the Kronecker product representation above with }\mu=1\text{}\bigr)\\
&= \sigma_1^y
&&\bigl(\because\ \blkref{def_transfer_matrix_symbols}\text{: definition of }\sigma_1^y\text{}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Also, when ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        ", there is no factor to the right of the ",
        math(String.raw`M_{\mathrm{col}}`),
        "-th factor.",
      ]),

      paragraph([
        "In what follows, we fix ",
        math(String.raw`\mu,\nu \in \{1,\dots,M_{\mathrm{col}}\}`),
        " and prove the 3 formulas in turn.",
      ]),

      paragraph([
        "First formula: ",
        math(String.raw`[Z_\mu, Z_\nu]_+ = 2I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}`),
        ".",
      ]),
      paragraph([
        "When ",
        math(String.raw`\mu = \nu`),
        ", taking the product factor by factor,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_\mu Z_\mu
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^z\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= \overbrace{I}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{I}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^z\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x\sigma^x = I.\ \blkref{pauli_matrix_products}) \\
&= \overbrace{I}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{I}^{(\mu-1)\text{th}}
\boxtimes\overbrace{I}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^z\sigma^z = I.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
&&(\because\ II = I) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \blkref{kronecker_product_rule}\text{: the identity matrix rule})
\end{aligned}`,
      ),
      paragraph([
        "holds, and hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Z_\mu, Z_\mu]_+
&= Z_\mu Z_\mu + Z_\mu Z_\mu
&&(\because\ \text{definition of the anticommutator}) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})} + I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \text{the computation above applied at 2 places}) \\
&= 2 I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \text{sum of the same matrix}) \\
&= (2\cdot 1_{\mathbb{C}})\,I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \blkref{complex_numbers_form_a_field}\text{: the multiplicative identity}) \\
&= 2 I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\delta^{(M_{\mathrm{col}})}_{(\mu,\mu)}
&&(\because\ \delta^{(M_{\mathrm{col}})}_{(\mu,\mu)} = 1)
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`\mu < \nu`),
        ", writing ",
        math(String.raw`Z_\mu, Z_\nu`),
        " as Kronecker products and taking the product site by site,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_\mu Z_\nu
&= \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right) \\
&\qquad \cdot \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^x}^{\mu\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes\overbrace{I}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right)
&&(\because\ \text{the representation by Kronecker products above}) \\
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{(I\sigma^x)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(I\sigma^x)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(I\sigma^z)}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^x\sigma^x = II = I,\ I\sigma^a = \sigma^a)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Z_\nu Z_\mu
&= \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^x}^{\mu\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes\overbrace{I}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right) \\
&\qquad \cdot \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right)
&&(\because\ \text{the representation by Kronecker products above}) \\
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{(\sigma^x I)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x I)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(\sigma^z I)}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^x\sigma^x = II = I,\ \sigma^a I = \sigma^a)
\end{aligned}`,
      ),
      paragraph([
        "The 2 results differ only in the ",
        math(String.raw`\mu`),
        "-th factor, where ",
        math(String.raw`\sigma^x\sigma^z = -\,\sigma^z\sigma^x`),
        " (",
        ref("pauli_matrix_products"),
        "). By the ",
        math(String.raw`\mathbb{C}`),
        "-linearity of the Kronecker product in the ",
        math(String.raw`\mu`),
        "-th factor (",
        ref("kronecker_multilinear"),
        "), the scalar ",
        math(String.raw`-1`),
        " comes out, and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_\nu Z_\mu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \text{the computation above}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-(-\,\sigma^x\sigma^z))}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{matrix_double_negation}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-\,\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^z\sigma^x = -\,\sigma^x\sigma^z.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{((-1_{\mathbb{C}})\,\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= (-1_{\mathbb{C}})\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{kronecker_multilinear}\text{: linearity in the }\mu\text{-th factor}) \\
&= -\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= -\,Z_\mu Z_\nu
&&(\because\ \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Z_\mu, Z_\nu]_+
&= Z_\mu Z_\nu + Z_\nu Z_\mu
&&(\because\ \text{definition of the anticommutator}) \\
&= Z_\mu Z_\nu + (-\,Z_\mu Z_\nu)
&&(\because\ \text{the preceding equality}) \\
&= 0
&&(\because\ \text{additive inverse})
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`\mu > \nu`),
        ", the same computation as above holds with the roles of ",
        math(String.raw`\mu`),
        " and ",
        math(String.raw`\nu`),
        " interchanged. The factor-by-factor products are",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_\mu Z_\nu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule, and}\ \sigma^x\sigma^x = II = I) \\
Z_\nu Z_\mu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule, and}\ \sigma^x\sigma^x = II = I)
\end{aligned}`,
      ),
      paragraph([
        "hold (for the factors ",
        math(String.raw`i < \nu`),
        ", ",
        math(String.raw`\sigma^x\sigma^x = I`),
        "; for ",
        math(String.raw`\nu < i < \mu`),
        ", one of the two is ",
        math(String.raw`I`),
        ", so ",
        math(String.raw`\sigma^x`),
        "; in the ",
        math(String.raw`\mu`),
        "-th factor, one of the two is ",
        math(String.raw`I`),
        ", so ",
        math(String.raw`\sigma^z`),
        "; for ",
        math(String.raw`i > \mu`),
        ", ",
        math(String.raw`II = I`),
        "), and they differ only in the ",
        math(String.raw`\nu`),
        "-th factor, where ",
        math(String.raw`\sigma^z\sigma^x = -\,\sigma^x\sigma^z`),
        " (",
        ref("pauli_matrix_products"),
        "). By the ",
        math(String.raw`\mathbb{C}`),
        "-linearity of the Kronecker product in the ",
        math(String.raw`\nu`),
        "-th factor (",
        ref("kronecker_multilinear"),
        "), we take the scalar ",
        math(String.raw`-1`),
        " out and get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_\nu Z_\mu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \text{the computation above}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-\,\sigma^x\sigma^z)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^z\sigma^x = -\,\sigma^x\sigma^z.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{((-1_{\mathbb{C}})\,\sigma^x\sigma^z)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= (-1_{\mathbb{C}})\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{kronecker_multilinear}\text{: linearity in the }\nu\text{-th factor}) \\
&= -\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= -\,Z_\mu Z_\nu
&&(\because\ \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Z_\mu, Z_\nu]_+
&= Z_\mu Z_\nu + Z_\nu Z_\mu
&&(\because\ \text{definition of the anticommutator}) \\
&= Z_\mu Z_\nu + (-\,Z_\mu Z_\nu)
&&(\because\ \text{the preceding equality}) \\
&= 0
&&(\because\ \text{additive inverse})
\end{aligned}`,
      ),
      paragraph([
        "Hence for ",
        math(String.raw`\mu \neq \nu`),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Z_\mu, Z_\nu]_+
&= O
&&(\because\ \text{the two cases above}) \\
&= 0_{\mathbb{C}}\,I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= (2\cdot 0_{\mathbb{C}})\,I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \blkref{complex_times_zero_is_zero}) \\
&= 2 I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}
&&(\because\ \delta^{(M_{\mathrm{col}})}_{(\mu,\nu)} = 0)
\end{aligned}`,
      ),
      paragraph(["and the first formula is proved."]),

      paragraph([
        "Second formula: ",
        math(String.raw`[Z_\mu, Y_\nu]_+ = 0`),
        ". This formula holds for all ",
        math(String.raw`\mu,\nu`),
        ", including the case ",
        math(String.raw`\mu = \nu`),
        " (the diagonal entries also vanish). We split into the 3 cases ",
        math(String.raw`\mu = \nu`),
        ", ",
        math(String.raw`\mu < \nu`),
        ", and ",
        math(String.raw`\mu > \nu`),
        ".",
      ]),
      paragraph([
        "When ",
        math(String.raw`\mu = \nu`),
        ", ",
        math(String.raw`Z_\mu`),
        " and ",
        math(String.raw`Y_\mu`),
        " agree in all factors other than the ",
        math(String.raw`\mu`),
        "-th, so taking the product factor by factor,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_\mu Y_\mu
&= \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right) \\
&\qquad \cdot \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right)
&&(\because\ Z_\mu,\ Y_\mu\ \text{: definition}) \\
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^z\sigma^y)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^y)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x\sigma^x = I.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^y)}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ II = I.\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{with}\ A = I\ \text{applied to each factor simultaneously})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Y_\mu Z_\mu
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^y\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x\sigma^x = I.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^z)}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ II = I.\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{with}\ A = I\ \text{applied to each factor simultaneously})
\end{aligned}`,
      ),
      paragraph([
        "They differ only in the ",
        math(String.raw`\mu`),
        "-th factor, and by ",
        ref("pauli_matrix_products"),
        ", ",
        math(String.raw`\sigma^y\sigma^z = -\,\sigma^z\sigma^y`),
        ". By the ",
        math(String.raw`\mathbb{C}`),
        "-linearity of the Kronecker product in the ",
        math(String.raw`\mu`),
        "-th factor (",
        ref("kronecker_multilinear"),
        "), we take the scalar ",
        math(String.raw`-1`),
        " out and get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_\mu Z_\mu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^z)}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \text{the computation above}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-\,\sigma^z\sigma^y)}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^y\sigma^z = -\,\sigma^z\sigma^y.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{((-1_{\mathbb{C}})\,\sigma^z\sigma^y)}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= (-1_{\mathbb{C}})\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^y)}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{kronecker_multilinear}\text{: linearity in the }\mu\text{-th factor}) \\
&= -\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^y)}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= -\,Z_\mu Y_\mu
&&(\because\ \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Z_\mu, Y_\mu]_+
&= Z_\mu Y_\mu + Y_\mu Z_\mu
&&(\because\ \text{definition of the anticommutator}) \\
&= Z_\mu Y_\mu + (-\,Z_\mu Y_\mu)
&&(\because\ \text{the preceding equality}) \\
&= 0
&&(\because\ \text{additive inverse})
\end{aligned}`,
      ),
      paragraph([
        "(This is also the form of ",
        ref("tensor_anticommutation_from_single_site"),
        " applied with ",
        math(String.raw`j = \mu`),
        " and with ",
        math(String.raw`x_i, y_i`),
        " the factors above.)",
      ]),
      paragraph([
        "When ",
        math(String.raw`\mu < \nu`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_\mu Y_\nu
&= \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right) \\
&\qquad \cdot \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^x}^{\mu\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes\overbrace{I}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right)
&&(\because\ Z_\mu,\ Y_\nu\ \text{: definition}) \\
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{(I\sigma^x)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(I\sigma^x)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(I\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{(I\sigma^x)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(I\sigma^x)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(I\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x\sigma^x = I.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ I\sigma^x = \sigma^x,\ I\sigma^y = \sigma^y.\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied to each factor simultaneously}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ II = I.\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{with}\ A = I\ \text{applied to each factor simultaneously})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Y_\nu Z_\mu
&= \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^x}^{\mu\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes\overbrace{I}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right) \\
&\qquad \cdot \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right)
&&(\because\ Y_\nu,\ Z_\mu\ \text{: definition}) \\
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{(\sigma^x I)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x I)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(\sigma^y I)}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{(\sigma^x I)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x I)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(\sigma^y I)}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x\sigma^x = I.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x I = \sigma^x,\ \sigma^y I = \sigma^y.\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied to each factor simultaneously}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ II = I.\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{with}\ A = I\ \text{applied to each factor simultaneously})
\end{aligned}`,
      ),
      paragraph([
        "Comparing the ",
        math(String.raw`i`),
        "-th factors by ranges of ",
        math(String.raw`i`),
        ": for ",
        math(String.raw`i < \mu`),
        " both are ",
        math(String.raw`I`),
        "; for ",
        math(String.raw`\mu < i < \nu`),
        " both are ",
        math(String.raw`\sigma^x`),
        "; for ",
        math(String.raw`i = \nu`),
        " both are ",
        math(String.raw`\sigma^y`),
        "; for ",
        math(String.raw`i > \nu`),
        " both are ",
        math(String.raw`I`),
        "; so they agree. They differ only in the ",
        math(String.raw`\mu`),
        "-th factor, where they are ",
        math(String.raw`\sigma^z\sigma^x`),
        " and ",
        math(String.raw`\sigma^x\sigma^z = -\,\sigma^z\sigma^x`),
        " (",
        ref("pauli_matrix_products"),
        "). By the ",
        math(String.raw`\mathbb{C}`),
        "-linearity of the Kronecker product in the ",
        math(String.raw`\mu`),
        "-th factor (",
        ref("kronecker_multilinear"),
        "), we take the scalar ",
        math(String.raw`-1`),
        " out and get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_\nu Z_\mu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \text{the computation above}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-(-\,\sigma^x\sigma^z))}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{matrix_double_negation}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-\,\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^z\sigma^x = -\,\sigma^x\sigma^z.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{((-1_{\mathbb{C}})\,\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= (-1_{\mathbb{C}})\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{kronecker_multilinear}\text{: linearity in the }\mu\text{-th factor}) \\
&= -\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^z\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= -\,Z_\mu Y_\nu
&&(\because\ \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Z_\mu, Y_\nu]_+
&= Z_\mu Y_\nu + Y_\nu Z_\mu
&&(\because\ \text{definition of the anticommutator}) \\
&= Z_\mu Y_\nu + (-\,Z_\mu Y_\nu)
&&(\because\ \text{the preceding equality}) \\
&= 0
&&(\because\ \text{additive inverse})
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`\mu > \nu`),
        ", since ",
        math(String.raw`\nu < \mu`),
        ", in the ",
        math(String.raw`\nu`),
        "-th factor the ",
        math(String.raw`Z_\mu`),
        " side is ",
        math(String.raw`\sigma^x`),
        " and the ",
        math(String.raw`Y_\nu`),
        " side is ",
        math(String.raw`\sigma^y`),
        ". Taking the product factor by factor,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_\mu Y_\nu
&= \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^x}^{\nu\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right) \\
&\qquad \cdot \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes\overbrace{I}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right)
&&(\because\ Z_\mu,\ Y_\nu\ \text{: definition}) \\
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{(\sigma^x I)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x I)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^z I)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{(\sigma^x I)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x I)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^z I)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x\sigma^x = I.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x I = \sigma^x,\ \sigma^z I = \sigma^z.\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied to each factor simultaneously}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ II = I.\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{with}\ A = I\ \text{applied to each factor simultaneously})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Y_\nu Z_\mu
&= \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes\overbrace{I}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right) \\
&\qquad \cdot \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^x}^{\nu\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right)
&&(\because\ Y_\nu,\ Z_\mu\ \text{: definition}) \\
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\nu\text{th}}
\boxtimes\overbrace{(I\sigma^x)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(I\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(I\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\nu\text{th}}
\boxtimes\overbrace{(I\sigma^x)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(I\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(I\sigma^z)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x\sigma^x = I.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ I\sigma^x = \sigma^x,\ I\sigma^z = \sigma^z.\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied to each factor simultaneously}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ II = I.\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{with}\ A = I\ \text{applied to each factor simultaneously})
\end{aligned}`,
      ),
      paragraph([
        "They differ only in the ",
        math(String.raw`\nu`),
        "-th factor, where they are ",
        math(String.raw`\sigma^x\sigma^y`),
        " and ",
        math(String.raw`\sigma^y\sigma^x = -\,\sigma^x\sigma^y`),
        " (",
        ref("pauli_matrix_products"),
        "). Hence, in the same way, by the ",
        math(String.raw`\mathbb{C}`),
        "-linearity of the Kronecker product in the ",
        math(String.raw`\nu`),
        "-th factor (",
        ref("kronecker_multilinear"),
        "), the scalar ",
        math(String.raw`-1`),
        " comes out, and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_\nu Z_\mu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \text{the computation above}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-\,\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^y\sigma^x = -\,\sigma^x\sigma^y.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{((-1_{\mathbb{C}})\,\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= (-1_{\mathbb{C}})\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{kronecker_multilinear}\text{: linearity in the }\nu\text{-th factor}) \\
&= -\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^z}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= -\,Z_\mu Y_\nu
&&(\because\ \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Z_\mu, Y_\nu]_+
&= Z_\mu Y_\nu + Y_\nu Z_\mu
&&(\because\ \text{definition of the anticommutator}) \\
&= Z_\mu Y_\nu + (-\,Z_\mu Y_\nu)
&&(\because\ \text{the preceding equality}) \\
&= 0
&&(\because\ \text{additive inverse})
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`[Z_\mu, Y_\nu]_+ = 0`),
        " has been shown in all 3 cases, the second formula holds.",
      ]),

      paragraph([
        "Third formula: ",
        math(String.raw`[Y_\mu, Y_\nu]_+ = 2I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}`),
        ".",
      ]),
      paragraph([
        "When ",
        math(String.raw`\mu = \nu`),
        ", taking the product factor by factor,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_\mu Y_\mu
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^y\sigma^y)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= \overbrace{I}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{I}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^y\sigma^y)}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^x\sigma^x = I.\ \blkref{pauli_matrix_products}) \\
&= \overbrace{I}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{I}^{(\mu-1)\text{th}}
\boxtimes\overbrace{I}^{\mu\text{th}}
\boxtimes\overbrace{(II)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \sigma^y\sigma^y = I.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
&&(\because\ II = I) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \blkref{kronecker_product_rule}\text{: the identity matrix rule})
\end{aligned}`,
      ),
      paragraph([
        "holds, and hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Y_\mu, Y_\mu]_+
&= Y_\mu Y_\mu + Y_\mu Y_\mu
&&(\because\ \text{definition of the anticommutator}) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})} + I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \text{the computation above applied at 2 places}) \\
&= 2 I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \text{sum of the same matrix}) \\
&= (2\cdot 1_{\mathbb{C}})\,I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \blkref{complex_numbers_form_a_field}\text{: the multiplicative identity}) \\
&= 2 I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\delta^{(M_{\mathrm{col}})}_{(\mu,\mu)}
&&(\because\ \delta^{(M_{\mathrm{col}})}_{(\mu,\mu)} = 1)
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`\mu < \nu`),
        ", taking the product factor by factor,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_\mu Y_\nu
&= \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right) \\
&\qquad \cdot \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^x}^{\mu\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes\overbrace{I}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right)
&&(\because\ \text{the representation by Kronecker products above}) \\
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{(I\sigma^x)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(I\sigma^x)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(I\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^x\sigma^x = II = I,\ I\sigma^a = \sigma^a)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Y_\nu Y_\mu
&= \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^x}^{\mu\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes\overbrace{I}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right) \\
&\qquad \cdot \left(\overbrace{\sigma^x}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes\overbrace{I}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{I}^{M_{\mathrm{col}}\text{th}}\right)
&&(\because\ \text{the representation by Kronecker products above}) \\
&= \overbrace{(\sigma^x\sigma^x)}^{1\text{st}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x\sigma^x)}^{(\mu-1)\text{th}}
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\mu\text{th}}
\boxtimes\overbrace{(\sigma^x I)}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(\sigma^x I)}^{(\nu-1)\text{th}}
\boxtimes\overbrace{(\sigma^y I)}^{\nu\text{th}}
\boxtimes\overbrace{(II)}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{(II)}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^x\sigma^x = II = I,\ \sigma^a I = \sigma^a)
\end{aligned}`,
      ),
      paragraph([
        "They differ only in the ",
        math(String.raw`\mu`),
        "-th factor, where they are ",
        math(String.raw`\sigma^y\sigma^x`),
        " and ",
        math(String.raw`\sigma^x\sigma^y = -\,\sigma^y\sigma^x`),
        " (",
        ref("pauli_matrix_products"),
        "). By the ",
        math(String.raw`\mathbb{C}`),
        "-linearity of the Kronecker product in the ",
        math(String.raw`\mu`),
        "-th factor (",
        ref("kronecker_multilinear"),
        "), we take the scalar ",
        math(String.raw`-1`),
        " out and get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_\nu Y_\mu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \text{the computation above}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-(-\,\sigma^x\sigma^y))}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{matrix_double_negation}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-\,\sigma^y\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^y\sigma^x = -\,\sigma^x\sigma^y.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{((-1_{\mathbb{C}})\,\sigma^y\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= (-1_{\mathbb{C}})\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{kronecker_multilinear}\text{: linearity in the }\mu\text{-th factor}) \\
&= -\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\mu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\mu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\nu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\nu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= -\,Y_\mu Y_\nu
&&(\because\ \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Y_\mu, Y_\nu]_+
&= Y_\mu Y_\nu + Y_\nu Y_\mu
&&(\because\ \text{definition of the anticommutator}) \\
&= Y_\mu Y_\nu + (-\,Y_\mu Y_\nu)
&&(\because\ \text{the preceding equality}) \\
&= 0
&&(\because\ \text{additive inverse})
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`\mu > \nu`),
        ", it suffices to interchange the roles of ",
        math(String.raw`\mu`),
        " and ",
        math(String.raw`\nu`),
        " in the computation above. The factor-by-factor products are",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_\mu Y_\nu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule, and}\ \sigma^x\sigma^x = II = I) \\
Y_\nu Y_\mu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{kronecker_product_rule}\text{: the multiplication rule, and}\ \sigma^x\sigma^x = II = I)
\end{aligned}`,
      ),
      paragraph([
        "hold (for the factors ",
        math(String.raw`i < \nu`),
        ", ",
        math(String.raw`\sigma^x\sigma^x = I`),
        "; for ",
        math(String.raw`\nu < i < \mu`),
        ", one of the two is ",
        math(String.raw`I`),
        ", so ",
        math(String.raw`\sigma^x`),
        "; in the ",
        math(String.raw`\mu`),
        "-th factor, one of the two is ",
        math(String.raw`I`),
        ", so ",
        math(String.raw`\sigma^y`),
        "; for ",
        math(String.raw`i > \mu`),
        ", ",
        math(String.raw`II = I`),
        "), and they differ only in the ",
        math(String.raw`\nu`),
        "-th factor, where ",
        math(String.raw`\sigma^y\sigma^x = -\,\sigma^x\sigma^y`),
        ", so by the ",
        math(String.raw`\mathbb{C}`),
        "-linearity of the Kronecker product in the ",
        math(String.raw`\nu`),
        "-th factor (",
        ref("kronecker_multilinear"),
        "), we take the scalar ",
        math(String.raw`-1`),
        " out and get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_\nu Y_\mu
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^y\sigma^x)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \text{the computation above}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(-\,\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \sigma^y\sigma^x = -\,\sigma^x\sigma^y.\ \blkref{pauli_matrix_products}) \\
&= I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{((-1_{\mathbb{C}})\,\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= (-1_{\mathbb{C}})\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{kronecker_multilinear}\text{: linearity in the }\nu\text{-th factor}) \\
&= -\left(I\boxtimes\cdots\boxtimes I
\boxtimes\overbrace{(\sigma^x\sigma^y)}^{\nu\text{th}}
\boxtimes\overbrace{\sigma^x}^{(\nu+1)\text{th}}\boxtimes\cdots\boxtimes\overbrace{\sigma^x}^{(\mu-1)\text{th}}
\boxtimes\overbrace{\sigma^y}^{\mu\text{th}}
\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= -\,Y_\mu Y_\nu
&&(\because\ \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Y_\mu, Y_\nu]_+
&= Y_\mu Y_\nu + Y_\nu Y_\mu
&&(\because\ \text{definition of the anticommutator}) \\
&= Y_\mu Y_\nu + (-\,Y_\mu Y_\nu)
&&(\because\ \text{the preceding equality}) \\
&= 0
&&(\because\ \text{additive inverse})
\end{aligned}`,
      ),
      paragraph([
        "Hence for ",
        math(String.raw`\mu \neq \nu`),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
[Y_\mu, Y_\nu]_+
&= O
&&(\because\ \text{the two cases above}) \\
&= 0_{\mathbb{C}}\,I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= (2\cdot 0_{\mathbb{C}})\,I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \blkref{complex_times_zero_is_zero}) \\
&= 2 I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\delta^{(M_{\mathrm{col}})}_{(\mu,\nu)}
&&(\because\ \delta^{(M_{\mathrm{col}})}_{(\mu,\nu)} = 0)
\end{aligned}`,
      ),
      paragraph(["and the third formula is proved. This completes the proof of all 3 formulas."]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-08-31 の式変形統一で、Z_μ・Y_μ のクロネッカー積表示の二行の根拠（定義の適用と直前の表示の読み）を、" +
          "前置の日本語文だけに置かず、他の証明と同じ行末の根拠列（aligned の &&）へも明記した。内容・式・参照は変えていない。",
        "原文の μ<ν のテンソル積展開を全ステップ忠実に再現した（σ^x σ^z = -σ^z σ^x による相殺）。",
        "原文が TODO のまま残していた [Z_μ,Y_ν]_+ = 0 と [Y_μ,Y_ν]_+ = 2Iδ^M を、" +
          "原文と同じ「テンソル因子を並べて書く」書式で場合分けごとに証明した。" +
          "[Z_μ,Y_ν]_+ は μ=ν でも 0 になる（σ^y σ^z = -σ^z σ^y で対角も消える）ことを明示した。" +
          "設計は lean/Ising2D/EigenvalueProblem/ReductionToATheta/ClaimAnticommutatorZY.lean（anticomm_Z_Z, anticomm_Z_Y, " +
          "anticomm_Y_Y）を参考にしたが、人手証明は Lean に依存せず自己完結している。",
        "原文の μ<ν の計算はテンソル因子の位置に I_{(C^2)^{⊗M}}（全体の単位元）を書いていたが、" +
          "テンソル因子に入るのは 2×2 の単位行列 I_{Mat(2,C)} なので、そちらへ直した。",
        "原文は μ>ν の場合を「左右対称に同様」で済ませていたが、食い違うサイトが μ から ν へ移るので、" +
          "その場合も因子ごとに書き下した。",
        "抽象テンソル積の記法を廃した。⊗ を <def_kronecker> のクロネッカー積 ⊠ へ、" +
          "Mat(2,C)^{⊗M} を Mat(2^M,C) へ、I_{(C^2)^{⊗M}} を 2^M 次の単位行列 I_{Mat(2^M,C)} へ" +
          "置き換えた。根拠として挙げていた「テンソル積代数の積の定義」は " +
          "<kronecker_product_rule> (1)、「テンソル積の第 j 因子についての C-線型性」は " +
          "<kronecker_multilinear> の参照に直した。μ>ν の場合に符号 -1 を外へ出す箇所は" +
          "根拠を書いていなかったので、同じく <kronecker_multilinear> を明示した" +
          "（README のゴール設定 2 節に従う）。",
        "2026-11-01: 名前だけの根拠「II = I. 単位行列どうしの積」（6 か所）と「I は積の単位元」（4 か所）を、" +
          "identity_matrix_is_left_unit_of_mat_mult・identity_matrix_is_right_unit_of_mat_mult を各因子へ同時適用する参照に替えた。式は変えていない。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 証明の冒頭で σ^x, σ^y, σ^z を引く出典を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替えた（Pauli 行列の定義を主張から分けたため）。" +
          "同じ段落で出典の無かった I := I_{Mat(2,C)} と I_{Mat(2^M_col,C)} を def_identity_matrix（n = 2、n = 2^M_col）から引く形にした。積の公式（σ^aσ^a = I・反可換）を引く行は替えていない。式は不変。",
      ],
    },
  },
  {
    id: "TV1_hatZ_hatY_006_claim_exp_conjugation",
    kind: "claim",
    origin: {
      path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/005_claim_exp_X_Y_exp_minus_X.typ",
      ordinal: 6,
    },
    title: null,
    labels: ["exp_X_Y_exp_-X"],
    lean: ["Ising2D.matExp_conj_eq_adSeriesSum", "Ising2D.exp_X_Y_exp_neg_X_eq_adConj", "Ising2D.exp_X_Y_exp_neg_X_adConj_eq_exp_ad", "Ising2D.exp_X_Y_exp_neg_X_exp_ad_eq_adSeriesSum"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`d\in\mathbb{Z}_{\ge 1}`),
        " and ",
        math(String.raw`X, Y\in\mathrm{Mat}(d,\mathbb{C})`),
        ". Let ",
        math(String.raw`\exp`),
        " be that of ",
        ref("def_exp"),
        ", let ",
        math(String.raw`\mathrm{ad}_X:\mathrm{Mat}(d,\mathbb{C})\to\mathrm{Mat}(d,\mathbb{C}),\ Z\mapsto[X,Z]=XZ-ZX`),
        " be that of ",
        ref("def_ad_X_matrix"),
        ", and let ",
        math(String.raw`\mathrm{Ad}_{g}(Y):=gYg^{-1}`),
        " (where ",
        math(String.raw`g`),
        " is an invertible matrix) also be the notation of ",
        ref("def_ad_X_matrix"),
        ". Then",
      ]),
      displayMath(
        String.raw`\exp(X)\,Y\,\exp(-X)
= \mathrm{Ad}_{\exp(X)}(Y)
= \exp(\mathrm{ad}_X)(Y)
= \sum_{n=0}^{\infty} \frac{1}{n!}
  \underbrace{[X,[X,\dots,[X,Y]\dots]]}_{n}`,
      ),
      paragraph([
        "holds (when ",
        math(String.raw`n=0`),
        ", the term is ",
        math(String.raw`Y`),
        " without brackets).",
      ]),
    ],
    proof: [
      paragraph([
        "We apply ",
        ref("matrix_exp_conjugation"),
        " with ",
        math(String.raw`K:=\mathbb{C}`),
        " and ",
        math(String.raw`n:=d`),
        ".",
      ]),
      paragraph([
        "Step 1: By ",
        ref("matrix_exp_conjugation"),
        " (1), the series ",
        math(String.raw`\sum_{m=0}^{\infty}\frac{1}{m!}\mathrm{ad}_X^{m}(Y)`),
        " converges in ",
        math(String.raw`\mathrm{Mat}(d,\mathbb{C})`),
        ", and by (2),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(X)\,Y\,\exp(-X)
&= \sum_{m=0}^{\infty}\frac{1}{m!}\,\mathrm{ad}_X^{m}(Y)
&&\left(\because\ \blkref{matrix_exp_conjugation}\text{ (2)}\right) \\
&= \exp\!\left(\mathrm{ad}_X\right)(Y)
&&\left(\because\ \text{the definition of exp of the linear map }\mathrm{ad}_X\text{ on matrices}\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 2: Starting from the recursive definition ",
        math(String.raw`\mathrm{ad}_X^{0}(Y)=Y`),
        ", ",
        math(String.raw`\mathrm{ad}_X^{m+1}(Y)=[X,\mathrm{ad}_X^{m}(Y)]`),
        " of ",
        ref("def_iterated_commutator"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}_X^{0}(Y)
&= Y
&&\left(\because\ \mathrm{ad}_X\text{: the definition of its iterates}\right), \\
\mathrm{ad}_X^{m+1}(Y)
&= [X,\mathrm{ad}_X^{m}(Y)]
&&\left(\because\ \mathrm{ad}_X\text{: the definition of its iterates}\right), \\
\mathrm{ad}_X^{m}(Y)
&= \underbrace{[X,[X,\dots,[X,Y]\dots]]}_{m}
&&\left(\because\ m\in\mathbb{Z}_{\ge 0}\text{: iterating the recursion of }\blkref{def_iterated_commutator}\text{}\right)
\end{aligned}`,
      ),
      paragraph([
        "In the last expression, when ",
        math(String.raw`m=0`),
        " we read it as ",
        math(String.raw`Y`),
        " without brackets. The sum of a series is the limit of its partial sums (",
        ref("def_matrix_norm"),
        "). Hence the middle side of Step 1 agrees with the rightmost side of the claim.",
      ]),
      paragraph([
        "Step 3: By ",
        ref("matrix_exp_conjugation"),
        " (3), ",
        math(String.raw`\exp(X)`),
        " is invertible and ",
        math(String.raw`\exp(X)^{-1}=\exp(-X)`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{Ad}_{\exp(X)}(Y)
&= \exp(X)\,Y\,\exp(X)^{-1}
&&\left(\because\ \mathrm{Ad}_{g}(Y)=gYg^{-1}\text{ by definition}\right) \\
&= \exp(X)\,Y\,\exp(-X)
&&\left(\because\ \blkref{matrix_exp_conjugation}\text{ (3)}\right)
\end{aligned}`,
      ),
      paragraph([
        "From the above, all the equalities of the claim hold.",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文（Typst）の proof は「リー群・リー環の掘り下げを避けて一旦受け入れる」" +
          "という暫定記述だった。本主張は行列環上の主張なので、" +
          "labels: matrix_exp_conjugation（005 で Lie 群論に依存せず完全証明済み）から" +
          "完全な証明へ書き換えた。statement 側にも X, Y の所属集合（Mat(d,C)）と" +
          "記号の定義元を明示した。",
        "級数展開・反復交換子・共役写像の三つの計算を、一続きの式変形と行末の根拠へ揃えた（2026-08-15）。参照先と証明内容は変えていない。",
      ],
    },
  },
  {
    id: "TV1_hatZ_hatY_016a_claim_duality_c2_star",
    kind: "claim",
    origin: { path: "structured-latex/content/008_TV1_hatZ_hatY_part1.ts", ordinal: 17 },
    title: { tex: String.raw`K_2 \text{ and } K_2^* \text{: the duality relation}` },
    labels: ["duality_c2_star_eq_s2_star_c2"],
    lean: ["Ising2D.duality_c2_star_eq_s2_star_c2", "Ising2D.s2star_eq_inv_s2", "Ising2D.c2star_eq_c2_div_s2", "Ising2D.IsingParam.c2_mul_s2star_eq_c2star"],
    statement: [
      paragraph([
        "For the notation of ",
        ref("def_transfer_matrix_symbols"),
        " (",
        math(String.raw`K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`K_2^* := -\tfrac{1}{2}\log(\tanh K_2)`),
        ", ",
        math(String.raw`c_2 := \cosh 2K_2`),
        ", ",
        math(String.raw`s_2 := \sinh 2K_2`),
        ", ",
        math(String.raw`c_2^* := \cosh 2K_2^*`),
        ", ",
        math(String.raw`s_2^* := \sinh 2K_2^*`),
        "),",
      ]),
      displayMath(
        String.raw`s_2^* = \frac{1}{s_2}, \qquad c_2^* = \frac{c_2}{s_2}, \qquad
\text{hence} \quad c_2^* = s_2^*\, c_2`,
      ),
    ],
    proof: [
      paragraph([
        "Since ",
        math(String.raw`K_2 > 0`),
        ", we have ",
        math(String.raw`0 < \tanh K_2 < 1`),
        ", and ",
        math(String.raw`\log(\tanh K_2)`),
        " is defined within ",
        math(String.raw`\mathbb{R}`),
        ". From ",
        math(String.raw`K_2^* = -\tfrac{1}{2}\log(\tanh K_2)`),
        ", we first build the expressions of the exponentials that we need.",
      ]),
      displayMath(String.raw`\begin{aligned}
-2K_2^*
&=\log(\tanh K_2)
&&(\because\ K_2^*=-\tfrac12\log(\tanh K_2)\text{ and the arithmetic operations of }\mathbb R\text{})\\
\exp(-2K_2^*)
&=\exp(\log(\tanh K_2))
&&(\because\ \text{exponential of both sides of the preceding equality})\\
&=\tanh K_2
&&(\because\ 0<\tanh K_2\text{ and the fact that the real logarithm and the exponential are inverse to each other})\\
\exp(2K_2^*)\exp(-2K_2^*)
&=\exp\bigl(2K_2^*+(-2K_2^*)\bigr)
&&(\because\ \blkref{scalar_exp_product}\ (K=\mathbb R))\\
&=\exp(0)
&&(\because\ \mathbb R\text{: additive inverse})\\
&=1
&&(\because\ \blkref{scalar_exp_zero}\ (K=\mathbb R))\\
\exp(2K_2^*)
&=\bigl(\exp(-2K_2^*)\bigr)^{-1}
&&(\because\ \text{the preceding equality; by }\blkref{real_exp_positive}\text{ we have }\exp(-2K_2^*)\ne0)\\
&=(\tanh K_2)^{-1}
&&(\because\ \exp(-2K_2^*)=\tanh K_2).
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`\sinh K_2 > 0,\ \cosh K_2 > 0`),
        " (by (3) and (1) of ",
        ref("cosh_sinh_basic_properties"),
        "; ",
        math(String.raw`K_2 > 0`),
        "), none of the denominators below is ",
        math(String.raw`0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_2^*
&=\sinh 2K_2^*
&&(\because\ s_2^*=\sinh 2K_2^*\text{ by definition})\\
&= \frac{\exp(2K_2^*) - \exp(-2K_2^*)}{2}
&&(\because \sinh x = \tfrac{1}{2}(\exp(x)-\exp(-x))) \\
&= \frac{(\tanh K_2)^{-1} - \tanh K_2}{2}
&&(\because \text{from the preparation, } \exp(2K_2^*) = (\tanh K_2)^{-1},\ \exp(-2K_2^*) = \tanh K_2) \\
&= \frac{1}{2}\left(\frac{\cosh K_2}{\sinh K_2} - \frac{\sinh K_2}{\cosh K_2}\right)
&&(\because \tanh x = \tfrac{\sinh x}{\cosh x}\ \text{and its reciprocal}) \\
&= \frac{\cosh^2 K_2 - \sinh^2 K_2}{2\sinh K_2\cosh K_2}
&&(\because \blkref{square_of_real_number_is_product}\text{ and reducing to a common denominator; the denominator } \sinh K_2\cosh K_2 \neq 0\ \text{was checked in the preparation}) \\
&= \frac{1}{\sinh 2K_2}
&&(\because \cosh^2 x - \sinh^2 x = 1\ (\blkref{cosh_sinh_basic_properties}\ \text{(2)}),\ 2\sinh x\cosh x = \sinh 2x\ (\blkref{sinh_double_angle_formula})) \\
&= \frac{1}{s_2}
&&(\because s_2 = \sinh 2K_2\ \text{by definition})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
c_2^*
&=\cosh 2K_2^*
&&(\because\ c_2^*=\cosh 2K_2^*\text{ by definition})\\
&= \frac{\exp(2K_2^*) + \exp(-2K_2^*)}{2}
&&(\because \cosh x = \tfrac{1}{2}(\exp(x)+\exp(-x))) \\
&= \frac{(\tanh K_2)^{-1} + \tanh K_2}{2}
&&(\because \text{from the preparation, } \exp(2K_2^*) = (\tanh K_2)^{-1},\ \exp(-2K_2^*) = \tanh K_2) \\
&= \frac{1}{2}\left(\frac{\cosh K_2}{\sinh K_2} + \frac{\sinh K_2}{\cosh K_2}\right)
&&(\because \tanh x = \tfrac{\sinh x}{\cosh x}\ \text{and its reciprocal}) \\
&= \frac{\cosh^2 K_2 + \sinh^2 K_2}{2\sinh K_2\cosh K_2}
&&(\because \blkref{square_of_real_number_is_product}\text{ and reducing to a common denominator; the denominator } \sinh K_2\cosh K_2 \neq 0\ \text{was checked in the preparation}) \\
&= \frac{\cosh 2K_2}{\sinh 2K_2}
&&(\because \cosh^2 x + \sinh^2 x = \cosh 2x,\ 2\sinh x\cosh x = \sinh 2x\ (\blkref{sinh_double_angle_formula})) \\
&= \frac{c_2}{s_2}
&&(\because c_2 = \cosh 2K_2\ \text{by definition})
\end{aligned}`,
      ),
      paragraph(["From these 2 expressions,"]),
      displayMath(String.raw`\begin{aligned}
c_2^*
&= \frac{c_2}{s_2}&&(\because\ \text{the chain above})\\
&= c_2\cdot\frac{1}{s_2}&&(\because\ \mathbb{R}\ \text{: division is multiplication by the reciprocal}\ (s_2\ne0\ \text{was checked in the preparation}))\\
&= c_2\, s_2^*&&(\because\ \text{from the other chain,}\ s_2^* = \tfrac{1}{s_2})\\
&= s_2^*\, c_2&&(\because\ \mathbb{R}\ \text{: commutativity of multiplication})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "原文には独立したブロックが無いが、同じ計算（e^{-2K_2^*}=tanh K_2 から s_2^*=1/s_2, c_2^*=c_2/s_2 を出す）が part2 の equation_of_a_theta_mu の証明の Step 16 内に埋め込まれていた。B_1 B_2 B_1 = A(θ) の計算（T_V_hatZ_hatY）で c_2^* = s_2^* c_2 をラベル参照する必要があるため、独立した claim として切り出した。",
        "2026-09-01 の式変形統一で、指数表示の準備を行末根拠つきの鎖へ移し、s_2^* と c_2^* の各鎖の先頭に定義の等号を独立した行として置き、全根拠を行末列へ揃えた。内容・参照は変えていない。",
        "2026-12-07（Lean の点検の直し）: 準備の「sinh K_2 > 0, cosh K_2 > 0」と s_2^* の鎖の「cosh^2 x − sinh^2 x = 1」が、本文で証明済みの cosh_sinh_basic_properties の (3)・(1)・(2) を引かずに使っていたので、ラベル参照を足した。式と主張は不変。",
      ],
    },
  },
  {
    id: "TV1_hatZ_hatY_017_definition_A_theta",
    kind: "definition",
    origin: {
      path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/016_definition_A_theta.typ",
      ordinal: 17,
    },
    title: { tex: String.raw`A(\theta) \text{}` },
    labels: ["def_A_theta"],
    lean: ["Ising2D.AMat"],
    statement: [
      paragraph(["For ", math(String.raw`\theta \in \mathbb{R}`), ", define"]),
      displayMath(
        String.raw`A(\theta) :=
\begin{pmatrix}
c_1 c_2^* - s_1 s_2^*\cos\theta &
i \exp(i\theta) s_2^*(c_1\cos\theta - i\sin\theta - s_1 c_2) \\
-i \exp(-i\theta) s_2^*(c_1\cos\theta + i\sin\theta - s_1 c_2) &
c_1 c_2^* - s_1 s_2^*\cos\theta
\end{pmatrix}`,
      ),
      paragraph([
        "Here ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", and ",
        math(String.raw`c_1, s_1, c_2, c_2^*, s_2^*`),
        " are the real numbers of ",
        ref("def_indexed_hyperbolic_abbreviations"),
        ". ",
        math(String.raw`A(\theta)`),
        " is a complex matrix with ",
        math(String.raw`2`),
        " rows and ",
        math(String.raw`2`),
        " columns, and its entries are read as follows. The ",
        math(String.raw`(1,1)`),
        " entry and the ",
        math(String.raw`(2,2)`),
        " entry are the image under ",
        ref("inclusion_rr_to_cc"),
        " of the real number ",
        math(String.raw`c_1 c_2^* - s_1 s_2^*\cos\theta \in \mathbb{R}`),
        ". The ",
        math(String.raw`(1,2)`),
        " entry and the ",
        math(String.raw`(2,1)`),
        " entry are expressions in ",
        math(String.raw`\mathbb{C}`),
        "; the real numbers ",
        math(String.raw`\theta, c_1, s_1, c_2, s_2^*, \cos\theta, \sin\theta`),
        " appearing there are read as images under ",
        ref("inclusion_rr_to_cc"),
        ", and the symbol for the image is omitted. ",
        math(String.raw`i\theta`),
        " is the product of ",
        math(String.raw`i`),
        " and ",
        math(String.raw`\theta_{\mathbb{C}}`),
        ", and ",
        math(String.raw`-i\theta`),
        " is ",
        math(String.raw`-(i\theta)`),
        " of ",
        ref("multiply_by_minus_one"),
        ". The leading ",
        math(String.raw`-i`),
        " of the ",
        math(String.raw`(2,1)`),
        " entry is ",
        math(String.raw`-i = (-1_{\mathbb{C}})\,i`),
        " of ",
        ref("multiply_by_minus_one"),
        ". The products of the four factors in the ",
        math(String.raw`(1,2)`),
        " entry and the ",
        math(String.raw`(2,1)`),
        " entry are bracketed from the left (",
        math(String.raw`abcd = ((ab)c)d`),
        "). The real number in the ",
        math(String.raw`(1,1)`),
        " entry and the ",
        math(String.raw`(2,2)`),
        " entry is ",
        math(String.raw`(c_1 c_2^*) - \bigl((s_1 s_2^*)\cos\theta\bigr)`),
        ", with the products of ",
        math(String.raw`\mathbb{R}`),
        " bracketed from the left, and the difference is that of ",
        ref("def_real_difference"),
        ". The fourth factors of the ",
        math(String.raw`(1,2)`),
        " entry and the ",
        math(String.raw`(2,1)`),
        " entry are bracketed from the left as ",
        math(String.raw`\bigl((c_1\cos\theta) - (i\sin\theta)\bigr) - (s_1 c_2)`),
        " and ",
        math(String.raw`\bigl((c_1\cos\theta) + (i\sin\theta)\bigr) - (s_1 c_2)`),
        ". The differences there are those of ",
        ref("def_complex_difference"),
        ", and the sums and products are those of ",
        ref("definition_of_cc"),
        ". ",
        math(String.raw`\exp(i\theta)`),
        " and ",
        math(String.raw`\exp(-i\theta)`),
        " are the ",
        math(String.raw`\exp`),
        " of ",
        ref("def_scalar_exp"),
        " with the set of coefficients taken to be ",
        math(String.raw`\mathbb{C}`),
        ". We take ",
        math(String.raw`\theta`),
        " in ",
        math(String.raw`\mathbb{R}`),
        " because ",
        math(String.raw`\cos\theta, \sin\theta`),
        " in the entries are values of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        "'s ",
        math(String.raw`\cos, \sin : \mathbb{R} \to \mathbb{R}`),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-11-09（Lean の通しの証明）: θ ∈ ℂ と書きながら成分に実数の cos θ・sin θ を使い、実数の成分を包含の像と書いていなかった。θ ∈ ℝ に直し、" +
          "(1,1)・(2,2) 成分を実数 c_1c_2^* - s_1s_2^* cos θ の像と読むこと、(1,2)・(2,1) 成分の実数を inclusion_rr_to_cc の像として読むこと、iθ・-iθ の読み、" +
          "(2,1) 成分の先頭の -i が multiply_by_minus_one の -i であること、四つの因子の積を左から括ることを定義に書いた。" +
          "def_gamma1_gamma2_of_theta と det_A_theta_tilde の証明がそれぞれ書いていた (2,1) 成分の読みは、この定義への参照にした。" +
          "factorization_of_A_theta_general の証明は (1,1)・(2,2) 成分を ℂ の式として読んでおり、この定義の読みに合わせる作業が残っている。行列の式は変えていない。",
        "2026-11-10（Lean の通しの証明）: (1,1)・(2,2) 成分の実数の積と差の括り方、(1,2)・(2,1) 成分の第四の因子の括り方と、その差・和・積・exp の出典（def_complex_difference・definition_of_cc・def_scalar_exp の係数を ℂ としたもの）を定義に書いた。行列の式は変えていない。",
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: (1,1)・(2,2) 成分の実数の差の出典を、新しく足した def_real_difference にした。",
        "2026-12-13: 実数の cos・sin を定義せずに用いる real_cos_sin_and_pi_used_without_proof にしたので、cos θ・sin θ の出典を def_cos・def_sin（[-π/2, π/2] の上だけの定義と未整備の注記）から real_cos_sin_and_pi_used_without_proof の cos, sin : ℝ → ℝ に替え、-iθ の読みから euler_formula_cos_sin の参照を外した（multiply_by_minus_one の -(iθ) だけで定まる）。行列の式は変えていない。",
      ],
    },
  },
  {
    id: "evensector_000_remark_overview",
    kind: "remark",
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 2 },
    title: { tex: String.raw`\check{Z}_\mu, \check{Y}_\mu \text{: why we introduce them}` },
    labels: [],
    statement: [
      paragraph([
        "The generator ",
        math(String.raw`H_1^{(+)}`),
        " (",
        ref("def_H1_plus"),
        ") is",
      ]),
      displayMath(
        String.raw`H_1^{(+)} = \sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1`,
      ),
      paragraph([
        "and only the boundary term ",
        math(String.raw`-Y_{M_{\mathrm{col}}}Z_1`),
        " connecting site ",
        math(String.raw`M_{\mathrm{col}}`),
        " and site ",
        math(String.raw`1`),
        " has the sign ",
        math(String.raw`-1`),
        " (an antiperiodic boundary condition). Below, we introduce the matrices adapted to this sign",
      ]),
      displayMath(
        String.raw`\check{Z}_\mu := \sum_{j=1}^{M_{\mathrm{col}}} Z_j\,\exp(-i j\tilde\theta_\mu),\qquad
\check{Y}_\mu := \sum_{j=1}^{M_{\mathrm{col}}} Y_j\,\exp(-i j\tilde\theta_\mu),\qquad
\tilde\theta_\mu := \frac{2\pi\left(\mu - \tfrac{1}{2}\right)}{M_{\mathrm{col}}}`,
      ),
      paragraph([
        "(the precise definitions are ",
        ref("def_half_integer_checkZ"),
        " and ",
        ref("def_half_integer_checkY"),
        ").",
      ]),
      paragraph([
        "The mechanism by which this works comes down to the single equality ",
        math(String.raw`\exp(-iM_{\mathrm{col}}\tilde\theta_\mu) = -1`),
        " (",
        ref("half_integer_phase_antiperiodicity"),
        ", **antiperiodicity**). The commutator of ",
        math(String.raw`H_1^{(+)}`),
        " and ",
        math(String.raw`Z_j`),
        " gives ",
        math(String.raw`Y_{j-1}`),
        " at the neighboring site, but for ",
        math(String.raw`j = 1`),
        " the index wraps around to site ",
        math(String.raw`M_{\mathrm{col}}`),
        ", and because of the sign of the boundary term, ",
        math(String.raw`-Y_{M_{\mathrm{col}}}`),
        " appears. On the other hand, the phase ",
        math(String.raw`\exp(-ij\tilde\theta_\mu)`),
        " gets multiplied by exactly ",
        math(String.raw`\exp(-iM_{\mathrm{col}}\tilde\theta_\mu) = -1`),
        " when the index ",
        math(String.raw`j = 0`),
        " is reread as ",
        math(String.raw`j = M_{\mathrm{col}}`),
        ". Since these 2 signs cancel each other, the commutation relations with ",
        math(String.raw`H_1^{(+)}`),
        " close within ",
        math(String.raw`\check{Z}_\mu, \check{Y}_\mu`),
        ".",
      ]),
      paragraph(["Below we show the following."]),
      list([
        [
          "The index set ",
          math(String.raw`\check{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
          " (",
          ref("def_check_index_set"),
          ").",
        ],
        [
          "The commutation relations between ",
          math(String.raw`H_1^{(+)}, H_2`),
          " and ",
          math(String.raw`\check{Z}_\mu, \check{Y}_\mu`),
          " (",
          ref("commutator_of_H_and_check_Z_Y"),
          ").",
        ],
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-10-31: 章立ての組み直しで、013 章の案内文から離散 Fourier 変換による 2×2 行列 A(θ̃_μ) への帰着の章の中の案内文へ移した。後ろの章の主張（共役添字、反交換関係、Z_j, Y_j の復元、H_1^{(+)}, H_2 の表示）を挙げた項目を外し、「この章」を「以下」に、用語「偶セクター」「Fourier モード」を式で指す言い方に直した。",
      ],
    },
  },
  {
    id: "evensector_002_definition_theta_tilde",
    kind: "definition",
    title: { tex: String.raw`\tilde\theta_\mu\ (\mu\in\mathbb{Z})\ \text{}` },
    labels: ["def_theta_tilde"],
    lean: ["Ising2D.thetaTilde"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". The standard inclusion ",
        math(String.raw`\iota_{\mathbb N\to\mathbb Z}:\mathbb N\to\mathbb Z`),
        " sending natural numbers to integers and the standard inclusion ",
        math(String.raw`\iota_{\mathbb Z\to\mathbb R}:\mathbb Z\to\mathbb R`),
        " sending integers to real numbers are taken to preserve zero, the identity element, sums, products, and order. We also use the inclusion of real numbers into complex numbers of ",
        ref("inclusion_rr_to_cc"),
        ". We write",
      ]),
      displayMath(
        String.raw`n_{\mathbb Z}:=\iota_{\mathbb N\to\mathbb Z}(n)\quad(n\in\mathbb N),
\qquad a_{\mathbb R}:=\iota_{\mathbb Z\to\mathbb R}(a)\quad(a\in\mathbb Z),
\qquad n_{\mathbb R}:=(n_{\mathbb Z})_{\mathbb R},
\qquad a_{\mathbb C}:=(a_{\mathbb R})_{\mathbb C},
\qquad n_{\mathbb C}:=(n_{\mathbb R})_{\mathbb C}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`M_{\mathrm{col}}\ge2`),
        ", there is a unique ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}\in\mathbb N_{\ge2}`),
        " satisfying ",
        math(String.raw`((M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}=M_{\mathrm{col}}`),
        ". For the number of terms of finite sums and for the modulus of the periodic delta, we use ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}`),
        ".",
      ]),
      paragraph([
        "Since the inclusion maps preserve order, ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\ge2_{\mathbb R}>0_{\mathbb R}`),
        ". Hence ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\ne0_{\mathbb R}`),
        ", and moreover, since the real numbers have no zero divisors, ",
        math(String.raw`2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\ne0_{\mathbb R}`),
        ". The fractions below are determined by these two nonvanishing conditions.",
      ]),
      paragraph([
        "Let ",
        math(String.raw`\pi\in\mathbb R`),
        " be the number pi of ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        ". For ",
        math(String.raw`\mu \in \mathbb{Z}`),
        ", define",
      ]),
      displayMath(
        String.raw`\tilde\theta_\mu := \frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}} \in \mathbb{R}`,
      ),
      paragraph([
        "where the denominator is determined by ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\ne0_{\mathbb R}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-06（代表の承認）: 原文（Typst）に対応ブロックは無い。主張 antiperiodic_exp_sum の前置きが、整数・実数・複素数への像の略記、(M_col)_N、(M_col)_R ≠ 0_R と θ~_μ の定義を持ち、定義と主張の二つを一つのブロックに含んでいたので、前置きと θ~_μ の定義をこのブロックへ分けた。式は不変。",
        "2026-12-13: π を「円周率」とだけ書いていたので、def_theta_integer_momentum と同じく real_cos_sin_and_pi_used_without_proof の円周率と書いた。",
      ],
    },
  },
  {
    id: "evensector_002_claim_antiperiodic_exp_sum",
    kind: "claim",
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 4 },
    title: { tex: String.raw`\tilde\theta_\mu \text{ and the exponential sum } \sum_{\mu=1}^{M_{\mathrm{col}}}\exp(ik\tilde\theta_\mu)` },
    labels: ["antiperiodic_exp_sum"],
    lean: ["Ising2D.antiperiodic_complex_exp_sum_dvd", "Ising2D.antiperiodic_complex_exp_sum_not_dvd", "Ising2D.antiperiodic_exp_sum_dvd", "Ising2D.antiperiodic_exp_sum_not_dvd", "Ising2D.antiperiodic_complex_exp_sum_zero", "Ising2D.antiperiodic_complex_exp_sum_nonzero_of_abs_lt", "Ising2D.antiperiodic_exp_sum_real_form", "Ising2D.antiperiodic_complex_exp_sum_zero_real_form", "Ising2D.antiperiodic_complex_exp_sum_nonzero_of_abs_lt_real_form"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`\tilde\theta_\mu\in\mathbb R`),
        " (",
        math(String.raw`\mu\in\mathbb Z`),
        "), ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}\in\mathbb N_{\geq2}`),
        ", and the image notation ",
        math(String.raw`n_{\mathbb Z},\ a_{\mathbb R},\ n_{\mathbb R},\ a_{\mathbb C},\ n_{\mathbb C}`),
        " of ",
        ref("def_theta_tilde"),
        ". Let ",
        math(String.raw`i\in\mathbb C`),
        " be the imaginary unit of ",
        ref("def_imaginary_unit"),
        ". For the difference, the zero element, the identity element, and inverses of complex numbers, we use the field structure of ",
        ref("complex_numbers_form_a_field"),
        ". In particular, since ",
        math(String.raw`-1_{\mathbb C}\ne0_{\mathbb C}`),
        ", for ",
        math(String.raw`l\in\mathbb Z`),
        ", ",
        math(String.raw`(-1_{\mathbb C})^l`),
        " is the integer power determined as a product for nonnegative exponents and as a product of inverses for negative exponents.",
      ]),
      paragraph([
        "In the exponential sum below, ",
        math(String.raw`\mu`),
        " is restricted to the natural numbers from ",
        math(String.raw`1`),
        " to ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}`),
        ", and in the exponent its integer image ",
        math(String.raw`\mu_{\mathbb Z}`),
        " is used. Then for ",
        math(String.raw`k \in \mathbb{Z}`),
        ",",
      ]),
      displayMath(
        String.raw`\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}} \exp(i (k_{\mathbb R}\tilde\theta_{\mu_{\mathbb Z}})_{\mathbb C})
= \begin{cases}
(M_{\mathrm{col}})_{\mathbb C}\,(-1_{\mathbb C})^{l} & (k = lM_{\mathrm{col}},\ l \in \mathbb{Z}) \\
0_{\mathbb C} & (k \not\equiv 0 \pmod M_{\mathrm{col}})
\end{cases}`,
      ),
      paragraph([
        "In particular, if ",
        math(String.raw`|k| < M_{\mathrm{col}}`),
        " and ",
        math(String.raw`k \neq 0`),
        ", the sum is ",
        math(String.raw`0_{\mathbb C}`),
        ", and if ",
        math(String.raw`k = 0`),
        ", it is ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb C}`),
        ".",
      ]),
    ],
    proof: [
      paragraph(["First, we relate the images of the number of terms (a natural number) and of the lattice width (an integer). By the preservation properties of the inclusion maps,"]),
      paragraph(["First, for ", math(String.raw`a\in\mathbb Z`), ", we calculate the integer-to-real inclusion one step at a time."]),
      displayMath(
        String.raw`\begin{aligned}
(2_{\mathbb Z})_{\mathbb R}
&=((1_{\mathbb Z}+1_{\mathbb Z}))_{\mathbb R}
&&\bigl(\because\ \blkref{def_power_of_integer}\text{: }2_{\mathbb Z}:=1_{\mathbb Z}+1_{\mathbb Z}\bigr)\\
&=(1_{\mathbb Z})_{\mathbb R}+(1_{\mathbb Z})_{\mathbb R}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_sum}\ (a,b\to1_{\mathbb Z})\bigr)\\
&=1_{\mathbb R}+1_{\mathbb R}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\text{ applied twice}\bigr)\\
&=2_{\mathbb R}
&&\bigl(\because\ \blkref{def_real_two}\text{: }2_{\mathbb R}:=1_{\mathbb R}+1_{\mathbb R}\bigr),\\
(2_{\mathbb Z}a)_{\mathbb R}
&=(2_{\mathbb Z})_{\mathbb R}a_{\mathbb R}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_product}\ (a\to2_{\mathbb Z},\ b\to a)\bigr)\\
&=2_{\mathbb R}a_{\mathbb R}
&&\bigl(\because\ (2_{\mathbb Z})_{\mathbb R}=2_{\mathbb R}\bigr).
\end{aligned}`,
      ),
      paragraph(["We also prepare the natural-to-integer image for ", math(String.raw`n\in\mathbb N`), "."]),
      displayMath(
        String.raw`\begin{aligned}
(2n)_{\mathbb Z}
&=(2_{\mathbb N})_{\mathbb Z}n_{\mathbb Z}
&&\bigl(\because\ \iota_{\mathbb N\to\mathbb Z}\text{ preserves products}\bigr)\\
&=((1_{\mathbb N}+1_{\mathbb N})_{\mathbb Z})n_{\mathbb Z}
&&\bigl(\because\ 2_{\mathbb N}:=1_{\mathbb N}+1_{\mathbb N}\bigr)\\
&=((1_{\mathbb N})_{\mathbb Z}+1_{\mathbb Z})n_{\mathbb Z}
&&\bigl(\because\ \iota_{\mathbb N\to\mathbb Z}(m+1)=m_{\mathbb Z}+1_{\mathbb Z}\ (m\to1_{\mathbb N})\bigr)\\
&=((0_{\mathbb N}+1_{\mathbb N})_{\mathbb Z}+1_{\mathbb Z})n_{\mathbb Z}
&&\bigl(\because\ 1_{\mathbb N}=0_{\mathbb N}+1_{\mathbb N}\bigr)\\
&=(((0_{\mathbb N})_{\mathbb Z}+1_{\mathbb Z})+1_{\mathbb Z})n_{\mathbb Z}
&&\bigl(\because\ \iota_{\mathbb N\to\mathbb Z}(m+1)=m_{\mathbb Z}+1_{\mathbb Z}\ (m\to0_{\mathbb N})\bigr)\\
&=((0_{\mathbb Z}+1_{\mathbb Z})+1_{\mathbb Z})n_{\mathbb Z}
&&\bigl(\because\ (0_{\mathbb N})_{\mathbb Z}=0_{\mathbb Z}\bigr)\\
&=(1_{\mathbb Z}+1_{\mathbb Z})n_{\mathbb Z}
&&\bigl(\because\ \mathbb Z\text{: additive identity}\bigr)\\
&=2_{\mathbb Z}n_{\mathbb Z}
&&\bigl(\because\ \blkref{def_power_of_integer}\text{: }2_{\mathbb Z}:=1_{\mathbb Z}+1_{\mathbb Z}\bigr).
\end{aligned}`,
      ),
      paragraph(["We apply this calculation to the number of terms and the lattice width."]),
      displayMath(
        String.raw`\begin{aligned}
(2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}
&=2_{\mathbb Z}((M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}
&&\bigl(\because\ (2n)_{\mathbb Z}=2_{\mathbb Z}n_{\mathbb Z}\ (n\to(M_{\mathrm{col}})_{\mathbb N})\bigr)\\
&=2_{\mathbb Z}M_{\mathrm{col}}
&&\bigl(\because\ ((M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}=M_{\mathrm{col}}\bigr)\\
&=2M_{\mathrm{col}}
&&\bigl(\because\ \text{product notation}\bigr),\\
((M_{\mathrm{col}})_{\mathbb N})_{\mathbb R}
&=(M_{\mathrm{col}})_{\mathbb R}
&&\bigl(\because\ ((M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}=M_{\mathrm{col}}\bigr),\\
(2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb R}
&=((2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z})_{\mathbb R}
&&\bigl(\because\ n_{\mathbb R}:=(n_{\mathbb Z})_{\mathbb R}\bigr)\\
&=(2_{\mathbb Z}M_{\mathrm{col}})_{\mathbb R}
&&\bigl(\because\ (2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}=2_{\mathbb Z}M_{\mathrm{col}}\bigr)\\
&=2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}
&&\bigl(\because\ (2_{\mathbb Z}a)_{\mathbb R}=2_{\mathbb R}a_{\mathbb R}\ (a\to M_{\mathrm{col}})\bigr),\\
(2M_{\mathrm{col}})_{\mathbb R}
&=2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}
&&\bigl(\because\ (2_{\mathbb Z}a)_{\mathbb R}=2_{\mathbb R}a_{\mathbb R}\ (a\to M_{\mathrm{col}})\bigr),\\
((M_{\mathrm{col}})_{\mathbb N})_{\mathbb C}
&=(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ ((M_{\mathrm{col}})_{\mathbb N})_{\mathbb R}=(M_{\mathrm{col}})_{\mathbb R}\bigr),\\
(2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb C}
&=(2M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ (2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb R}=2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}=(2M_{\mathrm{col}})_{\mathbb R}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "By the image notation of ",
        ref("def_theta_tilde"),
        ", ",
        math(String.raw`k_{\mathbb R}\tilde\theta_\mu`),
        " is a real number.",
      ]),
      paragraph([
        "The image of a real number ",
        math(String.raw`r\in\mathbb R`),
        " in the complex numbers is denoted by the shorthand ",
        math(String.raw`r_{\mathbb C}:=\iota_{\mathbb R\to\mathbb C}(r)`),
        " from ",
        ref("inclusion_rr_to_cc"),
        ". The ",
        math(String.raw`(k_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}`),
        " of the claim is a complex number, and ",
        math(String.raw`i(k_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}\in\mathbb C`),
        ". First, for ",
        math(String.raw`\mu\in\mathbb Z`),
        ", we compute the real number inside the exponent.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
k_{\mathbb R}\tilde\theta_\mu
&=k_{\mathbb R}\cdot\frac{2\pi\left(\mu_{\mathbb R}-\frac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \tilde\theta_\mu\text{: definition. }\blkref{def_theta_tilde}\bigr)\\
&=\frac{2\pi k_{\mathbb R}\left(\mu_{\mathbb R}-\frac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{: commutativity and associativity of multiplication}\bigr)\\
&=\frac{2\pi k_{\mathbb R}\cdot2_{\mathbb R}\left(\mu_{\mathbb R}-\frac12\right)}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb R}\ne0_{\mathbb R},\ 2_{\mathbb R}\ne0_{\mathbb R}\text{, so we multiply the numerator and the denominator by }2_{\mathbb R}\text{}\bigr)\\
&=\frac{2\pi k_{\mathbb R}\left(2_{\mathbb R}\mu_{\mathbb R}-2_{\mathbb R}\cdot\frac12\right)}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{: distributivity}\bigr)\\
&=\frac{2\pi k_{\mathbb R}(2_{\mathbb R}\mu_{\mathbb R}-1_{\mathbb R})}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ 2_{\mathbb R}\cdot\tfrac12=1_{\mathbb R}\bigr)\\
&=\frac{2\pi(2_{\mathbb R}\mu_{\mathbb R}-1_{\mathbb R})k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \mathbb R\text{: commutativity of multiplication}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "Denote the left-hand side of the claim by",
      ]),
      displayMath(
        String.raw`S_{M_{\mathrm{col}},k}:=\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}} \exp(i (k_{\mathbb R}\tilde\theta_{\mu_{\mathbb Z}})_{\mathbb C})\in\mathbb C`,
      ),
      paragraph([
        "Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_{M_{\mathrm{col}},k}
&=\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}
\exp(i\left(\frac{2\pi(2_{\mathbb R}(\mu_{\mathbb Z})_{\mathbb R}-1_{\mathbb R})k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ \text{applying the preceding chain to }\mu_{\mathbb Z}\in\mathbb Z\text{ of each term}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "Also, for a positive natural number ",
        math(String.raw`N\in\mathbb N_{\ge1}`),
        ", by ",
        ref("inclusion_zz_to_rr_is_monotone_on_nonnegatives"),
        " and the order preservation of the natural-to-integer inclusion, ",
        math(String.raw`N_{\mathbb R}\ge1_{\mathbb R}>0_{\mathbb R}`),
        " (", ref("real_zero_less_than_one"), ")",
        ", so ",
        math(String.raw`N_{\mathbb R}\ne0_{\mathbb R}`),
        ". Therefore we set",
      ]),
      displayMath(
        String.raw`T_{N,k}:=\sum_{r=1}^{N}\exp(i\left(\frac{2\pi(r_{\mathbb Z})_{\mathbb R}k_{\mathbb R}}{N_{\mathbb R}}\right)_{\mathbb C})\in\mathbb C
\qquad(N\in\mathbb N_{\ge1})`,
      ),
      paragraph([
        "Each of the integers ",
        math(String.raw`1,\ldots,2(M_{\mathrm{col}})_{\mathbb N}`),
        " can be written in exactly one way as ",
        math(String.raw`r=2\mu-1`),
        " or ",
        math(String.raw`r=2\mu`),
        " (",
        math(String.raw`1\le\mu\le (M_{\mathrm{col}})_{\mathbb N}`),
        "). Hence, splitting the finite sum into the odd-numbered and the even-numbered terms,",
      ]),
      paragraph(["For ", math(String.raw`1\le\mu\le(M_{\mathrm{col}})_{\mathbb N}`), ", we calculate the integer and real images of the odd and even indices."]),
      displayMath(
        String.raw`\begin{aligned}
(2\mu-1)_{\mathbb Z}
&=(2\mu-1)_{\mathbb Z}+0_{\mathbb Z}
&&\bigl(\because\ \mathbb Z\text{: additive identity}\bigr)\\
&=(2\mu-1)_{\mathbb Z}+(1_{\mathbb Z}+(-1_{\mathbb Z}))
&&\bigl(\because\ 1_{\mathbb Z}+(-1_{\mathbb Z})=0_{\mathbb Z}\bigr)\\
&=((2\mu-1)_{\mathbb Z}+1_{\mathbb Z})+(-1_{\mathbb Z})
&&\bigl(\because\ \mathbb Z\text{: associativity of addition}\bigr)\\
&=((2\mu-1)+1)_{\mathbb Z}+(-1_{\mathbb Z})
&&\bigl(\because\ \iota_{\mathbb N\to\mathbb Z}(n+1)=n_{\mathbb Z}+1_{\mathbb Z}\bigr)\\
&=(2\mu)_{\mathbb Z}+(-1_{\mathbb Z})
&&\bigl(\because\ (2\mu-1)+1=2\mu\bigr)\\
&=2_{\mathbb Z}\mu_{\mathbb Z}+(-1_{\mathbb Z})
&&\bigl(\because\ \iota_{\mathbb N\to\mathbb Z}\text{ preserves products}\bigr)\\
&=2_{\mathbb Z}\mu_{\mathbb Z}-1_{\mathbb Z}
&&\bigl(\because\ \mathbb Z\text{: definition of difference}\bigr),\\
((2\mu-1)_{\mathbb Z})_{\mathbb R}
&=(2_{\mathbb Z}\mu_{\mathbb Z}-1_{\mathbb Z})_{\mathbb R}
&&\bigl(\because\ \text{the preceding integer chain}\bigr)\\
&=(2_{\mathbb Z}\mu_{\mathbb Z})_{\mathbb R}-(1_{\mathbb Z})_{\mathbb R}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_difference}\ (a\to2_{\mathbb Z}\mu_{\mathbb Z},\ b\to1_{\mathbb Z})\bigr)\\
&=2_{\mathbb R}(\mu_{\mathbb Z})_{\mathbb R}-(1_{\mathbb Z})_{\mathbb R}
&&\bigl(\because\ (2_{\mathbb Z}a)_{\mathbb R}=2_{\mathbb R}a_{\mathbb R}\ (a\to\mu_{\mathbb Z})\bigr)\\
&=2_{\mathbb R}(\mu_{\mathbb Z})_{\mathbb R}-1_{\mathbb R}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\bigr),\\
((2\mu)_{\mathbb Z})_{\mathbb R}
&=(2_{\mathbb Z}\mu_{\mathbb Z})_{\mathbb R}
&&\bigl(\because\ \iota_{\mathbb N\to\mathbb Z}\text{ preserves products}\bigr)\\
&=2_{\mathbb R}(\mu_{\mathbb Z})_{\mathbb R}
&&\bigl(\because\ (2_{\mathbb Z}a)_{\mathbb R}=2_{\mathbb R}a_{\mathbb R}\ (a\to\mu_{\mathbb Z})\bigr).
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
T_{2(M_{\mathrm{col}})_{\mathbb N},k}
&=\sum_{r=1}^{2(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi(r_{\mathbb Z})_{\mathbb R}k_{\mathbb R}}{(2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ T_{N,k}\text{: its definition with }N=2(M_{\mathrm{col}})_{\mathbb N}\text{ substituted}\bigr)\\
&=\sum_{r=1}^{2(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi(r_{\mathbb Z})_{\mathbb R}k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ (2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb R}=2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\bigr)\\
&=\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi((2\mu-1)_{\mathbb Z})_{\mathbb R}k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
+\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi((2\mu)_{\mathbb Z})_{\mathbb R}k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ r\text{: splitting the finite sum according to whether it is odd or even}\bigr)\\
&=\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi(2_{\mathbb R}(\mu_{\mathbb Z})_{\mathbb R}-1_{\mathbb R})k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
+\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi((2\mu)_{\mathbb Z})_{\mathbb R}k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ \text{the preceding odd-index image chain}\bigr)\\
&=\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi(2_{\mathbb R}(\mu_{\mathbb Z})_{\mathbb R}-1_{\mathbb R})k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
+\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi(2_{\mathbb R}(\mu_{\mathbb Z})_{\mathbb R})k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ \text{the preceding even-index image chain}\bigr)\\
&=S_{M_{\mathrm{col}},k}+\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi(2_{\mathbb R}(\mu_{\mathbb Z})_{\mathbb R})k_{\mathbb R}}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ S_{M_{\mathrm{col}},k}\text{: the expression above}\bigr)\\
&=S_{M_{\mathrm{col}},k}+\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2_{\mathbb R}\left(2\pi(\mu_{\mathbb Z})_{\mathbb R}k_{\mathbb R}\right)}{2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ \mathbb R\text{: commutativity and associativity of multiplication}\bigr)\\
&=S_{M_{\mathrm{col}},k}+\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi(\mu_{\mathbb Z})_{\mathbb R}k_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ 2_{\mathbb R}\ne0_{\mathbb R},\ (M_{\mathrm{col}})_{\mathbb R}\ne0_{\mathbb R}\text{ allow cancellation}\bigr)\\
&=S_{M_{\mathrm{col}},k}+\sum_{\mu=1}^{(M_{\mathrm{col}})_{\mathbb N}}\exp(i\left(\frac{2\pi(\mu_{\mathbb Z})_{\mathbb R}k_{\mathbb R}}{((M_{\mathrm{col}})_{\mathbb N})_{\mathbb R}}\right)_{\mathbb C})
&&\bigl(\because\ ((M_{\mathrm{col}})_{\mathbb N})_{\mathbb R}=(M_{\mathrm{col}})_{\mathbb R}\bigr)\\
&=S_{M_{\mathrm{col}},k}+T_{(M_{\mathrm{col}})_{\mathbb N},k}
&&\bigl(\because\ T_{(M_{\mathrm{col}})_{\mathbb N},k}\text{: definition}\bigr).
\end{aligned}`,
      ),
      paragraph([
        ref("exp_sum"),
        " is written with the image notation omitted: the term ",
        math(String.raw`\exp(2\pi ijk/M_{\mathrm{col}})`),
        " on its left-hand side stands for ",
        math(String.raw`\exp(i(2\pi(j_{\mathbb Z})_{\mathbb R}k_{\mathbb R}/(M_{\mathrm{col}})_{\mathbb R})_{\mathbb C})`),
        ", and the coefficient ",
        math(String.raw`M_{\mathrm{col}}`),
        " on its right-hand side stands for ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb C}`),
        ". Applying it to the positive natural numbers ",
        math(String.raw`2(M_{\mathrm{col}})_{\mathbb N}`),
        " and ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}`),
        " respectively, and using the notation of ",
        ref("def_delta_M"),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{2(M_{\mathrm{col}})_{\mathbb N},k}
&=(2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb C}\,\delta^{2(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}
&&\bigl(\because\ \blkref{exp_sum}\text{ applied to }2(M_{\mathrm{col}})_{\mathbb N}\text{}\bigr),\\
&=(2M_{\mathrm{col}})_{\mathbb C}\,\delta^{2(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}
&&\bigl(\because\ (2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb C}=(2M_{\mathrm{col}})_{\mathbb C}\bigr),\\
T_{(M_{\mathrm{col}})_{\mathbb N},k}
&=((M_{\mathrm{col}})_{\mathbb N})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}
&&\bigl(\because\ \blkref{exp_sum}\text{ applied to }(M_{\mathrm{col}})_{\mathbb N}\text{}\bigr),\\
&=(M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}
&&\bigl(\because\ ((M_{\mathrm{col}})_{\mathbb N})_{\mathbb C}=(M_{\mathrm{col}})_{\mathbb C}\bigr).
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
S_{M_{\mathrm{col}},k}
&=T_{2(M_{\mathrm{col}})_{\mathbb N},k}-T_{(M_{\mathrm{col}})_{\mathbb N},k}
&&\bigl(\because\ T_{2(M_{\mathrm{col}})_{\mathbb N},k}=S_{M_{\mathrm{col}},k}+T_{(M_{\mathrm{col}})_{\mathbb N},k}\bigr)\\
&=(2M_{\mathrm{col}})_{\mathbb C}\,\delta^{2(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}-(M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}
&&\bigl(\because\ \text{the preceding two exponential sums}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`k \not\equiv 0 \pmod M_{\mathrm{col}}`),
        ", we also have ",
        math(String.raw`2M_{\mathrm{col}}\nmid k`),
        ", by the contrapositive of the fact that ",
        math(String.raw`2M_{\mathrm{col}}\mid k`),
        " implies ",
        math(String.raw`M_{\mathrm{col}}\mid k`),
        ". By ",
        math(String.raw`((M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}=M_{\mathrm{col}}`),
        ", ",
        math(String.raw`(2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}=2M_{\mathrm{col}}`),
        ", and ",
        ref("def_delta_M"),
        ", we have ",
        math(String.raw`\delta^{2(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=\delta^{(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=0_{\mathbb C}`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_{M_{\mathrm{col}},k}
&=(2M_{\mathrm{col}})_{\mathbb C}\cdot0_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}\cdot0_{\mathbb C}
&&\bigl(\because\ \delta^{2(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=\delta^{(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=0_{\mathbb C}\bigr)\\
&=0_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}\cdot0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z\to(2M_{\mathrm{col}})_{\mathbb C})\bigr)\\
&=0_{\mathbb C}-0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z\to(M_{\mathrm{col}})_{\mathbb C})\bigr)\\
&=0_{\mathbb C}+(-0_{\mathbb C})
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&=-0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z\to-0_{\mathbb C})\bigr)\\
&=(-1_{\mathbb C})\cdot0_{\mathbb C}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&=0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z\to-1_{\mathbb C})\bigr).
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`k = lM_{\mathrm{col}}`),
        " (",
        math(String.raw`l \in \mathbb{Z}`),
        "), by ",
        math(String.raw`((M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}=M_{\mathrm{col}}`),
        " and ",
        ref("def_delta_M"),
        ", we have ",
        math(String.raw`\delta^{(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)} = 1_{\mathbb C}`),
        ". Also, since ",
        math(String.raw`M_{\mathrm{col}}\ne0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2M_{\mathrm{col}}\mid k
&\iff 2M_{\mathrm{col}}\mid lM_{\mathrm{col}}
&&\bigl(\because\ k=lM_{\mathrm{col}}\bigr)\\
&\iff 2\mid l
&&\bigl(\because\ M_{\mathrm{col}}\ne0\text{ allows cancellation in the integers}\bigr).
\end{aligned}`,
      ),
      paragraph(["First verify the period of the integer powers, including negative integers."]),
      displayMath(
        String.raw`\begin{aligned}
(-1_{\mathbb C})^2
&=(-1_{\mathbb C})(-1_{\mathbb C})
&&\bigl(\because\ \text{definition of integer powers}\bigr)\\
&=1_{\mathbb C}
&&\bigl(\because\ \blkref{minus_one_times_minus_one_is_one_in_cc}\bigr)\\
(-1_{\mathbb C})^{n+2}
&=(-1_{\mathbb C})^n(-1_{\mathbb C})^2
&&\bigl(\because\ \text{multiplication law for integer powers of complex numbers}\ (n\in\mathbb Z)\bigr)\\
&=(-1_{\mathbb C})^n\cdot1_{\mathbb C}
&&\bigl(\because\ (-1_{\mathbb C})^2=1_{\mathbb C}\bigr)\\
&=(-1_{\mathbb C})^n
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "If ",
        math(String.raw`l`),
        " is even, then by ",
        math(String.raw`(2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}=2M_{\mathrm{col}}\mid k`),
        " and ",
        ref("def_delta_M"),
        ", ",
        math(String.raw`\delta^{2(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=1_{\mathbb C}`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_{M_{\mathrm{col}},k}
&=(2M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}
&&\bigl(\because\ \delta^{2(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=\delta^{(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=1_{\mathbb C}\bigr)\\
&=(2M_{\mathrm{col}})_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}
&&\bigl(\because\ (2M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}=(2M_{\mathrm{col}})_{\mathbb C}\ (\blkref{complex_numbers_form_a_field})\bigr)\\
&=(2M_{\mathrm{col}})_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}=(M_{\mathrm{col}})_{\mathbb C}\ (\blkref{complex_numbers_form_a_field})\bigr)\\
&=(2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R})_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ (2M_{\mathrm{col}})_{\mathbb R}=2_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}\bigr)\\
&=2_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\bigr)\\
&=2_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}-1_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ 1_{\mathbb C}\text{ is the multiplicative identity}\ (\blkref{complex_numbers_form_a_field})\bigr)\\
&=(2_{\mathbb C}-1_{\mathbb C})(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: distributivity, with }\blkref{def_complex_difference}\text{ and }\blkref{negation_times_complex_is_negation_of_product_in_cc}\bigr)\\
&=1_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc},\ \blkref{definition_of_cc}\text{ and }\blkref{def_complex_difference}\text{ give }2_{\mathbb C}-1_{\mathbb C}=(2_{\mathbb R}-1_{\mathbb R},0_{\mathbb R})=(1_{\mathbb R},0_{\mathbb R})=1_{\mathbb C}\bigr)\\
&=(M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}
&&\bigl(\because\ \mathbb C\text{: commutativity of multiplication}\ (\blkref{complex_numbers_form_a_field})\bigr)\\
&=(M_{\mathrm{col}})_{\mathbb C}(-1_{\mathbb C})^l
&&\bigl(\because\ l=2q\ (q\in\mathbb Z),\ \text{the integer-power period above and }(-1_{\mathbb C})^0=1_{\mathbb C}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "If ",
        math(String.raw`l`),
        " is odd, then by ",
        math(String.raw`(2(M_{\mathrm{col}})_{\mathbb N})_{\mathbb Z}=2M_{\mathrm{col}}\nmid k`),
        " and ",
        ref("def_delta_M"),
        ", ",
        math(String.raw`\delta^{2(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=0_{\mathbb C}`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_{M_{\mathrm{col}},k}
&=(2M_{\mathrm{col}})_{\mathbb C}\cdot0_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}
&&\bigl(\because\ \delta^{2(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=0_{\mathbb C},\ \delta^{(M_{\mathrm{col}})_{\mathbb N}}_{(k,0)}=1_{\mathbb C}\bigr)\\
&=0_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z\to(2M_{\mathrm{col}})_{\mathbb C})\bigr)\\
&=0_{\mathbb C}-(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}=(M_{\mathrm{col}})_{\mathbb C}\ (\blkref{complex_numbers_form_a_field})\bigr)\\
&=0_{\mathbb C}+(-(M_{\mathrm{col}})_{\mathbb C})
&&\bigl(\because\ \blkref{def_complex_difference}\bigr)\\
&=-(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z\to-(M_{\mathrm{col}})_{\mathbb C})\bigr)\\
&=(-1_{\mathbb C})(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&=(M_{\mathrm{col}})_{\mathbb C}(-1_{\mathbb C})
&&\bigl(\because\ \mathbb C\text{: commutativity of multiplication}\ (\blkref{complex_numbers_form_a_field})\bigr)\\
&=(M_{\mathrm{col}})_{\mathbb C}(-1_{\mathbb C})^l
&&\bigl(\because\ l=2q+1\ (q\in\mathbb Z),\ \text{the integer-power period above and }(-1_{\mathbb C})^1=-1_{\mathbb C}\bigr).
\end{aligned}`,
      ),
      paragraph([
        "Finally, we show the \"in particular\" part. Assume ",
        math(String.raw`|k|<M_{\mathrm{col}}`),
        " and ",
        math(String.raw`k\ne0`),
        ". If ",
        math(String.raw`M_{\mathrm{col}}\mid k`),
        ", then there exists ",
        math(String.raw`l\in\mathbb{Z}`),
        " such that ",
        math(String.raw`k=lM_{\mathrm{col}}`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|lM_{\mathrm{col}}|
&=|l|\,|M_{\mathrm{col}}|
&&\bigl(\because\ \text{absolute value of a product}\bigr)\\
&=|l|M_{\mathrm{col}}
&&\bigl(\because\ M_{\mathrm{col}}>0\text{, so }|M_{\mathrm{col}}|=M_{\mathrm{col}}\bigr)\\
&= |k|
&&\bigl(\because\ k=lM_{\mathrm{col}}\bigr) \\
&< M_{\mathrm{col}}
&&\bigl(\because\ |k|<M_{\mathrm{col}}\bigr),
\end{aligned}`,
      ),
      paragraph([
        "and since ",
        math(String.raw`M_{\mathrm{col}}>0`),
        ", multiplication by a positive number in the integers reflects the strict order. Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|l|
&<1
&&\bigl(\because\ |l|M_{\mathrm{col}}<1\cdot M_{\mathrm{col}},\ M_{\mathrm{col}}>0\bigr).
\end{aligned}`,
      ),
      paragraph([
        "On the other hand, the absolute value of the integer ",
        math(String.raw`l`),
        " is a nonnegative integer, so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|l|
&=0
&&\bigl(\because\ |l|\in\mathbb{Z}_{\ge0},\ |l|<1\bigr) \\
l
&=0
&&\bigl(\because\ |l|=0\bigr).
\end{aligned}`,
      ),
      paragraph([
        "Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
k
&=lM_{\mathrm{col}}
&&\bigl(\because\ k=lM_{\mathrm{col}}\bigr) \\
&=0\cdot M_{\mathrm{col}}
&&\bigl(\because\ l=0\bigr) \\
&=0
&&\bigl(\because\ 0\cdot M_{\mathrm{col}}=0\bigr),
\end{aligned}`,
      ),
      paragraph([
        "which contradicts the assumption ",
        math(String.raw`k\ne0`),
        " that it is not ",
        math(String.raw`0`),
        ". Hence ",
        math(String.raw`M_{\mathrm{col}}\nmid k`),
        ", and by the non-divisible case above, the sum is ",
        math(String.raw`0_{\mathbb C}`),
        ". Also, for ",
        math(String.raw`k=0`),
        ", the divisible case with ",
        math(String.raw`l=0`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(M_{\mathrm{col}})_{\mathbb C}(-1_{\mathbb C})^0
&=(M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}
&&\bigl(\because\ (-1_{\mathbb C})^0=1_{\mathbb C}\bigr) \\
&=(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb C}\cdot1_{\mathbb C}=(M_{\mathrm{col}})_{\mathbb C}\ (\blkref{complex_numbers_form_a_field})\bigr).
\end{aligned}`,
      ),
      paragraph(["as claimed."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-19: 包含写像の積・和・単位元・差・順序保存を使う段の根拠を明示し、2 の像と奇偶の添字の像を一行一操作の鎖に分けた。主張の式と値は変えていない。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: k ≢ 0 (mod M) の鎖と l が奇数の鎖で、左から足す 0_C を消す行（0_C + (−0_C) = −0_C と 0_C + (−(M_col)_C) = −(M_col)_C）の根拠を、complex_numbers_form_a_field の「和の単位元」（右から足す z + 0_C = z しか示していない）から complex_zero_plus_is_original に替えた。式は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 二つの鎖で右から 0_C を掛ける行（(2M_col)_C·0_C = 0_C の 2 行、(M_col)_C·0_C = 0_C、(−1_C)·0_C = 0_C）の根拠を、complex_numbers_form_a_field（体の公理は z·0 = 0 を含まない）から complex_times_zero_is_zero（z → (2M_col)_C、(M_col)_C、−1_C）に替えた。式は不変。",
      ],
    },
  },
  {
    id: "evensector_003_definition_half_integer_checkZ",
    kind: "definition",
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 5 },
    title: { tex: String.raw`\check{Z}_\mu \text{ (discrete Fourier transform, by }\tilde\theta_\mu\text{, of }Z_j\text{)}` },
    labels: ["def_half_integer_checkZ"],
    lean: ["Ising2D.checkZ", "Ising2D.checkPhase_eq_exp_neg_I_mul"],
    statement: [
      paragraph([
        "In the notation of ",
        ref("set_and_algebra_notation"),
        ", let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        ". We use ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}\in\mathbb N_{\geq2}`),
        ", the images ",
        math(String.raw`j_{\mathbb Z},j_{\mathbb R}`),
        " in the integers and the real numbers, and ",
        math(String.raw`\tilde\theta_\mu\in\mathbb R`),
        " for each ",
        math(String.raw`\mu\in\mathbb Z`),
        ", as defined in ",
        ref("def_theta_tilde"),
        ". The complex numbers and the imaginary unit are ",
        math(String.raw`\mathbb C`),
        " of ",
        ref("definition_of_cc"),
        " and ",
        math(String.raw`i=(0_{\mathbb R},1_{\mathbb R})\in\mathbb C`),
        " of ",
        ref("def_imaginary_unit"),
        ".",
      ]),
      paragraph([
        "If ",
        math(String.raw`j\in\{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        ", then ",
        math(String.raw`j_{\mathbb Z}\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", so by ",
        ref("def_jordan_wigner_Z_matrices"),
        " we have ",
        math(String.raw`Z_{j_{\mathbb Z}}\in\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb C)`),
        ". Since ",
        math(String.raw`\exp`),
        " is the complex exp ",
        math(String.raw`\exp:\mathbb C\to\mathbb C`),
        " of ",
        ref("def_scalar_exp"),
        ", we have ",
        math(String.raw`\exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})\in\mathbb C`),
        ". The exponent ",
        math(String.raw`-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}`),
        " means ",
        math(String.raw`(-i)\,(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}`),
        ", the product with ",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        " (",
        ref("multiply_by_minus_one"),
        "). Using scalar multiplication by this complex number and finite sums in the same matrix space, we define",
      ]),
      displayMath(
        String.raw`\check{Z}_\mu
:=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}
\exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})Z_{j_{\mathbb Z}}
\in\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb C)`,
      ),
      paragraph(["."]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "旧複合ブロックから、半整数運動量で Fourier 変換した Z 行列の定義だけを分離した。旧複合ラベルは性質の残余ブロックに残し、本定義には新しいラベル def_half_integer_checkZ を割り当てた。",
        "hat Z との係数の比較は意味上の前提ではないため、依存辺には含めていない。複素指数の先行定義と所属証明は現行本文に無く、その所属を仮定した条件付きの定義である。",
        "2026-11-09（Lean の通しの証明）: 指数の -i(j_Rθ̃_μ)_C の読みが書かれていなかった。これを開いて使う anticommutator_of_check_psi・conjugate_index_of_check_Z_Y の読みと同じ (-i)(j_Rθ̃_μ)_C であることを書いた。定義の中身は変えていない。",
        "2026-12-13: 「複素指数の定義と所属は現行本文では未整備なので exp(-i(j_Rθ̃_μ)_ℂ) ∈ ℂ を仮定する」を、exp が def_scalar_exp の複素数の exp : ℂ → ℂ なので exp(-i(j_Rθ̃_μ)_ℂ) ∈ ℂ である、に替えた。定義の式は変えていない。",
      ],
    },
  },
  {
    id: "evensector_003_definition_half_integer_checkY",
    kind: "definition",
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 5 },
    title: { tex: String.raw`\check{Y}_\mu \text{ (discrete Fourier transform, by }\tilde\theta_\mu\text{, of }Y_j\text{)}` },
    labels: ["def_half_integer_checkY"],
    lean: ["Ising2D.checkY"],
    statement: [
      paragraph([
        "In the notation of ",
        ref("set_and_algebra_notation"),
        ", let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        ". We use ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}\in\mathbb N_{\geq2}`),
        ", the images ",
        math(String.raw`j_{\mathbb Z},j_{\mathbb R}`),
        " in the integers and the real numbers, and ",
        math(String.raw`\tilde\theta_\mu\in\mathbb R`),
        " for each ",
        math(String.raw`\mu\in\mathbb Z`),
        ", as defined in ",
        ref("def_theta_tilde"),
        ". The complex numbers and the imaginary unit are ",
        math(String.raw`\mathbb C`),
        " of ",
        ref("definition_of_cc"),
        " and ",
        math(String.raw`i=(0_{\mathbb R},1_{\mathbb R})\in\mathbb C`),
        " of ",
        ref("def_imaginary_unit"),
        ".",
      ]),
      paragraph([
        "If ",
        math(String.raw`j\in\{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        ", then ",
        math(String.raw`j_{\mathbb Z}\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", so by ",
        ref("def_jordan_wigner_Y_matrices"),
        " we have ",
        math(String.raw`Y_{j_{\mathbb Z}}\in\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb C)`),
        ". Since ",
        math(String.raw`\exp`),
        " is the complex exp ",
        math(String.raw`\exp:\mathbb C\to\mathbb C`),
        " of ",
        ref("def_scalar_exp"),
        ", we have ",
        math(String.raw`\exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})\in\mathbb C`),
        ". The exponent ",
        math(String.raw`-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}`),
        " means ",
        math(String.raw`(-i)\,(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}`),
        ", the product with ",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        " (",
        ref("multiply_by_minus_one"),
        "). Using scalar multiplication by this complex number and finite sums in the same matrix space, we define",
      ]),
      displayMath(
        String.raw`\check{Y}_\mu
:=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}
\exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})Y_{j_{\mathbb Z}}
\in\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb C)`,
      ),
      paragraph(["."]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "旧複合ブロックから、半整数運動量で Fourier 変換した Y 行列の定義だけを分離した。旧複合ラベルは性質の残余ブロックに残し、本定義には新しいラベル def_half_integer_checkY を割り当てた。",
        "複素指数の先行定義と所属証明は現行本文に無く、その所属を仮定した条件付きの定義である。",
        "2026-11-09（Lean の通しの証明）: 指数の -i(j_Rθ̃_μ)_C の読みが書かれていなかった。これを開いて使う anticommutator_of_check_psi・conjugate_index_of_check_Z_Y の読みと同じ (-i)(j_Rθ̃_μ)_C であることを書いた。定義の中身は変えていない。",
        "2026-12-13: 「複素指数の定義と所属は現行本文では未整備なので exp(-i(j_Rθ̃_μ)_ℂ) ∈ ℂ を仮定する」を、exp が def_scalar_exp の複素数の exp : ℂ → ℂ なので exp(-i(j_Rθ̃_μ)_ℂ) ∈ ℂ である、に替えた。定義の式は変えていない。",
      ],
    },
  },
  {
    id: "evensector_003_claim_half_integer_phase_antiperiodicity",
    kind: "claim",
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 5 },
    title: { tex: String.raw`\tilde\theta_\mu \text{: antiperiodicity } \exp(-i((M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}) = -1_{\mathbb C}` },
    labels: ["half_integer_phase_antiperiodicity"],
    lean: ["Ising2D.checkPhase_antiperiodic", "Ising2D.checkPhase_M"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        " and ",
        math(String.raw`\mu\in\mathbb Z`),
        " are given. We use, from ",
        ref("def_theta_tilde"),
        ", the number ",
        math(String.raw`\tilde\theta_\mu\in\mathbb R`),
        " and its notation for images ",
        math(String.raw`a_{\mathbb R}`),
        " (",
        math(String.raw`a\in\mathbb Z`),
        "), and, from ",
        ref("inclusion_rr_to_cc"),
        ", the notation ",
        math(String.raw`r_{\mathbb C}`),
        " (",
        math(String.raw`r\in\mathbb R`),
        "). The expression ",
        math(String.raw`-i((M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}`),
        " in the claim means the product with ",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        " (",
        ref("multiply_by_minus_one"),
        "), that is, ",
        math(String.raw`(-i)\,(\cdot)_{\mathbb C}`),
        " (the same reading as for the coefficients in ",
        ref("def_half_integer_checkZ"),
        " and ",
        ref("def_half_integer_checkY"),
        "). Then",
      ]),
      displayMath(String.raw`\exp(-i((M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}) = -1_{\mathbb C}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "We compute the real number inside the exponent. By ",
        ref("def_theta_tilde"),
        ", ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu
&=(M_{\mathrm{col}})_{\mathbb R}\cdot\frac{2\pi\left(\mu_{\mathbb R}-\tfrac12\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \tilde\theta_\mu\text{: definition; }\blkref{def_theta_tilde}\bigr)\\
&=2\pi\left(\mu_{\mathbb R}-\tfrac12\right)
&&\bigl(\because\ (M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}\text{: cancellation}\bigr)\\
&=2\pi\mu_{\mathbb R}-2\pi\cdot\tfrac12
&&\bigl(\because\ \mathbb R\text{: distributivity}\bigr)\\
&=2\pi\mu_{\mathbb R}-(\pi\cdot2)\cdot\tfrac12
&&\bigl(\because\ \mathbb R\text{: commutativity of multiplication}\ (2\pi=\pi\cdot2)\bigr)\\
&=2\pi\mu_{\mathbb R}-\pi\left(2\cdot\tfrac12\right)
&&\bigl(\because\ \mathbb R\text{: associativity of multiplication}\bigr)\\
&=2\pi\mu_{\mathbb R}-\pi
&&\bigl(\because\ 2\cdot\tfrac12=1\bigr)
\end{aligned}`),
      paragraph(["Its negation is"]),
      displayMath(String.raw`\begin{aligned}
-\bigl((M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu\bigr)
&=-\bigl(2\pi\mu_{\mathbb R}-\pi\bigr)
&&\bigl(\because\ \text{the chain above}\bigr)\\
&=-\bigl(2\pi\mu_{\mathbb R}+(-\pi)\bigr)
&&\bigl(\because\ \blkref{def_real_difference}\ (y\to2\pi\mu_{\mathbb R},\ z\to\pi)\bigr)\\
&=\bigl(-(2\pi\mu_{\mathbb R})\bigr)+\bigl(-(-\pi)\bigr)
&&\bigl(\because\ \blkref{real_negation_of_sum_is_sum_of_negations}\ (x\to2\pi\mu_{\mathbb R},\ y\to-\pi)\bigr)\\
&=\bigl(-(2\pi\mu_{\mathbb R})\bigr)+\pi
&&\bigl(\because\ \blkref{real_double_negation}\ (a\to\pi)\bigr)\\
&=2\pi(-\mu_{\mathbb R})+\pi
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x\to2\pi,\ t\to\mu_{\mathbb R})\text{ from right to left}\bigr)\\
&=2\pi\bigl(0_{\mathbb R}+(-\mu_{\mathbb R})\bigr)+\pi
&&\bigl(\because\ 0_{\mathbb R}\text{ is the }\mathbb R\text{ additive identity}\ (\blkref{set_and_algebra_notation})\text{, from right to left}\bigr)\\
&=2\pi\bigl(0_{\mathbb R}-\mu_{\mathbb R}\bigr)+\pi
&&\bigl(\because\ \blkref{def_real_difference}\ (y\to0_{\mathbb R},\ z\to\mu_{\mathbb R})\text{ from right to left}\bigr)\\
&=2\pi\bigl(\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z})-\iota_{\mathbb Z\to\mathbb R}(\mu)\bigr)+\pi
&&\bigl(\because\ \blkref{inclusion_zz_to_rr}\text{: }\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}):=0_{\mathbb R}\text{ and }\blkref{def_theta_tilde}\text{: }\mu_{\mathbb R}:=\iota_{\mathbb Z\to\mathbb R}(\mu)\bigr)\\
&=2\pi\,\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}-\mu)+\pi
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_difference}\ (a\to0_{\mathbb Z},\ b\to\mu)\text{ from right to left}\bigr)
\end{aligned}`),
      paragraph(["Using this, starting from the left-hand side of the claim,"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i((M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})
&=\exp\bigl(-\bigl(i((M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z\to((M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu)_{\mathbb C})\bigr) \\
&=\exp\bigl(i\bigl(-((M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu)\bigr)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ (\theta\to(M_{\mathrm{col}})_{\mathbb R}\tilde\theta_\mu)\text{ from right to left}\bigr) \\
&=\exp\bigl(i\bigl(2\pi\,\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}-\mu)+\pi\bigr)_{\mathbb C}\bigr)
&&\bigl(\because\ \text{the negation chain above}\bigr) \\
&=\exp\bigl(i\bigl((2\pi\,\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}-\mu))_{\mathbb C}+\pi_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a\to2\pi\,\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}-\mu),\ b\to\pi)\text{ from right to left}\bigr) \\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}-\mu))_{\mathbb C}+i\pi_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: distributivity}\bigr) \\
&=\exp\bigl(i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}-\mu))_{\mathbb C}\bigr)\exp(i\pi_{\mathbb C})
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K\to\mathbb C,\ x\to i(2\pi\,\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}-\mu))_{\mathbb C},\ y\to i\pi_{\mathbb C})\text{ from right to left}\bigr) \\
&=1_{\mathbb C}\exp(i\pi_{\mathbb C})
&&\bigl(\because\ \blkref{exp_of_i_two_pi_integer_is_one}\ (n\to0_{\mathbb Z}-\mu)\bigr) \\
&=1_{\mathbb C}(-1_{\mathbb C})
&&\bigl(\because\ \blkref{exp_of_i_pi_is_minus_one}\bigr) \\
&=-1_{\mathbb C}
&&\bigl(\because\ 1_{\mathbb C}\text{ is the multiplicative identity}\ (\blkref{complex_numbers_form_a_field})\bigr)
\end{aligned}`,
      ),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "旧複合ラベル def_half_integer_modes の (1) から、半整数位相の反周期性だけを独立した主張へ分離した。",
        "2026-11-02（全証明の SageMath 検算）: 主張と証明の実数・複素数に像の記号を付け、θ̃_μ の定義の式どおりに角度の鎖を始め、cos(2πμ-π) = -1 と sin(2πμ-π) = 0 を 1 行に束ねていたのを、周期性・偶奇性・特殊値の一行一操作に分けた。負角の Euler 表示は euler_formula_cos_sin の証明の中の式ではなく、主張 exp_of_negative_i_real_as_cos_minus_i_sin を引く。全実数上の cos・sin の性質に依ることを主張に書いた。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 鎖の「cos は偶関数」「sin は奇関数」の 2 行が名前だけの根拠だったので、主張 cos_of_negated_real・sin_of_negated_real（θ → π）の参照にした。" +
          "sin_of_negated_real の右辺は ℂ の符号反転 -(sin π)_ℂ なので、続く行を -(0_R)_ℂ → -0_ℂ → (-1_ℂ)·0_ℂ → 0_ℂ の順に直した（-0_R = 0_R の行が無くなり、-0_ℂ = (-1_ℂ)·0_ℂ と (-1_ℂ)·0_ℂ = 0_ℂ の 2 行が増え、鎖は 15 等号から 16 等号になった）。主張の中身は不変。",
        "2026-11-09（Lean の通しの証明）: 主張の -i(·)_C の読みが書かれていなかった。def_half_integer_checkZ・def_half_integer_checkY の係数と同じ (-i)(·)_C の読みを主張に書き、exp_of_negative_i_real_as_cos_minus_i_sin（-iθ_C は euler_formula_cos_sin の読みどおり -(iθ_C)）を引く前に negative_i_times_complex_is_negation_of_i_times で -(i(·)_C) へ書き換える 1 行を足した（16 等号 → 17 等号）。ほかの行は変えていない。",
        "2026-11-10（Lean の通しの証明）: 1 行に 2 つの事実を当てていた 2 行を割った。角度の鎖の「ℝ の積の結合律と交換律」を、積の交換律（2π = π·2）と積の結合律の 2 行に（6 等号 → 7 等号）、主鎖の「cos,sin の 2π 周期性を 2 箇所へ同時適用」を、cos の周期性と sin の周期性の 2 行に（17 等号 → 18 等号）した。主張の中身は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: 鎖の (−1_C)·0_C = 0_C の 2 行と i·0_C = 0_C の 1 行の根拠を、complex_numbers_form_a_field（体の公理は z·0 = 0 を含まない）から complex_times_zero_is_zero（z → −1_C、z → i）に替えた。式は不変。",
        "2026-12-13: 実数の cos・sin・π を real_cos_sin_and_pi_used_without_proof から持ち込むことにしたので、主張の「全実数上の cos・sin の拡張は未整備なので前提とする」段落を消した。証明は cos・sin を経ずに、指数の実数の符号反転を 2π ι(0_ℤ - μ) + π と書き、exp_of_i_two_pi_integer_is_one と exp_of_i_pi_is_minus_one で exp の値を出す鎖にした（cos_of_negated_real・sin_of_negated_real・exp_of_negative_i_real_as_cos_minus_i_sin と名前だけの 2π 周期性の行を使わない）。角度の鎖の最後の加法の交換律の行は使わなくなったので消した。主張は不変。",
      ],
    },
  },
  {
    id: "evensector_003a_definition_check_index_set",
    kind: "definition",
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 6 },
    title: { tex: String.raw`\text{Index set } \check{\mathcal{M}} := \{1, \dots, M_{\mathrm{col}}\}` },
    labels: ["def_check_index_set"],
    lean: ["Ising2D.CheckIndex", "Ising2D.dvd_add_sub_one_iff", "Ising2D.deltaMod_add_one_eq", "Ising2D.CheckIdx"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". We use ",
        math(String.raw`\tilde\theta_\mu`),
        " of ",
        ref("def_theta_tilde"),
        " (defined for ",
        math(String.raw`\mu \in \mathbb{Z}`),
        "). We define",
      ]),
      displayMath(
        String.raw`\check{\mathcal{M}} := \left\{1, 2, \dots, M_{\mathrm{col}}\right\} \subset \mathbb{Z}`,
      ),
      paragraph([
        "and call it the **index set of half-integer momenta**.",
      ]),
      paragraph([
        "**Unless otherwise stated, the claims below are stated for ",
        math(String.raw`\mu, \nu \in \check{\mathcal{M}}`),
        ".**",
      ]),
      paragraph(["The following properties are used repeatedly later."]),
      list([
        [
          math(
            String.raw`\text{(2) closedness under the conjugate index:}\quad \mu \in \check{\mathcal{M}} \implies M_{\mathrm{col}}+1-\mu \in \check{\mathcal{M}}`,
          ),
        ],
        [
          math(
            String.raw`\text{(5) criterion for pairs:}\quad
\mu, \nu \in \check{\mathcal{M}} \implies
\left(\mu+\nu \equiv 1 \pmod M_{\mathrm{col}} \iff \nu = M_{\mathrm{col}}+1-\mu\right)`,
          ),
          ". Hence for ",
          math(String.raw`\mu,\nu \in \check{\mathcal{M}}`),
          " we have ",
          math(String.raw`\delta^{(M_{\mathrm{col}})}_{(\mu+\nu,\,1)} = \delta_{\nu,\,M_{\mathrm{col}}+1-\mu}`),
          " (the right-hand side is the usual Kronecker delta, that is, ",
          math(String.raw`1`),
          " when ",
          math(String.raw`\nu = M_{\mathrm{col}}+1-\mu`),
          " and ",
          math(String.raw`0`),
          " otherwise).",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(2) Multiplying each side of ",
        math(String.raw`1 \leq \mu \leq M_{\mathrm{col}}`),
        " by ",
        math(String.raw`-1`),
        " gives ",
        math(String.raw`-M_{\mathrm{col}} \leq -\mu \leq -1`),
        ", and further adding ",
        math(String.raw`M_{\mathrm{col}}+1`),
        " gives ",
        math(String.raw`1 \leq M_{\mathrm{col}}+1-\mu \leq M_{\mathrm{col}}`),
        ". Since ",
        math(String.raw`M_{\mathrm{col}}+1-\mu \in \mathbb{Z}`),
        ", we have ",
        math(String.raw`M_{\mathrm{col}}+1-\mu \in \check{\mathcal{M}}`),
        ".",
      ]),
      paragraph([
        "(5) ",
        math(String.raw`(\Leftarrow)`),
        " If ",
        math(String.raw`\nu = M_{\mathrm{col}}+1-\mu`),
        ", then ",
        math(String.raw`\mu+\nu = M_{\mathrm{col}}+1`),
        ", so ",
        math(String.raw`(\mu+\nu) - 1 = M_{\mathrm{col}}`),
        ", that is, ",
        math(String.raw`\mu+\nu \equiv 1 \pmod M_{\mathrm{col}}`),
        ".",
      ]),
      paragraph([
        math(String.raw`(\Rightarrow)`),
        " Adding ",
        math(String.raw`1 \leq \mu \leq M_{\mathrm{col}}`),
        " and ",
        math(String.raw`1 \leq \nu \leq M_{\mathrm{col}}`),
        " gives ",
        math(String.raw`2 \leq \mu+\nu \leq 2M_{\mathrm{col}}`),
        ", hence ",
        math(String.raw`1 \leq \mu+\nu-1 \leq 2M_{\mathrm{col}}-1`),
        ". The assumption ",
        math(String.raw`\mu+\nu \equiv 1 \pmod M_{\mathrm{col}}`),
        " means that ",
        math(String.raw`\mu+\nu-1`),
        " is a multiple of ",
        math(String.raw`M_{\mathrm{col}}`),
        " (the meaning of congruence in ",
        ref("def_delta_M"),
        ").",
      ]),
      paragraph([
        "A multiple ",
        math(String.raw`lM_{\mathrm{col}}`),
        " (",
        math(String.raw`l \in \mathbb{Z}`),
        ") of ",
        math(String.raw`M_{\mathrm{col}}`),
        " satisfies ",
        math(String.raw`1 \leq lM_{\mathrm{col}} \leq 2M_{\mathrm{col}}-1`),
        " only when ",
        math(String.raw`l = 1`),
        " (if ",
        math(String.raw`l \leq 0`),
        ", then ",
        math(String.raw`lM_{\mathrm{col}} \leq 0 < 1`),
        "; if ",
        math(String.raw`l \geq 2`),
        ", then ",
        math(String.raw`lM_{\mathrm{col}} \geq 2M_{\mathrm{col}} > 2M_{\mathrm{col}}-1`),
        "). Hence ",
        math(String.raw`\mu+\nu-1 = M_{\mathrm{col}}`),
        ", that is, ",
        math(String.raw`\nu = M_{\mathrm{col}}+1-\mu`),
        ".",
      ]),
      paragraph([
        "The equality of the deltas holds because, by ",
        ref("def_delta_M"),
        ", ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}_{(\mu+\nu,1)} = 1 \iff \mu+\nu \equiv 1 \pmod M_{\mathrm{col}}`),
        ", and by the equivalence just shown this is equivalent to ",
        math(String.raw`\nu = M_{\mathrm{col}}+1-\mu`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "𝓜̌ = {1,…,M} はこれ以上減らせない: θ~_μ (μ = 1..M) は (0,2π) 内の相異なる M 個であり ((1))、共役 μ ↦ M+1−μ について閉じている ((2))。008 章の 𝓜 = {−M,…,−1,1,…,M} が μ ↦ −μ について閉じていたのと同じ構造である。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: (1) の 2π/M_col > 0 と 0 < π/M_col を、pi_is_positive の 0 < π から正の数どうしの積と正の数の逆数は正（ℝ は順序体 set_and_algebra_notation）の段を書いて導く形にした。値と主張は不変。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-12-13: どのブロックも使わない (1)（相異なる M_col 個の運動量と 0 < θ̃_μ < 2π）・(3)（共役添字の言い換え）・(4)（自己共役点）とその証明の段、(5) の言い換えの文を、参照用ノート note_evensector_003a_definition_check_index_set_unused_items へ移した。ほかの主張の紹介の文（μ ∈ ℤ 全体で定める記号と添字の周期性の主張の紹介）を、参照用ノート note_evensector_003a_definition_check_index_set_non_ground_citation へ移した。(2)(5) の番号は変えていない。",
      ],
    },
  },
  {
    id: "evensector_004_claim_commutator_H_check_Z_Y",
    kind: "claim",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 8 },
    title: { tex: String.raw`H_1^{(+)}, H_2 \text{ and } \check{Z}, \check{Y} \text{: commutation relations}` },
    labels: ["commutator_of_H_and_check_Z_Y"],
    lean: ["Ising2D.lie_H1Plus_checkZ", "Ising2D.lie_H1Plus_checkY", "Ising2D.lie_H2_checkZ", "Ising2D.lie_H2_checkY"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " (",
        ref("def_check_index_set"),
        ") (here ",
        math(String.raw`H_1^{(+)}`),
        " is ",
        math(String.raw`H_1^{(+)} = \sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1`),
        " by the definition in ",
        ref("def_H1_plus"),
        ", and ",
        math(String.raw`i \in \mathbb{C}`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        "),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\text{(A)}\quad \left[H_1^{(+)},\ \check{Z}_\mu\right] &= 2\,\exp(-i\tilde\theta_\mu)\,\check{Y}_\mu, &
\text{(B)}\quad \left[H_1^{(+)},\ \check{Y}_\mu\right] &= -2\,\exp(i\tilde\theta_\mu)\,\check{Z}_\mu, \\
\text{(C)}\quad \left[H_2,\ \check{Z}_\mu\right] &= -2\,\check{Y}_\mu, &
\text{(D)}\quad \left[H_2,\ \check{Y}_\mu\right] &= 2\,\check{Z}_\mu
\end{aligned}`,
      ),
      paragraph(["hold."]),
    ],
    proof: [
      paragraph([
        "As a preparation, we show the linearity of the commutator for ",
        math(String.raw`A,B,C \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " and ",
        math(String.raw`c \in \mathbb{C}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
[A+B,C]
&= (A+B)C-C(A+B) &&(\because \blkref{def_matrix_commutator}) \\
&= (AC+BC)-C(A+B) &&(\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= (AC+BC)-(CA+CB) &&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= (AC+BC)+(-(CA+CB)) &&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= (AC+BC)+((-CA)+(-CB)) &&(\because \blkref{negation_distributes_over_matrix_sum}) \\
&= (AC+(-CA))+(BC+(-CB)) &&(\because \blkref{complex_numbers_form_a_field}) \\
&= (AC-CA)+(BC-CB) &&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= [A,C]+[B,C] &&(\because \blkref{def_matrix_commutator}) \\[2mm]
[C,A+B]
&= C(A+B)-(A+B)C &&(\because \blkref{def_matrix_commutator}) \\
&= (CA+CB)-(A+B)C &&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= (CA+CB)-(AC+BC) &&(\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= (CA+CB)+(-(AC+BC)) &&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= (CA+CB)+((-AC)+(-BC)) &&(\because \blkref{negation_distributes_over_matrix_sum}) \\
&= (CA+(-AC))+(CB+(-BC)) &&(\because \blkref{complex_numbers_form_a_field}) \\
&= (CA-AC)+(CB-BC) &&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= [C,A]+[C,B] &&(\because \blkref{def_matrix_commutator}) \\[2mm]
[-A,C]
&= (-A)C-C(-A) &&(\because \blkref{def_matrix_commutator}) \\
&= -(AC)-C(-A) &&(\because \blkref{negation_factors_out_of_left_factor}) \\
&= -(AC)-(-(CA)) &&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= -(AC-CA) &&(\because \blkref{difference_of_negated_matrices}) \\
&= -[A,C] &&(\because \blkref{def_matrix_commutator}) \\[2mm]
[A-B,C]
&= [A+(-B),C] &&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= [A,C]+[-B,C] &&(\because [A+B,C]=[A,C]+[B,C]) \\
&= [A,C]+(-[B,C]) &&(\because [-A,C]=-[A,C]) \\
&= [A,C]-[B,C] &&(\because \blkref{matrix_difference_is_sum_with_negation}) \\[2mm]
[C,cA]
&= C(cA)-(cA)C &&(\because \blkref{def_matrix_commutator}) \\
&= c(CA)-(cA)C &&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= c(CA)-c(AC) &&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= c(CA-AC) &&(\because \blkref{scalar_multiple_distributes_over_matrix_difference}) \\
&= c[C,A] &&(\because \blkref{def_matrix_commutator})
\end{aligned}`),
      paragraph(["For finite sums, we apply these repeatedly, once for each term."]),
      paragraph([
        "Step 1 (site-wise commutation relations). For ",
        math(String.raw`j \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", we show the following.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ Z_j\right] &= -2Y_j, &
\left[H_2,\ Y_j\right] &= 2Z_j, \\
\left[H_1^{(+)},\ Z_j\right] &= 2\,Y_{j-1}^{\flat}, &
\left[H_1^{(+)},\ Y_j\right] &= -2\,Z_{j+1}^{\flat}
\end{aligned}`,
      ),
      paragraph([
        "Here we used the **antiperiodic extension**",
      ]),
      displayMath(
        String.raw`Y_0^{\flat} := -Y_{M_{\mathrm{col}}},\quad Y_j^{\flat} := Y_j\ (1\leq j\leq M_{\mathrm{col}}),\qquad
Z_{M_{\mathrm{col}}+1}^{\flat} := -Z_1,\quad Z_j^{\flat} := Z_j\ (1\leq j\leq M_{\mathrm{col}})`,
      ),
      paragraph([
        "(note that its sign is opposite to that of the **periodic** convention ",
        math(String.raw`Z_{M_{\mathrm{col}}+1} := Z_1`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        ").",
      ]),
      paragraph([
        "As a preparation, we collect the relations that follow from ",
        ref("anticommutator_of_Z_and_Y"),
        ". Let ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " and ",
        math(String.raw`j, k \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". If ",
        math(String.raw`j \neq k`),
        ", then ",
        math(String.raw`j \not\equiv k \pmod M_{\mathrm{col}}`),
        " because ",
        math(String.raw`1 \leq j, k \leq M_{\mathrm{col}}`),
        ", so ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}_{(j,k)} = 0`),
        "; also ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}_{(j,j)} = 1`),
        ". Substituting these into the 3 equations of ",
        ref("anticommutator_of_Z_and_Y"),
        ", moving terms to the other side, and dividing both sides of ",
        math(String.raw`2Z_jZ_j = 2I`),
        " and ",
        math(String.raw`2Y_jY_j = 2I`),
        " by ",
        math(String.raw`2`),
        ", we obtain",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_jZ_k &= -Z_kZ_j,\quad Y_jY_k = -Y_kY_j
&&\bigl(\because\ \blkref{anticommutator_of_Z_and_Y},\ j\ne k\text{. }\blkref{matrix_equals_negation_if_sum_is_zero}\bigr), \\
Z_jY_k &= -Y_kZ_j,\quad Y_jZ_k = -Z_kY_j
&&\bigl(\because\ \blkref{anticommutator_of_Z_and_Y}\text{. }\blkref{matrix_equals_negation_if_sum_is_zero}\text{, }\blkref{matrix_sum_is_commutative}\bigr), \\
Z_jZ_j &= I,\quad Y_jY_j = I
&&\bigl(\because\ \blkref{anticommutator_of_Z_and_Y},\ \delta^{(M_{\mathrm{col}})}_{(j,j)}=1,\ \mathbb C\text{: the arithmetic operations}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "The equation before moving the term, and the division of both sides by ",
        math(String.raw`2`),
        ", are as follows for ",
        math(String.raw`Z_j`),
        " (the same lines show them for ",
        math(String.raw`Y_j`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_jZ_k+Z_kZ_j
&= \left(2\cdot 0\right)I &&(\because \blkref{anticommutator_of_Z_and_Y},\ j\ne k) \\
&= 0\,I &&(\because \blkref{complex_times_zero_is_zero}) \\
&= O &&(\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\[2mm]
Z_jZ_j
&= 1\left(Z_jZ_j\right) &&(\because \blkref{scalar_multiple_by_one}) \\
&= \left(2^{-1}\cdot 2\right)\left(Z_jZ_j\right) &&(\because \blkref{complex_numbers_form_a_field}) \\
&= 2^{-1}\left(2\left(Z_jZ_j\right)\right) &&(\because \blkref{scalar_multiple_is_associative}) \\
&= 2^{-1}\left(\left(2\cdot 1\right)I\right) &&(\because \blkref{anticommutator_of_Z_and_Y},\ \delta^{(M_{\mathrm{col}})}_{(j,j)}=1) \\
&= 2^{-1}\left(2\,I\right) &&(\because \blkref{complex_numbers_form_a_field}) \\
&= \left(2^{-1}\cdot 2\right)I &&(\because \blkref{scalar_multiple_is_associative}) \\
&= 1\,I &&(\because \blkref{complex_numbers_form_a_field}) \\
&= I &&(\because \blkref{scalar_multiple_by_one})
\end{aligned}`),
      paragraph([
        "In the chains below, each line justified by ",
        ref("anticommutator_of_Z_and_Y"),
        " applies one of these 3 lines.",
      ]),
      paragraph([
        "First we show that the terms with distinct indices vanish. Let ",
        math(String.raw`a, b, j \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". When ",
        math(String.raw`a \neq j`),
        ", in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Z_aY_a,\ Z_j\right]
&= \left(Z_aY_a\right)Z_j - Z_j\left(Z_aY_a\right)
   &&(\because \text{definition of the commutator}) \\
&= Z_a\left(Y_aZ_j\right) - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= Z_a\left(-Z_jY_a\right) - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_aZ_j = -Z_jY_a)) \\
&= -\left(Z_aZ_j\right)Y_a - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}\text{ and }\blkref{negation_factors_out_of_right_factor}) \\
&= -\left(-Z_jZ_a\right)Y_a - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_aZ_j = -Z_jZ_a,\ a \neq j)) \\
&= \left(Z_jZ_a\right)Y_a - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{negation_factors_out_of_left_factor}\text{ and }\blkref{matrix_double_negation}) \\
&= Z_j\left(Z_aY_a\right) - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= O
   &&(\because \blkref{matrix_difference_zero_iff_equal}\ \text{in the direction}\ \Leftarrow\ \text{with}\ A = B = Z_j\left(Z_aY_a\right)\ \text{substituted})
\end{aligned}`,
      ),
      paragraph([
        "and likewise, when ",
        math(String.raw`a \neq j`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Z_aY_a,\ Y_j\right]
&= \left(Z_aY_a\right)Y_j - Y_j\left(Z_aY_a\right)
   &&(\because \text{definition of the commutator}) \\
&= Z_a\left(Y_aY_j\right) - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= Z_a\left(-Y_jY_a\right) - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_aY_j = -Y_jY_a,\ a \neq j)) \\
&= -\left(Z_aY_j\right)Y_a - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}\text{ and }\blkref{negation_factors_out_of_right_factor}) \\
&= -\left(-Y_jZ_a\right)Y_a - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_aY_j = -Y_jZ_a)) \\
&= \left(Y_jZ_a\right)Y_a - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{negation_factors_out_of_left_factor}\text{ and }\blkref{matrix_double_negation}) \\
&= Y_j\left(Z_aY_a\right) - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= O
   &&(\because \blkref{matrix_difference_zero_iff_equal}\ \text{in the direction}\ \Leftarrow\ \text{with}\ A = B = Y_j\left(Z_aY_a\right)\ \text{substituted})
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`b \neq j`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_aZ_b,\ Z_j\right]
&= \left(Y_aZ_b\right)Z_j - Z_j\left(Y_aZ_b\right)
   &&(\because \text{definition of the commutator}) \\
&= Y_a\left(Z_bZ_j\right) - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_a\left(-Z_jZ_b\right) - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_bZ_j = -Z_jZ_b,\ b \neq j)) \\
&= -\left(Y_aZ_j\right)Z_b - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}\text{ and }\blkref{negation_factors_out_of_right_factor}) \\
&= -\left(-Z_jY_a\right)Z_b - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_aZ_j = -Z_jY_a)) \\
&= \left(Z_jY_a\right)Z_b - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{negation_factors_out_of_left_factor}\text{ and }\blkref{matrix_double_negation}) \\
&= Z_j\left(Y_aZ_b\right) - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= O
   &&(\because \blkref{matrix_difference_zero_iff_equal}\ \text{in the direction}\ \Leftarrow\ \text{with}\ A = B = Z_j\left(Y_aZ_b\right)\ \text{substituted})
\end{aligned}`,
      ),
      paragraph([
        "and when ",
        math(String.raw`a \neq j`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_aZ_b,\ Y_j\right]
&= \left(Y_aZ_b\right)Y_j - Y_j\left(Y_aZ_b\right)
   &&(\because \text{definition of the commutator}) \\
&= Y_a\left(Z_bY_j\right) - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_a\left(-Y_jZ_b\right) - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_bY_j = -Y_jZ_b)) \\
&= -\left(Y_aY_j\right)Z_b - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}\text{ and }\blkref{negation_factors_out_of_right_factor}) \\
&= -\left(-Y_jY_a\right)Z_b - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_aY_j = -Y_jY_a,\ a \neq j)) \\
&= \left(Y_jY_a\right)Z_b - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{negation_factors_out_of_left_factor}\text{ and }\blkref{matrix_double_negation}) \\
&= Y_j\left(Y_aZ_b\right) - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= O
   &&(\because \blkref{matrix_difference_zero_iff_equal}\ \text{in the direction}\ \Leftarrow\ \text{with}\ A = B = Y_j\left(Y_aZ_b\right)\ \text{substituted})
\end{aligned}`,
      ),
      paragraph([
        "Next we compute the terms with the same index. For ",
        math(String.raw`j \in \{1,\dots,M_{\mathrm{col}}\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Z_jY_j,\ Z_j\right]
&= \left(Z_jY_j\right)Z_j - Z_j\left(Z_jY_j\right)
   &&(\because \text{definition of the commutator}) \\
&= Z_j\left(Y_jZ_j\right) - \left(Z_jZ_j\right)Y_j
   &&(\because \blkref{mat_mult_associative}) \\
&= Z_j\left(-Z_jY_j\right) - \left(Z_jZ_j\right)Y_j
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_jZ_j = -Z_jY_j)) \\
&= -\left(Z_jZ_j\right)Y_j - \left(Z_jZ_j\right)Y_j
   &&(\because \blkref{mat_mult_associative}\text{ and }\blkref{negation_factors_out_of_right_factor}) \\
&= -I\,Y_j - I\,Y_j
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_jZ_j = I)) \\
&= -Y_j - Y_j
   &&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (I\,Y_j = Y_j)) \\
&= -2Y_j
   &&(\because \text{collecting like terms})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
\left[Z_jY_j,\ Y_j\right]
&= \left(Z_jY_j\right)Y_j - Y_j\left(Z_jY_j\right)
   &&(\because \text{definition of the commutator}) \\
&= Z_j\left(Y_jY_j\right) - \left(Y_jZ_j\right)Y_j
   &&(\because \blkref{mat_mult_associative}) \\
&= Z_j\,I - \left(Y_jZ_j\right)Y_j
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_jY_j = I)) \\
&= Z_j - \left(Y_jZ_j\right)Y_j
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Z_j\,I = Z_j)) \\
&= Z_j - \left(-Z_jY_j\right)Y_j
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_jZ_j = -Z_jY_j)) \\
&= Z_j + Z_j\left(Y_jY_j\right)
   &&(\because \blkref{mat_mult_associative}\text{, }\blkref{negation_factors_out_of_left_factor}\text{, }\blkref{matrix_difference_is_sum_with_negation}\text{ and }\blkref{matrix_double_negation}) \\
&= Z_j + Z_j\,I
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_jY_j = I)) \\
&= Z_j + Z_j
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Z_j\,I = Z_j)) \\
&= 2Z_j
   &&(\because \text{collecting like terms})
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_mZ_{m+1},\ Z_{m+1}\right]
&= \left(Y_mZ_{m+1}\right)Z_{m+1} - Z_{m+1}\left(Y_mZ_{m+1}\right)
   &&(\because \text{definition of the commutator}) \\
&= Y_m\left(Z_{m+1}Z_{m+1}\right) - \left(Z_{m+1}Y_m\right)Z_{m+1}
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_m\,I - \left(Z_{m+1}Y_m\right)Z_{m+1}
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_{m+1}Z_{m+1} = I)) \\
&= Y_m - \left(Z_{m+1}Y_m\right)Z_{m+1}
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Y_m\,I = Y_m)) \\
&= Y_m - \left(-Y_mZ_{m+1}\right)Z_{m+1}
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_{m+1}Y_m = -Y_mZ_{m+1})) \\
&= Y_m + Y_m\left(Z_{m+1}Z_{m+1}\right)
   &&(\because \blkref{mat_mult_associative}\text{, }\blkref{negation_factors_out_of_left_factor}\text{, }\blkref{matrix_difference_is_sum_with_negation}\text{ and }\blkref{matrix_double_negation}) \\
&= Y_m + Y_m\,I
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_{m+1}Z_{m+1} = I)) \\
&= Y_m + Y_m
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Y_m\,I = Y_m)) \\
&= 2Y_m
   &&(\because \text{collecting like terms})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_mZ_{m+1},\ Y_m\right]
&= \left(Y_mZ_{m+1}\right)Y_m - Y_m\left(Y_mZ_{m+1}\right)
   &&(\because \text{definition of the commutator}) \\
&= Y_m\left(Z_{m+1}Y_m\right) - \left(Y_mY_m\right)Z_{m+1}
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_m\left(-Y_mZ_{m+1}\right) - \left(Y_mY_m\right)Z_{m+1}
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_{m+1}Y_m = -Y_mZ_{m+1})) \\
&= -\left(Y_mY_m\right)Z_{m+1} - \left(Y_mY_m\right)Z_{m+1}
   &&(\because \blkref{mat_mult_associative}\text{ and }\blkref{negation_factors_out_of_right_factor}) \\
&= -I\,Z_{m+1} - I\,Z_{m+1}
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_mY_m = I)) \\
&= -Z_{m+1} - Z_{m+1}
   &&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (I\,Z_{m+1} = Z_{m+1})) \\
&= -2Z_{m+1}
   &&(\because \text{collecting like terms})
\end{aligned}`,
      ),
      paragraph([
        "For the boundary terms,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[-Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
&= -\left[Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its first slot}) \\
&= -\left(\left(Y_{M_{\mathrm{col}}}Z_1\right)Z_1 - Z_1\left(Y_{M_{\mathrm{col}}}Z_1\right)\right)
   &&(\because \text{definition of the commutator}) \\
&= -\left(Y_{M_{\mathrm{col}}}\left(Z_1Z_1\right) - \left(Z_1Y_{M_{\mathrm{col}}}\right)Z_1\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= -\left(Y_{M_{\mathrm{col}}}\,I - \left(Z_1Y_{M_{\mathrm{col}}}\right)Z_1\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_1Z_1 = I)) \\
&= -\left(Y_{M_{\mathrm{col}}} - \left(Z_1Y_{M_{\mathrm{col}}}\right)Z_1\right)
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Y_{M_{\mathrm{col}}}\,I = Y_{M_{\mathrm{col}}})) \\
&= -\left(Y_{M_{\mathrm{col}}} - \left(-Y_{M_{\mathrm{col}}}Z_1\right)Z_1\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_1Y_{M_{\mathrm{col}}} = -Y_{M_{\mathrm{col}}}Z_1)) \\
&= -\left(Y_{M_{\mathrm{col}}} + Y_{M_{\mathrm{col}}}\left(Z_1Z_1\right)\right)
   &&(\because \blkref{mat_mult_associative}\text{, }\blkref{negation_factors_out_of_left_factor}\text{, }\blkref{matrix_difference_is_sum_with_negation}\text{ and }\blkref{matrix_double_negation}) \\
&= -\left(Y_{M_{\mathrm{col}}} + Y_{M_{\mathrm{col}}}\,I\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_1Z_1 = I)) \\
&= -\left(Y_{M_{\mathrm{col}}} + Y_{M_{\mathrm{col}}}\right)
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Y_{M_{\mathrm{col}}}\,I = Y_{M_{\mathrm{col}}})) \\
&= -2Y_{M_{\mathrm{col}}}
   &&(\because \text{collecting like terms}) \\
&= 2\left(-Y_{M_{\mathrm{col}}}\right)
   &&(\because \text{rearranging the sign of the scalar multiple: } -2Y_{M_{\mathrm{col}}} = 2(-Y_{M_{\mathrm{col}}})) \\
&= 2\,Y_0^{\flat}
   &&(\because Y_0^{\flat} := -Y_{M_{\mathrm{col}}})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
\left[-Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
&= -\left[Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its first slot}) \\
&= -\left(\left(Y_{M_{\mathrm{col}}}Z_1\right)Y_{M_{\mathrm{col}}} - Y_{M_{\mathrm{col}}}\left(Y_{M_{\mathrm{col}}}Z_1\right)\right)
   &&(\because \text{definition of the commutator}) \\
&= -\left(Y_{M_{\mathrm{col}}}\left(Z_1Y_{M_{\mathrm{col}}}\right) - \left(Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}\right)Z_1\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= -\left(Y_{M_{\mathrm{col}}}\left(-Y_{M_{\mathrm{col}}}Z_1\right) - \left(Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}\right)Z_1\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_1Y_{M_{\mathrm{col}}} = -Y_{M_{\mathrm{col}}}Z_1)) \\
&= -\left(-\left(Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}\right)Z_1 - \left(Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}\right)Z_1\right)
   &&(\because \blkref{mat_mult_associative}\text{ and }\blkref{negation_factors_out_of_right_factor}) \\
&= -\left(-I\,Z_1 - I\,Z_1\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}} = I)) \\
&= -\left(-Z_1 - Z_1\right)
   &&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (I\,Z_1 = Z_1)) \\
&= -\left(-2Z_1\right)
   &&(\because \text{collecting like terms}) \\
&= 2Z_1
   &&(\because \text{rearranging the sign of the scalar multiple: } -(-2Z_1) = 2Z_1) \\
&= -2\left(-Z_1\right)
   &&(\because \text{rearranging the sign of the scalar multiple: } 2Z_1 = -2(-Z_1)) \\
&= -2\,Z_{M_{\mathrm{col}}+1}^{\flat}
   &&(\because Z_{M_{\mathrm{col}}+1}^{\flat} := -Z_1)
\end{aligned}`,
      ),
      paragraph([
        "We now assemble these into the sums. For ",
        math(String.raw`H_2`),
        ", in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ Z_j\right]
&= \left[\sum_{a=1}^{M_{\mathrm{col}}} Z_aY_a,\ Z_j\right]
   &&(\because \blkref{def_H2}) \\
&= \sum_{a=1}^{M_{\mathrm{col}}}\left[Z_aY_a,\ Z_j\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its first slot}) \\
&= \left[Z_jY_j,\ Z_j\right] + \sum_{\substack{1 \leq a \leq M_{\mathrm{col}} \\ a \neq j}}\left[Z_aY_a,\ Z_j\right]
   &&(\because a = j \text{: splitting this term off the finite sum}) \\
&= \left[Z_jY_j,\ Z_j\right] + \sum_{\substack{1 \leq a \leq M_{\mathrm{col}} \\ a \neq j}} O
   &&(\because \text{applying } \left[Z_aY_a, Z_j\right] = O\ (a \neq j) \text{ (shown above) to each term simultaneously}) \\
&= \left[Z_jY_j,\ Z_j\right] + O
   &&(\because \text{a sum of zero matrices is the zero matrix (a sum over the set with one index removed, including the empty sum)}) \\
&= \left[Z_jY_j,\ Z_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= -2Y_j
   &&(\because \text{as shown above, } \left[Z_jY_j, Z_j\right] = -2Y_j)
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ Y_j\right]
&= \left[\sum_{a=1}^{M_{\mathrm{col}}} Z_aY_a,\ Y_j\right]
   &&(\because \blkref{def_H2}) \\
&= \sum_{a=1}^{M_{\mathrm{col}}}\left[Z_aY_a,\ Y_j\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its first slot}) \\
&= \left[Z_jY_j,\ Y_j\right] + \sum_{\substack{1 \leq a \leq M_{\mathrm{col}} \\ a \neq j}}\left[Z_aY_a,\ Y_j\right]
   &&(\because a = j \text{: splitting this term off the finite sum}) \\
&= \left[Z_jY_j,\ Y_j\right] + \sum_{\substack{1 \leq a \leq M_{\mathrm{col}} \\ a \neq j}} O
   &&(\because \text{applying } \left[Z_aY_a, Y_j\right] = O\ (a \neq j) \text{ (shown above) to each term simultaneously}) \\
&= \left[Z_jY_j,\ Y_j\right] + O
   &&(\because \text{a sum of zero matrices is the zero matrix (a sum over the set with one index removed, including the empty sum)}) \\
&= \left[Z_jY_j,\ Y_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= 2Z_j
   &&(\because \text{as shown above, } \left[Z_jY_j, Y_j\right] = 2Z_j)
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`H_1^{(+)}`),
        " and ",
        math(String.raw`Z_j`),
        ", when ",
        math(String.raw`2 \leq j \leq M_{\mathrm{col}}`),
        ", in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(+)},\ Z_j\right]
&= \left[\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1,\ Z_j\right]
   &&(\because \blkref{def_H1_plus}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Z_j\right] - \left[Y_{M_{\mathrm{col}}}Z_1,\ Z_j\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its first slot}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Z_j\right] - O
   &&(\because \text{applying } \left[Y_aZ_b, Z_j\right] = O\ (b \neq j) \text{ (shown above) with } a = M_{\mathrm{col}},\ b = 1 \neq j \text{ substituted}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Z_j\right]
   &&(\because \blkref{matrix_minus_zero_matrix}) \\
&= \left[Y_{j-1}Z_j,\ Z_j\right] + \sum_{\substack{1 \leq m \leq M_{\mathrm{col}}-1 \\ m \neq j-1}}\left[Y_mZ_{m+1},\ Z_j\right]
   &&(\because 1 \leq j-1 \leq M_{\mathrm{col}}-1 \text{, so the term with } m = j-1 \text{ is split off the finite sum}) \\
&= \left[Y_{j-1}Z_j,\ Z_j\right] + \sum_{\substack{1 \leq m \leq M_{\mathrm{col}}-1 \\ m \neq j-1}} O
   &&(\because \text{applying } \left[Y_aZ_b, Z_j\right] = O\ (b \neq j) \text{ (shown above) with } a = m,\ b = m+1 \neq j \text{ substituted, to each term simultaneously}) \\
&= \left[Y_{j-1}Z_j,\ Z_j\right] + O
   &&(\because \text{a sum of zero matrices is the zero matrix (a sum over the set with one index removed, including the empty sum)}) \\
&= \left[Y_{j-1}Z_j,\ Z_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= 2Y_{j-1}
   &&(\because \text{applying } \left[Y_mZ_{m+1}, Z_{m+1}\right] = 2Y_m \text{ (shown above) with } m = j-1 \text{ substituted}) \\
&= 2Y_{j-1}^{\flat}
   &&(\because 1 \leq j-1 \leq M_{\mathrm{col}} \text{ holds, and in this range } Y_{j-1}^{\flat} := Y_{j-1})
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`j = 1`),
        ", in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(+)},\ Z_1\right]
&= \left[\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \blkref{def_H1_plus}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Z_1\right] + \left[-Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \text{additivity of the commutator in its first slot}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1} O + \left[-Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \text{applying } \left[Y_aZ_b, Z_j\right] = O\ (b \neq j) \text{ (shown above) with } a = m,\ b = m+1 \geq 2,\ j = 1 \text{ substituted, to each term simultaneously}) \\
&= O + \left[-Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \blkref{finite_sum_of_zero_matrices}) \\
&= \left[-Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \blkref{zero_matrix_plus_matrix}) \\
&= 2\,Y_0^{\flat}
   &&(\because \text{the equality for the boundary term shown above})
\end{aligned}`,
      ),
      paragraph([
        "so both cases combine into ",
        math(String.raw`[H_1^{(+)}, Z_j] = 2Y_{j-1}^{\flat}`),
        ". For ",
        math(String.raw`H_1^{(+)}`),
        " and ",
        math(String.raw`Y_j`),
        ", when ",
        math(String.raw`1 \leq j \leq M_{\mathrm{col}}-1`),
        ", in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(+)},\ Y_j\right]
&= \left[\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1,\ Y_j\right]
   &&(\because \blkref{def_H1_plus}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Y_j\right] - \left[Y_{M_{\mathrm{col}}}Z_1,\ Y_j\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its first slot}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Y_j\right] - O
   &&(\because \text{applying } \left[Y_aZ_b, Y_j\right] = O\ (a \neq j) \text{ (shown above) with } a = M_{\mathrm{col}} \neq j,\ b = 1 \text{ substituted}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Y_j\right]
   &&(\because \blkref{matrix_minus_zero_matrix}) \\
&= \left[Y_jZ_{j+1},\ Y_j\right] + \sum_{\substack{1 \leq m \leq M_{\mathrm{col}}-1 \\ m \neq j}}\left[Y_mZ_{m+1},\ Y_j\right]
   &&(\because 1 \leq j \leq M_{\mathrm{col}}-1 \text{, so the term with } m = j \text{ is split off the finite sum}) \\
&= \left[Y_jZ_{j+1},\ Y_j\right] + \sum_{\substack{1 \leq m \leq M_{\mathrm{col}}-1 \\ m \neq j}} O
   &&(\because \text{applying } \left[Y_aZ_b, Y_j\right] = O\ (a \neq j) \text{ (shown above) with } a = m \neq j,\ b = m+1 \text{ substituted, to each term simultaneously}) \\
&= \left[Y_jZ_{j+1},\ Y_j\right] + O
   &&(\because \text{a sum of zero matrices is the zero matrix (a sum over the set with one index removed, including the empty sum)}) \\
&= \left[Y_jZ_{j+1},\ Y_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= -2Z_{j+1}
   &&(\because \text{applying } \left[Y_mZ_{m+1}, Y_m\right] = -2Z_{m+1} \text{ (shown above) with } m = j \text{ substituted}) \\
&= -2Z_{j+1}^{\flat}
   &&(\because 2 \leq j+1 \leq M_{\mathrm{col}} \text{ holds, and in this range } Z_{j+1}^{\flat} := Z_{j+1})
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`j = M_{\mathrm{col}}`),
        ", in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(+)},\ Y_{M_{\mathrm{col}}}\right]
&= \left[\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \blkref{def_H1_plus}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Y_{M_{\mathrm{col}}}\right] + \left[-Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \text{additivity of the commutator in its first slot}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1} O + \left[-Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \text{applying } \left[Y_aZ_b, Y_j\right] = O\ (a \neq j) \text{ (shown above) with } a = m \leq M_{\mathrm{col}}-1,\ b = m+1,\ j = M_{\mathrm{col}} \text{ substituted, to each term simultaneously}) \\
&= O + \left[-Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \blkref{finite_sum_of_zero_matrices}) \\
&= \left[-Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \blkref{zero_matrix_plus_matrix}) \\
&= -2\,Z_{M_{\mathrm{col}}+1}^{\flat}
   &&(\because \text{the equality for the boundary term shown above})
\end{aligned}`,
      ),
      paragraph([
        "so both cases combine into ",
        math(String.raw`[H_1^{(+)}, Y_j] = -2Z_{j+1}^{\flat}`),
        ".",
      ]),
      paragraph([
        "Step 2 ((C)(D)). Starting from the left-hand side of Claim (C), in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ \check{Z}_\mu\right]
&= \left[H_2,\ \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)Z_j\right]
   &&(\because \blkref{def_half_integer_checkZ}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\left[H_2,\ Z_j\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its second slot}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\left(-2Y_j\right)
   &&(\because \text{the first formula of Step 1}) \\
&= -2\sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)Y_j
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= -2\,\check{Y}_\mu
   &&(\because \blkref{def_half_integer_checkY})
\end{aligned}`,
      ),
      paragraph([
        "Also, starting from the left-hand side of Claim (D), in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ \check{Y}_\mu\right]
&= \left[H_2,\ \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)Y_j\right]
   &&(\because \blkref{def_half_integer_checkY}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\left[H_2,\ Y_j\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its second slot}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\cdot 2Z_j
   &&(\because \text{the second formula of Step 1}) \\
&= 2\sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)Z_j
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= 2\,\check{Z}_\mu
   &&(\because \blkref{def_half_integer_checkZ})
\end{aligned}`,
      ),
      paragraph([
        "holds.",
      ]),
      paragraph([
        "In the lines of Steps 3 and 4 below that split the exponential of a sum into a product of exponentials, we use, for integers ",
        math(String.raw`k,l`),
        ", ",
        math(String.raw`(k+l)_{\mathbb R}=k_{\mathbb R}+l_{\mathbb R}`),
        " (",
        ref("inclusion_zz_to_rr_preserves_sum"),
        ").",
      ]),
      paragraph([
        "Step 3 ((A)). Before the main computation, we replace the index by ",
        math(String.raw`l := j-1`),
        " (the values ",
        math(String.raw`j = 1,\dots,M_{\mathrm{col}}`),
        " correspond one-to-one to ",
        math(String.raw`l = 0,\dots,M_{\mathrm{col}}-1`),
        "). For the two boundary terms, in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i\cdot 0\cdot\tilde\theta_\mu)\,Y_0^{\flat}
&= 1\cdot Y_0^{\flat}
   &&(\because \blkref{scalar_exp_zero}\ (K = \mathbb{C})) \\
&= 1\cdot\left(-Y_{M_{\mathrm{col}}}\right)
   &&(\because Y_0^{\flat} := -Y_{M_{\mathrm{col}}}) \\
&= -Y_{M_{\mathrm{col}}}
   &&(\because \blkref{scalar_multiple_by_one}) \\
&= \left(-1\right)Y_{M_{\mathrm{col}}}
   &&(\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \exp(-iM_{\mathrm{col}}\tilde\theta_\mu)\,Y_{M_{\mathrm{col}}}
   &&(\because \blkref{half_integer_phase_antiperiodicity}) \\
&= \exp(-iM_{\mathrm{col}}\tilde\theta_\mu)\,Y_{M_{\mathrm{col}}}^{\flat}
   &&(\because Y_{M_{\mathrm{col}}}^{\flat} := Y_{M_{\mathrm{col}}}\ (1 \leq M_{\mathrm{col}} \leq M_{\mathrm{col}}))
\end{aligned}`,
      ),
      paragraph([
        "Starting from the left-hand side of Claim (A), in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(+)},\ \check{Z}_\mu\right]
&= \left[H_1^{(+)},\ \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)Z_j\right]
   &&(\because \blkref{def_half_integer_checkZ}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\left[H_1^{(+)},\ Z_j\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its second slot}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\cdot 2\,Y_{j-1}^{\flat}
   &&(\because \text{the third formula of Step 1}) \\
&= 2\sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\,Y_{j-1}^{\flat}
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= 2\sum_{l=0}^{M_{\mathrm{col}}-1} \exp(-i(l+1)\tilde\theta_\mu)\,Y_l^{\flat}
   &&(\because \text{reindexing the finite sum: } l=j-1) \\
&= 2\sum_{l=0}^{M_{\mathrm{col}}-1} \exp(-i\tilde\theta_\mu)\exp(-il\tilde\theta_\mu)\,Y_l^{\flat}
   &&(\because \blkref{theorem_exp_product}\ (n=1)) \\
&= 2\,\exp(-i\tilde\theta_\mu)\sum_{l=0}^{M_{\mathrm{col}}-1} \exp(-il\tilde\theta_\mu)\,Y_l^{\flat}
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= 2\,\exp(-i\tilde\theta_\mu)\left(\exp(-i\cdot 0\cdot\tilde\theta_\mu)\,Y_0^{\flat} + \sum_{l=1}^{M_{\mathrm{col}}-1} \exp(-il\tilde\theta_\mu)\,Y_l^{\flat}\right)
   &&(\because l=0 \text{: splitting this term off the finite sum}) \\
&= 2\,\exp(-i\tilde\theta_\mu)\left(\exp(-iM_{\mathrm{col}}\tilde\theta_\mu)\,Y_{M_{\mathrm{col}}}^{\flat} + \sum_{l=1}^{M_{\mathrm{col}}-1} \exp(-il\tilde\theta_\mu)\,Y_l^{\flat}\right)
   &&(\because \text{the preceding displayed equation}) \\
&= 2\,\exp(-i\tilde\theta_\mu)\left(\sum_{l=1}^{M_{\mathrm{col}}-1} \exp(-il\tilde\theta_\mu)\,Y_l^{\flat} + \exp(-iM_{\mathrm{col}}\tilde\theta_\mu)\,Y_{M_{\mathrm{col}}}^{\flat}\right)
   &&(\because \blkref{matrix_sum_is_commutative}) \\
&= 2\,\exp(-i\tilde\theta_\mu)\sum_{l=1}^{M_{\mathrm{col}}} \exp(-il\tilde\theta_\mu)\,Y_l^{\flat}
   &&(\because \blkref{linear_combination_splits_off_last_term}) \\
&= 2\,\exp(-i\tilde\theta_\mu)\sum_{l=1}^{M_{\mathrm{col}}} \exp(-il\tilde\theta_\mu)\,Y_l
   &&(\because 1 \leq l \leq M_{\mathrm{col}} \text{ holds, and in this range } Y_l^{\flat} = Y_l) \\
&= 2\,\exp(-i\tilde\theta_\mu)\,\check{Y}_\mu
   &&(\because \blkref{def_half_integer_checkY})
\end{aligned}`,
      ),
      paragraph([
        "Step 4 ((B)). Before the main computation, we replace the index by ",
        math(String.raw`l := j+1`),
        " (the values ",
        math(String.raw`j = 1,\dots,M_{\mathrm{col}}`),
        " correspond one-to-one to ",
        math(String.raw`l = 2,\dots,M_{\mathrm{col}}+1`),
        "). For the two boundary terms, in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i(M_{\mathrm{col}}+1)\tilde\theta_\mu)\,Z_{M_{\mathrm{col}}+1}^{\flat}
&= \exp(-iM_{\mathrm{col}}\tilde\theta_\mu)\,\exp(-i\tilde\theta_\mu)\,Z_{M_{\mathrm{col}}+1}^{\flat}
   &&(\because \blkref{theorem_exp_product}\ (n=1)) \\
&= \exp(-iM_{\mathrm{col}}\tilde\theta_\mu)\,\exp(-i\tilde\theta_\mu)\left(-Z_1\right)
   &&(\because Z_{M_{\mathrm{col}}+1}^{\flat} := -Z_1) \\
&= \left(-1\right)\exp(-i\tilde\theta_\mu)\left(-Z_1\right)
   &&(\because \blkref{half_integer_phase_antiperiodicity}) \\
&= -\left(\left(\left(-1\right)\exp(-i\tilde\theta_\mu)\right)Z_1\right)
   &&(\because \blkref{scalar_multiple_of_negated_matrix}) \\
&= \exp(-i\tilde\theta_\mu)\,Z_1
   &&(\because \mathbb{C}\text{: the arithmetic operations}) \\
&= \exp(-i\cdot 1\cdot\tilde\theta_\mu)\,Z_1^{\flat}
   &&(\because Z_1^{\flat} := Z_1)
\end{aligned}`,
      ),
      paragraph([
        "Starting from the left-hand side of Claim (B), in a single chain of equalities,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(+)},\ \check{Y}_\mu\right]
&= \left[H_1^{(+)},\ \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)Y_j\right]
   &&(\because \blkref{def_half_integer_checkY}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\left[H_1^{(+)},\ Y_j\right]
   &&(\because \text{the commutator is } \mathbb{C} \text{-linear in its second slot}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\left(-2\,Z_{j+1}^{\flat}\right)
   &&(\because \text{the fourth formula of Step 1}) \\
&= -2\sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\tilde\theta_\mu)\,Z_{j+1}^{\flat}
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= -2\sum_{l=2}^{M_{\mathrm{col}}+1} \exp(-i(l-1)\tilde\theta_\mu)\,Z_{l}^{\flat}
   &&(\because \text{reindexing the finite sum: } l = j+1) \\
&= -2\sum_{l=2}^{M_{\mathrm{col}}+1} \exp(i\tilde\theta_\mu)\exp(-il\tilde\theta_\mu)\,Z_{l}^{\flat}
   &&(\because \blkref{theorem_exp_product}\ (n=1)) \\
&= -2\,\exp(i\tilde\theta_\mu)\sum_{l=2}^{M_{\mathrm{col}}+1} \exp(-il\tilde\theta_\mu)\,Z_l^{\flat}
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= -2\,\exp(i\tilde\theta_\mu)\left(\sum_{l=2}^{M_{\mathrm{col}}} \exp(-il\tilde\theta_\mu)\,Z_l^{\flat} + \exp(-i(M_{\mathrm{col}}+1)\tilde\theta_\mu)\,Z_{M_{\mathrm{col}}+1}^{\flat}\right)
   &&(\because \blkref{linear_combination_splits_off_last_term}) \\
&= -2\,\exp(i\tilde\theta_\mu)\left(\sum_{l=2}^{M_{\mathrm{col}}} \exp(-il\tilde\theta_\mu)\,Z_l^{\flat} + \exp(-i\cdot 1\cdot\tilde\theta_\mu)\,Z_1^{\flat}\right)
   &&(\because \text{the preceding displayed equation}) \\
&= -2\,\exp(i\tilde\theta_\mu)\left(\exp(-i\cdot 1\cdot\tilde\theta_\mu)\,Z_1^{\flat} + \sum_{l=2}^{M_{\mathrm{col}}} \exp(-il\tilde\theta_\mu)\,Z_l^{\flat}\right)
   &&(\because \blkref{matrix_sum_is_commutative}) \\
&= -2\,\exp(i\tilde\theta_\mu)\sum_{l=1}^{M_{\mathrm{col}}} \exp(-il\tilde\theta_\mu)\,Z_l^{\flat}
   &&(\because l=1 \text{: splitting this term off the finite sum}) \\
&= -2\,\exp(i\tilde\theta_\mu)\sum_{l=1}^{M_{\mathrm{col}}} \exp(-il\tilde\theta_\mu)\,Z_l
   &&(\because 1 \leq l \leq M_{\mathrm{col}} \text{ holds, and in this range } Z_l^{\flat} = Z_l) \\
&= -2\,\exp(i\tilde\theta_\mu)\,\check{Z}_\mu
   &&(\because \blkref{def_half_integer_checkZ})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "(A)(B) が成り立つ仕組みは反周期性 e^{-iM θ~_μ} = -1 である。整数運動量では e^{-iM θ_μ} = +1 なので、同じ計算をすると境界項の符号が合わず H_1^{(-)} 側でしか閉じない。ここが (+) と (-) を分ける唯一の点である。",
        "M=2,3,4,5 の全 μ について数値で確認済み（sagemath/check/046_claim_even_sector_modes/check_02_commutators.sage）。",
        "2026-08-15 の式変形統一で、三つの鎖の最終行（= 2Z_j・= 2Y_m・= 2(−Y_M)）に欠けていた行末根拠を補い、単位行列の消去と同類項の統合の圧縮を開いた。内容は変えていない。",
        "2026-08-19 の式変形統一で、境界項二本の鎖にあった「直前の displayMath と同じ計算」の一行を、(Y_M, Z_1) に対する交換子の定義・結合法則・anticommutator_of_Z_and_Y・単位行列・同類項の一操作ずつの行へ開いた。内容・参照は変えていない。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-11-01: Step 1 の名前だけの根拠「単位行列の性質」（9 か所）を identity_matrix_is_left_unit_of_mat_mult・identity_matrix_is_right_unit_of_mat_mult へ、" +
          "「同じ行列の差は零行列」（4 か所）を matrix_difference_zero_iff_equal の ⟸ へのラベル参照に替え、零行列の記号を def_zero_matrix の O に揃えた。" +
          "「零行列の和は零行列」「零行列を引いても変わらない」は引ける主張が本文に無いので残した。",
        "2026-11-01: Step 1 の名前だけの根拠「零行列の和は零行列」（6 か所）を、零行列の有限和を O にする行と O を足して消す行" +
          "（matrix_plus_zero_matrix・zero_matrix_plus_matrix）の 2 行に分け、「零行列を引いても変わらない」（2 か所）を matrix_minus_zero_matrix へのラベル参照に替えた。" +
          "有限和を O にする行は、添字が 1..M_col−1 の 2 か所だけを finite_sum_of_zero_matrices へのラベル参照にした。" +
          "残る 4 か所は一つの添字を除いた集合の上の和（M_col = 2 では空の和）で、本文の有限和の定義（添字 1..r、r ≥ 1）が覆わないので名前の根拠のまま残した。式・主張は変えていない。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: Step 2 の [H_2, Ž_μ] の鎖の後に置いていた「（最初と最後の等号は def_half_integer_checkZ と def_half_integer_checkY の Ž_μ, Y̌_μ の定義による。）」を削った（docs/context/証明の書き方.md の「根拠は式変形の各行から引く。証明の末尾に参照の一覧を置かない」）。最初と最後の行の (∵ …) は既に \\blkref{def_half_integer_checkZ}・\\blkref{def_half_integer_checkY} で引いていた。式・鎖の両端・段数は不変。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: Step 2 の二本の鎖の前の導入の文が、鎖の行の根拠と同じもの（交換子の第 2 引数についての ℂ 線型性・Step 1 の第 1 式・def_half_integer_checkZ・def_half_integer_checkY、二本目は Step 1 の第 2 式）を並べていたので、導入の文から削り、「主張 (C) の左辺から一続きに」「主張 (D) の左辺から一続きに」とした。同じ理由で、Step 3・Step 4 の境界の二項の鎖の前の「half_integer_phase_antiperiodicity の exp(−iM_col θ̃_μ) = −1 と Y_0^♭ = −Y_{M_col}（Z_{M_col+1}^♭ = −Z_1）より」と、主計算の鎖の前の「この境界項の等式と Step 1 の第 3（4）式、交換子の線型性を使うと」も削り（行の根拠に \\blkref{half_integer_phase_antiperiodicity}・Y_0^♭（Z_{M_col+1}^♭）の定義・Step 1 の第 3（4）式・交換子の線型性・直前の displayMath が在る）、「主張 (A)（(B)）の左辺から一続きに」とした。添字の付け替えが 1 対 1 であることの文は行の根拠に無いので残した。Step 4 の境界の二項の鎖の 1 行目で名前の文字列で書いていた theorem_exp_product を \\blkref{theorem_exp_product} にした。式・鎖の両端・段数は不変。",
      ],
    },
  },
  {
    id: "evensectorT_000_remark_overview",
    kind: "remark",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 2 },
    title: { tex: String.raw`T_{(V^{(+)})} \text{ acting on } \check{Z}_\mu, \check{Y}_\mu \text{: outline of the computation}` },
    labels: [],
    statement: [
      paragraph([
        "In ",
        ref("commutator_of_H_and_check_Z_Y"),
        " we obtained the commutation relations (A)-(D) that ",
        math(String.raw`\check{Z}_\mu, \check{Y}_\mu`),
        " satisfy with ",
        math(String.raw`H_1^{(+)}, H_2`),
        ". Below, from these we obtain",
      ]),
      displayMath(
        String.raw`\left(T_{(V^{(+)})}(\check{Z}_\mu),\ T_{(V^{(+)})}(\check{Y}_\mu)\right)
= \left(\check{Z}_\mu,\ \check{Y}_\mu\right) A\!\left(\tilde\theta_\mu\right),
\qquad
A\!\left(\tilde\theta_\mu\right) = B_1\!\left(\tilde\theta_\mu\right) B_2 B_1\!\left(\tilde\theta_\mu\right)`,
      ),
      paragraph([
        "Here ",
        math(String.raw`V^{(+)} = \left(V_1^{(+)}\right)^{1/2} V_2 \left(V_1^{(+)}\right)^{1/2}`),
        " is the matrix of ",
        ref("def_V_plus"),
        " (",
        math(String.raw`H_1^{(+)}`),
        " is that of ",
        ref("def_H1_plus"),
        ", and ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}`),
        " is that of ",
        ref("def_V1_plus_square_root"),
        "), and ",
        math(String.raw`A(\theta)`),
        " is the matrix of ",
        ref("def_A_theta"),
        " (defined for ",
        math(String.raw`\theta \in \mathbb{R}`),
        ").",
      ]),
      paragraph([
        "The outline is as follows. Using (A)-(D) repeatedly, we compute the ",
        math(String.raw`n`),
        "-fold nested commutators of ",
        math(String.raw`\check{Z}_\mu, \check{Y}_\mu`),
        " (",
        ref("nesting_of_commutator_of_H_and_check_Z"),
        "), use the series expansion of the conjugation of the exponential function (",
        ref("exp_X_Y_exp_-X"),
        ") to obtain the actions of ",
        math(String.raw`T_{\left(V_1^{(+)}\right)^{1/2}}`),
        " and ",
        math(String.raw`T_{V_2}`),
        " (",
        ref("T_actions_on_check_Z_Y"),
        "), and compose them (",
        ref("T_V_plus_check_Z_Y"),
        "). Up to this point we use only (A)-(D), the bilinearity of the commutator, ",
        math(String.raw`\exp(i\theta)\exp(-i\theta) = 1`),
        ", and matrix computations. ",
        "Finally, we show that ",
        math(String.raw`V^{(+)}`),
        " is invertible (",
        ref("V_plus_factors_invertible"),
        ") and that ",
        math(String.raw`T_{(V^{(+)})}`),
        ", defined as a composition, coincides with the conjugation ",
        math(String.raw`X\mapsto V^{(+)}X\left(V^{(+)}\right)^{-1}`),
        " by ",
        math(String.raw`V^{(+)}`),
        " (",
        ref("T_V_plus_is_conjugation"),
        "). ",
        "In this last stage we use the invertibility of ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}`),
        " and ",
        math(String.raw`V_2`),
        " (",
        ref("V1_plus_half_invertible"),
        ", ",
        ref("V2_invertible"),
        "), the fact that a product of invertible matrices is invertible (",
        ref("def_invertible_elements_of_R"),
        " (ii)), the composition rule for conjugation (",
        ref("conjugation_is_ring_homomorphism"),
        "), and the definitions in ",
        ref("def_V_plus"),
        ", ",
        ref("def_T_V_plus"),
        ", and ",
        ref("def_T_g"),
        ". The factorization ",
        math(String.raw`A(\tilde\theta_\mu) = B_1(\tilde\theta_\mu) B_2 B_1(\tilde\theta_\mu)`),
        " of ",
        math(String.raw`A(\tilde\theta_\mu)`),
        " is by ",
        ref("factorization_of_A_theta_general"),
        ".",
      ]),
      paragraph([
        "**On the quantification of the index.** ",
        ref("def_half_integer_checkZ"),
        " and ",
        ref("def_half_integer_checkY"),
        " are defined for ",
        math(String.raw`\mu \in \mathbb{Z}`),
        ", but **all the claims below are stated for ",
        math(String.raw`\mu \in \check{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        " of ",
        ref("def_check_index_set"),
        ".**",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-10-31: 章立ての組み直しで、014 章の案内文から離散 Fourier 変換による 2×2 行列 A(θ̃_μ) への帰着の章の中の案内文へ移し、交換関係の主張の直後に置いた。「この章」を「以下」に、用語「半整数運動量モード」「偶セクターの転送行列」を式で指す言い方に直した。",
      ],
    },
  },
  {
    id: "evensectorT_claim_V1_plus_half_invertible",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 3 },
    title: { tex: String.raw`\left(V_1^{(+)}\right)^{1/2} \text{: invertibility}` },
    labels: ["V1_plus_half_invertible"],
    lean: ["Ising2D.isUnit_V1plusHalf"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_invertible_elements_of_R"),
        " with ",
        math(String.raw`M`),
        " taken to be ",
        math(String.raw`M_{\mathrm{col}}`),
        ". The matrix ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}\in R`),
        " defined in ",
        ref("def_V1_plus_square_root"),
        " is invertible; that is, ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}\in R^\times`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Put ",
        math(String.raw`X:=\bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\bigr)H_1^{(+)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " is the image of ",
        math(String.raw`K_1\in\mathbb{R}_{>0}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        ", and the scalar multiple by ",
        math(String.raw`\tfrac{i}{2}(K_1)_{\mathbb{C}}\in\mathbb{C}`),
        " is that of ",
        ref("def_matrix_scalar_multiple"),
        ". The ",
        math(String.raw`K_1`),
        " by which ",
        ref("def_V1_plus_square_root"),
        " multiplies, writing ",
        math(String.raw`\mathbb{R}_{>0}\subset\mathbb{C}`),
        ", is this image) and ",
        math(String.raw`h:=\exp(-X)\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (",
        math(String.raw`-X`),
        " is that of ",
        ref("def_matrix_negation"),
        ", and ",
        math(String.raw`\exp`),
        " is that of ",
        ref("def_exp"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(V_1^{(+)}\right)^{1/2}h
&=\left(V_1^{(+)}\right)^{1/2}\exp(-X)
&&(\because\ h\ \text{as set})\\
&=\exp\!\left(\tfrac{i}{2}K_1H_1^{(+)}\right)\exp(-X)
&&\bigl(\because\ \blkref{def_V1_plus_square_root}\bigr)\\
&=\exp(X)\exp(-X)
&&\bigl(\because\ X\ \text{as set}\ (K_1\ \text{is the image under}\ \blkref{inclusion_rr_to_cc}\ \text{, namely}\ (K_1)_{\mathbb{C}})\bigr)\\
&=\exp(-(-X))\exp(-X)
&&\bigl(\because\ \blkref{matrix_double_negation}\ (m\to 2^{M_{\mathrm{col}}},\ n\to 2^{M_{\mathrm{col}}},\ A\to X)\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to -X)\bigr),\\[2mm]
h\left(V_1^{(+)}\right)^{1/2}
&=\exp(-X)\left(V_1^{(+)}\right)^{1/2}
&&(\because\ h\ \text{as set})\\
&=\exp(-X)\exp\!\left(\tfrac{i}{2}K_1H_1^{(+)}\right)
&&\bigl(\because\ \blkref{def_V1_plus_square_root}\bigr)\\
&=\exp(-X)\exp(X)
&&\bigl(\because\ X\ \text{as set}\ (K_1\ \text{is the image under}\ \blkref{inclusion_rr_to_cc}\ \text{, namely}\ (K_1)_{\mathbb{C}})\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to X)\bigr)
\end{aligned}`),
      displayMath(String.raw`\left(V_1^{(+)}\right)^{1/2}\in R^\times
\qquad\bigl(\because\ \text{the two products above},\ \blkref{def_invertible_elements_of_R}\ (M\to M_{\mathrm{col}},\ g\to \left(V_1^{(+)}\right)^{1/2},\ h\to \exp(-X))\bigr)`),
    ],
    conversion: { status: "added" },
  },
  {
    id: "evensectorT_definition_second_transfer_matrix_prefactor_abbreviation",
    kind: "definition",
    title: { tex: String.raw`V_2 \text{: abbreviation of its coefficient, } a` },
    labels: ["def_second_transfer_matrix_prefactor_abbreviation"],
    lean: ["Ising2D.secondTransferPrefactorAbbreviation"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ". We write ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2}\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_second_transfer_matrix_prefactor"),
        ", using ",
        math(String.raw`s_2=\sinh 2K_2`),
        " of ",
        ref("def_indexed_hyperbolic_abbreviations"),
        ", as",
      ]),
      displayMath(String.raw`a:=(2s_2)^{M_{\mathrm{col}}/2}\in\mathbb{R}_{>0}`),
      paragraph(["for short."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 V2_invertible の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "evensectorT_definition_exponent_of_second_transfer_matrix",
    kind: "definition",
    title: { tex: String.raw`V_2 \text{: the exponent } Y` },
    labels: ["def_exponent_of_second_transfer_matrix"],
    lean: ["Ising2D.secondTransferExponent"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        " and use ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_invertible_elements_of_R"),
        " with ",
        math(String.raw`M`),
        " taken to be ",
        math(String.raw`M_{\mathrm{col}}`),
        ". Use ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        " defined in ",
        ref("def_transfer_matrix_symbols"),
        ", ",
        math(String.raw`H_2\in R`),
        " of ",
        ref("def_H2"),
        " and the imaginary unit ",
        math(String.raw`i\in\mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ", and let ",
        math(String.raw`(K_2^*)_{\mathbb{C}}\in\mathbb{C}`),
        " be the image under ",
        ref("inclusion_rr_to_cc"),
        ". Define",
      ]),
      displayMath(String.raw`Y:=\bigl(i(K_2^*)_{\mathbb{C}}\bigr)H_2\in R`),
      paragraph([
        "(the scalar multiple is that of ",
        ref("def_matrix_scalar_multiple"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 V2_invertible の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "evensectorT_claim_V2_invertible",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 3 },
    title: { tex: String.raw`V_2 \text{: invertibility and inverse}` },
    labels: ["V2_invertible"],
    lean: ["Ising2D.isUnit_V2", "Ising2D.V2_mul_V2Inv_text", "Ising2D.V2Inv_mul_V2_text", "Ising2D.V2_mul_V2Inv", "Ising2D.V2Inv_mul_V2", "Ising2D.V2Units_inv_val"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ", and use ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_invertible_elements_of_R"),
        " with ",
        math(String.raw`M`),
        " taken to be ",
        math(String.raw`M_{\mathrm{col}}`),
        ". Use ",
        math(String.raw`V_2\in R`),
        " defined in ",
        ref("def_transfer_matrix_symbols"),
        ", ",
        math(String.raw`a\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_second_transfer_matrix_prefactor_abbreviation"),
        " and its reciprocal ",
        math(String.raw`a^{-1}\in\mathbb{R}`),
        "; let ",
        math(String.raw`(a^{-1})_{\mathbb{C}}\in\mathbb{C}`),
        " be the image under ",
        ref("inclusion_rr_to_cc"),
        ", and let ",
        math(String.raw`Y\in R`),
        " be that of ",
        ref("def_exponent_of_second_transfer_matrix"),
        " (",
        math(String.raw`-Y`),
        " is that of ",
        ref("def_matrix_negation"),
        ", and ",
        math(String.raw`\exp`),
        " is that of ",
        ref("def_exp"),
        "). Then ",
        math(String.raw`V_2`),
        " is invertible, and its inverse is",
      ]),
      displayMath(String.raw`V_2\in R^\times,\qquad V_2^{-1}=(a^{-1})_{\mathbb{C}}\exp(-Y)`),
      paragraph(["."]),
    ],
    proof: [
      paragraph([
        "We use ",
        math(String.raw`Y`),
        " of ",
        ref("def_exponent_of_second_transfer_matrix"),
        " (the ",
        math(String.raw`K_2^*`),
        " and the coefficient ",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2}`),
        " by which ",
        ref("V2_exponential_representation"),
        " multiplies, writing ",
        math(String.raw`\mathbb{R}_{>0}\subset\mathbb{C}`),
        ", are ",
        math(String.raw`(K_2^*)_{\mathbb{C}}`),
        " and ",
        math(String.raw`a_{\mathbb{C}}`),
        " below, respectively). For ",
        math(String.raw`a`),
        " of ",
        ref("def_second_transfer_matrix_prefactor_abbreviation"),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
a
&=(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ \text{:}\ s_2=\sinh 2K_2\bigr)\\
&\in\mathbb{R}_{>0}
&&\bigl(\because\ \blkref{def_second_transfer_matrix_prefactor}\bigr)
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`a\neq 0`),
        ", and the reciprocal ",
        math(String.raw`a^{-1}\in\mathbb{R}`),
        " in ",
        math(String.raw`\mathbb{R}`),
        " exists (",
        math(String.raw`\mathbb{R}`),
        " appears because ",
        math(String.raw`\sinh`),
        " is a value of the real ",
        math(String.raw`\exp`),
        " and ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2}`),
        " is a power of the square root of a positive real number). Since the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        " takes its coefficients in ",
        math(String.raw`\mathbb{C}`),
        ", the real numbers ",
        math(String.raw`a`),
        " and ",
        math(String.raw`a^{-1}`),
        " are multiplied as ",
        math(String.raw`a_{\mathbb{C}}`),
        " and ",
        math(String.raw`(a^{-1})_{\mathbb{C}}`),
        " of ",
        ref("inclusion_rr_to_cc"),
        ". Put ",
        math(String.raw`h:=(a^{-1})_{\mathbb{C}}\exp(-Y)\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (",
        math(String.raw`-Y`),
        " is that of ",
        ref("def_matrix_negation"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
V_2h
&=V_2\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&(\because\ h\ \text{as set})\\
&=\Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*H_2\right)\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{V2_exponential_representation}\bigr)\\
&=\Bigl(a_{\mathbb{C}}\exp\!\left(iK_2^*H_2\right)\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_second_transfer_matrix_prefactor_abbreviation}\ \text{:}\ a\ \text{as defined}\ (\text{the coefficient is the image under}\ \blkref{inclusion_rr_to_cc}\ \text{, namely}\ a_{\mathbb{C}})\bigr)\\
&=\bigl(a_{\mathbb{C}}\exp(Y)\bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_exponent_of_second_transfer_matrix}\ \text{:}\ Y\ \text{as defined}\ (K_2^*\ \text{is the image under}\ \blkref{inclusion_rr_to_cc}\ \text{, namely}\ (K_2^*)_{\mathbb{C}})\bigr)\\
&=a_{\mathbb{C}}\Bigl(\exp(Y)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\bigr)\\
&=a_{\mathbb{C}}\Bigl((a^{-1})_{\mathbb{C}}\bigl(\exp(Y)\exp(-Y)\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr)\\
&=\bigl(a_{\mathbb{C}}(a^{-1})_{\mathbb{C}}\bigr)\bigl(\exp(Y)\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&=(aa^{-1})_{\mathbb{C}}\bigl(\exp(Y)\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a\to a,\ b\to a^{-1})\bigr)\\
&=(1)_{\mathbb{C}}\bigl(\exp(Y)\exp(-Y)\bigr)
&&(\because\ \mathbb{R}\ \text{:}\ aa^{-1}=1)\\
&=1_{\mathbb{C}}\bigl(\exp(Y)\exp(-Y)\bigr)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{for}\ r_{\mathbb{C}}\ \text{with}\ r=1\bigr)\\
&=\exp(Y)\exp(-Y)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&=\exp(-(-Y))\exp(-Y)
&&\bigl(\because\ \blkref{matrix_double_negation}\ (m\to 2^{M_{\mathrm{col}}},\ n\to 2^{M_{\mathrm{col}}},\ A\to Y)\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to -Y)\bigr),\\[2mm]
hV_2
&=\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)V_2
&&(\because\ h\ \text{as set})\\
&=\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)\Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*H_2\right)\Bigr)
&&\bigl(\because\ \blkref{V2_exponential_representation}\bigr)\\
&=\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)\Bigl(a_{\mathbb{C}}\exp\!\left(iK_2^*H_2\right)\Bigr)
&&\bigl(\because\ \blkref{def_second_transfer_matrix_prefactor_abbreviation}\ \text{:}\ a\ \text{as defined}\ (\text{the coefficient is the image under}\ \blkref{inclusion_rr_to_cc}\ \text{, namely}\ a_{\mathbb{C}})\bigr)\\
&=\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)\bigl(a_{\mathbb{C}}\exp(Y)\bigr)
&&\bigl(\because\ \blkref{def_exponent_of_second_transfer_matrix}\ \text{:}\ Y\ \text{as defined}\ (K_2^*\ \text{is the image under}\ \blkref{inclusion_rr_to_cc}\ \text{, namely}\ (K_2^*)_{\mathbb{C}})\bigr)\\
&=(a^{-1})_{\mathbb{C}}\Bigl(\exp(-Y)\bigl(a_{\mathbb{C}}\exp(Y)\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\bigr)\\
&=(a^{-1})_{\mathbb{C}}\Bigl(a_{\mathbb{C}}\bigl(\exp(-Y)\exp(Y)\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr)\\
&=\bigl((a^{-1})_{\mathbb{C}}a_{\mathbb{C}}\bigr)\bigl(\exp(-Y)\exp(Y)\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&=(a^{-1}a)_{\mathbb{C}}\bigl(\exp(-Y)\exp(Y)\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a\to a^{-1},\ b\to a)\bigr)\\
&=(1)_{\mathbb{C}}\bigl(\exp(-Y)\exp(Y)\bigr)
&&(\because\ \mathbb{R}\ \text{:}\ a^{-1}a=1)\\
&=1_{\mathbb{C}}\bigl(\exp(-Y)\exp(Y)\bigr)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{for}\ r_{\mathbb{C}}\ \text{with}\ r=1\bigr)\\
&=\exp(-Y)\exp(Y)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to Y)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
&V_2\in R^\times
&&\bigl(\because\ \text{the two products above},\ \blkref{def_invertible_elements_of_R}\ \text{: the definition of invertibility}\ (M\to M_{\mathrm{col}},\ g\to V_2,\ h\to (a^{-1})_{\mathbb{C}}\exp(-Y))\bigr)\\
&V_2^{-1}=(a^{-1})_{\mathbb{C}}\exp(-Y)
&&\bigl(\because\ \text{the two products above},\ \blkref{def_invertible_elements_of_R}\ \text{: uniqueness of the inverse and the notation}\ g^{-1}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算。T_actions_on_check_Z_Y の検算）: T_{V_2} の計算で V_2^{-1} の形が要るので、証明の中で置いていた a・Y・h を主張へ上げ、逆元が (a^{-1})_C exp(-Y) であることを主張に書いた（証明の二つの鎖は不変）。",
      ],
    },
  },
  {
    id: "evensectorT_definition_T_V_plus",
    kind: "definition",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 3 },
    title: { tex: String.raw`T_{(V^{(+)})} := T_{\left(V_1^{(+)}\right)^{1/2}} \circ T_{V_2} \circ T_{\left(V_1^{(+)}\right)^{1/2}}` },
    labels: ["def_T_V_plus"],
    lean: ["Ising2D.TVPlus", "Ising2D.V1plusHalfUnits", "Ising2D.V2Units"],
    statement: [
      paragraph([
        "The three factors that make up ",
        math(String.raw`V^{(+)}`),
        " in ",
        ref("def_V_plus"),
        " are invertible by ",
        ref("V1_plus_half_invertible"),
        " and ",
        ref("V2_invertible"),
        ". Hence, using ",
        math(String.raw`T_g(X) = gXg^{-1}`),
        " of ",
        ref("def_T_g"),
        ", we set",
      ]),
      displayMath(
        String.raw`T_{(V^{(+)})}(X) := T_{\left(V_1^{(+)}\right)^{1/2}}\!\left(
T_{V_2}\!\left(T_{\left(V_1^{(+)}\right)^{1/2}}(X)\right)\right)
\qquad \left(X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})\right)`,
      ),
    ],
    conversion: { status: "added" },
  },
  {
    id: "evensectorT_claim_V_plus_factors_invertible",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 3 },
    title: { tex: String.raw`V^{(+)} \text{: invertibility}` },
    labels: ["V_plus_factors_invertible"],
    lean: ["Ising2D.isUnit_VPlus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_invertible_elements_of_R"),
        " with ",
        math(String.raw`M`),
        " taken to be ",
        math(String.raw`M_{\mathrm{col}}`),
        ". The matrix ",
        math(String.raw`V^{(+)}\in R`),
        " defined in ",
        ref("def_V_plus"),
        " is invertible; that is, ",
        math(String.raw`V^{(+)}\in R^\times`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Put ",
        math(String.raw`B:=\left(V_1^{(+)}\right)^{1/2}\in R`),
        " (",
        ref("def_V1_plus_square_root"),
        ").",
      ]),
      displayMath(String.raw`BV_2\in R^\times
\qquad\bigl(\because\ \blkref{V1_plus_half_invertible},\ \blkref{V2_invertible},\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\ (g_1\to B,\ g_2\to V_2)\bigr)`),
      displayMath(String.raw`\begin{aligned}
V^{(+)}
&=(BV_2)B
&&\bigl(\because\ \blkref{def_V_plus}\bigr)\\
&\in R^\times
&&\bigl(\because\ \text{the preceding formula}\ BV_2\in R^\times,\ \blkref{V1_plus_half_invertible},\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\ (g_1\to BV_2,\ g_2\to B)\bigr)
\end{aligned}`),
    ],
    conversion: { status: "added" },
  },
  {
    id: "evensectorT_claim_T_V_plus_is_conjugation",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 3 },
    title: { tex: String.raw`T_{(V^{(+)})} = T_{V^{(+)}}` },
    labels: ["T_V_plus_is_conjugation"],
    lean: ["Ising2D.TVPlus_eq_TConj"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        " and write ",
        math(String.raw`R:=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (the one of ",
        ref("def_invertible_elements_of_R"),
        " with ",
        math(String.raw`M`),
        " taken to be ",
        math(String.raw`M_{\mathrm{col}}`),
        "). The map ",
        math(String.raw`T_{(V^{(+)})}:R\to R`),
        " defined as a composition in ",
        ref("def_T_V_plus"),
        " coincides, as a map, with the conjugation ",
        math(String.raw`T_{V^{(+)}}:R\to R`),
        " of ",
        ref("def_T_g"),
        " by ",
        math(String.raw`V^{(+)}`),
        " of ",
        ref("def_V_plus"),
        " (",
        math(String.raw`V^{(+)}\in R^\times`),
        " by ",
        ref("V_plus_factors_invertible"),
        ").",
      ]),
      displayMath(String.raw`T_{(V^{(+)})} = T_{V^{(+)}}`),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`S:=\left(V_1^{(+)}\right)^{1/2}\in R`),
        " (",
        ref("def_V1_plus_square_root"),
        "). We first list the invertibility of four matrices.",
      ]),
      displayMath(String.raw`\begin{aligned}
&S\in R^\times
&&\bigl(\because\ \blkref{V1_plus_half_invertible}\bigr)\\
&V_2\in R^\times
&&\bigl(\because\ \blkref{V2_invertible}\bigr)\\
&SV_2\in R^\times
&&\bigl(\because\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\ (g_1\to S,\ g_2\to V_2)\bigr)\\
&V^{(+)}\in R^\times
&&\bigl(\because\ \blkref{V_plus_factors_invertible}\bigr)
\end{aligned}`),
      paragraph([
        "For ",
        math(String.raw`g\in R^\times`),
        ", we write ",
        math(String.raw`T'_g:R\to R`),
        ", ",
        math(String.raw`T'_g(X):=(gX)g^{-1}`),
        ", for the map of ",
        ref("def_matrix_conjugation"),
        " with ",
        math(String.raw`n`),
        " taken to be ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " and its variable ",
        math(String.raw`B`),
        " taken to be ",
        math(String.raw`g`),
        " (to distinguish in notation the ",
        math(String.raw`T_B`),
        " of ",
        ref("def_matrix_conjugation"),
        " from the ",
        math(String.raw`T_g`),
        " of ",
        ref("def_T_g"),
        "). Since ",
        math(String.raw`g^{-1}`),
        " is the inverse given by ",
        ref("def_invertible_elements_of_R"),
        " and satisfies ",
        math(String.raw`gg^{-1}=I`),
        " and ",
        math(String.raw`g^{-1}g=I`),
        ", ",
        math(String.raw`g`),
        " is invertible in the sense of ",
        ref("def_invertible_matrix"),
        ", and ",
        math(String.raw`g^{-1}`),
        " is also the inverse matrix there. We read ",
        math(String.raw`g\cdot h\cdot g^{-1}`),
        " of ",
        ref("def_T_g"),
        " as ",
        math(String.raw`(gh)g^{-1}`),
        ". For any ",
        math(String.raw`X\in R`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
T_g(X)
&=(gX)g^{-1}
&&\bigl(\because\ \blkref{def_T_g}\bigr)\\
&=T'_g(X)
&&\bigl(\because\ T'_g\text{ as defined}\bigr)
\end{aligned}`),
      paragraph([
        "holds (below, we write this as ",
        math(String.raw`T_g=T'_g`),
        " and apply it also to values other than ",
        math(String.raw`X`),
        "). Take any ",
        math(String.raw`X\in R`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
T_{(V^{(+)})}(X)
&=T_{S}\Bigl(T_{V_2}\bigl(T_{S}(X)\bigr)\Bigr)
&&\bigl(\because\ \blkref{def_T_V_plus}\bigr)\\
&=T'_{S}\Bigl(T'_{V_2}\bigl(T'_{S}(X)\bigr)\Bigr)
&&\bigl(\because\ \text{applying }T_g=T'_g\text{ of the Preparation with }g\to S,\ V_2,\ S\text{ at 3 places simultaneously}\bigr)\\
&=\bigl(T'_{S}\circ T'_{V_2}\bigr)\bigl(T'_{S}(X)\bigr)
&&\bigl(\because\ \text{the definition of composition of maps}\bigr)\\
&=T'_{SV_2}\bigl(T'_{S}(X)\bigr)
&&\bigl(\because\ \blkref{conjugation_is_ring_homomorphism}\text{: the composition rule}\ (n\to 2^{M_{\mathrm{col}}},\ G\to S,\ H\to V_2)\bigr)\\
&=\bigl(T'_{SV_2}\circ T'_{S}\bigr)(X)
&&\bigl(\because\ \text{the definition of composition of maps}\bigr)\\
&=T'_{(SV_2)S}(X)
&&\bigl(\because\ \blkref{conjugation_is_ring_homomorphism}\text{: the composition rule}\ (n\to 2^{M_{\mathrm{col}}},\ G\to SV_2,\ H\to S)\bigr)\\
&=T'_{V^{(+)}}(X)
&&\bigl(\because\ \blkref{def_V_plus}\text{: }V^{(+)}:=(SV_2)S\bigr)\\
&=T_{V^{(+)}}(X)
&&\bigl(\because\ \text{applying }T_g=T'_g\text{ of the Preparation with }g\to V^{(+)}\text{}\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`X\in R`),
        " was arbitrary, the two maps ",
        math(String.raw`T_{(V^{(+)})},\,T_{V^{(+)}}:R\to R`),
        " agree at every value and are equal as maps.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧 008 章のうち参照用ノート notes/integer_momentum_route_not_adopted.ts に退避した def_T_V は、T_{(V)} を (V_1^{(±)})^{1/2}, V_2 の共役の合成として定義し、同じノートの why_008_applies_only_to_minus_sector のとおりその V は実質 (-) 専用である。混同しないよう、本文では V^{(+)}（射影の章の def_V_plus）による T_{(V^{(+)})} を def_T_V_plus として、def_T_V を参照せずに定義している。",
        "旧 008 章は (V_1^{(±)})^{1/2} を「exp(iK_1H_1^{(±)}) の 1/2 乗」と書いたうえで proof の中で exp((1/2)iK_1H_1^{(±)}) と読み替えていた（参照用ノート notes/integer_momentum_route_not_adopted.ts の note_evensectorT_005_claim_T_actions_integer_route_TV1_hatZ_hatY_012_claim_TV1_TV2_actions へ退避した TV1_hatZ_hatY_012_claim_TV1_TV2_actions の proof）。本文では最初から exp((i/2)K_1H_1^{(+)}) を定義 def_V1_plus_square_root とし、それが V_1^{(+)} の平方根であることを V1_plus_square_root_property（最大固有値に属する固有ベクトルの章）で示した（読み替えを暗黙にしない）。",
        "T_{(V^{(+)})} = T_{V^{(+)}}（合成が積による共役に一致すること）は数値でも確認済み（sagemath/check/047_claim_even_sector_T_action/check_04, 「合成=共役」列）。",
        "2026-11-02: 全証明の SageMath 検算（sagemath/check/T_V_plus_is_conjugation/）を付けるにあたり、証明を値の一続きの鎖にした。可逆性の散文を準備の 4 行に、合成則の当てはめと末尾の合成の順序の散文を写像の合成の定義を挟んだ鎖にした。conjugation_is_ring_homomorphism の合成則は mat_conj の T_B についての主張なので、def_T_g の T_g と記号を分けて T'_g と書き（証明の中の (V_1^{(+)})^{1/2} は mat_conj の変数 B と重ならないよう S と書く）、T_g(X) = (gX)g^{-1} = T'_g(X) を準備に置いた。主張に M_col と R を書き、写像としての等号であることを明記した（主張の中身は不変）。",
      ],
    },
  },
  {
    id: "evensectorT_002_claim_nesting_commutator",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 4 },
    title: { tex: String.raw`\check{Z}, \check{Y} \text{: the } n \text{-fold nested commutators}` },
    labels: ["nesting_of_commutator_of_H_and_check_Z"],
    lean: ["Ising2D.nesting_H1Plus_checkZ_even", "Ising2D.nesting_H1Plus_checkZ_odd", "Ising2D.nesting_H1Plus_checkY_even", "Ising2D.nesting_H1Plus_checkY_odd", "Ising2D.nesting_H2_checkZ_even", "Ising2D.nesting_H2_checkZ_odd", "Ising2D.nesting_H2_checkY_even", "Ising2D.nesting_H2_checkY_odd"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`\mu \in \check{\mathcal{M}}`), " (", ref("def_check_index_set"), ")",
        "; write ",
        math(String.raw`\tilde\theta := \tilde\theta_\mu \in \mathbb{R}`),
        " (",
        ref("def_theta_tilde"),
        ") for short, and let ",
        math(String.raw`(\tilde\theta)_{\mathbb{C}} \in \mathbb{C}`),
        " be its image under ",
        ref("inclusion_rr_to_cc"),
        ". Let ",
        math(String.raw`R := \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "; ",
        math(String.raw`H_1^{(+)}, H_2, \check{Z}_\mu, \check{Y}_\mu \in R`),
        " are those of ",
        ref("def_H1_plus"),
        ", ",
        ref("def_H2"),
        ", ",
        ref("def_half_integer_checkZ"),
        ", and ",
        ref("def_half_integer_checkY"),
        ", ",
        math(String.raw`K_1, K_2^* \in \mathbb{R}`),
        " are the scalars of ",
        ref("def_transfer_matrix_symbols"),
        ", and ",
        math(String.raw`(K_1)_{\mathbb{C}}, (K_2^*)_{\mathbb{C}} \in \mathbb{C}`),
        " are their images under ",
        ref("inclusion_rr_to_cc"),
        ". Expressions such as ",
        math(String.raw`(K_1)_{\mathbb{C}} H_1^{(+)}`),
        " are scalar multiples (",
        ref("def_matrix_scalar_multiple"),
        "). The commutator ",
        math(String.raw`[X, W] := XW - WX`),
        " and its iteration ",
        math(String.raw`\mathrm{ad}^{n}_X`),
        " (",
        math(String.raw`\mathrm{ad}^{0}_X(W) = W`),
        ", ",
        math(String.raw`\mathrm{ad}^{m+1}_X(W) = [X, \mathrm{ad}^{m}_X(W)]`),
        ") are those of ",
        ref("def_ad_X_matrix"),
        ", and for ",
        math(String.raw`X, W \in R`),
        " we write",
      ]),
      displayMath(
        String.raw`\underbrace{[X,\dots,[X, W]\dots]}_{n} := \mathrm{ad}^{n}_X(W)`,
      ),
      paragraph([
        "The coefficients on the right-hand sides are elements of ",
        math(String.raw`\mathbb{C}`),
        ", and the ",
        math(String.raw`2`),
        " appearing in the coefficients denotes ",
        math(String.raw`2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "). If ",
        math(String.raw`n`),
        " is even then ",
        math(String.raw`n/2 \in \mathbb{Z}_{\geq 0}`),
        ", and if it is odd then ",
        math(String.raw`(n-1)/2, (n+1)/2 \in \mathbb{Z}_{\geq 0}`),
        "; powers of ",
        math(String.raw`-1 \in \mathbb{C}`),
        " and powers such as ",
        math(String.raw`\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}`),
        " follow the convention ",
        math(String.raw`x^{0} := 1`),
        ", ",
        math(String.raw`x^{m+1} := x^{m}x`),
        " of ",
        ref("def_power_of_complex_number"),
        ". The product of a coefficient and a matrix is a scalar multiple. Then the following hold.",
      ]),
      paragraph(["(h1.z)"]),
      displayMath(
        String.raw`\underbrace{\left[(K_1)_{\mathbb{C}} H_1^{(+)}, \dots, \left[(K_1)_{\mathbb{C}} H_1^{(+)}, \check{Z}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^n \exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu & (n \text{ odd}) \\
\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^n\bigr)\check{Z}_\mu & (n \text{ even})
\end{cases}`,
      ),
      paragraph(["(h1.y)"]),
      displayMath(
        String.raw`\underbrace{\left[(K_1)_{\mathbb{C}} H_1^{(+)}, \dots, \left[(K_1)_{\mathbb{C}} H_1^{(+)}, \check{Y}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^n \exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu & (n \text{ odd}) \\
\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^n\bigr)\check{Y}_\mu & (n \text{ even})
\end{cases}`,
      ),
      paragraph(["(h2.z)"]),
      displayMath(
        String.raw`\underbrace{\left[(K_2^*)_{\mathbb{C}} H_2, \dots, \left[(K_2^*)_{\mathbb{C}} H_2, \check{Z}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\check{Y}_\mu & (n \text{ odd}) \\
\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\check{Z}_\mu & (n \text{ even})
\end{cases}`,
      ),
      paragraph(["(h2.y)"]),
      displayMath(
        String.raw`\underbrace{\left[(K_2^*)_{\mathbb{C}} H_2, \dots, \left[(K_2^*)_{\mathbb{C}} H_2, \check{Y}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\check{Z}_\mu & (n \text{ odd}) \\
\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\check{Y}_\mu & (n \text{ even})
\end{cases}`,
      ),
    ],
    proof: [
      paragraph([
        "Preparation (how to read the premises). The ",
        math(String.raw`\exp(\mp i\tilde\theta_\mu)`),
        " on the right-hand sides of (A)-(D) of ",
        ref("commutator_of_H_and_check_Z_Y"),
        " denotes ",
        math(String.raw`\exp\bigl(\mp i(\tilde\theta)_{\mathbb{C}}\bigr) \in \mathbb{C}`),
        ", as does the phase in ",
        ref("def_half_integer_checkZ"),
        ", and the right-hand sides are the scalar multiples with the coefficient combined into one complex number, ",
        math(String.raw`\bigl(2\exp(-i(\tilde\theta)_{\mathbb{C}})\bigr)\check{Y}_\mu`),
        ", ",
        math(String.raw`\bigl(-2\exp(i(\tilde\theta)_{\mathbb{C}})\bigr)\check{Z}_\mu`),
        ", ",
        math(String.raw`(-2)\check{Y}_\mu`),
        ", and ",
        math(String.raw`(2)\check{Z}_\mu`),
        ". The ",
        math(String.raw`-2`),
        " on these right-hand sides denotes the negation ",
        math(String.raw`-(2_{\mathbb{C}})`),
        " of ",
        math(String.raw`2 = 2_{\mathbb{C}}`),
        " (",
        ref("multiply_by_minus_one"),
        "). The ",
        math(String.raw`-1 \in \mathbb{C}`),
        " in the claim and the proof denotes ",
        math(String.raw`-1_{\mathbb{C}} := (-1)_{\mathbb{C}}`),
        " (the image of ",
        math(String.raw`-1 \in \mathbb{R}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        "; the ",
        math(String.raw`-1_{\mathbb{C}}`),
        " of ",
        ref("multiply_by_minus_one"),
        "). A product of three or more complex numbers without parentheses denotes the product taken in order from the left (",
        math(String.raw`xyz := (xy)z`),
        ").",
      ]),
      paragraph([
        "Preparation (product of phases). As in ",
        ref("def_half_integer_checkZ"),
        ", we read ",
        math(String.raw`-i(\tilde\theta)_{\mathbb{C}}`),
        " as ",
        math(String.raw`(-i)(\tilde\theta)_{\mathbb{C}}`),
        " (",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)
&= \exp\bigl(-i(\tilde\theta)_{\mathbb{C}} + i(\tilde\theta)_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{scalar_exp_product}\text{ with }K = \mathbb{C}\text{}\bigr)\\
&= \exp\bigl(-(i(\tilde\theta)_{\mathbb{C}}) + i(\tilde\theta)_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to (\tilde\theta)_{\mathbb{C}})\bigr)\\
&= \exp(0_{\mathbb{C}})
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to i(\tilde\theta)_{\mathbb{C}})\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{scalar_exp_zero}\text{ with }K = \mathbb{C}\text{}\bigr)
\end{aligned}`),
      paragraph(["Proof of (h1.z). Put ", math(String.raw`C_n := \underbrace{\left[(K_1)_{\mathbb{C}} H_1^{(+)},\dots,\left[(K_1)_{\mathbb{C}} H_1^{(+)}, \check{Z}_\mu\right]\dots\right]}_{n}\in R`), " (", math(String.raw`n\in\mathbb{Z}_{\geq 0}`), ") and prove the claim by induction on ", math(String.raw`n`), ". Base case (", math(String.raw`n = 0`), ")."]),
      displayMath(String.raw`\begin{aligned}
C_0
&= \check{Z}_\mu
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{. }\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,\check{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(1_{\mathbb{C}}1_{\mathbb{C}}\bigr)\check{Z}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ is the multiplicative identity of }\mathbb{C}\text{}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((-1)^{0}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{0}\bigr)\check{Z}_\mu
&&\bigl(\because\ \text{the convention }x^{0} := 1\text{ for powers, applied at 2 places. }\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["Induction step (", math(String.raw`n`), " even). Assume ", math(String.raw`C_n = \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Z}_\mu`), "."]),
      displayMath(String.raw`\begin{aligned}
C_{n+1}
&= \left[(K_1)_{\mathbb{C}} H_1^{(+)},\ C_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{: the recursion. }\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_1)_{\mathbb{C}} H_1^{(+)},\ \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Z}_\mu\right]
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_1^{(+)},\ \check{Z}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ with }\alpha = (K_1)_{\mathbb{C}},\ \beta = (-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\text{}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(2\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_and_check_Z_Y}\text{: }(A)\text{ (read as in the Preparation)}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl(\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)2\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(2\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)^{n/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers. }\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{((n+1)-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \tfrac{n}{2} = \tfrac{(n+1)-1}{2}\bigr)
\end{aligned}`),
      paragraph(["Induction step (", math(String.raw`n`), " odd). Assume ", math(String.raw`C_n = \bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu`), "."]),
      displayMath(String.raw`\begin{aligned}
C_{n+1}
&= \left[(K_1)_{\mathbb{C}} H_1^{(+)},\ C_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{: the recursion. }\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_1)_{\mathbb{C}} H_1^{(+)},\ \bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu\right]
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\left[H_1^{(+)},\ \check{Y}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ with }\alpha = (K_1)_{\mathbb{C}},\ \beta = (-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\text{}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\bigl(-2\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_and_check_Z_Y}\text{: }(B)\text{ (read as in the Preparation)}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigl(-2\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\bigl((-1)2\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 2)\text{. Read as in the Preparation}\bigr)\\
&= \bigl(\bigl(\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl((-1)2\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(\bigl((-1)2\bigr)\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)\bigl(2\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(\bigl((-1)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)\bigl((-1)^{(n-1)/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl(\bigl(\bigl((-1)(-1)^{(n-1)/2}\bigr)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(\bigl((-1)^{(n-1)/2}(-1)\bigr)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)^{(n-1)/2+1}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\bigl(\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers, applied at the 2 places }-1\text{ and }2(K_1)_{\mathbb{C}}\text{. }\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl(\bigl((-1)^{(n-1)/2+1}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)1_{\mathbb{C}}\bigr)\check{Z}_\mu
&&\bigl(\because\ \text{the equality from the Preparation }\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr) = 1_{\mathbb{C}}\bigr)\\
&= \bigl((-1)^{(n-1)/2+1}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Z}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ is the multiplicative identity of }\mathbb{C}\text{}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Z}_\mu
&&\bigl(\because\ \tfrac{n-1}{2}+1 = \tfrac{n+1}{2}\bigr)
\end{aligned}`),
      paragraph(["The last line is the right-hand side of the claim for the parity of ", math(String.raw`n+1`), ". This proves (h1.z)."]),
      paragraph(["Proof of (h1.y). Put ", math(String.raw`D_n := \underbrace{\left[(K_1)_{\mathbb{C}} H_1^{(+)},\dots,\left[(K_1)_{\mathbb{C}} H_1^{(+)}, \check{Y}_\mu\right]\dots\right]}_{n}\in R`), " (", math(String.raw`n\in\mathbb{Z}_{\geq 0}`), ") and prove the claim by induction on ", math(String.raw`n`), ". Base case (", math(String.raw`n = 0`), ")."]),
      displayMath(String.raw`\begin{aligned}
D_0
&= \check{Y}_\mu
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{. }\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,\check{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(1_{\mathbb{C}}1_{\mathbb{C}}\bigr)\check{Y}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ is the multiplicative identity of }\mathbb{C}\text{}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((-1)^{0}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{0}\bigr)\check{Y}_\mu
&&\bigl(\because\ \text{the convention }x^{0} := 1\text{ for powers, applied at 2 places. }\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["Induction step (", math(String.raw`n`), " even). Assume ", math(String.raw`D_n = \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Y}_\mu`), "."]),
      displayMath(String.raw`\begin{aligned}
D_{n+1}
&= \left[(K_1)_{\mathbb{C}} H_1^{(+)},\ D_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{: the recursion. }\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_1)_{\mathbb{C}} H_1^{(+)},\ \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Y}_\mu\right]
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_1^{(+)},\ \check{Y}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ with }\alpha = (K_1)_{\mathbb{C}},\ \beta = (-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\text{}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(-2\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_and_check_Z_Y}\text{: }(B)\text{ (read as in the Preparation)}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(-2\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl((-1)2\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 2)\text{. Read as in the Preparation}\bigr)\\
&= \bigl(\bigl(\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl((-1)2\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(\bigl((-1)2\bigr)\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)\bigl(2\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)\bigl((-1)^{n/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl(\bigl(\bigl((-1)(-1)^{n/2}\bigr)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(\bigl((-1)^{n/2}(-1)\bigr)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl((-1)^{n/2+1}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers, applied at the 2 places }-1\text{ and }2(K_1)_{\mathbb{C}}\text{. }\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{((n+1)+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \tfrac{n}{2}+1 = \tfrac{(n+1)+1}{2}\bigr)
\end{aligned}`),
      paragraph(["Induction step (", math(String.raw`n`), " odd). Assume ", math(String.raw`D_n = \bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu`), "."]),
      displayMath(String.raw`\begin{aligned}
D_{n+1}
&= \left[(K_1)_{\mathbb{C}} H_1^{(+)},\ D_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{: the recursion. }\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_1)_{\mathbb{C}} H_1^{(+)},\ \bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu\right]
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\left[H_1^{(+)},\ \check{Z}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ with }\alpha = (K_1)_{\mathbb{C}},\ \beta = (-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\text{}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\bigl(2\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_and_check_Z_Y}\text{: }(A)\text{ (read as in the Preparation)}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigl(2\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl(\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)2\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(2\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl(\bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigl(\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\bigl(\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers. }\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)1_{\mathbb{C}}\bigr)\check{Y}_\mu
&&\bigl(\because\ \text{the equality from the Preparation }\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr) = 1_{\mathbb{C}}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Y}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ is the multiplicative identity of }\mathbb{C}\text{}\bigr)
\end{aligned}`),
      paragraph(["The last line is the right-hand side of the claim for the parity of ", math(String.raw`n+1`), ". This proves (h1.y)."]),
      paragraph(["Proof of (h2.z). Put ", math(String.raw`E_n := \underbrace{\left[(K_2^*)_{\mathbb{C}} H_2,\dots,\left[(K_2^*)_{\mathbb{C}} H_2, \check{Z}_\mu\right]\dots\right]}_{n}\in R`), " (", math(String.raw`n\in\mathbb{Z}_{\geq 0}`), ") and prove the claim by induction on ", math(String.raw`n`), ". Base case (", math(String.raw`n = 0`), ")."]),
      displayMath(String.raw`\begin{aligned}
E_0
&= \check{Z}_\mu
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{. }\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,\check{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(1_{\mathbb{C}}1_{\mathbb{C}}\bigr)\check{Z}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ is the multiplicative identity of }\mathbb{C}\text{}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((-1)^{0}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{0}\bigr)\check{Z}_\mu
&&\bigl(\because\ \text{the convention }x^{0} := 1\text{ for powers, applied at 2 places. }\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["Induction step (", math(String.raw`n`), " even). Assume ", math(String.raw`E_n = \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Z}_\mu`), "."]),
      displayMath(String.raw`\begin{aligned}
E_{n+1}
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ E_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{: the recursion. }\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Z}_\mu\right]
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_2,\ \check{Z}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ with }\alpha = (K_2^*)_{\mathbb{C}},\ \beta = (-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\text{}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(-2\bigr)\check{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_and_check_Z_Y}\text{: }(C)\text{ (read as in the Preparation)}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(-2\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl((-1)2\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 2)\text{. Read as in the Preparation}\bigr)\\
&= \bigl(\bigl((-1)2\bigr)\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl((-1)\bigl(2\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl((-1)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-1)\bigl(\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl((-1)\bigl((-1)^{n/2}\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)(-1)^{n/2}\bigr)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl((-1)^{n/2}(-1)\bigr)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl((-1)^{n/2+1}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Y}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers, applied at the 2 places }-1\text{ and }2(K_2^*)_{\mathbb{C}}\text{. }\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{((n+1)+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Y}_\mu
&&\bigl(\because\ \tfrac{n}{2}+1 = \tfrac{(n+1)+1}{2}\bigr)
\end{aligned}`),
      paragraph(["Induction step (", math(String.raw`n`), " odd). Assume ", math(String.raw`E_n = \bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Y}_\mu`), "."]),
      displayMath(String.raw`\begin{aligned}
E_{n+1}
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ E_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{: the recursion. }\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ \bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Y}_\mu\right]
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_2,\ \check{Y}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ with }\alpha = (K_2^*)_{\mathbb{C}},\ \beta = (-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\text{}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(2\bigr)\check{Z}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_and_check_Z_Y}\text{: }(D)\text{ (read as in the Preparation)}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(2\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Z}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers. }\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["The last line is the right-hand side of the claim for the parity of ", math(String.raw`n+1`), ". This proves (h2.z)."]),
      paragraph(["Proof of (h2.y). Put ", math(String.raw`F_n := \underbrace{\left[(K_2^*)_{\mathbb{C}} H_2,\dots,\left[(K_2^*)_{\mathbb{C}} H_2, \check{Y}_\mu\right]\dots\right]}_{n}\in R`), " (", math(String.raw`n\in\mathbb{Z}_{\geq 0}`), ") and prove the claim by induction on ", math(String.raw`n`), ". Base case (", math(String.raw`n = 0`), ")."]),
      displayMath(String.raw`\begin{aligned}
F_0
&= \check{Y}_\mu
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{. }\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,\check{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(1_{\mathbb{C}}1_{\mathbb{C}}\bigr)\check{Y}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ is the multiplicative identity of }\mathbb{C}\text{}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((-1)^{0}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{0}\bigr)\check{Y}_\mu
&&\bigl(\because\ \text{the convention }x^{0} := 1\text{ for powers, applied at 2 places. }\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["Induction step (", math(String.raw`n`), " even). Assume ", math(String.raw`F_n = \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Y}_\mu`), "."]),
      displayMath(String.raw`\begin{aligned}
F_{n+1}
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ F_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{: the recursion. }\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Y}_\mu\right]
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_2,\ \check{Y}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ with }\alpha = (K_2^*)_{\mathbb{C}},\ \beta = (-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\text{}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(2\bigr)\check{Z}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_and_check_Z_Y}\text{: }(D)\text{ (read as in the Preparation)}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(2\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl((-1)^{n/2}\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Z}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers. }\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{((n+1)-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Z}_\mu
&&\bigl(\because\ \tfrac{n}{2} = \tfrac{(n+1)-1}{2}\bigr)
\end{aligned}`),
      paragraph(["Induction step (", math(String.raw`n`), " odd). Assume ", math(String.raw`F_n = \bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Z}_\mu`), "."]),
      displayMath(String.raw`\begin{aligned}
F_{n+1}
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ F_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{: the recursion. }\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ \bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\check{Z}_\mu\right]
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_2,\ \check{Z}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ with }\alpha = (K_2^*)_{\mathbb{C}},\ \beta = (-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\text{}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(-2\bigr)\check{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_and_check_Z_Y}\text{: }(C)\text{ (read as in the Preparation)}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(-2\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl((-1)2\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 2)\text{. Read as in the Preparation}\bigr)\\
&= \bigl(\bigl((-1)2\bigr)\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl((-1)\bigl(2\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl((-1)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl((-1)\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl((-1)\bigl((-1)^{(n-1)/2}\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}\bigr)\\
&= \bigl(\bigl((-1)(-1)^{(n-1)/2}\bigr)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(\bigl((-1)^{(n-1)/2}(-1)\bigr)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}\bigr)\\
&= \bigl((-1)^{(n-1)/2+1}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Y}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers, applied at the 2 places }-1\text{ and }2(K_2^*)_{\mathbb{C}}\text{. }\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\check{Y}_\mu
&&\bigl(\because\ \tfrac{n-1}{2}+1 = \tfrac{n+1}{2}\bigr)
\end{aligned}`),
      paragraph(["The last line is the right-hand side of the claim for the parity of ", math(String.raw`n+1`), ". This proves (h2.y)."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "008 章の nesting_of_commutator_of_H_and_Z と同じ帰納法を、(A)〜(D) を commutator_of_H_and_check_Z_Y から取って半整数運動量について繰り返したもの。008 章の証明が θ_μ に固有の性質（e^{-iMθ_μ}=+1、添字集合 calM、hatZ_hatY_M_periodicity）を一切使っていないことを確認したうえで書いた。使うのは (A)〜(D) と交換子の双線型性と e^{iθ}e^{-iθ}=1 だけである。",
        "008 章では (h2.z) が hatZ^{(-)} 専用だったのに対し、ここでは (C)(D) が checkZ, checkY について成り立つので (h2.z)(h2.y) にセクターの制限が付かない。これが偶セクターで議論が閉じる理由である。",
        "M=2,3,4,5、μ=1..M、n=0..8、5 組の (K1,K2)（臨界点上・臨界点近傍を含む）で数値確認済み（sagemath/check/047_claim_even_sector_T_action/check_01_nested_commutators.sage）。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-11-02（全証明の SageMath 検算）: 主張の中で定めていた交換子と n 重の反復を def_ad_X_matrix の ad^n_X への参照にし、実数のスカラー K_1・K_2^* と θ̃_μ を inclusion_rr_to_cc の像 (K_1)_C・(K_2^*)_C・(θ̃)_C で書き、(−1) の冪の指数が ℤ_{≥0} に属することを書き、係数を一つの複素数にまとめてからスカラー倍で掛ける括弧を明示した（主張の中身は不変）。証明は、双線型性の鎖の名前だけの根拠をスカラー倍の主張へのラベル参照に、exp(-iθ̃)exp(iθ̃) = 1 を scalar_exp_product・scalar_exp_zero の鎖に、(A)〜(D) を commutator_of_H_and_check_Z_Y へのラベル参照に、基底段階に単位元の行を、(A)〜(D) の右辺をスカラー倍として読むことを準備に書き、二つの帰納段階の鎖の末尾に冪の約束と指数の等式の行を足して n+1 の主張の右辺まで一続きにし、鎖の後の散文の照合を除いた。検算は sagemath/check/nesting_of_commutator_of_H_and_check_Z/（円分体と不定元で厳密）。",
        "2026-11-02（cosh_sinh_coefficient_conversion_for_check の検算）: 証明の冒頭の準備（交換子の双線型性）の鎖を、同じ事実を使う cosh_sinh_coefficient_conversion_for_check と共有するため独立の主張 commutator_of_scalar_multiples に切り出し、帰納段階の 8 か所の根拠をそれへのラベル参照にした（鎖の中身は不変）。",
        "2026-11-14（Lean の通しの証明）: 準備（位相の積）の -i(θ̃)_C + i(θ̃)_C = 0 を名前だけの「C の加法の逆元」で消していた。-i(θ̃)_C を def_half_integer_checkZ と同じく (-i)(θ̃)_C と読むことを書き、negative_i_times_complex_is_negation_of_i_times（z → (θ̃)_C）で -(i(θ̃)_C) に直す行を足してから negation_plus_self_is_zero_in_cc（x → i(θ̃)_C）を引くようにした（3 等号 → 4 等号）。exp(0) を exp(0_C) と書いた。式の両端は不変。",
        "2026-11-14（Lean の通しの証明）: (h1.z) の二つの帰納段階で、係数の並べ替えを名前だけの「C の積の可換律と結合律」「C の四則」の 1 行で済ませていた。偶数の段を complex_numbers_form_a_field の積の結合律・可換律を 1 行に 1 つずつ当てる 5 行に、奇数の段を multiply_by_minus_one（z → 2。-2 = (-1)2）の 1 行と同じ当て方の 11 行に割り、準備（前提の読み方）に -2 を -(2_C)、-1 を -1_C、括弧の無い積を左から掛けたものと読むことを書き、続く冪の約束・準備の位相の積・単位元の行に括弧を明示した（式の両端と主張は不変）。並べ替えの行の数は、積の結合律・可換律を 1 か所に当てる手を 1 行として、行の数が最も少ない並べ方を総当たりで選んだ。(h1.y)・(h2.z)・(h2.y) の同じ行は次の回で割る。",
        "2026-11-14（Lean の通しの証明）: (h1.y) の二つの帰納段階で、係数の並べ替えを名前だけの「C の四則」「C の積の可換律と結合律」の 1 行で済ませていた。偶数の段を multiply_by_minus_one（z → 2。-2 = (-1)2）の 1 行と complex_numbers_form_a_field の積の結合律・可換律を 1 行に 1 つずつ当てる 8 行に、奇数の段を同じ当て方の 8 行に割り、奇数の段の冪の約束・準備の位相の積の行に括弧を明示した（式の両端と主張は不変）。並べ替えの行の数は (h1.z) と同じく総当たりで最も少ないもの（どちらも 8）を選んだ。",
        "2026-11-14（Lean の通しの証明）: (h2.z) の二つの帰納段階で、係数の並べ替えを名前だけの「C の四則」「C の積の可換律と結合律」の 1 行で済ませていた。偶数の段を multiply_by_minus_one（z → 2。-2 = (-1)2）の 1 行と complex_numbers_form_a_field の積の結合律・可換律を 1 行に 1 つずつ当てる 7 行に、奇数の段を同じ当て方の 4 行に割った（式の両端と主張は不変）。並べ替えの行の数は (h1.z) と同じく総当たりで最も少ないもの（偶数 7・奇数 4）を選んだ。",
        "2026-11-14（Lean の通しの証明）: (h2.y) の二つの帰納段階で、係数の並べ替えを名前だけの「C の積の可換律と結合律」「C の四則」の 1 行で済ませていた。偶数の段を complex_numbers_form_a_field の積の結合律・可換律を 1 行に 1 つずつ当てる 4 行に、奇数の段を multiply_by_minus_one（z → 2。-2 = (-1)2）の 1 行と同じ当て方の 7 行に割った（式の両端と主張は不変）。係数の形は (h2.z) の奇数の段・偶数の段と同じなので、行の数も同じ最少のもの（偶数 4・奇数 7）である。",
      ],
    },
  },
  {
    id: "evensectorT_003_claim_coefficient_conversion",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 5 },
    title: { tex: String.raw`\check{Z}, \check{Y} \text{: conversion into the } \cosh, \sinh \text{ expansion coefficients}` },
    labels: ["cosh_sinh_coefficient_conversion_for_check"],
    lean: ["Ising2D.conversion_H1Plus_checkZ_even", "Ising2D.conversion_H1Plus_checkZ_odd", "Ising2D.conversion_H1Plus_checkY_even", "Ising2D.conversion_H1Plus_checkY_odd", "Ising2D.conversion_H2_checkZ_even", "Ising2D.conversion_H2_checkZ_odd", "Ising2D.conversion_H2_checkY_even", "Ising2D.conversion_H2_checkY_odd"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`\mu \in \check{\mathcal{M}}`), " (", ref("def_check_index_set"), ")",
        ", write ",
        math(String.raw`\tilde\theta := \tilde\theta_\mu \in \mathbb{R}`),
        " (",
        ref("def_theta_tilde"),
        ") as shorthand, and let ",
        math(String.raw`(\tilde\theta)_{\mathbb{C}} \in \mathbb{C}`),
        " be its image under ",
        ref("inclusion_rr_to_cc"),
        ". The symbols ",
        math(String.raw`R := \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", ",
        math(String.raw`H_1^{(+)}, H_2, \check{Z}_\mu, \check{Y}_\mu \in R`),
        ", ",
        math(String.raw`K_1, K_2^* \in \mathbb{R}`),
        " and their images ",
        math(String.raw`(K_1)_{\mathbb{C}}, (K_2^*)_{\mathbb{C}} \in \mathbb{C}`),
        ", and the ",
        math(String.raw`n`),
        "-fold nested commutator notation ",
        math(String.raw`\underbrace{[X,\dots,[X, W]\dots]}_{n} := \mathrm{ad}^{n}_X(W)`),
        " (",
        ref("def_ad_X_matrix"),
        ") are those of ",
        ref("nesting_of_commutator_of_H_and_check_Z"),
        ". Let ",
        math(String.raw`i \in \mathbb{C}`),
        " be the imaginary unit of ",
        ref("def_imaginary_unit"),
        " and ",
        math(String.raw`-i := (-1_{\mathbb{C}})\,i`),
        " (",
        ref("multiply_by_minus_one"),
        "). Since ",
        math(String.raw`2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}} = (2,0) \neq (0,0) = 0_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "; the first entry is ",
        math(String.raw`2\neq0`),
        " (",
        ref("real_two_is_nonzero"),
        ")), we have ",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        " (",
        ref("def_nonzero_complex_numbers"),
        "), and ",
        math(String.raw`\tfrac{i}{2} \in \mathbb{C}`),
        " is the quotient ",
        math(String.raw`\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1}`),
        " of ",
        ref("def_complex_quotient"),
        " (",
        math(String.raw`z\to i,\ w\to2_{\mathbb{C}}`),
        "). Powers are given by the conventions ",
        math(String.raw`x^{0} := 1_{\mathbb{C}}`),
        " and ",
        math(String.raw`x^{m+1} := x^{m}x`),
        " of ",
        ref("def_power_of_complex_number"),
        ". The ",
        math(String.raw`2`),
        " appearing in the coefficients of this claim and in the expressions of its proof (including (",
        math(String.raw`\dagger`),
        ") of the proof) denotes ",
        math(String.raw`2_{\mathbb{C}}`),
        ". The product of a coefficient and a matrix is the scalar multiple (",
        ref("def_matrix_scalar_multiple"),
        "). Then the following hold.",
      ]),
      paragraph(["(h1.z)"]),
      displayMath(
        String.raw`\underbrace{\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr),\dots,\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr),\check{Z}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl(i\,(K_1)_{\mathbb{C}}^{\,n} \exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Y}_\mu & (n \text{ odd}) \\
(K_1)_{\mathbb{C}}^{\,n}\,\check{Z}_\mu & (n \text{ even})
\end{cases}`,
      ),
      paragraph(["(h1.y)"]),
      displayMath(
        String.raw`\underbrace{\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr),\dots,\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr),\check{Y}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-i)\,(K_1)_{\mathbb{C}}^{\,n} \exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)\check{Z}_\mu & (n \text{ odd}) \\
(K_1)_{\mathbb{C}}^{\,n}\,\check{Y}_\mu & (n \text{ even})
\end{cases}`,
      ),
      paragraph(["(h2.z)"]),
      displayMath(
        String.raw`\underbrace{\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\dots,\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\check{Z}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-i)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\check{Y}_\mu & (n \text{ odd}) \\
\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\,\check{Z}_\mu & (n \text{ even})
\end{cases}`,
      ),
      paragraph(["(h2.y)"]),
      displayMath(
        String.raw`\underbrace{\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\dots,\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\check{Y}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl(i\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\check{Z}_\mu & (n \text{ odd}) \\
\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\,\check{Y}_\mu & (n \text{ even})
\end{cases}`,
      ),
    ],
    proof: [
      paragraph([
        "Preparation (scalar multiples of the generator). Let ",
        math(String.raw`\alpha \in \mathbb{C}`),
        " and ",
        math(String.raw`X, W \in R`),
        ". We show by induction on ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        " that",
      ]),
      displayMath(String.raw`\mathrm{ad}^{m}_{\alpha X}(W) = \alpha^{m}\,\mathrm{ad}^{m}_{X}(W) \qquad (\star)`),
      paragraph(["Base case (", math(String.raw`m = 0`), ")."]),
      displayMath(String.raw`\begin{aligned}
\mathrm{ad}^{0}_{\alpha X}(W)
&= W
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{; }\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,W
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \alpha^{0}\,W
&&\bigl(\because\ \text{the convention }x^{0} := 1_{\mathbb{C}}\text{ for powers; }\blkref{def_power_of_complex_number}\bigr)\\
&= \alpha^{0}\,\mathrm{ad}^{0}_{X}(W)
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{; }\blkref{def_ad_X_matrix}\bigr)
\end{aligned}`),
      paragraph(["Induction step. Assume (", math(String.raw`\star`), ") for ", math(String.raw`m`), "."]),
      displayMath(String.raw`\begin{aligned}
\mathrm{ad}^{m+1}_{\alpha X}(W)
&= \left[\alpha X,\ \mathrm{ad}^{m}_{\alpha X}(W)\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\text{ (recursion); }\blkref{def_ad_X_matrix}\bigr)\\
&= \left[\alpha X,\ \alpha^{m}\,\mathrm{ad}^{m}_{X}(W)\right]
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl(\alpha\,\alpha^{m}\bigr)\left[X,\ \mathrm{ad}^{m}_{X}(W)\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ with }\beta = \alpha^{m},\ W \to \mathrm{ad}^{m}_{X}(W)\text{}\bigr)\\
&= \bigl(\alpha^{m}\,\alpha\bigr)\left[X,\ \mathrm{ad}^{m}_{X}(W)\right]
&&\bigl(\because\ \mathbb{C}\text{: commutativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \alpha^{m+1}\left[X,\ \mathrm{ad}^{m}_{X}(W)\right]
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers; }\blkref{def_power_of_complex_number}\bigr)\\
&= \alpha^{m+1}\,\mathrm{ad}^{m+1}_{X}(W)
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\text{ (recursion); }\blkref{def_ad_X_matrix}\bigr)
\end{aligned}`),
      paragraph(["Preparation (", math(String.raw`i\,i`), " and ", math(String.raw`(-1_{\mathbb{C}})(-1_{\mathbb{C}})`), ")."]),
      displayMath(String.raw`\begin{aligned}
i\,i
&= (0_{\mathbb{R}}, 1_{\mathbb{R}})(0_{\mathbb{R}}, 1_{\mathbb{R}})
&&\bigl(\because\ \blkref{def_imaginary_unit}\bigr)\\
&= \bigl(0_{\mathbb{R}}0_{\mathbb{R}} - 1_{\mathbb{R}}1_{\mathbb{R}},\ 0_{\mathbb{R}}1_{\mathbb{R}} + 1_{\mathbb{R}}0_{\mathbb{R}}\bigr)
&&\bigl(\because\ \blkref{definition_of_cc}\text{: product}\bigr)\\
&= (-1_{\mathbb{R}}, 0_{\mathbb{R}})
&&\bigl(\because\ \mathbb{R}\text{: arithmetic operations}\bigr)\\
&= (-1_{\mathbb{R}}, -0_{\mathbb{R}})
&&\bigl(\because\ \blkref{real_negation_of_zero_is_zero}\bigr)\\
&= -1_{\mathbb{C}}
&&\bigl(\because\ 1_{\mathbb{C}} = (1_{\mathbb{R}}, 0_{\mathbb{R}})\text{ and its additive inverse; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(-1_{\mathbb{C}})(-1_{\mathbb{C}})
&= (-1_{\mathbb{R}}, -0_{\mathbb{R}})(-1_{\mathbb{R}}, -0_{\mathbb{R}})
&&\bigl(\because\ 1_{\mathbb{C}} = (1_{\mathbb{R}}, 0_{\mathbb{R}})\text{ and its additive inverse; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb{R}}, 0_{\mathbb{R}})(-1_{\mathbb{R}}, 0_{\mathbb{R}})
&&\bigl(\because\ \blkref{real_negation_of_zero_is_zero}\bigr)\\
&= \bigl((-1_{\mathbb{R}})(-1_{\mathbb{R}}) - 0_{\mathbb{R}}0_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{definition_of_cc}\text{: product}\bigr)\\
&= \bigl(1_{\mathbb{R}}1_{\mathbb{R}} - 0_{\mathbb{R}}0_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (a\to 1_{\mathbb{R}},\ b\to 1_{\mathbb{R}})\bigr)\\
&= \bigl(1_{\mathbb{R}} - 0_{\mathbb{R}}0_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \mathbb{R}\text{: }1\text{ is the multiplicative identity}\bigr)\\
&= \bigl(1_{\mathbb{R}} - 0_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to 0_{\mathbb{R}})\bigr)\\
&= \bigl(1_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a\to 1_{\mathbb{R}})\bigr)\\
&= \bigl(1_{\mathbb{R}},\ 0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to -1_{\mathbb{R}})\bigr)\\
&= \bigl(1_{\mathbb{R}},\ 0_{\mathbb{R}} + 0_{\mathbb{R}}\bigr)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x\to -1_{\mathbb{R}})\bigr)\\
&= (1_{\mathbb{R}}, 0_{\mathbb{R}})
&&\bigl(\because\ \mathbb{R}\text{: }0\text{ is the additive identity}\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph([
        "Preparation (powers of the coefficients, part one). Let ",
        math(String.raw`k \in \mathbb{C}`),
        ". We show by induction on ",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        " that",
      ]),
      displayMath(String.raw`\left(\tfrac{i}{2}\right)^{m}(2k)^{m} = i^{m}k^{m} \qquad (\dagger)`),
      paragraph(["Base case (", math(String.raw`m = 0`), ")."]),
      displayMath(String.raw`\begin{aligned}
\left(\tfrac{i}{2}\right)^{0}(2k)^{0}
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \text{the convention }x^{0} := 1_{\mathbb{C}}\text{ for powers, applied at 2 places; }\blkref{def_power_of_complex_number}\bigr)\\
&= i^{0}k^{0}
&&\bigl(\because\ \text{the convention }x^{0} := 1_{\mathbb{C}}\text{ for powers, applied at 2 places; }\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["Induction step. Assume (", math(String.raw`\dagger`), ") for ", math(String.raw`m`), "."]),
      displayMath(String.raw`\begin{aligned}
\left(\tfrac{i}{2}\right)^{m+1}(2k)^{m+1}
&= \Bigl(\left(\tfrac{i}{2}\right)^{m}\tfrac{i}{2}\Bigr)\bigl((2k)^{m}(2k)\bigr)
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers, applied at 2 places; }\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\left(\tfrac{i}{2}\right)^{m}(2k)^{m}\Bigr)\Bigl(\tfrac{i}{2}(2k)\Bigr)
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)\Bigl(\tfrac{i}{2}(2k)\Bigr)
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)\Bigl(\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(2_{\mathbb{C}}k)\Bigr)
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to i,\ w\to2_{\mathbb{C}})\text{; in }2k\text{, the }2\text{ is, as in the preamble of the claim, }2_{\mathbb{C}}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)\Bigl(\bigl(i\,(2_{\mathbb{C}}^{-1}2_{\mathbb{C}})\bigr)k\Bigr)
&&\bigl(\because\ \mathbb{C}\text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)\bigl((i\,1_{\mathbb{C}})k\bigr)
&&\bigl(\because\ 2_{\mathbb{C}}^{-1}\text{ is the inverse of }2_{\mathbb{C}}\in\mathbb{C}^{\times}\text{; }\blkref{multiplicative_group_of_cc}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)(ik)
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(i^{m}i\bigr)\bigl(k^{m}k\bigr)
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= i^{m+1}k^{m+1}
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers, applied at 2 places; }\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph([
        "Preparation (powers of the coefficients, part two). We show by induction on ",
        math(String.raw`l \in \mathbb{Z}_{\geq 0}`),
        " that",
      ]),
      displayMath(String.raw`i^{2l}(-1_{\mathbb{C}})^{l} = 1_{\mathbb{C}} \qquad (\ddagger)`),
      paragraph(["Base case (", math(String.raw`l = 0`), ")."]),
      displayMath(String.raw`\begin{aligned}
i^{2\cdot 0}(-1_{\mathbb{C}})^{0}
&= i^{0}(-1_{\mathbb{C}})^{0}
&&\bigl(\because\ 2\cdot 0 = 0\ (\mathbb{Z})\bigr)\\
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \text{the convention }x^{0} := 1_{\mathbb{C}}\text{ for powers, applied at 2 places; }\blkref{def_power_of_complex_number}\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["Induction step. Assume (", math(String.raw`\ddagger`), ") for ", math(String.raw`l`), "."]),
      displayMath(String.raw`\begin{aligned}
i^{2(l+1)}(-1_{\mathbb{C}})^{l+1}
&= i^{(2l+1)+1}(-1_{\mathbb{C}})^{l+1}
&&\bigl(\because\ 2(l+1) = (2l+1)+1\ (\mathbb{Z})\bigr)\\
&= \bigl(\bigl(i^{2l}\,i\bigr)i\bigr)\bigl((-1_{\mathbb{C}})^{l}(-1_{\mathbb{C}})\bigr)
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers, applied at 3 places; }\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl((i\,i)(-1_{\mathbb{C}})\bigr)
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= 1_{\mathbb{C}}\bigl((i\,i)(-1_{\mathbb{C}})\bigr)
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= 1_{\mathbb{C}}\bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)
&&\bigl(\because\ \text{Preparation: }i\,i = -1_{\mathbb{C}}\bigr)\\
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \text{Preparation: }(-1_{\mathbb{C}})(-1_{\mathbb{C}}) = 1_{\mathbb{C}}\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph([
        "In what follows, when ",
        math(String.raw`n`),
        " is odd let ",
        math(String.raw`l := (n-1)/2 \in \mathbb{Z}_{\geq 0}`),
        " (then ",
        math(String.raw`n = 2l+1`),
        " and ",
        math(String.raw`(n+1)/2 = l+1`),
        "), and when it is even let ",
        math(String.raw`l := n/2 \in \mathbb{Z}_{\geq 0}`),
        " (then ",
        math(String.raw`n = 2l`),
        "); we write ",
        math(String.raw`k_1 := (K_1)_{\mathbb{C}}`),
        ", ",
        math(String.raw`k_2 := (K_2^*)_{\mathbb{C}}`),
        ", and ",
        math(String.raw`e_{\mp} := \exp\bigl(\mp i(\tilde\theta)_{\mathbb{C}}\bigr) \in \mathbb{C}`),
        " as shorthand.",
      ]),
      paragraph(["(h1.z), when ", math(String.raw`n`), " is odd."]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[\tfrac{i}{2}\bigl(k_1 H_1^{(+)}\bigr),\dots,\left[\tfrac{i}{2}\bigl(k_1 H_1^{(+)}\bigr),\check{Z}_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{\frac{i}{2}(k_1 H_1^{(+)})}(\check{Z}_\mu)
&&\bigl(\because\ n\text{-fold nested commutator notation}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\mathrm{ad}^{n}_{k_1 H_1^{(+)}}(\check{Z}_\mu)
&&\bigl(\because\ \text{Preparation }(\star)\text{ with }\alpha = \tfrac{i}{2},\ X = k_1 H_1^{(+)},\ W = \check{Z}_\mu,\ m = n\text{}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l}(2k_1)^{n}e_{-}\bigr)\check{Y}_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_and_check_Z}\text{ (h1.z), the odd case, and }(n-1)/2 = l\bigr)\\
&= \Bigl(\left(\tfrac{i}{2}\right)^{n}\bigl((-1_{\mathbb{C}})^{l}(2k_1)^{n}e_{-}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(\Bigl(\left(\tfrac{i}{2}\right)^{n}(2k_1)^{n}\Bigr)\bigl((-1_{\mathbb{C}})^{l}e_{-}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(\bigl(i^{n}k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l}e_{-}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ \text{Preparation }(\dagger)\text{ with }k = k_1,\ m = n\text{}\bigr)\\
&= \Bigl(\bigl(i^{2l+1}k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l}e_{-}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ n = 2l+1\bigr)\\
&= \Bigl(\bigl(\bigl(i^{2l}\,i\bigr)k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l}e_{-}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers; }\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl(i\,k_1^{\,n}e_{-}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(1_{\mathbb{C}}\bigl(i\,k_1^{\,n}e_{-}\bigr)\bigr)\check{Y}_\mu
&&\bigl(\because\ \text{Preparation }(\ddagger)\bigr)\\
&= \bigl(i\,k_1^{\,n}e_{-}\bigr)\check{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph([
        "(h1.z) and (h1.y), when ",
        math(String.raw`n`),
        " is even. Let ",
        math(String.raw`W_\mu \in \{\check{Z}_\mu, \check{Y}_\mu\}`),
        " (",
        math(String.raw`W_\mu = \check{Z}_\mu`),
        " gives (h1.z), and ",
        math(String.raw`W_\mu = \check{Y}_\mu`),
        " gives (h1.y)).",
      ]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[\tfrac{i}{2}\bigl(k_1 H_1^{(+)}\bigr),\dots,\left[\tfrac{i}{2}\bigl(k_1 H_1^{(+)}\bigr),W_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{\frac{i}{2}(k_1 H_1^{(+)})}(W_\mu)
&&\bigl(\because\ n\text{-fold nested commutator notation}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\mathrm{ad}^{n}_{k_1 H_1^{(+)}}(W_\mu)
&&\bigl(\because\ \text{Preparation }(\star)\text{ with }\alpha = \tfrac{i}{2},\ X = k_1 H_1^{(+)},\ W = W_\mu,\ m = n\text{}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l}(2k_1)^{n}\bigr)W_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_and_check_Z}\text{ (h1.z) and (h1.y), the even case, and }n/2 = l\bigr)\\
&= \Bigl(\left(\tfrac{i}{2}\right)^{n}\bigl((-1_{\mathbb{C}})^{l}(2k_1)^{n}\bigr)\Bigr)W_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(\Bigl(\left(\tfrac{i}{2}\right)^{n}(2k_1)^{n}\Bigr)(-1_{\mathbb{C}})^{l}\Bigr)W_\mu
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(\bigl(i^{n}k_1^{\,n}\bigr)(-1_{\mathbb{C}})^{l}\Bigr)W_\mu
&&\bigl(\because\ \text{Preparation }(\dagger)\text{ with }k = k_1,\ m = n\text{}\bigr)\\
&= \Bigl(\bigl(i^{2l}k_1^{\,n}\bigr)(-1_{\mathbb{C}})^{l}\Bigr)W_\mu
&&\bigl(\because\ n = 2l\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)k_1^{\,n}\Bigr)W_\mu
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(1_{\mathbb{C}}\,k_1^{\,n}\bigr)W_\mu
&&\bigl(\because\ \text{Preparation }(\ddagger)\bigr)\\
&= k_1^{\,n}\,W_\mu
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["(h1.y), when ", math(String.raw`n`), " is odd."]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[\tfrac{i}{2}\bigl(k_1 H_1^{(+)}\bigr),\dots,\left[\tfrac{i}{2}\bigl(k_1 H_1^{(+)}\bigr),\check{Y}_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{\frac{i}{2}(k_1 H_1^{(+)})}(\check{Y}_\mu)
&&\bigl(\because\ n\text{-fold nested commutator notation}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\mathrm{ad}^{n}_{k_1 H_1^{(+)}}(\check{Y}_\mu)
&&\bigl(\because\ \text{Preparation }(\star)\text{ with }\alpha = \tfrac{i}{2},\ X = k_1 H_1^{(+)},\ W = \check{Y}_\mu,\ m = n\text{}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l+1}(2k_1)^{n}e_{+}\bigr)\check{Z}_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_and_check_Z}\text{ (h1.y), the odd case, and }(n+1)/2 = l+1\bigr)\\
&= \Bigl(\left(\tfrac{i}{2}\right)^{n}\bigl((-1_{\mathbb{C}})^{l+1}(2k_1)^{n}e_{+}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(\Bigl(\left(\tfrac{i}{2}\right)^{n}(2k_1)^{n}\Bigr)\bigl((-1_{\mathbb{C}})^{l+1}e_{+}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(\bigl(i^{n}k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l+1}e_{+}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \text{Preparation }(\dagger)\text{ with }k = k_1,\ m = n\text{}\bigr)\\
&= \Bigl(\bigl(i^{2l+1}k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l+1}e_{+}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ n = 2l+1\bigr)\\
&= \Bigl(\bigl(\bigl(i^{2l}\,i\bigr)k_1^{\,n}\bigr)\bigl(\bigl((-1_{\mathbb{C}})^{l}(-1_{\mathbb{C}})\bigr)e_{+}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers, applied at 2 places; }\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl(\bigl((-1_{\mathbb{C}})\,i\bigr)k_1^{\,n}e_{+}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl(\bigl((-1_{\mathbb{C}})\,i\bigr)k_1^{\,n}e_{+}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \text{Preparation }(\ddagger)\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl((-i)\,k_1^{\,n}e_{+}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ -i := (-1_{\mathbb{C}})\,i\text{; }\blkref{multiply_by_minus_one}\bigr)\\
&= \bigl((-i)\,k_1^{\,n}e_{+}\bigr)\check{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["(h2.z), when ", math(String.raw`n`), " is odd."]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[i\bigl(k_2 H_2\bigr),\dots,\left[i\bigl(k_2 H_2\bigr),\check{Z}_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{i(k_2 H_2)}(\check{Z}_\mu)
&&\bigl(\because\ n\text{-fold nested commutator notation}\bigr)\\
&= i^{n}\,\mathrm{ad}^{n}_{k_2 H_2}(\check{Z}_\mu)
&&\bigl(\because\ \text{Preparation }(\star)\text{ with }\alpha = i,\ X = k_2 H_2,\ W = \check{Z}_\mu,\ m = n\text{}\bigr)\\
&= i^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l+1}(2k_2)^{n}\bigr)\check{Y}_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_and_check_Z}\text{ (h2.z), the odd case, and }(n+1)/2 = l+1\bigr)\\
&= \Bigl(i^{n}\bigl((-1_{\mathbb{C}})^{l+1}(2k_2)^{n}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(i^{2l+1}\bigl((-1_{\mathbb{C}})^{l+1}(2k_2)^{n}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ n = 2l+1\bigr)\\
&= \Bigl(\bigl(i^{2l}\,i\bigr)\bigl(\bigl((-1_{\mathbb{C}})^{l}(-1_{\mathbb{C}})\bigr)(2k_2)^{n}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers, applied at 2 places; }\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl(\bigl((-1_{\mathbb{C}})\,i\bigr)(2k_2)^{n}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl(\bigl((-1_{\mathbb{C}})\,i\bigr)(2k_2)^{n}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ \text{Preparation }(\ddagger)\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl((-i)(2k_2)^{n}\bigr)\Bigr)\check{Y}_\mu
&&\bigl(\because\ -i := (-1_{\mathbb{C}})\,i\text{; }\blkref{multiply_by_minus_one}\bigr)\\
&= \bigl((-i)(2k_2)^{n}\bigr)\check{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["(h2.y), when ", math(String.raw`n`), " is odd."]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[i\bigl(k_2 H_2\bigr),\dots,\left[i\bigl(k_2 H_2\bigr),\check{Y}_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{i(k_2 H_2)}(\check{Y}_\mu)
&&\bigl(\because\ n\text{-fold nested commutator notation}\bigr)\\
&= i^{n}\,\mathrm{ad}^{n}_{k_2 H_2}(\check{Y}_\mu)
&&\bigl(\because\ \text{Preparation }(\star)\text{ with }\alpha = i,\ X = k_2 H_2,\ W = \check{Y}_\mu,\ m = n\text{}\bigr)\\
&= i^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\check{Z}_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_and_check_Z}\text{ (h2.y), the odd case, and }(n-1)/2 = l\bigr)\\
&= \Bigl(i^{n}\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(i^{2l+1}\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ n = 2l+1\bigr)\\
&= \Bigl(\bigl(i^{2l}\,i\bigr)\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \text{the convention }x^{m+1} := x^{m}x\text{ for powers; }\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl(i\,(2k_2)^{n}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{: commutativity and associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl(i\,(2k_2)^{n}\bigr)\Bigr)\check{Z}_\mu
&&\bigl(\because\ \text{Preparation }(\ddagger)\bigr)\\
&= \bigl(i\,(2k_2)^{n}\bigr)\check{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph([
        "(h2.z) and (h2.y), when ",
        math(String.raw`n`),
        " is even. Let ",
        math(String.raw`W_\mu \in \{\check{Z}_\mu, \check{Y}_\mu\}`),
        " (",
        math(String.raw`W_\mu = \check{Z}_\mu`),
        " gives (h2.z), and ",
        math(String.raw`W_\mu = \check{Y}_\mu`),
        " gives (h2.y)).",
      ]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[i\bigl(k_2 H_2\bigr),\dots,\left[i\bigl(k_2 H_2\bigr),W_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{i(k_2 H_2)}(W_\mu)
&&\bigl(\because\ n\text{-fold nested commutator notation}\bigr)\\
&= i^{n}\,\mathrm{ad}^{n}_{k_2 H_2}(W_\mu)
&&\bigl(\because\ \text{Preparation }(\star)\text{ with }\alpha = i,\ X = k_2 H_2,\ W = W_\mu,\ m = n\text{}\bigr)\\
&= i^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)W_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_and_check_Z}\text{ (h2.z) and (h2.y), the even case, and }n/2 = l\bigr)\\
&= \Bigl(i^{n}\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)W_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(i^{2l}\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)W_\mu
&&\bigl(\because\ n = 2l\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)(2k_2)^{n}\Bigr)W_\mu
&&\bigl(\because\ \mathbb{C}\text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(1_{\mathbb{C}}(2k_2)^{n}\bigr)W_\mu
&&\bigl(\because\ \text{Preparation }(\ddagger)\bigr)\\
&= (2k_2)^{n}\,W_\mu
&&\bigl(\because\ \mathbb{C}\text{: multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: 前置きで各自に置いていた i/2 := i·2_C^{-1} を def_complex_quotient の商（z→i, w→2_C）の参照に替え、2_C ∈ C^× を inclusion_rr_to_cc・multiplicative_group_of_cc で書いた。帰納段階の i/2 を開く行の根拠を def_complex_quotient に、2_C^{-1}2_C = 1_C の行の逆元を multiplicative_group_of_cc にした。主張と鎖の式は変えていない。",
        "008 章の cosh_sinh_coefficient_conversion と同一形の計算を半整数運動量について繰り返したもの。用いる補題 1・補題 2 は θ にも Z,Y にも依存しない純代数的な主張なので、そのまま同じものを使える。",
        "M=2,3,4,5、μ=1..M、n=0..8 で数値確認済み（sagemath/check/047_claim_even_sector_T_action/check_01_nested_commutators.sage の scaled 列）。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-11-02（全証明の SageMath 検算。sagemath/check/cosh_sinh_coefficient_conversion_for_check/）: 主張を nesting_of_commutator_of_H_and_check_Z の新しい表記にそろえ、K_1・K_2^*・θ̃ を inclusion_rr_to_cc の像で、生成子をスカラー倍 (i/2)((K_1)_C H_1^{(+)})・i((K_2^*)_C H_2) と、係数を一つの複素数にまとめたスカラー倍で書き、i・-i・i/2 と冪の約束を明記した（主張の中身は不変）。証明は、補題 1 の散文（「合成の各段からスカラーを前へ出せる」）を m についての帰納法の鎖に、その中の交換子の線型性を新しい主張 commutator_of_scalar_multiples への参照に、補題 2（i^n の偶奇。偶数冪・積の冪の法則を根拠なしで使っていた）と各鎖の (i/2)^n = i^n 2^{-n}・(2K_1)^n = 2^n K_1^n・(-1)^{a}(-1)^{b} = (-1)^{a+b} の行を、冪の約束だけから帰納法で示す二つの準備 (i/2)^m(2k)^m = i^m k^m と i^{2l}(-1)^l = 1 に置き換え、i i = -1 と (-1)(-1) = 1 を definition_of_cc の積から示した。偶数の場合は (h1.z)・(h1.y)、(h2.z)・(h2.y) をそれぞれ一本の鎖にまとめ、鎖の後の散文の照合を除いた。",
        "2026-11-16（Lean の通しの証明のゴールラインの確認）: 準備の (-1_C)(-1_C) = 1_C の鎖で、(-1)(-1)・0·0 の消去・1 − 0・(-1)·0・0·(-1)・0 + 0 を「ℝ の四則」1 つで片付けていた行を、real_negation_times_negation_is_product・「ℝ では 1 は積の単位元」・real_times_zero_is_zero・real_minus_zero_is_self・real_times_zero_is_zero・real_zero_times_is_zero・「ℝ では 0 は和の単位元」の 7 行に割った（鎖の両端と主張は不変）。",
      ],
    },
  },
  {
    id: "evensectorT_claim_exponential_series_of_even_odd_power_terms",
    kind: "claim",
    title: { text: "Exponential series of a sequence of matrices whose even-indexed and odd-indexed terms are scalar multiples by powers of a number" },
    labels: ["exponential_series_of_even_odd_power_terms"],
    lean: ["Ising2D.exponential_series_of_even_odd_power_terms"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`d \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A, B \in \mathrm{Mat}(d,\mathbb{C})`),
        ", ",
        math(String.raw`x \in \mathbb{R}`),
        " and its image ",
        math(String.raw`x_{\mathbb{C}} \in \mathbb{C}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "), and ",
        math(String.raw`c \in \mathbb{C}`),
        ". Powers of numbers are given by ",
        ref("def_power_of_real_number"),
        " in ",
        math(String.raw`\mathbb{R}`),
        " and by ",
        ref("def_power_of_complex_number"),
        " in ",
        math(String.raw`\mathbb{C}`),
        "; the product of a coefficient and a matrix is the scalar multiple (",
        ref("def_matrix_scalar_multiple"),
        "); ",
        math(String.raw`\cosh, \sinh`),
        " are those of ",
        ref("def_cosh_sinh"),
        "; and convergence of sequences of matrices and sums of series are those of ",
        ref("def_matrix_norm"),
        ". Suppose that a sequence ",
        math(String.raw`(T_n)_{n \in \mathbb{Z}_{\geq 0}}`),
        " in ",
        math(String.raw`\mathrm{Mat}(d,\mathbb{C})`),
        " satisfies",
      ]),
      displayMath(
        String.raw`T_n = \begin{cases}
(x_{\mathbb{C}})^{n}\,A & (n \text{ even}) \\
\bigl(c\,(x_{\mathbb{C}})^{n}\bigr)B & (n \text{ odd})
\end{cases}`,
      ),
      paragraph([
        "Then the series ",
        math(String.raw`\sum_{n=0}^{\infty}\bigl(\tfrac{1}{n!}\bigr)_{\mathbb{C}}\,T_n`),
        " converges in ",
        math(String.raw`\mathrm{Mat}(d,\mathbb{C})`),
        ", and",
      ]),
      displayMath(
        String.raw`\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\,T_n
= (\cosh x)_{\mathbb{C}}\,A + \bigl(c\,(\sinh x)_{\mathbb{C}}\bigr)B`,
      ),
      paragraph([
        "holds (escape to ",
        math(String.raw`\mathbb{R}`),
        ": the values of the real ",
        math(String.raw`\exp`),
        " (",
        ref("def_scalar_exp"),
        ") and the limit of the partial sums).",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        " put ",
        math(String.raw`S_N := \sum_{n=0}^{N}\bigl(\tfrac{1}{n!}\bigr)_{\mathbb{C}}\,T_n \in \mathrm{Mat}(d,\mathbb{C})`),
        " (",
        ref("def_finite_sum_of_matrices"),
        "), for ",
        math(String.raw`y \in \mathbb{R}`),
        " put ",
        math(String.raw`E_N(y) := \sum_{n=0}^{N}\frac{y^n}{n!} \in \mathbb{R}`),
        " (the partial sum of ",
        ref("scalar_exp_is_limit_of_partial_sums"),
        "), and put ",
        math(String.raw`\alpha_N := \frac{E_N(x) + E_N(-x)}{2} \in \mathbb{R}`),
        ", ",
        math(String.raw`\beta_N := \frac{E_N(x) - E_N(-x)}{2} \in \mathbb{R}`),
        ", and ",
        math(String.raw`L := (\cosh x)_{\mathbb{C}}\,A + \bigl(c\,(\sinh x)_{\mathbb{C}}\bigr)B \in \mathrm{Mat}(d,\mathbb{C})`),
        ". For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " put ",
        math(String.raw`a_n := \frac{x^n + (-x)^n}{2\cdot n!} \in \mathbb{R}`),
        " and ",
        math(String.raw`b_n := \frac{x^n - (-x)^n}{2\cdot n!} \in \mathbb{R}`),
        ".",
      ]),
      paragraph([
        "Preparation (the values of ",
        math(String.raw`a_n, b_n`),
        "): when ",
        math(String.raw`n`),
        " is even,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a_n
&= \frac{x^n + (-1)^n x^n}{2\cdot n!}
&&(\because \text{powers of real numbers:}\ (-x)^n = (-1)^n x^n) \\
&= \frac{x^n + x^n}{2\cdot n!}
&&(\because n\ \text{even, so}\ (-1)^n = 1) \\
&= \frac{x^n}{n!}
&&(\because \blkref{real_two_is_nonzero}\ \text{(cancellation)}),
\\[4pt]
b_n
&= \frac{x^n - (-1)^n x^n}{2\cdot n!}
&&(\because \text{powers of real numbers:}\ (-x)^n = (-1)^n x^n) \\
&= \frac{x^n - x^n}{2\cdot n!}
&&(\because n\ \text{even, so}\ (-1)^n = 1) \\
&= 0
&&(\because \text{arithmetic operations of real numbers})
\end{aligned}`,
      ),
      paragraph([
        "and when ",
        math(String.raw`n`),
        " is odd,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a_n
&= \frac{x^n + (-1)^n x^n}{2\cdot n!}
&&(\because \text{powers of real numbers:}\ (-x)^n = (-1)^n x^n) \\
&= \frac{x^n + (-1)x^n}{2\cdot n!}
&&(\because n\ \text{odd, so}\ (-1)^n = -1) \\
&= 0
&&(\because \text{arithmetic operations of real numbers}),
\\[4pt]
b_n
&= \frac{x^n - (-1)^n x^n}{2\cdot n!}
&&(\because \text{powers of real numbers:}\ (-x)^n = (-1)^n x^n) \\
&= \frac{x^n - (-1)x^n}{2\cdot n!}
&&(\because n\ \text{odd, so}\ (-1)^n = -1) \\
&= \frac{x^n}{n!}
&&(\because \blkref{real_two_is_nonzero}\ \text{(cancellation)})
\end{aligned}`,
      ),
      paragraph(["hold."]),
      paragraph([
        "Intermediate goal: each term. For ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " we have ",
        math(String.raw`\bigl(\tfrac{1}{n!}\bigr)_{\mathbb{C}}\,T_n = (a_n)_{\mathbb{C}}\,A + \bigl(c\,(b_n)_{\mathbb{C}}\bigr)B`),
        ". When ",
        math(String.raw`n`),
        " is even,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\,T_n
&= \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\bigl((x_{\mathbb{C}})^{n}\,A\bigr)
&&(\because T_n\ \text{: the assumption, even case}) \\
&= \Bigl(\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}(x_{\mathbb{C}})^{n}\Bigr)A
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \Bigl(\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}(x^{n})_{\mathbb{C}}\Bigr)A
&&(\because \blkref{real_inclusion_preserves_power}\ (r \to x,\ m \to n)\ \text{from the right-hand side to the left-hand side}) \\
&= \Bigl(\frac{1}{n!}\,x^{n}\Bigr)_{\mathbb{C}}A
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= (a_n)_{\mathbb{C}}\,A
&&(\because \text{Preparation, case}\ n\ \text{even:}\ a_n = x^n/n!) \\
&= (a_n)_{\mathbb{C}}\,A + O
&&(\because \blkref{matrix_plus_zero_matrix}) \\
&= (a_n)_{\mathbb{C}}\,A + 0_{\mathbb{C}}\,B
&&(\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= (a_n)_{\mathbb{C}}\,A + \bigl(c\,0_{\mathbb{C}}\bigr)B
&&(\because \blkref{complex_times_zero_is_zero}) \\
&= (a_n)_{\mathbb{C}}\,A + \bigl(c\,(0)_{\mathbb{C}}\bigr)B
&&(\because \blkref{inclusion_rr_to_cc}\ \text{: shorthand}\ 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0)) \\
&= (a_n)_{\mathbb{C}}\,A + \bigl(c\,(b_n)_{\mathbb{C}}\bigr)B
&&(\because \text{Preparation, case}\ n\ \text{even:}\ b_n = 0)
\end{aligned}`,
      ),
      paragraph([
        "and when ",
        math(String.raw`n`),
        " is odd,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\,T_n
&= \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\Bigl(\bigl(c\,(x_{\mathbb{C}})^{n}\bigr)B\Bigr)
&&(\because T_n\ \text{: the assumption, odd case}) \\
&= \Bigl(\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\bigl(c\,(x_{\mathbb{C}})^{n}\bigr)\Bigr)B
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \Bigl(\Bigl(\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}c\Bigr)(x_{\mathbb{C}})^{n}\Bigr)B
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= \Bigl(\Bigl(c\,\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\Bigr)(x_{\mathbb{C}})^{n}\Bigr)B
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication}) \\
&= \Bigl(c\,\Bigl(\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}(x_{\mathbb{C}})^{n}\Bigr)\Bigr)B
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= \Bigl(c\,\Bigl(\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}(x^{n})_{\mathbb{C}}\Bigr)\Bigr)B
&&(\because \blkref{real_inclusion_preserves_power}\ (r \to x,\ m \to n)\ \text{from the right-hand side to the left-hand side}) \\
&= \Bigl(c\,\Bigl(\frac{1}{n!}\,x^{n}\Bigr)_{\mathbb{C}}\Bigr)B
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \bigl(c\,(b_n)_{\mathbb{C}}\bigr)B
&&(\because \text{Preparation, case}\ n\ \text{odd:}\ b_n = x^n/n!) \\
&= O + \bigl(c\,(b_n)_{\mathbb{C}}\bigr)B
&&(\because \blkref{zero_matrix_plus_matrix}) \\
&= 0_{\mathbb{C}}\,A + \bigl(c\,(b_n)_{\mathbb{C}}\bigr)B
&&(\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= (0)_{\mathbb{C}}\,A + \bigl(c\,(b_n)_{\mathbb{C}}\bigr)B
&&(\because \blkref{inclusion_rr_to_cc}\ \text{: shorthand}\ 0_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(0)) \\
&= (a_n)_{\mathbb{C}}\,A + \bigl(c\,(b_n)_{\mathbb{C}}\bigr)B
&&(\because \text{Preparation, case}\ n\ \text{odd:}\ a_n = 0)
\end{aligned}`,
      ),
      paragraph([
        "holds. Intermediate goal: the partial sums. We have ",
        math(String.raw`S_N = (\alpha_N)_{\mathbb{C}}\,A + \bigl(c\,(\beta_N)_{\mathbb{C}}\bigr)B`),
        ". For ",
        math(String.raw`p, q \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(S_N)_{pq}
&= \sum_{n=0}^{N}\Bigl(\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\,T_n\Bigr)_{pq}
&&(\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{n=0}^{N}\Bigl((a_n)_{\mathbb{C}}\,A + \bigl(c\,(b_n)_{\mathbb{C}}\bigr)B\Bigr)_{pq}
&&(\because \text{intermediate goal for each term}) \\
&= \sum_{n=0}^{N}\Bigl(\bigl((a_n)_{\mathbb{C}}\,A\bigr)_{pq} + \Bigl(\bigl(c\,(b_n)_{\mathbb{C}}\bigr)B\Bigr)_{pq}\Bigr)
&&(\because \blkref{def_matrix_sum}) \\
&= \sum_{n=0}^{N}\Bigl((a_n)_{\mathbb{C}}\,A_{pq} + \bigl(c\,(b_n)_{\mathbb{C}}\bigr)B_{pq}\Bigr)
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \sum_{n=0}^{N}(a_n)_{\mathbb{C}}\,A_{pq} + \sum_{n=0}^{N}\bigl(c\,(b_n)_{\mathbb{C}}\bigr)B_{pq}
&&(\because \blkref{finite_sum_of_complex_sums}) \\
&= \Bigl(\sum_{n=0}^{N}(a_n)_{\mathbb{C}}\Bigr)A_{pq} + \Bigl(c\sum_{n=0}^{N}(b_n)_{\mathbb{C}}\Bigr)B_{pq}
&&(\because \blkref{finite_sum_of_complex_numbers_times_complex_number}\ \text{and}\ c\ \text{being taken out of the finite sum by distributivity}) \\
&= \Bigl(\sum_{n=0}^{N}a_n\Bigr)_{\mathbb{C}}A_{pq} + \Bigl(c\Bigl(\sum_{n=0}^{N}b_n\Bigr)_{\mathbb{C}}\Bigr)B_{pq}
&&(\because \blkref{real_inclusion_preserves_finite_sum}\ \text{applied at 2 places simultaneously}) \\
&= \Bigl(\sum_{n=0}^{N}\frac{1}{2}\Bigl(\frac{x^n}{n!} + \frac{(-x)^n}{n!}\Bigr)\Bigr)_{\mathbb{C}}A_{pq}
 + \Bigl(c\Bigl(\sum_{n=0}^{N}\frac{1}{2}\Bigl(\frac{x^n}{n!} - \frac{(-x)^n}{n!}\Bigr)\Bigr)_{\mathbb{C}}\Bigr)B_{pq}
&&(\because a_n, b_n\ \text{: their definitions and the arithmetic operations of real numbers}) \\
&= \Bigl(\frac{1}{2}\sum_{n=0}^{N}\Bigl(\frac{x^n}{n!} + \frac{(-x)^n}{n!}\Bigr)\Bigr)_{\mathbb{C}}A_{pq}
 + \Bigl(c\Bigl(\frac{1}{2}\sum_{n=0}^{N}\Bigl(\frac{x^n}{n!} - \frac{(-x)^n}{n!}\Bigr)\Bigr)_{\mathbb{C}}\Bigr)B_{pq}
&&(\because \blkref{finite_sum_of_real_scalar_multiples}\ \text{applied at 2 places simultaneously}) \\
&= \Bigl(\frac{1}{2}\Bigl(\sum_{n=0}^{N}\frac{x^n}{n!} + \sum_{n=0}^{N}\frac{(-x)^n}{n!}\Bigr)\Bigr)_{\mathbb{C}}A_{pq}
 + \Bigl(c\Bigl(\frac{1}{2}\sum_{n=0}^{N}\Bigl(\frac{x^n}{n!} - \frac{(-x)^n}{n!}\Bigr)\Bigr)_{\mathbb{C}}\Bigr)B_{pq}
&&(\because \blkref{finite_sum_of_real_sums}) \\
&= \Bigl(\frac{1}{2}\Bigl(\sum_{n=0}^{N}\frac{x^n}{n!} + \sum_{n=0}^{N}\frac{(-x)^n}{n!}\Bigr)\Bigr)_{\mathbb{C}}A_{pq}
 + \Bigl(c\Bigl(\frac{1}{2}\Bigl(\sum_{n=0}^{N}\frac{x^n}{n!} - \sum_{n=0}^{N}\frac{(-x)^n}{n!}\Bigr)\Bigr)_{\mathbb{C}}\Bigr)B_{pq}
&&(\because \blkref{finite_sum_of_real_differences}) \\
&= (\alpha_N)_{\mathbb{C}}\,A_{pq} + \bigl(c\,(\beta_N)_{\mathbb{C}}\bigr)B_{pq}
&&(\because E_N, \alpha_N, \beta_N\ \text{: definition}) \\
&= \bigl((\alpha_N)_{\mathbb{C}}\,A\bigr)_{pq} + \Bigl(\bigl(c\,(\beta_N)_{\mathbb{C}}\bigr)B\Bigr)_{pq}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \Bigl((\alpha_N)_{\mathbb{C}}\,A + \bigl(c\,(\beta_N)_{\mathbb{C}}\bigr)B\Bigr)_{pq}
&&(\because \blkref{def_matrix_sum})
\end{aligned}`,
      ),
      paragraph([
        "holds, and since a matrix is determined by its entries, the intermediate goal holds. Intermediate goal: the difference. We have ",
        math(String.raw`S_N - L = (\alpha_N - \cosh x)_{\mathbb{C}}\,A + \bigl(c\,(\beta_N - \sinh x)_{\mathbb{C}}\bigr)B`),
        ". For ",
        math(String.raw`p, q \in \{1,\dots,d\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(S_N - L)_{pq}
&= (S_N)_{pq} - L_{pq}
&&(\because \blkref{def_matrix_difference}) \\
&= \Bigl((\alpha_N)_{\mathbb{C}}\,A_{pq} + \bigl(c\,(\beta_N)_{\mathbb{C}}\bigr)B_{pq}\Bigr) - L_{pq}
&&(\because \text{entrywise chain of the intermediate goal for the partial sums}) \\
&= \Bigl((\alpha_N)_{\mathbb{C}}\,A_{pq} + \bigl(c\,(\beta_N)_{\mathbb{C}}\bigr)B_{pq}\Bigr)
 - \Bigl((\cosh x)_{\mathbb{C}}\,A + \bigl(c\,(\sinh x)_{\mathbb{C}}\bigr)B\Bigr)_{pq}
&&(\because L\ \text{: definition}) \\
&= \Bigl((\alpha_N)_{\mathbb{C}}\,A_{pq} + \bigl(c\,(\beta_N)_{\mathbb{C}}\bigr)B_{pq}\Bigr)
 - \Bigl(\bigl((\cosh x)_{\mathbb{C}}\,A\bigr)_{pq} + \Bigl(\bigl(c\,(\sinh x)_{\mathbb{C}}\bigr)B\Bigr)_{pq}\Bigr)
&&(\because \blkref{def_matrix_sum}) \\
&= \Bigl((\alpha_N)_{\mathbb{C}}\,A_{pq} + \bigl(c\,(\beta_N)_{\mathbb{C}}\bigr)B_{pq}\Bigr)
 - \Bigl((\cosh x)_{\mathbb{C}}\,A_{pq} + \bigl(c\,(\sinh x)_{\mathbb{C}}\bigr)B_{pq}\Bigr)
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \bigl((\alpha_N)_{\mathbb{C}} - (\cosh x)_{\mathbb{C}}\bigr)A_{pq}
 + \Bigl(c\,\bigl((\beta_N)_{\mathbb{C}} - (\sinh x)_{\mathbb{C}}\bigr)\Bigr)B_{pq}
&&(\because \mathbb{C}\ \text{: arithmetic operations}) \\
&= (\alpha_N - \cosh x)_{\mathbb{C}}\,A_{pq} + \bigl(c\,(\beta_N - \sinh x)_{\mathbb{C}}\bigr)B_{pq}
&&(\because \blkref{real_inclusion_preserves_difference}\ \text{applied at 2 places simultaneously}) \\
&= \bigl((\alpha_N - \cosh x)_{\mathbb{C}}\,A\bigr)_{pq} + \Bigl(\bigl(c\,(\beta_N - \sinh x)_{\mathbb{C}}\bigr)B\Bigr)_{pq}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \Bigl((\alpha_N - \cosh x)_{\mathbb{C}}\,A + \bigl(c\,(\beta_N - \sinh x)_{\mathbb{C}}\bigr)B\Bigr)_{pq}
&&(\because \blkref{def_matrix_sum})
\end{aligned}`,
      ),
      paragraph([
        "holds, and since a matrix is determined by its entries, the intermediate goal holds. Intermediate goal: the real estimates. Put ",
        math(String.raw`u_N := \bigl|E_N(x) - \exp(x)\bigr| \in \mathbb{R}_{\geq 0}`),
        " and ",
        math(String.raw`v_N := \bigl|E_N(-x) - \exp(-x)\bigr| \in \mathbb{R}_{\geq 0}`),
        " (the absolute value of ",
        math(String.raw`\mathbb{R}`),
        "; ",
        math(String.raw`\exp`),
        " is the real ",
        math(String.raw`\exp`),
        " (",
        ref("def_scalar_exp"),
        ")).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl|\alpha_N - \cosh x\bigr|
&= \Bigl|\frac{E_N(x) + E_N(-x)}{2} - \cosh x\Bigr|
&&(\because \alpha_N\ \text{: definition}) \\
&= \Bigl|\frac{E_N(x) + E_N(-x)}{2} - \frac{\exp(x) + \exp(-x)}{2}\Bigr|
&&(\because \blkref{def_cosh_sinh}) \\
&= \Bigl|\frac{\bigl(E_N(x) - \exp(x)\bigr) + \bigl(E_N(-x) - \exp(-x)\bigr)}{2}\Bigr|
&&(\because \text{arithmetic operations of real numbers}) \\
&= \frac{\bigl|\bigl(E_N(x) - \exp(x)\bigr) + \bigl(E_N(-x) - \exp(-x)\bigr)\bigr|}{2}
&&(\because \text{the absolute value of real numbers commutes with division by a positive number. }\blkref{real_zero_less_than_two},\ \blkref{real_abs_of_product}) \\
&\leq \frac{u_N + v_N}{2}
&&(\because \blkref{real_abs_triangle_inequality}\ \text{and}\ |{-y}| = |y|),
\\[4pt]
\bigl|\beta_N - \sinh x\bigr|
&= \Bigl|\frac{E_N(x) - E_N(-x)}{2} - \sinh x\Bigr|
&&(\because \beta_N\ \text{: definition}) \\
&= \Bigl|\frac{E_N(x) - E_N(-x)}{2} - \frac{\exp(x) - \exp(-x)}{2}\Bigr|
&&(\because \blkref{def_cosh_sinh}) \\
&= \Bigl|\frac{\bigl(E_N(x) - \exp(x)\bigr) - \bigl(E_N(-x) - \exp(-x)\bigr)}{2}\Bigr|
&&(\because \text{arithmetic operations of real numbers}) \\
&= \frac{\bigl|\bigl(E_N(x) - \exp(x)\bigr) - \bigl(E_N(-x) - \exp(-x)\bigr)\bigr|}{2}
&&(\because \text{the absolute value of real numbers commutes with division by a positive number. }\blkref{real_zero_less_than_two},\ \blkref{real_abs_of_product}) \\
&\leq \frac{u_N + v_N}{2}
&&(\because \blkref{real_abs_triangle_inequality}\ \text{and}\ |{-y}| = |y|)
\end{aligned}`,
      ),
      paragraph([
        "hold. Intermediate goal: the norm estimate. Put ",
        math(String.raw`\kappa := \|A\| + |c|\,\|B\| \in \mathbb{R}_{\geq 0}`),
        " (",
        ref("def_matrix_norm"),
        ", ",
        ref("def_complex_absolute_value"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|S_N - L\|
&= \Bigl\|(\alpha_N - \cosh x)_{\mathbb{C}}\,A + \bigl(c\,(\beta_N - \sinh x)_{\mathbb{C}}\bigr)B\Bigr\|
&&(\because \text{intermediate goal for the difference}) \\
&\leq \bigl\|(\alpha_N - \cosh x)_{\mathbb{C}}\,A\bigr\| + \Bigl\|\bigl(c\,(\beta_N - \sinh x)_{\mathbb{C}}\bigr)B\Bigr\|
&&(\because \blkref{matrix_norm_triangle_inequality}\ (3)) \\
&= \bigl|(\alpha_N - \cosh x)_{\mathbb{C}}\bigr|\,\|A\| + \bigl|c\,(\beta_N - \sinh x)_{\mathbb{C}}\bigr|\,\|B\|
&&(\because \blkref{matrix_norm_triangle_inequality}\ (2)\ \text{applied to 2 terms simultaneously}) \\
&= \bigl|(\alpha_N - \cosh x)_{\mathbb{C}}\bigr|\,\|A\| + \Bigl(|c|\,\bigl|(\beta_N - \sinh x)_{\mathbb{C}}\bigr|\Bigr)\|B\|
&&(\because \blkref{abs_basic_properties}\ (3)) \\
&= \bigl|\alpha_N - \cosh x\bigr|\,\|A\| + \Bigl(|c|\,\bigl|\beta_N - \sinh x\bigr|\Bigr)\|B\|
&&(\because \blkref{abs_basic_properties}\ (5)\ \text{applied at 2 places simultaneously}) \\
&\leq \frac{u_N + v_N}{2}\,\|A\| + \Bigl(|c|\,\frac{u_N + v_N}{2}\Bigr)\|B\|
&&(\because \text{intermediate goal for the real estimates, and}\ \|A\| \geq 0,\ |c| \geq 0,\ \|B\| \geq 0) \\
&= \frac{u_N + v_N}{2}\bigl(\|A\| + |c|\,\|B\|\bigr)
&&(\because \text{arithmetic operations of real numbers}) \\
&= \frac{u_N + v_N}{2}\,\kappa
&&(\because \kappa\ \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "holds. Applying ",
        ref("scalar_exp_is_limit_of_partial_sums"),
        " with ",
        math(String.raw`K = \mathbb{R}`),
        " to ",
        math(String.raw`x`),
        " and ",
        math(String.raw`-x`),
        " gives ",
        math(String.raw`u_N \to 0`),
        " and ",
        math(String.raw`v_N \to 0`),
        " in the sense of convergence of sequences in ",
        math(String.raw`K`),
        " of ",
        ref("def_matrix_norm"),
        " (escape to ",
        math(String.raw`\mathbb{R}`),
        ": limit). For ",
        math(String.raw`\varepsilon \in \mathbb{R}_{>0}`),
        ", we have ",
        math(String.raw`\varepsilon/(\kappa+1) > 0`), " (", ref("real_zero_less_than_one"), ", ", ref("real_inverse_of_positive_is_positive"), ", ", ref("real_product_of_positives_is_positive"), "); take ",
        math(String.raw`N_1, N_2 \in \mathbb{Z}_{\geq 0}`),
        " such that ",
        math(String.raw`u_N < \varepsilon/(\kappa+1)`),
        " for ",
        math(String.raw`N \geq N_1`),
        " and ",
        math(String.raw`v_N < \varepsilon/(\kappa+1)`),
        " for ",
        math(String.raw`N \geq N_2`),
        "; then for ",
        math(String.raw`N \geq \max(N_1, N_2)`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\|S_N - L\|
&\leq \frac{u_N + v_N}{2}\,\kappa
&&(\because \text{intermediate goal for the norm estimate}) \\
&\leq \frac{\varepsilon}{\kappa+1}\,\kappa
&&(\because \tfrac{u_N + v_N}{2} < \tfrac{\varepsilon}{\kappa+1}\ \text{and}\ \kappa \geq 0) \\
&< \varepsilon
&&(\because \kappa < \kappa + 1\ \text{and}\ \varepsilon > 0)
\end{aligned}`,
      ),
      paragraph([
        "holds. Hence ",
        math(String.raw`\|S_N - L\| \to 0`),
        ", that is, ",
        math(String.raw`S_N \to L`),
        " in the sense of ",
        ref("def_matrix_norm"),
        "; the series converges, and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\,T_n
&= \lim_{N\to\infty} S_N
&&(\because \blkref{def_matrix_norm}\ \text{: sum of a series; the limit is unique by}\ \blkref{matrix_norm_triangle_inequality}\ (4)\ \text{}) \\
&= L
&&(\because S_N \to L) \\
&= (\cosh x)_{\mathbb{C}}\,A + \bigl(c\,(\sinh x)_{\mathbb{C}}\bigr)B
&&(\because L\ \text{: definition})
\end{aligned}`,
      ),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算。sagemath/check/exponential_series_of_even_odd_power_terms/）: extract_taylor_coefficient_of_check_Z_Y の証明が、級数を偶数項と奇数項の二つの級数に分けて n に依らない因子を和の外へ出し、証明の無い sinh_cosh_taylor_series を代入していた（無限和の並べ替えと分割の根拠が無かった）ので、その四つの式に共通の計算を部分和の等式と極限で示すこの主張として切り出した。偶奇の場合分けは a_n・b_n の (x^n ± (-x)^n)/(2·n!) にまとめ、極限は bridge の two_by_two_transfer_identity の証明と同じく E_N(±x) と三角不等式で取る。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 準備（冪の像）(x_C)^n = (x^n)_C の帰納法は real_inclusion_preserves_power と向きが逆なだけの同じ内容だったので外し、中間目標「各項」の 2 か所でその主張を右辺から左辺へ引くようにした。主張の冪の約束を def_power_of_real_number・def_power_of_complex_number の参照にした（式は scalar_exp_is_limit_of_partial_sums の約束と同じ）。値と主張は不変。",
        "2026-11-10（Lean の通しの証明のゴールラインの確認）: 準備（実数の差の像）の 6 行の鎖を主張 real_inclusion_preserves_difference として切り出し、中間目標「差」の 1 か所でその主張を引くようにした。鎖の中身・値と主張は不変。",
      ],
    },
  },
  {
    id: "evensectorT_004_claim_extract_taylor",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 6 },
    title: { tex: String.raw`\check{Z}, \check{Y} \text{: extraction of Taylor coefficients}` },
    labels: ["extract_taylor_coefficient_of_check_Z_Y"],
    lean: ["Ising2D.extract_taylor_H1Plus_checkZ", "Ising2D.extract_taylor_H1Plus_checkY", "Ising2D.extract_taylor_H2_checkZ", "Ising2D.extract_taylor_H2_checkY"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`\mu \in \check{\mathcal{M}}`), " (", ref("def_check_index_set"), ")",
        ", let ",
        math(String.raw`R = \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (",
        ref("def_invertible_elements_of_R"),
        " with ",
        math(String.raw`M`),
        " taken to be ",
        math(String.raw`M_{\mathrm{col}}`),
        "), let ",
        math(String.raw`\tilde\theta := \tilde\theta_\mu \in \mathbb{R}`),
        " (",
        ref("def_theta_tilde"),
        ") with its image ",
        math(String.raw`(\tilde\theta)_{\mathbb{C}}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        ", and let ",
        math(String.raw`-i = (-1_{\mathbb{C}})\,i`),
        " (",
        ref("multiply_by_minus_one"),
        "). The symbols ",
        math(String.raw`H_1^{(+)}, H_2, \check{Z}_\mu, \check{Y}_\mu \in R`),
        ", ",
        math(String.raw`K_1, K_2^* \in \mathbb{R}`),
        " and their images ",
        math(String.raw`(K_1)_{\mathbb{C}}, (K_2^*)_{\mathbb{C}}`),
        ", and ",
        math(String.raw`i, \tfrac{i}{2} \in \mathbb{C}`),
        " are those of ",
        ref("cosh_sinh_coefficient_conversion_for_check"),
        ". Powers follow the convention ",
        math(String.raw`x^{0} := 1_{\mathbb{C}}`),
        ", ",
        math(String.raw`x^{m+1} := x^{m}x`),
        " of ",
        ref("def_power_of_complex_number"),
        ", and the ",
        math(String.raw`n`),
        "-fold nested commutator notation ",
        math(String.raw`\underbrace{[X,\dots,[X, W]\dots]}_{n} := \mathrm{ad}^{n}_X(W)`),
        " (",
        ref("def_ad_X_matrix"),
        ") is used. Here ",
        math(String.raw`2K_2^* \in \mathbb{R}`),
        " is the product of real numbers, ",
        math(String.raw`(1/n!)_{\mathbb{C}}`),
        " is the image of ",
        math(String.raw`1/n! \in \mathbb{R}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`\cosh, \sinh`),
        " are those of ",
        ref("def_cosh_sinh"),
        ", the product of a coefficient and a matrix is the scalar multiple (",
        ref("def_matrix_scalar_multiple"),
        "), and sums of series are those of ",
        ref("def_matrix_norm"),
        ". Then the following 4 series converge in ",
        math(String.raw`R`),
        ", and they are equal to the following, respectively (escape to ",
        math(String.raw`\mathbb{R}`),
        ": the values of the real ",
        math(String.raw`\exp`),
        " and the limit of the partial sums).",
      ]),
      paragraph(["(h1.z)"]),
      displayMath(
        String.raw`\sum_{n=0}^{\infty} \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}
\underbrace{\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr),\dots,\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr),\check{Z}_\mu\right]\dots\right]}_{n}
= (\cosh K_1)_{\mathbb{C}}\,\check{Z}_\mu
 + \Bigl(\bigl(i\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\check{Y}_\mu`,
      ),
      paragraph(["(h1.y)"]),
      displayMath(
        String.raw`\sum_{n=0}^{\infty} \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}
\underbrace{\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr),\dots,\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr),\check{Y}_\mu\right]\dots\right]}_{n}
= \Bigl(\bigl((-i)\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\check{Z}_\mu
 + (\cosh K_1)_{\mathbb{C}}\,\check{Y}_\mu`,
      ),
      paragraph(["(h2.z)"]),
      displayMath(
        String.raw`\sum_{n=0}^{\infty} \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}
\underbrace{\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\dots,\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\check{Z}_\mu\right]\dots\right]}_{n}
= (\cosh 2K_2^*)_{\mathbb{C}}\,\check{Z}_\mu + \bigl((-i)(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\check{Y}_\mu`,
      ),
      paragraph(["(h2.y)"]),
      displayMath(
        String.raw`\sum_{n=0}^{\infty} \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}
\underbrace{\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\dots,\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\check{Y}_\mu\right]\dots\right]}_{n}
= \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\check{Z}_\mu + (\cosh 2K_2^*)_{\mathbb{C}}\,\check{Y}_\mu`,
      ),
    ],
    proof: [
      paragraph([
        "Put ",
        math(String.raw`G_1 := \tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr)`),
        ", ",
        math(String.raw`G_2 := i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr)`),
        ", ",
        math(String.raw`e_{\mp} := \exp\bigl(\mp i(\tilde\theta)_{\mathbb{C}}\bigr) \in \mathbb{C}`),
        " (the exp of complex numbers of ",
        ref("def_scalar_exp"),
        "), ",
        math(String.raw`d := 2^{M_{\mathrm{col}}}`),
        ", and write the ",
        math(String.raw`n`),
        "-fold nested commutator as ",
        math(String.raw`\mathrm{ad}^{n}_{G}(W)`),
        " (",
        ref("def_ad_X_matrix"),
        "). Preparation: the image of ",
        math(String.raw`2K_2^*`),
        " is",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2\,(K_2^*)_{\mathbb{C}}
&= (2_{\mathbb{R}})_{\mathbb{C}}\,(K_2^*)_{\mathbb{C}}
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_check}\ \text{: in its formulas}\ 2\ \text{denotes}\ 2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}}\ \text{(}\blkref{inclusion_rr_to_cc}\text{)}) \\
&= (2K_2^*)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product})
\end{aligned}`,
      ),
      paragraph([
        "(h1.z): when ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " is even,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_1}(\check{Z}_\mu)
&= (K_1)_{\mathbb{C}}^{\,n}\,\check{Z}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_check}\ \text{(h1.z), the even case})
\end{aligned}`,
      ),
      paragraph(["and in the odd case,"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_1}(\check{Z}_\mu)
&= \bigl(i\,(K_1)_{\mathbb{C}}^{\,n}\,e_{-}\bigr)\check{Y}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_check}\ \text{(h1.z), the odd case}) \\
&= \bigl(i\,\bigl((K_1)_{\mathbb{C}}^{\,n}\,e_{-}\bigr)\bigr)\check{Y}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= \bigl(i\,\bigl(e_{-}\,(K_1)_{\mathbb{C}}^{\,n}\bigr)\bigr)\check{Y}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication}) \\
&= \bigl((i\,e_{-})\,(K_1)_{\mathbb{C}}^{\,n}\bigr)\check{Y}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})
\end{aligned}`,
      ),
      paragraph([
        "hold. Therefore ",
        math(String.raw`T_n := \mathrm{ad}^{n}_{G_1}(\check{Z}_\mu)`),
        " satisfies the assumption of ",
        ref("exponential_series_of_even_odd_power_terms"),
        " with ",
        math(String.raw`d`),
        ", ",
        math(String.raw`x = K_1`),
        ", ",
        math(String.raw`A = \check{Z}_\mu`),
        ", ",
        math(String.raw`B = \check{Y}_\mu`),
        ", and ",
        math(String.raw`c = i\,e_{-}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_1}(\check{Z}_\mu)
&= (\cosh K_1)_{\mathbb{C}}\,\check{Z}_\mu + \bigl((i\,e_{-})(\sinh K_1)_{\mathbb{C}}\bigr)\check{Y}_\mu
&&(\because \blkref{exponential_series_of_even_odd_power_terms})
\end{aligned}`,
      ),
      paragraph([
        "holds. (h1.y): in the even case,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_1}(\check{Y}_\mu)
&= (K_1)_{\mathbb{C}}^{\,n}\,\check{Y}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_check}\ \text{(h1.y), the even case})
\end{aligned}`,
      ),
      paragraph(["and in the odd case,"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_1}(\check{Y}_\mu)
&= \bigl((-i)\,(K_1)_{\mathbb{C}}^{\,n}\,e_{+}\bigr)\check{Z}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_check}\ \text{(h1.y), the odd case}) \\
&= \bigl((-i)\,\bigl((K_1)_{\mathbb{C}}^{\,n}\,e_{+}\bigr)\bigr)\check{Z}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication}) \\
&= \bigl((-i)\,\bigl(e_{+}\,(K_1)_{\mathbb{C}}^{\,n}\bigr)\bigr)\check{Z}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication}) \\
&= \bigl(((-i)\,e_{+})\,(K_1)_{\mathbb{C}}^{\,n}\bigr)\check{Z}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: associativity of multiplication})
\end{aligned}`,
      ),
      paragraph([
        "hold, so applying ",
        ref("exponential_series_of_even_odd_power_terms"),
        " with ",
        math(String.raw`d`),
        ", ",
        math(String.raw`x = K_1`),
        ", ",
        math(String.raw`A = \check{Y}_\mu`),
        ", ",
        math(String.raw`B = \check{Z}_\mu`),
        ", and ",
        math(String.raw`c = (-i)\,e_{+}`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_1}(\check{Y}_\mu)
&= (\cosh K_1)_{\mathbb{C}}\,\check{Y}_\mu + \bigl(((-i)\,e_{+})(\sinh K_1)_{\mathbb{C}}\bigr)\check{Z}_\mu
&&(\because \blkref{exponential_series_of_even_odd_power_terms}) \\
&= \bigl(((-i)\,e_{+})(\sinh K_1)_{\mathbb{C}}\bigr)\check{Z}_\mu + (\cosh K_1)_{\mathbb{C}}\,\check{Y}_\mu
&&(\because \blkref{matrix_sum_is_commutative})
\end{aligned}`,
      ),
      paragraph([
        "holds. (h2.z): in the even case,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_2}(\check{Z}_\mu)
&= \bigl(2\,(K_2^*)_{\mathbb{C}}\bigr)^{n}\,\check{Z}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_check}\ \text{(h2.z), the even case}) \\
&= \bigl((2K_2^*)_{\mathbb{C}}\bigr)^{n}\,\check{Z}_\mu
&&(\because \text{Preparation:}\ 2\,(K_2^*)_{\mathbb{C}} = (2K_2^*)_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph(["and in the odd case,"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_2}(\check{Z}_\mu)
&= \Bigl((-i)\bigl(2\,(K_2^*)_{\mathbb{C}}\bigr)^{n}\Bigr)\check{Y}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_check}\ \text{(h2.z), the odd case}) \\
&= \Bigl((-i)\bigl((2K_2^*)_{\mathbb{C}}\bigr)^{n}\Bigr)\check{Y}_\mu
&&(\because \text{Preparation:}\ 2\,(K_2^*)_{\mathbb{C}} = (2K_2^*)_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph([
        "hold, so applying ",
        ref("exponential_series_of_even_odd_power_terms"),
        " with ",
        math(String.raw`d`),
        ", ",
        math(String.raw`x = 2K_2^*`),
        ", ",
        math(String.raw`A = \check{Z}_\mu`),
        ", ",
        math(String.raw`B = \check{Y}_\mu`),
        ", and ",
        math(String.raw`c = -i`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_2}(\check{Z}_\mu)
&= (\cosh 2K_2^*)_{\mathbb{C}}\,\check{Z}_\mu + \bigl((-i)(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\check{Y}_\mu
&&(\because \blkref{exponential_series_of_even_odd_power_terms})
\end{aligned}`,
      ),
      paragraph([
        "holds. (h2.y): in the even case,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_2}(\check{Y}_\mu)
&= \bigl(2\,(K_2^*)_{\mathbb{C}}\bigr)^{n}\,\check{Y}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_check}\ \text{(h2.y), the even case}) \\
&= \bigl((2K_2^*)_{\mathbb{C}}\bigr)^{n}\,\check{Y}_\mu
&&(\because \text{Preparation:}\ 2\,(K_2^*)_{\mathbb{C}} = (2K_2^*)_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph(["and in the odd case,"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_2}(\check{Y}_\mu)
&= \Bigl(i\bigl(2\,(K_2^*)_{\mathbb{C}}\bigr)^{n}\Bigr)\check{Z}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_check}\ \text{(h2.y), the odd case}) \\
&= \Bigl(i\bigl((2K_2^*)_{\mathbb{C}}\bigr)^{n}\Bigr)\check{Z}_\mu
&&(\because \text{Preparation:}\ 2\,(K_2^*)_{\mathbb{C}} = (2K_2^*)_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph([
        "hold, so applying ",
        ref("exponential_series_of_even_odd_power_terms"),
        " with ",
        math(String.raw`d`),
        ", ",
        math(String.raw`x = 2K_2^*`),
        ", ",
        math(String.raw`A = \check{Y}_\mu`),
        ", ",
        math(String.raw`B = \check{Z}_\mu`),
        ", and ",
        math(String.raw`c = i`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_2}(\check{Y}_\mu)
&= (\cosh 2K_2^*)_{\mathbb{C}}\,\check{Y}_\mu + \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\check{Z}_\mu
&&(\because \blkref{exponential_series_of_even_odd_power_terms}) \\
&= \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\check{Z}_\mu + (\cosh 2K_2^*)_{\mathbb{C}}\,\check{Y}_\mu
&&(\because \blkref{matrix_sum_is_commutative})
\end{aligned}`,
      ),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "008 章の extract_taylor_coefficient_of_Z_Y と同一形。sinh/cosh のテイラー展開は 008 章の TV1_hatZ_hatY_004_claim_sinh_cosh_taylor がラベルを持たないため、ここでは式を再掲して使った。",
        "級数を 40 次で打ち切った数値検証を M=2,3,4,5・μ=1..M・5 組の (K1,K2) で実施し、残差 1e-13 以下（sagemath/check/047_claim_even_sector_T_action/check_02_taylor_sums.sage）。",
        "4 式の係数変換の適用を各式鎖の直前から実在ラベルで参照し、(h1.y)・(h2.y) の終端の項の交換へ行列加法の可換則を明記した（2026-08-15）。",
        "2026-09-26: sinh, cosh のテイラー展開の適用を sinh_cosh_taylor_series のラベル参照で引くようにした。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-11-02（全証明の SageMath 検算。sagemath/check/extract_taylor_coefficient_of_check_Z_Y/）: 主張を cosh_sinh_coefficient_conversion_for_check の新しい表記（生成子 (i/2)((K_1)_C H_1^{(+)})・i((K_2^*)_C H_2)、K_1・K_2^*・θ̃・1/n!・cosh・sinh の値を inclusion_rr_to_cc の像で、係数を一つの複素数にまとめたスカラー倍）にそろえた（主張の中身は不変）。証明は、級数を偶数項と奇数項の二つの級数に分けて n に依らない因子を和の外へ出し、証明の無い sinh_cosh_taylor_series を代入していた（無限和の分割と並べ替えの根拠が無かった）ので、部分和と極限で示す新しい主張 exponential_series_of_even_odd_power_terms を引く形にし、係数変換の結果をその仮定の形へ並べ替える行と 2(K_2^*)_C = (2K_2^*)_C を足した。収束の根拠も matrix_exp_conjugation (1) からこの新しい主張へ移した。",
      ],
    },
  },
  {
    id: "evensectorT_definition_pair_of_matrices_times_column_of_numbers",
    kind: "definition",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 7 },
    title: { tex: String.raw`\text{Product of a pair of matrices and a column of numbers}` },
    labels: ["def_pair_of_matrices_times_column_of_numbers"],
    lean: ["Ising2D.rowMulCol"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`d\in\mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A, B\in\mathrm{Mat}(d,\mathbb{C})`),
        ", and ",
        math(String.raw`a, b\in\mathbb{C}`),
        ", we define the product of the pair of matrices ",
        math(String.raw`\begin{pmatrix}A, & B\end{pmatrix}`),
        " and the column of numbers ",
        math(String.raw`\begin{pmatrix}a \\ b\end{pmatrix}`),
        " by",
      ]),
      displayMath(String.raw`\begin{pmatrix}A, & B\end{pmatrix}\begin{pmatrix}a \\ b\end{pmatrix} := aA + bB\ \in\ \mathrm{Mat}(d,\mathbb{C})`),
      paragraph([
        "(",
        math(String.raw`aA`),
        " and ",
        math(String.raw`bB`),
        " are scalar multiples as in ",
        ref("def_matrix_scalar_multiple"),
        ", and the sum is as in ",
        ref("def_matrix_sum"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算）: T_actions_on_check_Z_Y の主張の中で定めていた積を、1 ブロック 1 定義に従って切り出した。",
      ],
    },
  },
  {
    id: "evensectorT_005_claim_T_actions",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 7 },
    title: { tex: String.raw`T_{\left(V_1^{(+)}\right)^{1/2}}, T_{V_2} \text{: action on } \check{Z}, \check{Y} \text{}` },
    labels: ["T_actions_on_check_Z_Y"],
    lean: ["Ising2D.TConj_V1plusHalf_checkZ", "Ising2D.TConj_V1plusHalf_checkY", "Ising2D.TConj_V2_checkZ", "Ising2D.TConj_V2_checkY"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ", and in ",
        ref("def_invertible_elements_of_R"),
        " take ",
        math(String.raw`M`),
        " to be ",
        math(String.raw`M_{\mathrm{col}}`),
        "; we use the resulting ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ". Let ",
        math(String.raw`\mu \in \check{\mathcal{M}}`), " (", ref("def_check_index_set"), ")",
        ", ",
        math(String.raw`\tilde\theta := \tilde\theta_\mu`),
        ", ",
        math(String.raw`\check{Z}_\mu, \check{Y}_\mu \in R`),
        " (",
        ref("def_half_integer_checkZ"),
        ", ",
        ref("def_half_integer_checkY"),
        "), ",
        math(String.raw`K_1, K_2^*`),
        ", ",
        math(String.raw`2K_2^*`),
        " and their images, ",
        math(String.raw`(\tilde\theta)_{\mathbb{C}}`),
        ", and ",
        math(String.raw`\cosh, \sinh`),
        " be those of ",
        ref("extract_taylor_coefficient_of_check_Z_Y"),
        ". The conjugations by ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}\in R^\times`),
        " (",
        ref("def_V1_plus_square_root"),
        ", ",
        ref("V1_plus_half_invertible"),
        ") and by ",
        math(String.raw`V_2\in R^\times`),
        " (",
        ref("V2_invertible"),
        "), ",
        math(String.raw`T_{\left(V_1^{(+)}\right)^{1/2}}, T_{V_2}: R\to R`),
        ", are as in ",
        ref("def_T_g"),
        ", and the product of a pair of matrices and a column of numbers is as in ",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{\left(V_1^{(+)}\right)^{1/2}}(\check{Z}_\mu)
&= (\cosh K_1)_{\mathbb{C}}\,\check{Z}_\mu + \Bigl(\bigl(i\,\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\check{Y}_\mu
= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\begin{pmatrix}(\cosh K_1)_{\mathbb{C}} \\ \bigl(i\,\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\end{pmatrix} \\
T_{\left(V_1^{(+)}\right)^{1/2}}(\check{Y}_\mu)
&= \Bigl(\bigl((-i)\,\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\check{Z}_\mu + (\cosh K_1)_{\mathbb{C}}\,\check{Y}_\mu
= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\begin{pmatrix}\bigl((-i)\,\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\ (\cosh K_1)_{\mathbb{C}}\end{pmatrix} \\
T_{V_2}(\check{Z}_\mu)
&= (\cosh 2K_2^*)_{\mathbb{C}}\,\check{Z}_\mu + \bigl((-i)(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\check{Y}_\mu
= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\begin{pmatrix}(\cosh 2K_2^*)_{\mathbb{C}} \\ (-i)(\sinh 2K_2^*)_{\mathbb{C}}\end{pmatrix} \\
T_{V_2}(\check{Y}_\mu)
&= \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\check{Z}_\mu + (\cosh 2K_2^*)_{\mathbb{C}}\,\check{Y}_\mu
= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\begin{pmatrix}i\,(\sinh 2K_2^*)_{\mathbb{C}} \\ (\cosh 2K_2^*)_{\mathbb{C}}\end{pmatrix}
\end{aligned}`,
      ),
      paragraph(["hold."]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`S := \left(V_1^{(+)}\right)^{1/2}`),
        ", ",
        math(String.raw`G_1 := \tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(+)}\bigr)`),
        " and ",
        math(String.raw`G_2 := i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr)`),
        ", and write the ",
        math(String.raw`n`),
        "-fold nested commutator as ",
        math(String.raw`\mathrm{ad}^{n}_{G}(W)`),
        " (",
        ref("def_ad_X_matrix"),
        "), and set ",
        math(String.raw`X := \bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\bigr)H_1^{(+)}\in R`),
        " (the ",
        math(String.raw`K_1`),
        " by which ",
        ref("def_V1_plus_square_root"),
        " multiplies, writing ",
        math(String.raw`\mathbb{R}_{>0}\subset\mathbb{C}`),
        ", is the image ",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        "). Let ",
        math(String.raw`a\in\mathbb{R}_{>0}`),
        " be that of ",
        ref("def_second_transfer_matrix_prefactor_abbreviation"),
        ", ",
        math(String.raw`a^{-1}\in\mathbb{R}`),
        " its reciprocal, and ",
        math(String.raw`Y\in R`),
        " that of ",
        ref("def_exponent_of_second_transfer_matrix"),
        " (the ",
        math(String.raw`K_2^*`),
        " and the coefficient ",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2}`),
        " by which ",
        ref("V2_exponential_representation"),
        " multiplies, writing ",
        math(String.raw`\mathbb{R}_{>0}\subset\mathbb{C}`),
        ", are ",
        math(String.raw`(K_2^*)_{\mathbb{C}}`),
        " and ",
        math(String.raw`a_{\mathbb{C}}`),
        ", respectively). The coefficients ",
        math(String.raw`1/n!\in\mathbb{R}`),
        " of the series are multiplied as scalar multiples of ",
        ref("def_matrix_scalar_multiple"),
        ", so we write their images under ",
        ref("inclusion_rr_to_cc"),
        " as ",
        math(String.raw`(1/n!)_{\mathbb{C}}`),
        ". Preparation: the exponents satisfy",
      ]),
      displayMath(
        String.raw`\begin{aligned}
X
&= \bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\bigr)H_1^{(+)}
&&(\because\ X\ \text{as set})\\
&= \tfrac{i}{2}\bigl((K_1)_{\mathbb{C}}H_1^{(+)}\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a\to\tfrac{i}{2},\ b\to(K_1)_{\mathbb{C}},\ A\to H_1^{(+)})\bigr)\\
&= G_1
&&(\because\ G_1\ \text{as set}),\\[2mm]
Y
&= \bigl(i(K_2^*)_{\mathbb{C}}\bigr)H_2
&&\bigl(\because\ \blkref{def_exponent_of_second_transfer_matrix}\ \text{: its}\ Y\bigr)\\
&= i\bigl((K_2^*)_{\mathbb{C}}H_2\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a\to i,\ b\to(K_2^*)_{\mathbb{C}},\ A\to H_2)\bigr)\\
&= G_2
&&(\because\ G_2\ \text{as set})
\end{aligned}`,
      ),
      paragraph([
        "Then ",
        math(String.raw`T_S(\check{Z}_\mu)`),
        " and ",
        math(String.raw`T_S(\check{Y}_\mu)`),
        " are",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{S}(\check{Z}_\mu)
&= (S\check{Z}_\mu)S^{-1}
&&\bigl(\because\ \blkref{def_T_g}\ (M\to M_{\mathrm{col}},\ g\to S,\ h\to \check{Z}_\mu)\bigr)\\
&= \Bigl(\exp\!\left(\tfrac{i}{2}K_1H_1^{(+)}\right)\check{Z}_\mu\Bigr)\Bigl(\exp\!\left(\tfrac{i}{2}K_1H_1^{(+)}\right)\Bigr)^{-1}
&&\bigl(\because\ \blkref{def_V1_plus_square_root}\ \text{ applied at 2 places simultaneously}\bigr)\\
&= \bigl(\exp(X)\check{Z}_\mu\bigr)\bigl(\exp(X)\bigr)^{-1}
&&\bigl(\because\ X\ \text{as set}\ (K_1\ \text{is, via}\ \blkref{inclusion_rr_to_cc}\ \text{,}\ (K_1)_{\mathbb{C}})\bigr)\\
&= \bigl(\exp(X)\check{Z}_\mu\bigr)\exp(-X)
&&\bigl(\because\ \blkref{matrix_exp_conjugation}\ \text{(3)}\ (n\to 2^{M_{\mathrm{col}}},\ X\to X)\bigr)\\
&= \bigl(\exp(G_1)\check{Z}_\mu\bigr)\exp(-G_1)
&&(\because\ \text{Preparation:}\ X = G_1)\\
&= \sum_{n=0}^{\infty}\frac{1}{n!}\,\mathrm{ad}^{n}_{G_1}(\check{Z}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ (\text{taking}\ d,\ X,\ Y\ \text{of that claim to be}\ 2^{M_{\mathrm{col}}},\ G_1,\ \check{Z}_\mu\ \text{, respectively})\bigr)\\
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_1}(\check{Z}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ \text{cites}\ \blkref{matrix_exp_conjugation}\ \text{, whose inclusion of the real coefficients is}\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= (\cosh K_1)_{\mathbb{C}}\,\check{Z}_\mu + \Bigl(\bigl(i\,\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{extract_taylor_coefficient_of_check_Z_Y}\ \text{(h1.z)}\bigr)\\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\begin{pmatrix}(\cosh K_1)_{\mathbb{C}} \\ \bigl(i\,\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\end{pmatrix}
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
T_{S}(\check{Y}_\mu)
&= (S\check{Y}_\mu)S^{-1}
&&\bigl(\because\ \blkref{def_T_g}\ (M\to M_{\mathrm{col}},\ g\to S,\ h\to \check{Y}_\mu)\bigr)\\
&= \Bigl(\exp\!\left(\tfrac{i}{2}K_1H_1^{(+)}\right)\check{Y}_\mu\Bigr)\Bigl(\exp\!\left(\tfrac{i}{2}K_1H_1^{(+)}\right)\Bigr)^{-1}
&&\bigl(\because\ \blkref{def_V1_plus_square_root}\ \text{ applied at 2 places simultaneously}\bigr)\\
&= \bigl(\exp(X)\check{Y}_\mu\bigr)\bigl(\exp(X)\bigr)^{-1}
&&\bigl(\because\ X\ \text{as set}\ (K_1\ \text{is, via}\ \blkref{inclusion_rr_to_cc}\ \text{,}\ (K_1)_{\mathbb{C}})\bigr)\\
&= \bigl(\exp(X)\check{Y}_\mu\bigr)\exp(-X)
&&\bigl(\because\ \blkref{matrix_exp_conjugation}\ \text{(3)}\ (n\to 2^{M_{\mathrm{col}}},\ X\to X)\bigr)\\
&= \bigl(\exp(G_1)\check{Y}_\mu\bigr)\exp(-G_1)
&&(\because\ \text{Preparation:}\ X = G_1)\\
&= \sum_{n=0}^{\infty}\frac{1}{n!}\,\mathrm{ad}^{n}_{G_1}(\check{Y}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ (\text{taking}\ d,\ X,\ Y\ \text{of that claim to be}\ 2^{M_{\mathrm{col}}},\ G_1,\ \check{Y}_\mu\ \text{, respectively})\bigr)\\
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_1}(\check{Y}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ \text{cites}\ \blkref{matrix_exp_conjugation}\ \text{, whose inclusion of the real coefficients is}\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= \Bigl(\bigl((-i)\,\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\check{Z}_\mu + (\cosh K_1)_{\mathbb{C}}\,\check{Y}_\mu
&&\bigl(\because\ \blkref{extract_taylor_coefficient_of_check_Z_Y}\ \text{(h1.y)}\bigr)\\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\begin{pmatrix}\bigl((-i)\,\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\ (\cosh K_1)_{\mathbb{C}}\end{pmatrix}
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "and ",
        math(String.raw`T_{V_2}(\check{Z}_\mu)`),
        " and ",
        math(String.raw`T_{V_2}(\check{Y}_\mu)`),
        " are",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{V_2}(\check{Z}_\mu)
&= (V_2\check{Z}_\mu)V_2^{-1}
&&\bigl(\because\ \blkref{def_T_g}\ (M\to M_{\mathrm{col}},\ g\to V_2,\ h\to \check{Z}_\mu)\bigr)\\
&= (V_2\check{Z}_\mu)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{V2_invertible}\bigr)\\
&= \Bigl(\Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*H_2\right)\Bigr)\check{Z}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{V2_exponential_representation}\bigr)\\
&= \Bigl(\Bigl(a_{\mathbb{C}}\exp\!\left(iK_2^*H_2\right)\Bigr)\check{Z}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_second_transfer_matrix_prefactor_abbreviation}\ \text{: its}\ a\ (\text{the coefficient is, via}\ \blkref{inclusion_rr_to_cc}\ \text{,}\ a_{\mathbb{C}})\bigr)\\
&= \Bigl(\bigl(a_{\mathbb{C}}\exp(Y)\bigr)\check{Z}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_exponent_of_second_transfer_matrix}\ \text{: its}\ Y\ (K_2^*\ \text{is, via}\ \blkref{inclusion_rr_to_cc}\ \text{,}\ (K_2^*)_{\mathbb{C}})\bigr)\\
&= \Bigl(a_{\mathbb{C}}\bigl(\exp(Y)\check{Z}_\mu\bigr)\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a\to a_{\mathbb{C}},\ A\to\exp(Y),\ B\to \check{Z}_\mu)\bigr)\\
&= a_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Z}_\mu\bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a\to a_{\mathbb{C}},\ A\to\exp(Y)\check{Z}_\mu,\ B\to(a^{-1})_{\mathbb{C}}\exp(-Y))\bigr)\\
&= a_{\mathbb{C}}\Bigl((a^{-1})_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Z}_\mu\bigr)\exp(-Y)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a\to (a^{-1})_{\mathbb{C}},\ B\to\exp(-Y))\bigr)\\
&= \bigl(a_{\mathbb{C}}(a^{-1})_{\mathbb{C}}\bigr)\Bigl(\bigl(\exp(Y)\check{Z}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a\to a_{\mathbb{C}},\ b\to(a^{-1})_{\mathbb{C}})\bigr)\\
&= (aa^{-1})_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Z}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a\to a,\ b\to a^{-1})\bigr)\\
&= (1)_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Z}_\mu\bigr)\exp(-Y)\Bigr)
&&(\because\ \mathbb{R}\ \text{:}\ aa^{-1}=1)\\
&= 1_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Z}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is, in the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{,}\ r_{\mathbb{C}}\ \text{with}\ r=1\bigr)\\
&= \bigl(\exp(Y)\check{Z}_\mu\bigr)\exp(-Y)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(\exp(G_2)\check{Z}_\mu\bigr)\exp(-G_2)
&&(\because\ \text{Preparation:}\ Y = G_2)\\
&= \sum_{n=0}^{\infty}\frac{1}{n!}\,\mathrm{ad}^{n}_{G_2}(\check{Z}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ (\text{taking}\ d,\ X,\ Y\ \text{of that claim to be}\ 2^{M_{\mathrm{col}}},\ G_2,\ \check{Z}_\mu\ \text{, respectively})\bigr)\\
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_2}(\check{Z}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ \text{cites}\ \blkref{matrix_exp_conjugation}\ \text{, whose inclusion of the real coefficients is}\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= (\cosh 2K_2^*)_{\mathbb{C}}\,\check{Z}_\mu + \bigl((-i)(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\check{Y}_\mu
&&\bigl(\because\ \blkref{extract_taylor_coefficient_of_check_Z_Y}\ \text{(h2.z)}\bigr)\\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\begin{pmatrix}(\cosh 2K_2^*)_{\mathbb{C}} \\ (-i)(\sinh 2K_2^*)_{\mathbb{C}}\end{pmatrix}
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
T_{V_2}(\check{Y}_\mu)
&= (V_2\check{Y}_\mu)V_2^{-1}
&&\bigl(\because\ \blkref{def_T_g}\ (M\to M_{\mathrm{col}},\ g\to V_2,\ h\to \check{Y}_\mu)\bigr)\\
&= (V_2\check{Y}_\mu)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{V2_invertible}\bigr)\\
&= \Bigl(\Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*H_2\right)\Bigr)\check{Y}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{V2_exponential_representation}\bigr)\\
&= \Bigl(\Bigl(a_{\mathbb{C}}\exp\!\left(iK_2^*H_2\right)\Bigr)\check{Y}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_second_transfer_matrix_prefactor_abbreviation}\ \text{: its}\ a\ (\text{the coefficient is, via}\ \blkref{inclusion_rr_to_cc}\ \text{,}\ a_{\mathbb{C}})\bigr)\\
&= \Bigl(\bigl(a_{\mathbb{C}}\exp(Y)\bigr)\check{Y}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_exponent_of_second_transfer_matrix}\ \text{: its}\ Y\ (K_2^*\ \text{is, via}\ \blkref{inclusion_rr_to_cc}\ \text{,}\ (K_2^*)_{\mathbb{C}})\bigr)\\
&= \Bigl(a_{\mathbb{C}}\bigl(\exp(Y)\check{Y}_\mu\bigr)\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a\to a_{\mathbb{C}},\ A\to\exp(Y),\ B\to \check{Y}_\mu)\bigr)\\
&= a_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Y}_\mu\bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a\to a_{\mathbb{C}},\ A\to\exp(Y)\check{Y}_\mu,\ B\to(a^{-1})_{\mathbb{C}}\exp(-Y))\bigr)\\
&= a_{\mathbb{C}}\Bigl((a^{-1})_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Y}_\mu\bigr)\exp(-Y)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a\to (a^{-1})_{\mathbb{C}},\ B\to\exp(-Y))\bigr)\\
&= \bigl(a_{\mathbb{C}}(a^{-1})_{\mathbb{C}}\bigr)\Bigl(\bigl(\exp(Y)\check{Y}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a\to a_{\mathbb{C}},\ b\to(a^{-1})_{\mathbb{C}})\bigr)\\
&= (aa^{-1})_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Y}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a\to a,\ b\to a^{-1})\bigr)\\
&= (1)_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Y}_\mu\bigr)\exp(-Y)\Bigr)
&&(\because\ \mathbb{R}\ \text{:}\ aa^{-1}=1)\\
&= 1_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\check{Y}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is, in the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{,}\ r_{\mathbb{C}}\ \text{with}\ r=1\bigr)\\
&= \bigl(\exp(Y)\check{Y}_\mu\bigr)\exp(-Y)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(\exp(G_2)\check{Y}_\mu\bigr)\exp(-G_2)
&&(\because\ \text{Preparation:}\ Y = G_2)\\
&= \sum_{n=0}^{\infty}\frac{1}{n!}\,\mathrm{ad}^{n}_{G_2}(\check{Y}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ (\text{taking}\ d,\ X,\ Y\ \text{of that claim to be}\ 2^{M_{\mathrm{col}}},\ G_2,\ \check{Y}_\mu\ \text{, respectively})\bigr)\\
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_2}(\check{Y}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ \text{cites}\ \blkref{matrix_exp_conjugation}\ \text{, whose inclusion of the real coefficients is}\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\check{Z}_\mu + (\cosh 2K_2^*)_{\mathbb{C}}\,\check{Y}_\mu
&&\bigl(\because\ \blkref{extract_taylor_coefficient_of_check_Z_Y}\ \text{(h2.y)}\bigr)\\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\begin{pmatrix}i\,(\sinh 2K_2^*)_{\mathbb{C}} \\ (\cosh 2K_2^*)_{\mathbb{C}}\end{pmatrix}
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)
\end{aligned}`,
      ),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "008 章の ホロノミック量子場_p142下段_1 の半整数運動量版。008 章では H_1 の符号 (±) と hatZ の符号 (-) が食い違ったまま書かれていたが（why_008_applies_only_to_minus_sector により実質 (-) 専用）、ここでは H_1^{(+)} と checkZ, checkY で首尾一貫している。",
        "行列指数関数を明示的に構成した直接計算（交換子の級数展開に依存しない独立経路）で数値確認済み。V_2 の前因子 (2 s_2)^{M/2} を明示的に付けた形で相殺も確認した（sagemath/check/047_claim_even_sector_T_action/check_03_T_actions.sage）。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-11-02（全証明の SageMath 検算。sagemath/check/T_actions_on_check_Z_Y/）: 主張を extract_taylor_coefficient_of_check_Z_Y の新しい表記（K_1・K_2^*・θ̃・cosh・sinh の値を inclusion_rr_to_cc の像で、係数を一つの複素数にまとめたスカラー倍）にそろえ、M_col・R・S・V_2 の所属と可逆性の根拠を書いた（主張の中身は不変）。主張の中で定めていた行列の組と数の列の積を def_pair_of_matrices_times_column_of_numbers へ切り出した。証明は、Y̌ の場合を「同じ手順」の散文で済ませていたのを四本の鎖に書き下し、指数の肩の読み替え（X = G_1、Y = G_2。scalar_multiple_is_associative）を準備に置き、V_2^{-1} の形を V2_invertible の主張から引き、前因子が消える段を scalar_identity_commutes の散文から係数を左右の因子から出す行・係数をまとめる行・包含の三行・1_C を外す行の鎖にし、最後の行列表示への書き換えを各鎖の最終行にした。",
      ],
    },
  },
  {
    id: "evensectorT_006_claim_linearity_of_T",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 8 },
    title: { tex: String.raw`\left(V_1^{(+)}\right)^{1/2} \text{: } \mathbb{C} \text{-linearity of the conjugation map by it}` },
    labels: ["linearity_of_T_on_check_Z_Y"],
    lean: ["Ising2D.linearity_of_T_V1plusHalf"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ", and in ",
        ref("def_invertible_elements_of_R"),
        " take ",
        math(String.raw`M`),
        " to be ",
        math(String.raw`M_{\mathrm{col}}`),
        "; we use the resulting ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " and ",
        math(String.raw`R^\times`),
        ". Take ",
        math(String.raw`\mu\in\check{\mathcal M}`),
        " (",
        ref("def_check_index_set"),
        ") and ",
        math(String.raw`\check Z_\mu,\check Y_\mu\in R`),
        " (",
        ref("def_half_integer_checkZ"),
        ", ",
        ref("def_half_integer_checkY"),
        "), and the conjugation by ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}\in R^\times`),
        " (",
        ref("def_V1_plus_square_root"),
        ", ",
        ref("V1_plus_half_invertible"),
        "), ",
        math(String.raw`T_{\left(V_1^{(+)}\right)^{1/2}}:R\to R`),
        " (",
        ref("def_T_g"),
        "). For any ",
        math(String.raw`a,b\in\mathbb C`),
        ", we have",
      ]),
      displayMath(
        String.raw`T_{\left(V_1^{(+)}\right)^{1/2}}\!\left(a\check Z_\mu+b\check Y_\mu\right)
=a\,T_{\left(V_1^{(+)}\right)^{1/2}}(\check Z_\mu)+b\,T_{\left(V_1^{(+)}\right)^{1/2}}(\check Y_\mu)`,
      ),
    ],
    proof: [
      paragraph([
        "We apply ",
        ref("linearity_of_T"),
        " with ",
        math(String.raw`M:=M_{\mathrm{col}}`),
        ", ",
        math(String.raw`g:=\left(V_1^{(+)}\right)^{1/2}\in R^\times`),
        " (",
        ref("V1_plus_half_invertible"),
        "), ",
        math(String.raw`X:=\check Z_\mu\in R`),
        ", ",
        math(String.raw`W:=\check Y_\mu\in R`),
        ", and the ",
        math(String.raw`a,b\in\mathbb C`),
        " of the claim.",
      ]),
      displayMath(String.raw`\begin{aligned}
T_{\left(V_1^{(+)}\right)^{1/2}}\!\left(a\check Z_\mu+b\check Y_\mu\right)
&=a\,T_{\left(V_1^{(+)}\right)^{1/2}}(\check Z_\mu)+b\,T_{\left(V_1^{(+)}\right)^{1/2}}(\check Y_\mu)
&&\left(\because\ \blkref{linearity_of_T}\right).
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算。sagemath/check/linearity_of_T_on_check_Z_Y/）: 主張を T_actions_on_check_Z_Y と同じ書き方にそろえ、M_col・R・R^×・Ž_μ・Y̌_μ の所属と、共役写像 T を定める def_T_g と可逆性の根拠を主張に書いた（主張の中身は不変）。証明の準備に linearity_of_T の M・g・X・W・a・b に何を当てるかを書いた。",
        "2026-09-02 の論文構成再編で、一般の共役写像の線型性と二つのイジング固有特殊化を束ねた旧ブロックから、半指数行列による特殊化だけを独立させた。V_2 による特殊化は直後の残余ブロックに保留した。",
      ],
    },
  },
  {
    id: "evensectorT_006a_claim_linearity_of_T_V2",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 9 },
    title: { tex: String.raw`V_2 \text{: } \mathbb{C} \text{-linearity of the conjugation map by it}` },
    labels: ["linearity_of_T_V2"],
    lean: ["Ising2D.linearity_of_T_V2"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ", and in ",
        ref("def_invertible_elements_of_R"),
        " take ",
        math(String.raw`M`),
        " to be ",
        math(String.raw`M_{\mathrm{col}}`),
        "; we use the resulting ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " and ",
        math(String.raw`R^\times`),
        ". Take ",
        math(String.raw`\mu\in\check{\mathcal M}`),
        " (",
        ref("def_check_index_set"),
        ") and ",
        math(String.raw`\check Z_\mu,\check Y_\mu\in R`),
        " (",
        ref("def_half_integer_checkZ"),
        ", ",
        ref("def_half_integer_checkY"),
        "), and the conjugation by ",
        math(String.raw`V_2\in R^\times`),
        " (",
        ref("def_transfer_matrix_symbols"),
        ", ",
        ref("V2_invertible"),
        "), ",
        math(String.raw`T_{V_2}:R\to R`),
        " (",
        ref("def_T_g"),
        "). For any ",
        math(String.raw`a,b\in\mathbb C`),
        ", we have",
      ]),
      displayMath(
        String.raw`T_{V_2}\!\left(a\check Z_\mu+b\check Y_\mu\right)
=a\,T_{V_2}(\check Z_\mu)+b\,T_{V_2}(\check Y_\mu)`,
      ),
    ],
    proof: [
      paragraph([
        "We apply ",
        ref("linearity_of_T"),
        " with ",
        math(String.raw`M:=M_{\mathrm{col}}`),
        ", ",
        math(String.raw`g:=V_2\in R^\times`),
        " (",
        ref("V2_invertible"),
        "), ",
        math(String.raw`X:=\check Z_\mu\in R`),
        ", ",
        math(String.raw`W:=\check Y_\mu\in R`),
        ", and the ",
        math(String.raw`a,b\in\mathbb C`),
        " of the claim.",
      ]),
      displayMath(String.raw`\begin{aligned}
T_{V_2}\!\left(a\check Z_\mu+b\check Y_\mu\right)
&=a\,T_{V_2}(\check Z_\mu)+b\,T_{V_2}(\check Y_\mu)
&&\left(\because\ \blkref{linearity_of_T}\right).
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算。sagemath/check/linearity_of_T_V2/）: 主張を T_actions_on_check_Z_Y と同じ書き方にそろえ、M_col・R・R^×・Ž_μ・Y̌_μ・V_2 の所属と、共役写像 T を定める def_T_g と可逆性の根拠を主張に書いた（主張の中身は不変。Ž_μ・Y̌_μ の定義が M_col ≥ 2 を要るので M_col ∈ Z_{≥2} とした）。証明の準備に linearity_of_T の M・g・X・W・a・b に何を当てるかを書き、地の文「一続きである。」を除いた。",
        "旧ブロックに含まれていた V_2 による特殊化を、既存の証明内容を失わず独立ブロックへ移した。一般の T_g の複素線型性、V_2 の可逆性、半整数運動量とその添字集合だけを直接入力とし、Lean の linearity_of_T_V2 と SageMath の同名検査がこの主張へ対応する。",
      ],
    },
  },
  {
    id: "evensectorT_007_definition_B1_B2",
    kind: "definition",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 9 },
    title: { tex: String.raw`B_1(\theta), B_2 \text{}` },
    labels: ["def_B1_theta_B2"],
    lean: ["Ising2D.B1mat", "Ising2D.B2mat"],
    statement: [
      paragraph([
        "Using ",
        math(String.raw`\theta \in \mathbb{R}`),
        " and its image ",
        math(String.raw`(\theta)_{\mathbb{C}}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        ", ",
        math(String.raw`K_1, K_2^* \in \mathbb{R}`),
        " (",
        ref("def_transfer_matrix_symbols"),
        "), the real product ",
        math(String.raw`2K_2^* \in \mathbb{R}`),
        ", the images ",
        math(String.raw`(\cosh K_1)_{\mathbb{C}}, (\sinh K_1)_{\mathbb{C}}, (\cosh 2K_2^*)_{\mathbb{C}}, (\sinh 2K_2^*)_{\mathbb{C}}`),
        " of the values of ",
        math(String.raw`\cosh, \sinh`),
        " (",
        ref("def_cosh_sinh"),
        "), the ",
        math(String.raw`\exp`),
        " of numbers (",
        ref("def_scalar_exp"),
        "), the imaginary unit ",
        math(String.raw`i \in \mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ", and ",
        math(String.raw`-i := (-1_{\mathbb{C}})\,i`),
        " (",
        ref("multiply_by_minus_one"),
        "), we define",
      ]),
      displayMath(
        String.raw`B_1(\theta) := \begin{pmatrix}
(\cosh K_1)_{\mathbb{C}} & \bigl((-i)\,\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\
\bigl(i\,\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} & (\cosh K_1)_{\mathbb{C}}
\end{pmatrix},
\qquad
B_2 := \begin{pmatrix}
(\cosh 2K_2^*)_{\mathbb{C}} & i\,(\sinh 2K_2^*)_{\mathbb{C}} \\
(-i)(\sinh 2K_2^*)_{\mathbb{C}} & (\cosh 2K_2^*)_{\mathbb{C}}
\end{pmatrix}`,
      ),
      paragraph([
        "(both are elements of ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "008 章では B_1, B_2 は factorization_of_A_theta の statement と T_V_hatZ_hatY の proof の中で θ_μ（μ ∈ calM）に限って導入されている。半整数運動量 θ~_μ で使うために、θ ∈ R 一般の定義として立て直した（008 章側は変更していない）。",
        "2026-09-26: 整数運動量の経路を本文から外したため、それとの比較・依存を除いた。",
        "2026-11-02（全証明の SageMath 検算）: 成分を T_actions_on_check_Z_Y の主張と同じ表記（包含の像、係数をまとめた積）で書いた。中身は不変。",
      ],
    },
  },
  {
    id: "evensectorT_definition_pair_of_matrices_times_two_by_two_matrix",
    kind: "definition",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 10 },
    title: { tex: String.raw`\text{Product of a pair of matrices and a } 2\times 2 \text{ matrix}` },
    labels: ["def_pair_of_matrices_times_two_by_two_matrix"],
    lean: ["Ising2D.rowMul"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`d\in\mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A, B\in\mathrm{Mat}(d,\mathbb{C})`),
        ", and ",
        math(String.raw`p, q, r, s\in\mathbb{C}`),
        ", we define the product of the pair of matrices ",
        math(String.raw`\begin{pmatrix}A, & B\end{pmatrix}`),
        " and ",
        math(String.raw`\begin{pmatrix}p & q \\ r & s\end{pmatrix}\in\mathrm{Mat}(2,\mathbb{C})`),
        " to be the pair obtained by arranging, column by column, the products as in ",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        ":",
      ]),
      displayMath(
        String.raw`\begin{pmatrix}A, & B\end{pmatrix}\begin{pmatrix}p & q \\ r & s\end{pmatrix}
:= \left(\begin{pmatrix}A, & B\end{pmatrix}\begin{pmatrix}p \\ r\end{pmatrix},\ \begin{pmatrix}A, & B\end{pmatrix}\begin{pmatrix}q \\ s\end{pmatrix}\right)
\ \in\ \mathrm{Mat}(d,\mathbb{C})\times\mathrm{Mat}(d,\mathbb{C})`,
      ),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算）: calc_of_TxT_check_Z_Y の主張の中で定めていた積を、1 ブロック 1 定義に従って切り出した。",
      ],
    },
  },
  {
    id: "evensectorT_claim_pair_of_matrices_times_matrix_times_column_associative",
    kind: "claim",
    title: { tex: String.raw`\text{Associativity of the product of a pair of matrices, a } 2\times 2 \text{ matrix, and a column of numbers}` },
    labels: ["pair_of_matrices_times_matrix_times_column_associative"],
    lean: ["Ising2D.rowMulCol_rowMul_assoc"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`d\in\mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A, B\in\mathrm{Mat}(d,\mathbb{C})`),
        ", ",
        math(String.raw`P\in\mathrm{Mat}(2,\mathbb{C})`),
        ", and ",
        math(String.raw`v\in\mathrm{Mat}(2,1,\mathbb{C})`),
        ". The product of a pair of matrices and a ",
        math(String.raw`2\times 2`),
        " matrix is as in ",
        ref("def_pair_of_matrices_times_two_by_two_matrix"),
        "; the product of a pair of matrices and ",
        math(String.raw`v`),
        " is that of ",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        " with the column of numbers taken to be the entries ",
        math(String.raw`v_{11}, v_{21}`),
        " of ",
        math(String.raw`v`),
        "; and ",
        math(String.raw`Pv\in\mathrm{Mat}(2,1,\mathbb{C})`),
        " is the product of ",
        ref("mat_mult"),
        ". Then",
      ]),
      displayMath(String.raw`\bigl(\begin{pmatrix}A, & B\end{pmatrix}P\bigr)v = \begin{pmatrix}A, & B\end{pmatrix}(Pv)`),
      paragraph([
        "holds (both sides are elements of ",
        math(String.raw`\mathrm{Mat}(d,\mathbb{C})`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`p := P_{11},\ q := P_{12},\ r := P_{21},\ s := P_{22},\ a := v_{11},\ b := v_{21}`),
        " (all elements of ",
        math(String.raw`\mathbb{C}`),
        "). Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(d,\mathbb{C})`),
        ", so it suffices to show that their entries agree. Take ",
        math(String.raw`k, l \in \{1,\dots,d\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\bigl(\begin{pmatrix}A, & B\end{pmatrix}P\bigr)v\Bigr)_{kl}
&= \left(\left(\begin{pmatrix}A, & B\end{pmatrix}\begin{pmatrix}p \\ r\end{pmatrix},\ \begin{pmatrix}A, & B\end{pmatrix}\begin{pmatrix}q \\ s\end{pmatrix}\right)\begin{pmatrix}a \\ b\end{pmatrix}\right)_{kl}
&&(\because\ \blkref{def_pair_of_matrices_times_two_by_two_matrix})\\
&= \left(\begin{pmatrix}pA + rB, & qA + sB\end{pmatrix}\begin{pmatrix}a \\ b\end{pmatrix}\right)_{kl}
&&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\ \text{ applied to the 2 components simultaneously})\\
&= \bigl(a(pA + rB) + b(qA + sB)\bigr)_{kl}
&&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers})\\
&= \bigl(a(pA + rB)\bigr)_{kl} + \bigl(b(qA + sB)\bigr)_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= a\,(pA + rB)_{kl} + b\,(qA + sB)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{applied at 2 places})\\
&= a\bigl((pA)_{kl} + (rB)_{kl}\bigr) + b\bigl((qA)_{kl} + (sB)_{kl}\bigr)
&&(\because\ \blkref{def_matrix_sum}\ \text{applied at 2 places})\\
&= a\bigl(p A_{kl} + r B_{kl}\bigr) + b\bigl(q A_{kl} + s B_{kl}\bigr)
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{applied at 4 places})\\
&= \bigl(a(pA_{kl}) + a(rB_{kl})\bigr) + \bigl(b(qA_{kl}) + b(sB_{kl})\bigr)
&&(\because\ \mathbb{C}\ \text{: distributivity }\blkref{complex_numbers_form_a_field}\ \text{applied at 2 places})\\
&= \bigl((ap)A_{kl} + (ar)B_{kl}\bigr) + \bigl((bq)A_{kl} + (bs)B_{kl}\bigr)
&&(\because\ \mathbb{C}\ \text{: associativity of multiplication }\blkref{complex_numbers_form_a_field}\ \text{applied at 4 places})\\
&= \bigl((ap)A_{kl} + (bq)A_{kl}\bigr) + \bigl((ar)B_{kl} + (bs)B_{kl}\bigr)
&&(\because\ \mathbb{C}\ \text{: associativity and commutativity of addition }\blkref{complex_numbers_form_a_field})\\
&= (ap + bq)A_{kl} + (ar + bs)B_{kl}
&&(\because\ \mathbb{C}\ \text{: distributivity }\blkref{complex_numbers_form_a_field}\ \text{applied at 2 places})\\
&= (pa + qb)A_{kl} + (ra + sb)B_{kl}
&&(\because\ \mathbb{C}\ \text{: commutativity of multiplication }\blkref{complex_numbers_form_a_field}\ \text{applied at 4 places})\\
&= (P_{11}v_{11} + P_{12}v_{21})A_{kl} + (P_{21}v_{11} + P_{22}v_{21})B_{kl}
&&(\because\ p, q, r, s, a, b\ \text{as set})\\
&= \Bigl(\sum_{j=1}^{2} P_{1j}\,v_{j1}\Bigr)A_{kl} + \Bigl(\sum_{j=1}^{2} P_{2j}\,v_{j1}\Bigr)B_{kl}
&&(\because\ \blkref{def_finite_sum_of_complex_numbers}\ \text{: its 2 formulas (}m = 1\text{) applied at 2 places})\\
&= (Pv)_{11}\,A_{kl} + (Pv)_{21}\,B_{kl}
&&(\because\ \blkref{mat_mult}\ \text{applied at 2 places})\\
&= \bigl((Pv)_{11}A\bigr)_{kl} + \bigl((Pv)_{21}B\bigr)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{applied at 2 places})\\
&= \bigl((Pv)_{11}A + (Pv)_{21}B\bigr)_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= \Bigl(\begin{pmatrix}A, & B\end{pmatrix}(Pv)\Bigr)_{kl}
&&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers})
\end{aligned}`),
      paragraph(["Hence all entries agree, and we obtain the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "T_V_plus_check_Z_Y の証明の (z)・(y) の鎖が、T_{V_2}・T_{(V_1^{(+)})^{1/2}} の線型性を当てる前に、行列の組に 2×2 行列と数の列を続けて掛けた形を、行列の組に一つの数の列を掛けた形へ書き換える段を、鎖の後の段落「3 行目・5 行目の線型性は、B_2 や列ベクトルの成分がスカラーであり、… による。」だけで済ませていたので、その段を引けるように足した。",
      ],
    },
  },
  {
    id: "evensectorT_008_claim_product_action",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 10 },
    title: { tex: String.raw`T_{\left(V_1^{(+)}\right)^{1/2}}, T_{V_2} \text{: product action on } (\check{Z}, \check{Y}) \text{}` },
    labels: ["calc_of_TxT_check_Z_Y"],
    lean: ["Ising2D.actsBy_TConj_V1plusHalf", "Ising2D.actsBy_TConj_V2_check"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ", ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (obtained by taking, in ",
        ref("def_invertible_elements_of_R"),
        ", ",
        math(String.raw`M`),
        " to be ",
        math(String.raw`M_{\mathrm{col}}`),
        "), ",
        math(String.raw`\mu \in \check{\mathcal{M}}`), " (", ref("def_check_index_set"), ")",
        ", and ",
        math(String.raw`\tilde\theta := \tilde\theta_\mu \in \mathbb{R}`),
        " (",
        ref("def_theta_tilde"),
        ") with its image ",
        math(String.raw`(\tilde\theta)_{\mathbb{C}}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        ". Let ",
        math(String.raw`\check{Z}_\mu, \check{Y}_\mu \in R`),
        ", the conjugations ",
        math(String.raw`T_{\left(V_1^{(+)}\right)^{1/2}}, T_{V_2}: R\to R`),
        ", and the images of the values of ",
        math(String.raw`K_1, K_2^*`),
        " appearing in the coefficients of that claim be those of ",
        ref("T_actions_on_check_Z_Y"),
        ". Let ",
        math(String.raw`B_1(\tilde\theta), B_2 \in \mathrm{Mat}(2,\mathbb{C})`),
        " be those of ",
        ref("def_B1_theta_B2"),
        " with ",
        math(String.raw`\theta`),
        " taken to be ",
        math(String.raw`\tilde\theta`),
        ", and let the product of a pair of matrices and a ",
        math(String.raw`2\times 2`),
        " matrix be that of ",
        ref("def_pair_of_matrices_times_two_by_two_matrix"),
        " with ",
        math(String.raw`d`),
        " taken to be ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        ". Then",
      ]),
      displayMath(
        String.raw`\left(T_{\left(V_1^{(+)}\right)^{1/2}}(\check{Z}_\mu),\
T_{\left(V_1^{(+)}\right)^{1/2}}(\check{Y}_\mu)\right)
= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix} B_1(\tilde\theta)`,
      ),
      displayMath(
        String.raw`\left(T_{V_2}(\check{Z}_\mu),\ T_{V_2}(\check{Y}_\mu)\right)
= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix} B_2`,
      ),
      paragraph(["hold (both are equalities between elements of ", math(String.raw`R\times R`), ")."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
&\left(T_{\left(V_1^{(+)}\right)^{1/2}}(\check{Z}_\mu),\
T_{\left(V_1^{(+)}\right)^{1/2}}(\check{Y}_\mu)\right) \\
&= \left(
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     (\cosh K_1)_{\mathbb{C}} \\
     \bigl(i\,\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}
   \end{pmatrix},\ \
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     \bigl((-i)\,\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\
     (\cosh K_1)_{\mathbb{C}}
   \end{pmatrix}
   \right)
   \quad (\because \blkref{T_actions_on_check_Z_Y}\text{: the formulas for } T_{\left(V_1^{(+)}\right)^{1/2}}(\check{Z}_\mu)\text{ and }T_{\left(V_1^{(+)}\right)^{1/2}}(\check{Y}_\mu)\text{ applied to the 2 components simultaneously}) \\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     (\cosh K_1)_{\mathbb{C}} & \bigl((-i)\,\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\
     \bigl(i\,\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} & (\cosh K_1)_{\mathbb{C}}
   \end{pmatrix}
   \quad (\because \blkref{def_pair_of_matrices_times_two_by_two_matrix}) \\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix} B_1(\tilde\theta)
   \quad (\because \blkref{def_B1_theta_B2})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
&\left(T_{V_2}(\check{Z}_\mu),\ T_{V_2}(\check{Y}_\mu)\right) \\
&= \left(
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     (\cosh 2K_2^*)_{\mathbb{C}} \\
     (-i)(\sinh 2K_2^*)_{\mathbb{C}}
   \end{pmatrix},\ \
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     i\,(\sinh 2K_2^*)_{\mathbb{C}} \\
     (\cosh 2K_2^*)_{\mathbb{C}}
   \end{pmatrix}
   \right)
   \quad (\because \blkref{T_actions_on_check_Z_Y}\text{: the formulas for } T_{V_2}(\check{Z}_\mu)\text{ and }T_{V_2}(\check{Y}_\mu)\text{ applied to the 2 components simultaneously}) \\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     (\cosh 2K_2^*)_{\mathbb{C}} & i\,(\sinh 2K_2^*)_{\mathbb{C}} \\
     (-i)(\sinh 2K_2^*)_{\mathbb{C}} & (\cosh 2K_2^*)_{\mathbb{C}}
   \end{pmatrix}
   \quad (\because \blkref{def_pair_of_matrices_times_two_by_two_matrix}) \\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix} B_2
   \quad (\because \blkref{def_B1_theta_B2})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "008 章の calc_of_TxT_hatZxhatY の半整数運動量版。008 章は直積写像 T×T を別ブロックで定義してから 2 列を並べていたが、直積写像の記号は以降で使われないので、ここでは 2 つの像の組をそのまま行ベクトル×行列の形に書いた。",
        "2026-11-02（全証明の SageMath 検算）: 主張を T_actions_on_check_Z_Y の新しい表記にそろえ、主張の中で定めていた行列の組と 2×2 行列の積を def_pair_of_matrices_times_two_by_two_matrix に切り出した。証明の地の文を除いた。主張の中身は不変。検算は sagemath/check/calc_of_TxT_check_Z_Y/。",
      ],
    },
  },
  {
    id: "evensectorT_009_claim_factorization_A_theta",
    kind: "claim",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 11 },
    title: { tex: String.raw`A(\theta) = B_1(\theta) B_2 B_1(\theta) \text{ (general }\theta \in \mathbb{R}\text{)}` },
    labels: ["factorization_of_A_theta_general"],
    lean: ["Ising2D.factorization_of_A_theta_general", "Ising2D.factorization_of_A_theta_general_of_coupling", "Ising2D.factorization_prep_sq_add_sq", "Ising2D.factorization_prep_two_mul_mul", "Ising2D.factorization_prep_sq_sub_sq", "Ising2D.factorization_prep_exp_mul_exp_neg", "Ising2D.factorization_prep_exp_add_exp_neg", "Ising2D.factorization_prep_exp_eq_cos_add_sin", "Ising2D.factorization_prep_exp_neg_eq_cos_sub_sin", "Ising2D.factorization_aux_plus", "Ising2D.factorization_aux_minus", "Ising2D.factorization_prep_C_eq_S_mul_c2", "Ising2D.factorization_B1mat_eq_symbols", "Ising2D.factorization_B2mat_eq_symbols", "Ising2D.factorization_of_A_thetaTilde"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\theta \in \mathbb{R}`),
        ", the matrices ",
        math(String.raw`B_1(\theta), B_2`),
        " of ",
        ref("def_B1_theta_B2"),
        " and the matrix ",
        math(String.raw`A(\theta)`),
        " of ",
        ref("def_A_theta"),
        " satisfy",
      ]),
      displayMath(String.raw`B_1(\theta)\, B_2\, B_1(\theta) = A(\theta)`),
      paragraph([
        "In particular, taking ",
        math(String.raw`\theta = \tilde\theta_\mu`),
        " (",
        math(String.raw`\mu \in \check{\mathcal{M}}`), " (", ref("def_check_index_set"), ")",
        ") gives ",
        math(String.raw`B_1(\tilde\theta_\mu) B_2 B_1(\tilde\theta_\mu) = A(\tilde\theta_\mu)`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We set the notation as follows. ",
        math(String.raw`c_1, s_1, c_2, c_2^*, s_2^* \in \mathbb{R}`),
        " are as in ",
        ref("def_indexed_hyperbolic_abbreviations"),
        ", ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", and ",
        math(String.raw`\exp`),
        " is the exp of numbers in ",
        ref("def_scalar_exp"),
        " (",
        math(String.raw`K = \mathbb{C}`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
&a := (\cosh K_1)_{\mathbb{C}} \in \mathbb{C},\quad
b := (\sinh K_1)_{\mathbb{C}} \in \mathbb{C},\quad
C := (\cosh 2K_2^*)_{\mathbb{C}} = (c_2^*)_{\mathbb{C}} \in \mathbb{C},\quad
S := (\sinh 2K_2^*)_{\mathbb{C}} = (s_2^*)_{\mathbb{C}} \in \mathbb{C},\\
&e_+ := \exp\bigl(i(\theta)_{\mathbb{C}}\bigr) \in \mathbb{C},\quad
e_- := \exp\bigl((-i)(\theta)_{\mathbb{C}}\bigr) \in \mathbb{C}
\end{aligned}`),
      paragraph([
        "In this notation, ",
        ref("def_B1_theta_B2"),
        " reads ",
        math(String.raw`B_1(\theta) = \begin{pmatrix} a & \bigl((-i)e_+\bigr)b \\ (i e_-)b & a\end{pmatrix}`),
        ", ",
        math(String.raw`B_2 = \begin{pmatrix} C & iS \\ (-i)S & C\end{pmatrix}`),
        " (in ",
        ref("def_B1_theta_B2"),
        ", the exponent ",
        math(String.raw`-i(\theta)_{\mathbb{C}}`),
        " of ",
        math(String.raw`\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)`),
        " is the product ",
        math(String.raw`(-i)(\theta)_{\mathbb{C}}`),
        " with coefficient ",
        math(String.raw`-i = (-1_{\mathbb{C}})\,i`),
        " of ",
        ref("multiply_by_minus_one"),
        "). The entries of ",
        math(String.raw`A(\theta)`),
        " are read as in ",
        ref("def_A_theta"),
        ": the (1,1) and (2,2) entries are images of real numbers under ",
        ref("inclusion_rr_to_cc"),
        ", and the (1,2) and (2,1) entries are expressions in which images of real numbers are combined by the operations of ",
        math(String.raw`\mathbb{C}`),
        ". The products of three factors ",
        math(String.raw`(s_1)_{\mathbb{C}}(s_2^*)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}`),
        " and ",
        math(String.raw`s_1 s_2^*\cos\theta \in \mathbb{R}`),
        " appearing in the last 3 lines of Steps 2 and 3 are bracketed from the left (",
        math(String.raw`xyw = (xy)w`),
        "). We use ",
        math(String.raw`\mathbb{R}`),
        " because the values of ",
        math(String.raw`\cosh, \sinh`),
        " are values of the real exp (limits of partial sums) and ",
        math(String.raw`\theta`),
        " is a real momentum.",
      ]),
      paragraph([
        "From ",
        math(String.raw`2 \neq 0`),
        " (",
        ref("real_two_is_nonzero"),
        ") and ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to 2,\ b \to 0`),
        ") we obtain ",
        math(String.raw`(2)_{\mathbb{C}} \neq (0)_{\mathbb{C}} = 0_{\mathbb{C}}`),
        ". As preparation, we set up the following seven equalities.",
      ]),
      displayMath(String.raw`\begin{aligned}
a^2 + b^2
&= (\cosh K_1)_{\mathbb{C}}(\cosh K_1)_{\mathbb{C}} + (\sinh K_1)_{\mathbb{C}}(\sinh K_1)_{\mathbb{C}}
&&(\because\ a, b\ \text{: their definitions, and}\ \blkref{square_of_complex_number_is_product})\\
&= \bigl(\cosh K_1 \cosh K_1\bigr)_{\mathbb{C}} + \bigl(\sinh K_1 \sinh K_1\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{at 2 places})\\
&= \bigl(\cosh K_1 \cosh K_1 + \sinh K_1 \sinh K_1\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m = 2))\\
&= \bigl(\cosh (K_1 + K_1)\bigr)_{\mathbb{C}}
&&(\because\ \blkref{cosh_addition_formula}\ \text{: the case of the sign }+\text{, with }x = y = K_1\text{})\\
&= \bigl(\cosh 2K_1\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_sum_of_two_equal_terms_is_twice}\ (a \to K_1))\\
&= (c_1)_{\mathbb{C}}
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
2ab
&= \bigl((2)_{\mathbb{C}}(\cosh K_1)_{\mathbb{C}}\bigr)(\sinh K_1)_{\mathbb{C}}
&&(\because\ a, b\ \text{: their definitions, and}\ 2 = (2)_{\mathbb{C}}\ (\blkref{inclusion_rr_to_cc}))\\
&= \bigl(2 \cosh K_1\bigr)_{\mathbb{C}}(\sinh K_1)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= \bigl(2 \cosh K_1 \sinh K_1\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= \bigl(2 \sinh K_1 \cosh K_1\bigr)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{: commutativity of multiplication})\\
&= \Bigl(2 \sinh\!\left(\tfrac{2K_1}{2}\right) \cosh\!\left(\tfrac{2K_1}{2}\right)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_two_is_nonzero}\ \text{(cancellation)})\\
&= \bigl(\sinh 2K_1\bigr)_{\mathbb{C}}
&&(\because\ \blkref{sinh_double_angle_formula}\ \text{at }x = 2K_1\text{})\\
&= (s_1)_{\mathbb{C}}
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
a^2 - b^2
&= (\cosh K_1)_{\mathbb{C}}(\cosh K_1)_{\mathbb{C}} - (\sinh K_1)_{\mathbb{C}}(\sinh K_1)_{\mathbb{C}}
&&(\because\ a, b\ \text{: their definitions, and}\ \blkref{square_of_complex_number_is_product})\\
&= \bigl(\cosh K_1 \cosh K_1\bigr)_{\mathbb{C}} - \bigl(\sinh K_1 \sinh K_1\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{at 2 places})\\
&= \bigl(\cosh K_1 \cosh K_1\bigr)_{\mathbb{C}} + (-1_{\mathbb{C}})\bigl(\sinh K_1 \sinh K_1\bigr)_{\mathbb{C}}
&&(\because\ \blkref{def_complex_difference},\ \blkref{multiply_by_minus_one})\\
&= \bigl(\cosh K_1 \cosh K_1\bigr)_{\mathbb{C}} + (-1)_{\mathbb{C}}\bigl(\sinh K_1 \sinh K_1\bigr)_{\mathbb{C}}
&&(\because\ -1_{\mathbb{C}} = (-1)_{\mathbb{C}}\ (\blkref{inclusion_rr_to_cc}\ \text{shorthand}))\\
&= \bigl(\cosh K_1 \cosh K_1\bigr)_{\mathbb{C}} + \bigl((-1)\sinh K_1 \sinh K_1\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= \bigl(\cosh K_1 \cosh K_1 + (-1)\sinh K_1 \sinh K_1\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m = 2))\\
&= \bigl(\cosh K_1 \cosh K_1 + (-(\sinh K_1 \sinh K_1))\bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to \sinh K_1 \sinh K_1))\\
&= \bigl((\cosh K_1)^2 - (\sinh K_1)^2\bigr)_{\mathbb{C}}
&&(\because\ \mathbb{R}\ \text{: notation for differences, and}\ \blkref{square_of_real_number_is_product})\\
&= (1)_{\mathbb{C}}
&&(\because\ \blkref{cosh_sinh_basic_properties}\ (2))\\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{shorthand})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
e_+ e_-
&= \exp\bigl(i(\theta)_{\mathbb{C}} + (-i)(\theta)_{\mathbb{C}}\bigr)
&&(\because\ e_\pm\ \text{: definitions, and}\ \blkref{scalar_exp_product}\ (K = \mathbb{C}))\\
&= \exp\bigl((i + (-i))(\theta)_{\mathbb{C}}\bigr)
&&(\because\ \mathbb{C}\ \text{: distributivity. }\blkref{complex_numbers_form_a_field})\\
&= \exp\bigl(0_{\mathbb{C}}(\theta)_{\mathbb{C}}\bigr)
&&(\because\ \mathbb{C}\ \text{: additive inverse. }\blkref{complex_numbers_form_a_field})\\
&= \exp(0_{\mathbb{C}})
&&(\because\ \blkref{complex_zero_times_is_zero}\ (z \to (\theta)_{\mathbb{C}}))\\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{scalar_exp_zero}\ (K = \mathbb{C}))
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
e_+ + e_-
&= (2)_{\mathbb{C}}\,\frac{e_+ + e_-}{(2)_{\mathbb{C}}}
&&(\because\ (2)_{\mathbb{C}} \neq 0_{\mathbb{C}}\ \text{and}\ \mathbb{C}\ \text{: the arithmetic operations})\\
&= (2)_{\mathbb{C}}\,\frac{\exp\bigl(i(\theta)_{\mathbb{C}}\bigr) + \exp\bigl((-i)(\theta)_{\mathbb{C}}\bigr)}{(2)_{\mathbb{C}}}
&&(\because\ e_\pm\ \text{: definitions})\\
&= (2)_{\mathbb{C}}\,\frac{\exp\bigl(i(\theta)_{\mathbb{C}}\bigr) + \exp\bigl(-(i(\theta)_{\mathbb{C}})\bigr)}{(2)_{\mathbb{C}}}
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to (\theta)_{\mathbb{C}})\bigr)\\
&= (2)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ \blkref{euler_formula_cos_sin}\ \text{, first formula})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
e_+
&= \exp\bigl(i(\theta)_{\mathbb{C}}\bigr)
&&(\because\ e_+\ \text{: its definition})\\
&= (\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{: Euler's formula}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
e_-
&= \exp\bigl((-i)(\theta)_{\mathbb{C}}\bigr)
&&(\because\ e_-\ \text{: its definition})\\
&= \exp\bigl(-(i(\theta)_{\mathbb{C}})\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to (\theta)_{\mathbb{C}})\bigr)\\
&= (\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}}
&&\bigl(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\bigr)
\end{aligned}`),
      paragraph(["Further, from these we set up the following two auxiliary equalities."]),
      displayMath(String.raw`\begin{aligned}
a^2 + b^2 e_+ e_+
&= a^2 (e_+ e_-) + b^2 e_+ e_+
&&(\because\ e_+ e_- = 1_{\mathbb{C}})\\
&= e_+\left(a^2 e_- + b^2 e_+\right)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= e_+\Bigl(a^2\bigl((\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}}\bigr) + b^2 e_+\Bigr)
&&(\because\ e_-\ \text{: the expression above})\\
&= e_+\Bigl(a^2\bigl((\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}}\bigr) + b^2\bigl((\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}}\bigr)\Bigr)
&&(\because\ e_+\ \text{: the expression above})\\
&= e_+\Bigl(\left(a^2 + b^2\right)(\cos\theta)_{\mathbb{C}} - i\left(a^2 - b^2\right)(\sin\theta)_{\mathbb{C}}\Bigr)
&&(\because\ \mathbb{C}\ \text{: distributivity})\\
&= e_+\Bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} - i\left(a^2 - b^2\right)(\sin\theta)_{\mathbb{C}}\Bigr)
&&(\because\ a^2 + b^2 = (c_1)_{\mathbb{C}})\\
&= e_+\Bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}}\Bigr)
&&(\because\ a^2 - b^2 = 1_{\mathbb{C}})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
a^2 + b^2 e_- e_-
&= a^2 (e_+ e_-) + b^2 e_- e_-
&&(\because\ e_+ e_- = 1_{\mathbb{C}})\\
&= e_-\left(a^2 e_+ + b^2 e_-\right)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= e_-\Bigl(a^2\bigl((\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}}\bigr) + b^2 e_-\Bigr)
&&(\because\ e_+\ \text{: the expression above})\\
&= e_-\Bigl(a^2\bigl((\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}}\bigr) + b^2\bigl((\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}}\bigr)\Bigr)
&&(\because\ e_-\ \text{: the expression above})\\
&= e_-\Bigl(\left(a^2 + b^2\right)(\cos\theta)_{\mathbb{C}} + i\left(a^2 - b^2\right)(\sin\theta)_{\mathbb{C}}\Bigr)
&&(\because\ \mathbb{C}\ \text{: distributivity})\\
&= e_-\Bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} + i\left(a^2 - b^2\right)(\sin\theta)_{\mathbb{C}}\Bigr)
&&(\because\ a^2 + b^2 = (c_1)_{\mathbb{C}})\\
&= e_-\Bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}}\Bigr)
&&(\because\ a^2 - b^2 = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "Also, from ",
        math(String.raw`c_2^* = s_2^* c_2`),
        " of ",
        ref("duality_c2_star_eq_s2_star_c2"),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
C
&= (c_2^*)_{\mathbb{C}}
&&(\because\ C\ \text{: definition})\\
&= (s_2^* c_2)_{\mathbb{C}}
&&(\because\ \blkref{duality_c2_star_eq_s2_star_c2})\\
&= S\,(c_2)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product},\ S\ \text{: definition})
\end{aligned}`),
      paragraph(["First, compute the product of imaginary units used in Step 1."]),
      displayMath(String.raw`\begin{aligned}
(-i)(-i)
&= -\bigl(i(-i)\bigr)
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\bigr)\\
&= -\bigl(-(ii)\bigr)
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\bigr)\\
&= ii
&&\bigl(\because\ \blkref{double_negation_in_cc}\bigr)\\
&= -1_{\mathbb C}
&&\bigl(\because\ \blkref{i_times_i_is_minus_one_in_cc}\bigr).
\end{aligned}`),
      paragraph([
        "Step 1: the entries of ",
        math(String.raw`N := B_2\, B_1(\theta) \in \mathrm{Mat}(2,\mathbb{C})`),
        " (the matrix product is that of ",
        ref("mat_mult"),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
N_{11}
&= C a + (iS)\bigl((i e_-) b\bigr)
&&(\because\ \blkref{mat_mult})\\
&= Ca - S b e_-
&&(\because\ \blkref{i_times_i_is_minus_one_in_cc}\ \text{and}\ \mathbb{C}\ \text{: commutativity and associativity of multiplication})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
N_{12}
&= C\bigl(((-i)e_+) b\bigr) + (iS) a
&&(\because\ \blkref{mat_mult})\\
&= i\left(Sa - C b e_+\right)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
N_{21}
&= \bigl((-i)S\bigr) a + C\bigl((i e_-) b\bigr)
&&(\because\ \blkref{mat_mult})\\
&= i\left(C b e_- - S a\right)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
N_{22}
&= \bigl((-i)S\bigr)\bigl(((-i)e_+) b\bigr) + C a
&&(\because\ \blkref{mat_mult})\\
&= Ca - S b e_+
&&(\because\ \text{the calculation above, }(-i)(-i)=-1_{\mathbb C}\ \text{and}\ \mathbb{C}\ \text{: commutativity and associativity of multiplication})
\end{aligned}`),
      paragraph([
        "Step 2: the (1,1) entry of ",
        math(String.raw`P := B_1(\theta)\, N \in \mathrm{Mat}(2,\mathbb{C})`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
P_{11}
&= a N_{11} + \bigl(((-i)e_+)b\bigr) N_{21}
&&(\because\ \blkref{mat_mult})\\
&= a\left(Ca - S b e_-\right) + \bigl(((-i)e_+)b\bigr)\, i\left(C b e_- - S a\right)
&&(\because\ \text{Step 1: } N_{11}, N_{21})\\
&= a\left(Ca - S b e_-\right) + e_+ b\left(C b e_- - S a\right)
&&(\because\ \blkref{negative_i_times_i_is_one_in_cc}\ \text{and}\ \mathbb{C}\ \text{: commutativity and associativity of multiplication})\\
&= C a^2 - S ab e_- + C b^2 e_+ e_- - S ab e_+
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= C a^2 - S ab e_- + C b^2 - S ab e_+
&&(\because\ e_+ e_- = 1_{\mathbb{C}})\\
&= C\left(a^2 + b^2\right) - S ab\left(e_+ + e_-\right)
&&(\because\ \mathbb{C}\ \text{: distributivity})\\
&= C (c_1)_{\mathbb{C}} - S ab\left(e_+ + e_-\right)
&&(\because\ a^2 + b^2 = (c_1)_{\mathbb{C}})\\
&= C (c_1)_{\mathbb{C}} - S ab\,(2)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ e_+ + e_- = (2)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}})\\
&= C (c_1)_{\mathbb{C}} - S\,(2ab)\,(\cos\theta)_{\mathbb{C}}
&&(\because\ \mathbb{C}\ \text{: commutativity and associativity of multiplication})\\
&= C (c_1)_{\mathbb{C}} - S\,(s_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ 2ab = (s_1)_{\mathbb{C}})\\
&= (c_2^*)_{\mathbb{C}} (c_1)_{\mathbb{C}} - (s_2^*)_{\mathbb{C}}(s_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ C, S\ \text{: definitions, at 2 places})\\
&= (c_1)_{\mathbb{C}}(c_2^*)_{\mathbb{C}} - (s_1)_{\mathbb{C}}(s_2^*)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ \mathbb{C}\ \text{: commutativity of multiplication})\\
&= (c_1 c_2^*)_{\mathbb{C}} - (s_1 s_2^*)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{at 2 places})\\
&= (c_1 c_2^*)_{\mathbb{C}} - (s_1 s_2^*\cos\theta)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= (c_1 c_2^* - s_1 s_2^*\cos\theta)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_difference})
\end{aligned}`),
      paragraph([
        "This is the (1,1) entry of ",
        math(String.raw`A(\theta)`),
        " in ",
        ref("def_A_theta"),
        ".",
      ]),
      paragraph(["Step 3: the (2,2) entry of ", math(String.raw`P`), "."]),
      displayMath(String.raw`\begin{aligned}
P_{22}
&= \bigl((i e_-) b\bigr) N_{12} + a N_{22}
&&(\because\ \blkref{mat_mult})\\
&= \bigl((i e_-) b\bigr)\, i\left(Sa - C b e_+\right) + a\left(Ca - S b e_+\right)
&&(\because\ \text{Step 1: } N_{12}, N_{22})\\
&= (-1_{\mathbb{C}})\, e_- b\left(Sa - C b e_+\right) + a\left(Ca - S b e_+\right)
&&(\because\ \blkref{i_times_i_is_minus_one_in_cc}\ \text{and}\ \mathbb{C}\ \text{: commutativity and associativity of multiplication})\\
&= - S ab e_- + C b^2 e_+ e_- + C a^2 - S ab e_+
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= - S ab e_- + C b^2 + C a^2 - S ab e_+
&&(\because\ e_+ e_- = 1_{\mathbb{C}})\\
&= C\left(a^2 + b^2\right) - S ab\left(e_+ + e_-\right)
&&(\because\ \mathbb{C}\ \text{: distributivity and commutativity of addition})\\
&= C (c_1)_{\mathbb{C}} - S ab\left(e_+ + e_-\right)
&&(\because\ a^2 + b^2 = (c_1)_{\mathbb{C}})\\
&= C (c_1)_{\mathbb{C}} - S ab\,(2)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ e_+ + e_- = (2)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}})\\
&= C (c_1)_{\mathbb{C}} - S\,(2ab)\,(\cos\theta)_{\mathbb{C}}
&&(\because\ \mathbb{C}\ \text{: commutativity and associativity of multiplication})\\
&= C (c_1)_{\mathbb{C}} - S\,(s_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ 2ab = (s_1)_{\mathbb{C}})\\
&= (c_2^*)_{\mathbb{C}} (c_1)_{\mathbb{C}} - (s_2^*)_{\mathbb{C}}(s_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ C, S\ \text{: definitions, at 2 places})\\
&= (c_1)_{\mathbb{C}}(c_2^*)_{\mathbb{C}} - (s_1)_{\mathbb{C}}(s_2^*)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ \mathbb{C}\ \text{: commutativity of multiplication})\\
&= (c_1 c_2^*)_{\mathbb{C}} - (s_1 s_2^*)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{at 2 places})\\
&= (c_1 c_2^*)_{\mathbb{C}} - (s_1 s_2^*\cos\theta)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= (c_1 c_2^* - s_1 s_2^*\cos\theta)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_difference})
\end{aligned}`),
      paragraph([
        "This is the (2,2) entry of ",
        math(String.raw`A(\theta)`),
        ".",
      ]),
      paragraph(["Step 4: the (1,2) entry of ", math(String.raw`P`), "."]),
      displayMath(String.raw`\begin{aligned}
P_{12}
&= a N_{12} + \bigl(((-i)e_+)b\bigr) N_{22}
&&(\because\ \blkref{mat_mult})\\
&= a\, i\left(Sa - C b e_+\right) + \bigl(((-i)e_+)b\bigr)\left(Ca - S b e_+\right)
&&(\because\ \text{Step 1: } N_{12}, N_{22})\\
&= i\left(S a^2 - C ab e_+\right) + i\left(-C ab e_+ + S b^2 e_+ e_+\right)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= i\left(S\left(a^2 + b^2 e_+ e_+\right) - (2ab)\, C e_+\right)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= i\Bigl(S e_+\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}}\bigr) - (2ab)\, C e_+\Bigr)
&&(\because\ \text{the first auxiliary equality of the Preparation})\\
&= i\Bigl(S e_+\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}}\bigr) - (s_1)_{\mathbb{C}}\, C e_+\Bigr)
&&(\because\ 2ab = (s_1)_{\mathbb{C}})\\
&= i\Bigl(S e_+\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}}\bigr) - (s_1)_{\mathbb{C}}\, S (c_2)_{\mathbb{C}} e_+\Bigr)
&&(\because\ C = S (c_2)_{\mathbb{C}})\\
&= i e_+ S\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}} - (s_1)_{\mathbb{C}}(c_2)_{\mathbb{C}}\bigr)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= i e_+ (s_2^*)_{\mathbb{C}}\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} - i(\sin\theta)_{\mathbb{C}} - (s_1)_{\mathbb{C}}(c_2)_{\mathbb{C}}\bigr)
&&(\because\ S\ \text{: definition})
\end{aligned}`),
      paragraph([
        "This is the (1,2) entry of ",
        math(String.raw`A(\theta)`),
        " in ",
        ref("def_A_theta"),
        ".",
      ]),
      paragraph(["Step 5: the (2,1) entry of ", math(String.raw`P`), "."]),
      displayMath(String.raw`\begin{aligned}
P_{21}
&= \bigl((i e_-) b\bigr) N_{11} + a N_{21}
&&(\because\ \blkref{mat_mult})\\
&= \bigl((i e_-) b\bigr)\left(Ca - S b e_-\right) + a\, i\left(C b e_- - S a\right)
&&(\because\ \text{Step 1: } N_{11}, N_{21})\\
&= i\left(C ab e_- - S b^2 e_- e_-\right) + i\left(C ab e_- - S a^2\right)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= (-i)\left(S\left(a^2 + b^2 e_- e_-\right) - (2ab)\, C e_-\right)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= (-i)\Bigl(S e_-\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}}\bigr) - (2ab)\, C e_-\Bigr)
&&(\because\ \text{the second auxiliary equality of the Preparation})\\
&= (-i)\Bigl(S e_-\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}}\bigr) - (s_1)_{\mathbb{C}}\, C e_-\Bigr)
&&(\because\ 2ab = (s_1)_{\mathbb{C}})\\
&= (-i)\Bigl(S e_-\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}}\bigr) - (s_1)_{\mathbb{C}}\, S (c_2)_{\mathbb{C}} e_-\Bigr)
&&(\because\ C = S (c_2)_{\mathbb{C}})\\
&= (-i) e_- S\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}} - (s_1)_{\mathbb{C}}(c_2)_{\mathbb{C}}\bigr)
&&(\because\ \mathbb{C}\ \text{: distributivity, and commutativity and associativity of multiplication})\\
&= (-i) e_- (s_2^*)_{\mathbb{C}}\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}} - (s_1)_{\mathbb{C}}(c_2)_{\mathbb{C}}\bigr)
&&(\because\ S\ \text{: definition})\\
&= (-i) \exp\bigl((-i)(\theta)_{\mathbb{C}}\bigr) (s_2^*)_{\mathbb{C}}\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}} - (s_1)_{\mathbb{C}}(c_2)_{\mathbb{C}}\bigr)
&&(\because\ e_-\ \text{: definition})\\
&= (-i) \exp\bigl(-(i(\theta)_{\mathbb{C}})\bigr) (s_2^*)_{\mathbb{C}}\bigl((c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} + i(\sin\theta)_{\mathbb{C}} - (s_1)_{\mathbb{C}}(c_2)_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to (\theta)_{\mathbb{C}})\bigr)
\end{aligned}`),
      paragraph([
        "This is the (2,1) entry of ",
        math(String.raw`A(\theta)`),
        " in ",
        ref("def_A_theta"),
        ".",
      ]),
      paragraph([
        "Step 6: by ",
        ref("mat_mult_associative"),
        ", the left-hand side of the claim equals ",
        math(String.raw`B_1(\theta)\bigl(B_2 B_1(\theta)\bigr) = P`),
        " regardless of how the parentheses are placed. Since by Steps 2 to 5 the 4 entries of ",
        math(String.raw`P`),
        " are equal to the corresponding entries of ",
        math(String.raw`A(\theta)`),
        ", we have ",
        math(String.raw`B_1(\theta) B_2 B_1(\theta) = A(\theta)`),
        ". Taking ",
        math(String.raw`\theta`),
        " to be ",
        math(String.raw`\tilde\theta_\mu \in \mathbb{R}`),
        " of ",
        ref("def_theta_tilde"),
        " gives the second half.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "008 章の factorization_of_A_theta は μ ∈ calM で量化された主張であり、そのままでは θ~_μ に適用できない。証明の実体（T_V_hatZ_hatY の proof の Step 1〜6）は θ ∈ R について何も μ に固有のことを使っていないので、ここでは θ ∈ R 一般の主張として立て直し、同じ行列計算を書き下した。",
        "θ を [0, 2π) 上で 60 点走査し、5 組の (K1,K2) について残差 1e-14 以下であることを数値確認済み（sagemath/check/047_claim_even_sector_T_action/check_04_T_V_plus_and_factorization.sage の (1)）。",
        "2026-08-19 の式変形統一で、Step 5 の「Step 4 とまったく同じ計算（θ → -θ）」に畳まれていた補助的な等式の導出と P_21 の整理を、Step 4 と同形の一続きの鎖（補助等式 5 段と P_21 の 6 段）へ開いた。内容・参照は変えていない。",
        "2026-11-02（全証明の SageMath 検算）: a, b, C, S と e_± := exp(±i(θ)_C) を ℂ の元として置き直し、A(θ) の実数の成分を包含の像として読んだ。本文に無かった「cosh_sinh_basic_properties の倍角公式」の参照を cosh_addition_formula・sinh_double_angle_formula と包含の積・和の保存に、行列の theorem_exp_product (n=1) を scalar_exp_product・scalar_exp_zero に付け替え、e_± = cos θ ± i sin θ を euler_formula_cos_sin から導く行を置いた。Step 4・5 の exp(±2iθ) を e_±e_± のまま扱い、Step 6 に積の結合律を引いた。主張の中身は不変。検算は sagemath/check/factorization_of_A_theta_general/。",
        "2026-11-09（Lean の通しの証明）: euler_formula_cos_sin は -iθ を -(iθ) と読む。e_- := exp((-i)(θ)_ℂ) と置いたまま引いていた準備の 5〜7 本目に、e_± の定義を展開する行と、negative_i_times_complex_is_negation_of_i_times で exp((-i)(θ)_ℂ) を exp(-(i(θ)_ℂ)) へ書き換える行を 1 行ずつ足した。主張と記号の置き方は変えていない。",
        "2026-11-10（Lean の通しの証明）: Step 2・3 の鎖は ℂ の式 (c_1)_ℂ(c_2^*)_ℂ - (s_1)_ℂ(s_2^*)_ℂ(cos θ)_ℂ で止めて def_A_theta の (1,1)・(2,2) 成分（実数の像）だと言っていたので、real_inclusion_preserves_product を 2 行、real_inclusion_preserves_difference を 1 行足して実数の像まで運んだ。証明冒頭の「A(θ) の成分に現れる実数は像として ℂ の演算にかける」を def_A_theta の読みへの参照にし、末尾の 3 行の三つの因子の積を左から括ることを書いた。主張は不変。",
        "2026-12-13: 実数の cos・sin を real_cos_sin_and_pi_used_without_proof から持ち込むことにしたので、準備の 6 本目 e_+ = (cos θ)_ℂ + i(sin θ)_ℂ を、euler_formula_cos_sin の第 1 式と第 2 式から四則で戻す鎖から、real_cos_sin_and_pi_used_without_proof の Euler の公式の 1 行に替えた。7 本目 e_- = (cos θ)_ℂ - i(sin θ)_ℂ は、e_- の定義と negative_i_times_complex_is_negation_of_i_times の後に exp_of_negative_i_real_as_cos_minus_i_sin を引く鎖にした。5 本目 e_+ + e_- = 2 cos θ は euler_formula_cos_sin の第 1 式のまま。主張は不変。",
      ],
    },
  },
  {
    id: "evensectorT_010_claim_T_V_plus_action",
    kind: "claim",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/014_even_sector_T_action.ts", ordinal: 12 },
    title: { tex: String.raw`T_{(V^{(+)})} \text{: action on } \check{Z}, \check{Y} \text{}` },
    labels: ["T_V_plus_check_Z_Y"],
    lean: ["Ising2D.TVPlus_checkZ_checkY", "Ising2D.TVPlus_apply_checkZ", "Ising2D.TVPlus_apply_checkY", "Ising2D.TVPlus_checkZ_checkY_components"],
    statement: [
      paragraph(["For ", math(String.raw`\mu \in \check{\mathcal{M}}`), " (", ref("def_check_index_set"), ")", ","]),
      displayMath(
        String.raw`\left(T_{(V^{(+)})}(\check{Z}_\mu),\; T_{(V^{(+)})}(\check{Y}_\mu)\right)
= \left(\check{Z}_\mu,\; \check{Y}_\mu\right) A\!\left(\tilde\theta_\mu\right),
\qquad \tilde\theta_\mu = \frac{2\pi\left(\mu - \tfrac12\right)}{M_{\mathrm{col}}}`,
      ),
      paragraph([
        "holds (",
        math(String.raw`T_{(V^{(+)})}`),
        " is as in ",
        ref("def_T_V_plus"),
        ", and ",
        math(String.raw`A(\theta)`),
        " is as in ",
        ref("def_A_theta"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "In what follows we abbreviate ",
        math(String.raw`\tilde\theta := \tilde\theta_\mu`),
        " and set ",
        math(String.raw`S := \left(V_1^{(+)}\right)^{1/2} \in R^\times`),
        " (",
        ref("def_V1_plus_square_root"),
        ", ",
        ref("V1_plus_half_invertible"),
        "; ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "). We use ",
        math(String.raw`B_1(\tilde\theta), B_2 \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_B1_theta_B2"),
        ", and denote the first and second columns of ",
        math(String.raw`B_1(\tilde\theta)`),
        " by ",
        math(String.raw`\beta_1, \beta_2 \in \mathrm{Mat}(2,1,\mathbb{C})`),
        ":",
      ]),
      displayMath(String.raw`\beta_1 := \begin{pmatrix}
(\cosh K_1)_{\mathbb{C}} \\
\bigl(i\,\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}
\end{pmatrix},
\qquad
\beta_2 := \begin{pmatrix}
\bigl((-i)\,\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\
(\cosh K_1)_{\mathbb{C}}
\end{pmatrix}`),
      paragraph([
        "Taking ",
        math(String.raw`\theta`),
        " to be ",
        math(String.raw`\tilde\theta`),
        " in the formula for the entries of ",
        math(String.raw`B_1(\theta)`),
        " in ",
        ref("def_B1_theta_B2"),
        ", we have ",
        math(String.raw`(\beta_j)_{l1} = \bigl(B_1(\tilde\theta)\bigr)_{lj}`),
        " for ",
        math(String.raw`l, j \in \{1, 2\}`),
        ". The product of a pair of matrices and a column of numbers ",
        math(String.raw`\begin{pmatrix}A, & B\end{pmatrix}w`),
        " (",
        math(String.raw`w \in \mathrm{Mat}(2,1,\mathbb{C})`),
        ") is that of ",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        " with the column of numbers taken to be the entries ",
        math(String.raw`w_{11}, w_{21}`),
        " of ",
        math(String.raw`w`),
        ", and the product of an element of ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " and an element of ",
        math(String.raw`\mathrm{Mat}(2,1,\mathbb{C})`),
        ", such as ",
        math(String.raw`B_2\beta_1`),
        ", is the product of ",
        ref("mat_mult"),
        ".",
      ]),
      paragraph([
        "(z) For ",
        math(String.raw`T_{(V^{(+)})}(\check{Z}_\mu)`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{(V^{(+)})}(\check{Z}_\mu)
&= T_{S}\!\left(T_{V_2}\!\left(T_{S}(\check{Z}_\mu)\right)\right)
   &&(\because\ \blkref{def_T_V_plus}) \\
&= T_{S}\!\left(T_{V_2}\!\left(
   (\cosh K_1)_{\mathbb{C}}\,\check{Z}_\mu
   + \Bigl(\bigl(i\,\exp\bigl(-i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\check{Y}_\mu\right)\right)
   &&(\because\ \blkref{T_actions_on_check_Z_Y}\ \text{: the left equality in the formula for}\ T_{S}(\check{Z}_\mu)\ \text{}) \\
&= T_{S}\!\left(T_{V_2}\!\left((\beta_1)_{11}\,\check{Z}_\mu + (\beta_1)_{21}\,\check{Y}_\mu\right)\right)
   &&(\because\ \beta_1\ \text{as set}) \\
&= T_{S}\!\left((\beta_1)_{11}\,T_{V_2}(\check{Z}_\mu) + (\beta_1)_{21}\,T_{V_2}(\check{Y}_\mu)\right)
   &&\bigl(\because\ \blkref{linearity_of_T_V2}\ (a \to (\beta_1)_{11},\ b \to (\beta_1)_{21})\bigr) \\
&= T_{S}\!\left(\begin{pmatrix}T_{V_2}(\check{Z}_\mu), & T_{V_2}(\check{Y}_\mu)\end{pmatrix}\beta_1\right)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= T_{S}\!\left(\bigl(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}B_2\bigr)\beta_1\right)
   &&(\because\ \blkref{calc_of_TxT_check_Z_Y}\ \text{, second formula}) \\
&= T_{S}\!\left(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}(B_2\beta_1)\right)
   &&(\because\ \blkref{pair_of_matrices_times_matrix_times_column_associative}) \\
&= T_{S}\!\left((B_2\beta_1)_{11}\,\check{Z}_\mu + (B_2\beta_1)_{21}\,\check{Y}_\mu\right)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= (B_2\beta_1)_{11}\,T_{S}(\check{Z}_\mu) + (B_2\beta_1)_{21}\,T_{S}(\check{Y}_\mu)
   &&\bigl(\because\ \blkref{linearity_of_T_on_check_Z_Y}\ (a \to (B_2\beta_1)_{11},\ b \to (B_2\beta_1)_{21})\bigr) \\
&= \begin{pmatrix}T_{S}(\check{Z}_\mu), & T_{S}(\check{Y}_\mu)\end{pmatrix}(B_2\beta_1)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= \bigl(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}B_1(\tilde\theta)\bigr)(B_2\beta_1)
   &&(\because\ \blkref{calc_of_TxT_check_Z_Y}\ \text{, first formula}) \\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\bigl(B_1(\tilde\theta)(B_2\beta_1)\bigr)
   &&(\because\ \blkref{pair_of_matrices_times_matrix_times_column_associative})
\end{aligned}`,
      ),
      paragraph([
        "(y) For ",
        math(String.raw`T_{(V^{(+)})}(\check{Y}_\mu)`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{(V^{(+)})}(\check{Y}_\mu)
&= T_{S}\!\left(T_{V_2}\!\left(T_{S}(\check{Y}_\mu)\right)\right)
   &&(\because\ \blkref{def_T_V_plus}) \\
&= T_{S}\!\left(T_{V_2}\!\left(
   \Bigl(\bigl((-i)\,\exp\bigl(i(\tilde\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\check{Z}_\mu
   + (\cosh K_1)_{\mathbb{C}}\,\check{Y}_\mu\right)\right)
   &&(\because\ \blkref{T_actions_on_check_Z_Y}\ \text{: the left equality in the formula for}\ T_{S}(\check{Y}_\mu)\ \text{}) \\
&= T_{S}\!\left(T_{V_2}\!\left((\beta_2)_{11}\,\check{Z}_\mu + (\beta_2)_{21}\,\check{Y}_\mu\right)\right)
   &&(\because\ \beta_2\ \text{as set}) \\
&= T_{S}\!\left((\beta_2)_{11}\,T_{V_2}(\check{Z}_\mu) + (\beta_2)_{21}\,T_{V_2}(\check{Y}_\mu)\right)
   &&\bigl(\because\ \blkref{linearity_of_T_V2}\ (a \to (\beta_2)_{11},\ b \to (\beta_2)_{21})\bigr) \\
&= T_{S}\!\left(\begin{pmatrix}T_{V_2}(\check{Z}_\mu), & T_{V_2}(\check{Y}_\mu)\end{pmatrix}\beta_2\right)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= T_{S}\!\left(\bigl(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}B_2\bigr)\beta_2\right)
   &&(\because\ \blkref{calc_of_TxT_check_Z_Y}\ \text{, second formula}) \\
&= T_{S}\!\left(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}(B_2\beta_2)\right)
   &&(\because\ \blkref{pair_of_matrices_times_matrix_times_column_associative}) \\
&= T_{S}\!\left((B_2\beta_2)_{11}\,\check{Z}_\mu + (B_2\beta_2)_{21}\,\check{Y}_\mu\right)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= (B_2\beta_2)_{11}\,T_{S}(\check{Z}_\mu) + (B_2\beta_2)_{21}\,T_{S}(\check{Y}_\mu)
   &&\bigl(\because\ \blkref{linearity_of_T_on_check_Z_Y}\ (a \to (B_2\beta_2)_{11},\ b \to (B_2\beta_2)_{21})\bigr) \\
&= \begin{pmatrix}T_{S}(\check{Z}_\mu), & T_{S}(\check{Y}_\mu)\end{pmatrix}(B_2\beta_2)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= \bigl(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}B_1(\tilde\theta)\bigr)(B_2\beta_2)
   &&(\because\ \blkref{calc_of_TxT_check_Z_Y}\ \text{, first formula}) \\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\bigl(B_1(\tilde\theta)(B_2\beta_2)\bigr)
   &&(\because\ \blkref{pair_of_matrices_times_matrix_times_column_associative})
\end{aligned}`,
      ),
      paragraph([
        "Placing the chains (z) and (y) side by side, we get, starting from the left-hand side of the claim,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\left(T_{(V^{(+)})}(\check{Z}_\mu),\ T_{(V^{(+)})}(\check{Y}_\mu)\right) \\
&= \Bigl(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\bigl(B_1(\tilde\theta)(B_2\beta_1)\bigr),\
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\bigl(B_1(\tilde\theta)(B_2\beta_2)\bigr)\Bigr)
   &&(\because\ \text{the chains (z) and (y)}) \\
&= \Bigl(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\bigl(\bigl(B_1(\tilde\theta)B_2\bigr)\beta_1\bigr),\
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\bigl(\bigl(B_1(\tilde\theta)B_2\bigr)\beta_2\bigr)\Bigr)
   &&(\because\ \blkref{mat_mult_associative}\ \text{ applied to the 2 components simultaneously}) \\
&= \left(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\bigl(\bigl(B_1(\tilde\theta)B_2\bigr)\beta_1\bigr)_{11} \\ \bigl(\bigl(B_1(\tilde\theta)B_2\bigr)\beta_1\bigr)_{21}\end{pmatrix},\
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\bigl(\bigl(B_1(\tilde\theta)B_2\bigr)\beta_2\bigr)_{11} \\ \bigl(\bigl(B_1(\tilde\theta)B_2\bigr)\beta_2\bigr)_{21}\end{pmatrix}\right)
   &&(\because\ \text{the convention for}\ \begin{pmatrix}A, & B\end{pmatrix}w\ \text{in the Preparation, applied to the 2 components simultaneously}) \\
&= \left(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\sum_{l=1}^{2} \bigl(B_1(\tilde\theta)B_2\bigr)_{1l}(\beta_1)_{l1} \\ \sum_{l=1}^{2} \bigl(B_1(\tilde\theta)B_2\bigr)_{2l}(\beta_1)_{l1}\end{pmatrix},\
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\sum_{l=1}^{2} \bigl(B_1(\tilde\theta)B_2\bigr)_{1l}(\beta_2)_{l1} \\ \sum_{l=1}^{2} \bigl(B_1(\tilde\theta)B_2\bigr)_{2l}(\beta_2)_{l1}\end{pmatrix}\right)
   &&(\because\ \blkref{mat_mult}\ \text{ applied to the 4 components simultaneously}) \\
&= \left(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\sum_{l=1}^{2} \bigl(B_1(\tilde\theta)B_2\bigr)_{1l}\bigl(B_1(\tilde\theta)\bigr)_{l1} \\ \sum_{l=1}^{2} \bigl(B_1(\tilde\theta)B_2\bigr)_{2l}\bigl(B_1(\tilde\theta)\bigr)_{l1}\end{pmatrix},\
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\sum_{l=1}^{2} \bigl(B_1(\tilde\theta)B_2\bigr)_{1l}\bigl(B_1(\tilde\theta)\bigr)_{l2} \\ \sum_{l=1}^{2} \bigl(B_1(\tilde\theta)B_2\bigr)_{2l}\bigl(B_1(\tilde\theta)\bigr)_{l2}\end{pmatrix}\right)
   &&\bigl(\because\ (\beta_j)_{l1} = \bigl(B_1(\tilde\theta)\bigr)_{lj}\bigr) \\
&= \left(\begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\bigl(\bigl(B_1(\tilde\theta)B_2\bigr)B_1(\tilde\theta)\bigr)_{11} \\ \bigl(\bigl(B_1(\tilde\theta)B_2\bigr)B_1(\tilde\theta)\bigr)_{21}\end{pmatrix},\
   \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\bigl(\bigl(B_1(\tilde\theta)B_2\bigr)B_1(\tilde\theta)\bigr)_{12} \\ \bigl(\bigl(B_1(\tilde\theta)B_2\bigr)B_1(\tilde\theta)\bigr)_{22}\end{pmatrix}\right)
   &&(\because\ \blkref{mat_mult}\ \text{ applied to the 4 components simultaneously}) \\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}\bigl(\bigl(B_1(\tilde\theta)B_2\bigr)B_1(\tilde\theta)\bigr)
   &&(\because\ \blkref{def_pair_of_matrices_times_two_by_two_matrix}) \\
&= \begin{pmatrix}\check{Z}_\mu, & \check{Y}_\mu\end{pmatrix}A(\tilde\theta_\mu)
   &&\bigl(\because\ \blkref{factorization_of_A_theta_general}\ (\theta \to \tilde\theta_\mu \in \mathbb{R})\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "008 章の T_V_hatZ_hatY の半整数運動量版。008 章はこのブロックの proof の中で B_1 B_2 B_1 = A(θ) の行列計算も行っていたが、ここではそれを factorization_of_A_theta_general として θ ∈ R 一般の独立した claim に分け、本ブロックは合成の計算だけを扱う形にした。",
        "M=2,3,4,5、μ=1..M、5 組の (K1,K2)（臨界点上・臨界点近傍を含む）について、V^{(+)} を行列指数関数から直接構成して (T(checkZ), T(checkY)) = (checkZ, checkY) A(θ~_μ) を数値確認済み（sagemath/check/047_claim_even_sector_T_action/check_04_T_V_plus_and_factorization.sage の (3)）。",
        "同じ検証で γ_2(θ~_μ) ≠ 0 が全 μ で成り立つことも数値で確認した（最小 |γ_2| は 0.56 以上）。これは章 C′ の残りの段（A(θ~) の対角化）で臨界点の例外処理が不要になることを示唆する事実であり、本章では使っていない。",
        "2026-08-19 の式変形統一で、(z), (y) の二本の鎖から得た二列を並べる等式と、B_1(θ~_μ) B_2 B_1(θ~_μ) = A(θ~_μ) の適用を、主張の左辺から始まる一続き二段の鎖と行末根拠へまとめた。内容・参照は変えていない。",
        "2026-11-17（Lean の通しの証明）: (z)・(y) の鎖の後の段落「3 行目・5 行目の線型性は、B_2 や列ベクトルの成分がスカラーであり、… による。」を削った。線型性の 2 つの主張は aŽ_μ + bY̌_μ の形にしか当たらないので、B_1(θ̃) の第 1 列・第 2 列 β_1, β_2 を準備に置き、各鎖を、T_actions_on_check_Z_Y の左の等号 → β_j の置き方 → 線型性 → def_pair_of_matrices_times_column_of_numbers → calc_of_TxT_check_Z_Y → 新しい主張 pair_of_matrices_times_matrix_times_column_associative → def_pair_of_matrices_times_column_of_numbers → 線型性 → … の 1 行 1 根拠の 12 行にした。二列を並べる鎖も、mat_mult_associative・組と数の列の積の約束・mat_mult・β_j の成分・def_pair_of_matrices_times_two_by_two_matrix の行に割った（8 行）。鎖の両端と主張は不変。導入の文の参照の一覧は行の根拠と重なるので除いた。",
      ],
    },
  },
]);
