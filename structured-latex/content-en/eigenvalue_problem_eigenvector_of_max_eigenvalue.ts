import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * The chapter "The eigenvector of V^{(+)} for the largest eigenvalue" of the part "Eigenvalue problem". It arranges the items that the
 * chapter plan (`tools/chapter-plan.ts`) assigns to this chapter in dependency order within the chapter. The last block of the chapter
 * is the block that claims the goal formula of this chapter.
 */

export default defineBlocks([
  {
    id: "heading_chapter_eigenvector_of_max_eigenvalue",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`V^{(+)}\text{: the eigenvector for the largest eigenvalue}` },
    labels: [],
  },
  {
    id: "closing_000_remark_overview",
    kind: "remark",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 2 },
    title: { tex: String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)} \text{: outline of the proof}` },
    labels: [],
    statement: [
      paragraph([
        "By ",
        ref("max_eigenvalue_of_V_plus_simple"),
        ", the largest eigenvalue ",
        math(String.raw`\check\Lambda_{\max} = \Lambda^{(1/2)}_{M_{\mathrm{col}}}`),
        " of ",
        math(String.raw`V^{(+)}`),
        " is **simple**, and its eigenspace is ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        ". Below we show that ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        " is contained in ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " of ",
        ref("def_even_eigenvectors_of_epsilon"),
        " (that is, that the eigenvalue of ",
        math(String.raw`\varepsilon`),
        " is ",
        math(String.raw`+1`),
        "). ",
        math(String.raw`V^{(+)}`),
        " is a matrix on the whole of ",
        math(String.raw`\mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        ", and of the eigenvectors corresponding to its ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " eigenvalues, only half belong to ",
        math(String.raw`\mathcal{F}^{(+)}`),
        ". Whether the eigenvector for the largest eigenvalue belongs to ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " cannot be read off from ",
        "the value ",
        math(String.raw`\check\Lambda_\epsilon`),
        " of the eigenvalue.",
      ]),
      paragraph([
        "The line of argument is as follows (",
        math(String.raw`\varepsilon`),
        " is ",
        math(String.raw`\sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", and ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " is the index of ",
        ref("check_joint_eigenspace_decomposition"),
        ". **Note that these are different objects that differ only in typeface**).",
      ]),
      list([
        [
          "(i) ",
          math(String.raw`\varepsilon`),
          " anticommutes with ",
          math(String.raw`Z_j, Y_j`),
          ", hence also with ",
          math(String.raw`\check\psi_\mu^\dagger, \check\psi_\mu`),
          ", and therefore **commutes** with ",
          math(String.raw`\check{n}_\mu`),
          " (",
          ref("epsilon_anticommutes_with_check_Z_Y"),
          ").",
        ],
        [
          "(ii) Since ",
          math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
          " is one-dimensional, ",
          math(String.raw`\varepsilon\check{Q}_\epsilon = \eta_\epsilon\check{Q}_\epsilon`),
          " (",
          math(String.raw`\eta_\epsilon \in \{+1,-1\}`),
          "). Moreover, since ",
          math(String.raw`\check\psi_\mu^\dagger`),
          " moves ",
          math(String.raw`\epsilon_\mu`),
          " from ",
          math(String.raw`0`),
          " to ",
          math(String.raw`1`),
          " and anticommutes with ",
          math(String.raw`\varepsilon`),
          ", the sign of ",
          math(String.raw`\eta`),
          " flips each time one component is changed (",
          ref("epsilon_eigenvalue_on_check_Q"),
          ").",
        ],
        [
          "(iii) Therefore ",
          math(String.raw`\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
= \eta_{(1,\dots,1)}\,\varkappa_{\mathbb{C}}`),
          " (",
          math(String.raw`\varkappa := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\tfrac{\gamma(\tilde\theta_\mu)}{2}\right)`),
          "), and ",
          math(String.raw`\varkappa`),
          " is a **positive real number** (",
          ref("trace_of_epsilon_V_plus_via_check_eigenvalues"),
          ").",
        ],
        [
          "(iv) On the other hand, ",
          math(String.raw`\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)`),
          " can be **computed directly** on the transfer-matrix side: ",
          math(String.raw`\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}} > 0`),
          " (",
          ref("trace_of_epsilon_V_plus"),
          "). All that is used is the spin sum of the one-dimensional open chain.",
        ],
        [
          "(v) Comparing the two gives ",
          math(String.raw`\eta_{(1,\dots,1)} = +1`),
          ", that is, the eigenvector for the largest eigenvalue belongs to ",
          math(String.raw`\mathcal{F}^{(+)}`),
          " (",
          ref("max_eigenvector_in_even_sector"),
          ").",
        ],
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
      ],
    },
  },
  {
    id: "closing_001_claim_epsilon_anticommutes",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 3 },
    title: { tex: String.raw`\varepsilon \text{ anticommutes with } \check{Z}, \check{Y}, \check\psi \text{}` },
    labels: ["epsilon_anticommutes_with_check_Z_Y"],
    lean: ["Ising2D.epsilon_anticomm_checkZ", "Ising2D.epsilon_anticomm_checkY", "Ising2D.epsilon_anticomm_checkZ_succ", "Ising2D.epsilon_anticomm_checkY_succ", "Ising2D.epsilon_anticomm_phase_sum", "Ising2D.epsilon_anticomm_checkPsiDag", "Ising2D.epsilon_anticomm_checkPsi", "Ising2D.epsilon_anticomm_two_term", "Ising2D.CheckFermi.commute_epsilon_nOp", "Ising2D.CheckFermi.commute_epsilon_defFactor", "Ising2D.CheckFermi.epsilon_mul_identity_eq_identity_mul_epsilon", "Ising2D.CheckFermi.commute_epsilon_Qproj", "Ising2D.CheckFermi.commute_epsilon_Qproj_succ"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " (",
        ref("def_check_index_set"),
        "). For ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \varepsilon\,Z_j = -Z_j\,\varepsilon,
\qquad \varepsilon\,Y_j = -Y_j\,\varepsilon
\qquad (j \in \{1,\dots,M_{\mathrm{col}}\})`),
        ],
        [
          math(String.raw`\text{(2)}\quad \varepsilon\,\check{Z}_\mu = -\check{Z}_\mu\,\varepsilon,
\qquad \varepsilon\,\check{Y}_\mu = -\check{Y}_\mu\,\varepsilon`),
        ],
        [
          math(String.raw`\text{(3)}\quad \varepsilon\,\check\psi_\mu^\dagger = -\check\psi_\mu^\dagger\,\varepsilon,
\qquad \varepsilon\,\check\psi_\mu = -\check\psi_\mu\,\varepsilon`),
        ],
        [
          math(String.raw`\text{(4)}\quad \varepsilon\,\check{n}_\mu = \check{n}_\mu\,\varepsilon,
\qquad \varepsilon\,\check{Q}_\epsilon = \check{Q}_\epsilon\,\varepsilon
\qquad \left(\epsilon \in \{0,1\}^{\check{\mathcal{M}}}\right)`),
        ],
      ]),
      paragraph([
        "(",
        math(String.raw`\check{n}_\mu`),
        " is from ",
        ref("def_check_number_operator"),
        ", and ",
        math(String.raw`\check{Q}_\epsilon`),
        " is from ",
        ref("check_joint_eigenspace_decomposition"),
        ".)",
      ]),
    ],
    proof: [
      paragraph([
        "(1) This is ",
        ref("epsilon_anticommutes_with_jordan_wigner_Z"),
        " and ",
        ref("epsilon_anticommutes_with_jordan_wigner_Y"),
        " cited with ",
        math(String.raw`m \to j`),
        " (",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2} \subset \mathbb{Z}_{\geq 1}`),
        ". Expressions such as ",
        math(String.raw`-Z_j\,\varepsilon`),
        " on the right-hand sides of Claims (1)(2)(3) mean ",
        math(String.raw`-\bigl(Z_j\,\varepsilon\bigr)`),
        ").",
      ]),
      paragraph([
        "(2) Let ",
        math(String.raw`(\check{W}_\mu, W)`),
        " be either ",
        math(String.raw`(\check{Z}_\mu, Z)`),
        " or ",
        math(String.raw`(\check{Y}_\mu, Y)`),
        ", and call ",
        ref("def_half_integer_checkZ"),
        " in the case of ",
        math(String.raw`\check{Z}_\mu`),
        " and ",
        ref("def_half_integer_checkY"),
        " in the case of ",
        math(String.raw`\check{Y}_\mu`),
        " \"the definition of ",
        math(String.raw`\check{W}_\mu`),
        "\". For ",
        math(String.raw`j \in \{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        ", write ",
        math(String.raw`c_j := \exp(-i(j_{\mathbb R}\tilde\theta_\mu)_{\mathbb C}) \in \mathbb{C}`),
        " (",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}`),
        ", ",
        math(String.raw`j_{\mathbb Z}`),
        ", and ",
        math(String.raw`j_{\mathbb R}`),
        " are the notation of the definition of ",
        math(String.raw`\check{W}_\mu`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\check{W}_\mu
&= \varepsilon\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\bigl(c_j W_{j_{\mathbb Z}}\bigr)
&&\bigl(\because\ \check{W}_\mu\text{: definition}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(\varepsilon\bigl(c_j W_{j_{\mathbb Z}}\bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (C \to \varepsilon)\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(c_j\bigl(\varepsilon\,W_{j_{\mathbb Z}}\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(c_j\Bigl(-\bigl(W_{j_{\mathbb Z}}\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \text{(1) with }j \to j_{\mathbb Z}\text{ applied to each term simultaneously}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(-\Bigl(c_j\bigl(W_{j_{\mathbb Z}}\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_of_negated_matrix}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(-\Bigl(\bigl(c_j W_{j_{\mathbb Z}}\bigr)\varepsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{applied to each term simultaneously}\bigr)\\
&= -\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(\bigl(c_j W_{j_{\mathbb Z}}\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_negated_matrices}\bigr)\\
&= -\Biggl(\biggl(\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\bigl(c_j W_{j_{\mathbb Z}}\bigr)\biggr)\varepsilon\Biggr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (C \to \varepsilon)\bigr)\\
&= -\bigl(\check{W}_\mu\,\varepsilon\bigr)
&&\bigl(\because\ \check{W}_\mu\text{: definition}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(3) Let ",
        math(String.raw`(\Psi, p, q)`),
        " be either of the two triples ",
        math(String.raw`\bigl(\check\psi_\mu^\dagger,\ \tfrac{-r}{2\sqrt{M_{\mathrm{col}}}\,b},\ \tfrac{1}{2\sqrt{M_{\mathrm{col}}}}\bigr)`),
        " and ",
        math(String.raw`\bigl(\check\psi_\mu,\ \tfrac{+r}{2\sqrt{M_{\mathrm{col}}}\,b},\ \tfrac{1}{2\sqrt{M_{\mathrm{col}}}}\bigr)`),
        " in the second formula of ",
        ref("def_check_fermi"),
        " (",
        math(String.raw`p, q \in \mathbb{C}`),
        " are the coefficients in that formula, and ",
        math(String.raw`\Psi = p\check{Z}_\mu + q\check{Y}_\mu`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\Psi
&= \varepsilon\bigl(p\check{Z}_\mu + q\check{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{def_check_fermi}\bigr)\\
&= \varepsilon\bigl(p\check{Z}_\mu\bigr) + \varepsilon\bigl(q\check{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\bigr)\\
&= p\bigl(\varepsilon\,\check{Z}_\mu\bigr) + q\bigl(\varepsilon\,\check{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{applied to the 2 terms simultaneously}\bigr)\\
&= p\Bigl(-\bigl(\check{Z}_\mu\,\varepsilon\bigr)\Bigr) + q\Bigl(-\bigl(\check{Y}_\mu\,\varepsilon\bigr)\Bigr)
&&\bigl(\because\ \text{(2) applied to the 2 terms simultaneously}\bigr)\\
&= \Bigl(-\Bigl(p\bigl(\check{Z}_\mu\,\varepsilon\bigr)\Bigr)\Bigr) + \Bigl(-\Bigl(q\bigl(\check{Y}_\mu\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_of_negated_matrix}\ \text{applied to the 2 terms simultaneously}\bigr)\\
&= \Bigl(-\Bigl(\bigl(p\check{Z}_\mu\bigr)\varepsilon\Bigr)\Bigr) + \Bigl(-\Bigl(\bigl(q\check{Y}_\mu\bigr)\varepsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{applied to the 2 terms simultaneously}\bigr)\\
&= -\Bigl(\bigl(p\check{Z}_\mu\bigr)\varepsilon + \bigl(q\check{Y}_\mu\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{negation_distributes_over_matrix_sum}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= -\Bigl(\bigl(p\check{Z}_\mu + q\check{Y}_\mu\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= -\bigl(\Psi\,\varepsilon\bigr)
&&\bigl(\because\ \blkref{def_check_fermi}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(4) By ",
        ref("def_check_index_set"),
        " (2), ",
        math(String.raw`M_{\mathrm{col}}+1-\mu \in \check{\mathcal{M}}`),
        ", so (3) gives ",
        math(String.raw`\varepsilon\,\check\psi_\mu^\dagger = -\bigl(\check\psi_\mu^\dagger\,\varepsilon\bigr)`),
        " and ",
        math(String.raw`\varepsilon\,\check\psi_{M_{\mathrm{col}}+1-\mu} = -\bigl(\check\psi_{M_{\mathrm{col}}+1-\mu}\,\varepsilon\bigr)`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\check{n}_\mu
&= \varepsilon\bigl(\check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu}\bigr)
&&\bigl(\because\ \blkref{def_check_number_operator}\bigr)\\
&= \bigl(\check\psi_\mu^\dagger\,\check\psi_{M_{\mathrm{col}}+1-\mu}\bigr)\varepsilon
&&\bigl(\because\ \blkref{product_of_anticommuting_matrices_commutes}\ (G \to \varepsilon,\ X \to \check\psi_\mu^\dagger,\ Y \to \check\psi_{M_{\mathrm{col}}+1-\mu})\text{. The assumptions are the 2 formulas of (3) above}\bigr)\\
&= \check{n}_\mu\,\varepsilon
&&\bigl(\because\ \blkref{def_check_number_operator}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Let ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", and for ",
        math(String.raw`\nu \in \check{\mathcal{M}}`),
        ", write ",
        math(String.raw`A_\nu := \epsilon_\nu\,\check{n}_\nu + (1-\epsilon_\nu)\left(I - \check{n}_\nu\right)`),
        " for the factor in the definition of ",
        math(String.raw`\check{Q}_\epsilon`),
        " in ",
        ref("check_joint_eigenspace_decomposition"),
        " (",
        math(String.raw`\epsilon_\nu`),
        " and ",
        math(String.raw`1-\epsilon_\nu`),
        " are the scalars of that definition). First, ",
        math(String.raw`\varepsilon`),
        " and ",
        math(String.raw`I`),
        " commute.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,I
&= \varepsilon
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)\\
&= I\,\varepsilon
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "From this and the above ",
        math(String.raw`\varepsilon\,\check{n}_\nu = \check{n}_\nu\,\varepsilon`),
        " (",
        math(String.raw`\mu \to \nu`),
        "), the following 3 formulas hold.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\left(I - \check{n}_\nu\right) &= \left(I - \check{n}_\nu\right)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_difference}\ (G \to \varepsilon,\ X \to I,\ W \to \check{n}_\nu)\text{. The assumptions are }\varepsilon I = I\varepsilon\text{ and }\varepsilon\check{n}_\nu = \check{n}_\nu\varepsilon\bigr)\\
\varepsilon\bigl(\epsilon_\nu\,\check{n}_\nu\bigr) &= \bigl(\epsilon_\nu\,\check{n}_\nu\bigr)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ c \to \epsilon_\nu,\ X \to \check{n}_\nu)\text{. The assumption is }\varepsilon\check{n}_\nu = \check{n}_\nu\varepsilon\bigr)\\
\varepsilon\Bigl((1-\epsilon_\nu)\left(I - \check{n}_\nu\right)\Bigr) &= \Bigl((1-\epsilon_\nu)\left(I - \check{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ c \to 1-\epsilon_\nu,\ X \to I - \check{n}_\nu)\text{. The assumption is the first line}\bigr)
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,A_\nu
&= \varepsilon\Bigl(\epsilon_\nu\,\check{n}_\nu + (1-\epsilon_\nu)\left(I - \check{n}_\nu\right)\Bigr)
&&\bigl(\because\ A_\nu\text{ as set}\bigr)\\
&= \varepsilon\bigl(\epsilon_\nu\,\check{n}_\nu\bigr) + \varepsilon\Bigl((1-\epsilon_\nu)\left(I - \check{n}_\nu\right)\Bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\bigr)\\
&= \bigl(\epsilon_\nu\,\check{n}_\nu\bigr)\varepsilon + \Bigl((1-\epsilon_\nu)\left(I - \check{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \text{the second and third lines of the 3 formulas above, applied to the 2 terms simultaneously}\bigr)\\
&= \Bigl(\epsilon_\nu\,\check{n}_\nu + (1-\epsilon_\nu)\left(I - \check{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= A_\nu\,\varepsilon
&&\bigl(\because\ A_\nu\text{ as set}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "holds for all ",
        math(String.raw`\nu \in \check{\mathcal{M}}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\check{Q}_\epsilon
&= \varepsilon\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu
&&\bigl(\because\ \blkref{check_joint_eigenspace_decomposition}\text{: the definition of }\check{Q}_\epsilon\text{, and }A_\nu\text{ as set}\bigr)\\
&= \Bigl(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu\Bigr)\varepsilon
&&\bigl(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to \varepsilon,\ A_j \to A_\nu)\bigr)\\
&= \check{Q}_\epsilon\,\varepsilon
&&\bigl(\because\ \blkref{check_joint_eigenspace_decomposition}\text{: the definition of }\check{Q}_\epsilon\text{, and }A_\nu\text{ as set}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "ε が Z_j, Y_j と反可換であることは epsilon_anticommutes_with_jordan_wigner_Z・epsilon_anticommutes_with_jordan_wigner_Y（σ_k^x とは可換、σ_k^y, σ_k^z とは反可換から従う）である。ε が V_1, V_2 と可換であることと、Z_j, Y_j と反可換であることは矛盾しない（V_1, V_2 の指数の中身は Z, Y の 2 次式である）。",
        "2026-11-04（全証明の SageMath 検算）: (1) の鎖が引いていた「epsilon_commutes_with_transfer_matrices の Step 1」は本文に無いブロックの段だった（その内容は 2026-11-02 に epsilon_anticommutes_with_jordan_wigner_Z・_Y へ切り出されている）。(1) をその二つの主張の引用にした。(2) の鎖が引いていた def_half_integer_modes は θ̃_{1−μ} = −θ̃_μ の主張で Ž の定義ではなかったので、def_half_integer_checkZ・def_half_integer_checkY に直し、項の順序を定義どおり exp(…)Z_{j_Z} にした。(2)(3) の「積の ℂ 線型性」の行を finite_sum_of_matrices_distributes_in_left/right_factor・scalar_multiple_factors_out_of_left/right_factor・scalar_multiple_of_negated_matrix・finite_sum_of_negated_matrices・negation_distributes_over_matrix_sum の一行ずつに分け、散文の「Y̌_μ も同じ計算」を (W̌_μ, W) ∈ {(Ž_μ, Z), (Y̌_μ, Y)} の一本の鎖に、(3) の ψ̌_μ を (Ψ, p, q) の一本の鎖に含めた。(4) の ň_μ の鎖を product_of_anticommuting_matrices_commutes の引用に、Q̌_ε の散文を εI = Iε の鎖、commuting_with_difference・commuting_with_scalar_multiple を引く 3 式、分配則の鎖と matrix_commuting_with_each_factor_commutes_with_finite_product の鎖にした。主張は変えていない。",
        "数値検証: sagemath/check/epsilon_anticommutes_with_check_Z_Y/（厳密計算）。旧い浮動小数点の検算 sagemath/check/053_claim_even_sector_closing/check_01 も残っている。",
      ],
    },
  },
  {
    id: "closing_002_claim_epsilon_eigenvalue_on_check_Q",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 4 },
    title: { tex: String.raw`\varepsilon\check{Q}_\epsilon = \eta_\epsilon\check{Q}_\epsilon
\text{ and the sign-flip rule}` },
    labels: ["epsilon_eigenvalue_on_check_Q"],
    lean: ["Ising2D.CheckFermi.epsilon_eigenvalue_on_check_Q", "Ising2D.CheckFermi.epsilon_mul_Qproj", "Ising2D.CheckFermi.eta_mem", "Ising2D.CheckFermi.eta_unique", "Ising2D.CheckFermi.exists_eta", "Ising2D.CheckFermi.exists_eta_with_generator", "Ising2D.CheckFermi.Qproj_mulVec_epsilon_mulVec_generator", "Ising2D.CheckFermi.generator_eq_eta_mul_eta_smul", "Ising2D.CheckFermi.eta_mul_eta_sub_one_smul_generator", "Ising2D.CheckFermi.eta_mem_of_mul_self_sub_one", "Ising2D.CheckFermi.epsilon_mul_Qproj_mulVec", "Ising2D.CheckFermi.epsilon_mul_Qproj_eq_smul_of_mulVec", "Ising2D.CheckFermi.smul_generator_eq_eta_smul", "Ising2D.CheckFermi.eta_insert", "Ising2D.CheckFermi.epsilon_mulVec_generator_eq_eta_smul", "Ising2D.CheckFermi.nOp_mulVec_generator_eq_zero", "Ising2D.CheckFermi.ann_mulVec_cre_mulVec_generator", "Ising2D.CheckFermi.cre_mulVec_generator_ne_zero", "Ising2D.CheckFermi.nOp_mul_cre", "Ising2D.CheckFermi.defFactor_of_notMem", "Ising2D.CheckFermi.defFactor_of_mem", "Ising2D.CheckFermi.defFactor_insert_of_ne", "Ising2D.CheckFermi.commute_defFactor_of_commute", "Ising2D.CheckFermi.nOp_mul_defFactor", "Ising2D.CheckFermi.defFactor_mul_defFactor", "Ising2D.CheckFermi.cre_mul_defFactor_of_ne", "Ising2D.CheckFermi.cre_mul_omittingDefFactor", "Ising2D.CheckFermi.defFactor_mulVec_generator_of_notMem", "Ising2D.CheckFermi.omittingDefFactor_mulVec_generator", "Ising2D.CheckFermi.Qproj_insert_mulVec_cre_mulVec_generator", "Ising2D.CheckFermi.Qproj_insert_mulVec_cre_mulVec_of_notMem", "Ising2D.CheckFermi.epsilon_mulVec_cre_mulVec_generator", "Ising2D.CheckFermi.eta_insert_smul_cre_mulVec_generator", "Ising2D.CheckFermi.eta_eq_eta_univ_mul", "Ising2D.CheckFermi.eta_eq_eta_univ_mul_of_sub_card", "Ising2D.CheckFermi.parityFactor_mul_Qproj", "Ising2D.CheckFermi.parityFactor_mul_Qproj_of_mem", "Ising2D.CheckFermi.parityFactor_mul_Qproj_of_notMem", "Ising2D.CheckFermi.finProdLeft_mul_Qproj", "Ising2D.CheckFermi.neg_one_pow_mul_self", "Ising2D.CheckFermi.epsilon_mul_Qproj_eq_smul_parityProd_mul", "Ising2D.CheckFermi.epsilon_eq_parityProd_succ", "Ising2D.CheckFermi.epsilon_eq_parityProd"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", set ",
        math(String.raw`|\epsilon| := \#\{\mu \in \check{\mathcal{M}} \mid \epsilon_\mu = 1\}`),
        ". Then the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \exists!\,\eta_\epsilon \in \{+1,-1\}:\quad
\varepsilon\,\check{Q}_\epsilon = \eta_\epsilon\,\check{Q}_\epsilon`),
        ],
        [
          math(String.raw`\text{(2)}\quad \epsilon_\mu = 0 \ \Longrightarrow\
\eta_{\epsilon[\mu\to1]} = -\eta_\epsilon`),
          ". Here ",
          math(String.raw`\epsilon[\mu\to1]`),
          " denotes ",
          math(String.raw`\epsilon`),
          " with only its ",
          math(String.raw`\mu`),
          "-th entry replaced by ",
          math(String.raw`1`),
          ".",
        ],
        [
          math(String.raw`\text{(3)}\quad \eta_\epsilon
= \eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        ],
        [
          math(String.raw`\text{(4)}\quad \varepsilon
= \eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)`),
        ],
      ]),
      paragraph([
        "**At this stage the value of ",
        math(String.raw`\eta_{(1,\dots,1)}`),
        " is not determined.** It is determined by ",
        ref("trace_of_epsilon_V_plus"),
        " and ",
        ref("max_eigenvector_in_even_sector"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "(1) By ",
        ref("check_joint_eigenspace_decomposition"),
        " (4), ",
        math(String.raw`\dim_{\mathbb{C}}\mathrm{im}\,\check{Q}_\epsilon = 1`),
        ", so ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon = \mathbb{C}q`),
        " for some ",
        math(String.raw`q \neq 0`),
        ". Since ",
        math(String.raw`q \in \mathrm{im}\,\check{Q}_\epsilon`),
        ", we have ",
        math(String.raw`q = \check{Q}_\epsilon x`),
        " for some ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        ". First we check that ",
        math(String.raw`\check{Q}_\epsilon q = q`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon q
&= \check{Q}_\epsilon\left(\check{Q}_\epsilon x\right)
   \quad (\because q = \check{Q}_\epsilon x \text{ as set}) \\
&= \left(\check{Q}_\epsilon\check{Q}_\epsilon\right)x
   \quad (\because \blkref{mat_mult_associative}) \\
&= \check{Q}_\epsilon x
   \quad (\because \blkref{check_joint_eigenspace_decomposition}\text{ (1): }
   \check{Q}_\epsilon^2 = \check{Q}_\epsilon) \\
&= q
   \quad (\because q = \check{Q}_\epsilon x \text{ as set})
\end{aligned}`,
      ),
      paragraph([
        "Next, by ",
        ref("epsilon_anticommutes_with_check_Z_Y"),
        " (4), ",
        math(String.raw`\varepsilon\check{Q}_\epsilon = \check{Q}_\epsilon\varepsilon`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_\epsilon\left(\varepsilon q\right)
&= \left(\check{Q}_\epsilon\varepsilon\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\varepsilon\check{Q}_\epsilon\right)q
   \quad (\because \blkref{epsilon_anticommutes_with_check_Z_Y}\text{ (4)}) \\
&= \varepsilon\left(\check{Q}_\epsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon q
   \quad (\because \text{shown above: } \check{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`\varepsilon q \in \mathrm{im}\,\check{Q}_\epsilon = \mathbb{C}q`),
        ", and ",
        math(String.raw`\varepsilon q = \eta q`),
        " for a uniquely determined ",
        math(String.raw`\eta \in \mathbb{C}`),
        " (since ",
        math(String.raw`q \neq 0`),
        "). The following computation shows ",
        math(String.raw`\eta^2 = 1`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= Iq
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \left(\varepsilon\varepsilon\right)q
   \quad (\because \blkref{epsilon_square_and_eigenvalues}\text{: }\varepsilon^2=I) \\
&= \varepsilon\left(\varepsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(\eta q\right)
   \quad (\because \varepsilon q=\eta q\text{ as set}) \\
&= \eta\left(\varepsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \eta\left(\eta q\right)
   \quad (\because \varepsilon q=\eta q\text{ as set}) \\
&= \left(\eta\eta\right)q
   \quad (\because \blkref{scalar_multiple_is_associative})
\end{aligned}`,
      ),
      paragraph([
        "From the two ends of the computation above we get ",
        math(String.raw`q = (\eta\eta)q`),
        ". Using this,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\eta\eta-1\right)q
&= (\eta\eta)q - 1q
   \quad (\because \blkref{difference_of_scalar_multiples_of_one_matrix}) \\
&= q - 1q
   \quad (\because \text{the computation above: } q = (\eta\eta)q) \\
&= q - q
   \quad (\because \blkref{scalar_multiple_by_one}) \\
&= O
   \quad (\because \blkref{matrix_difference_zero_iff_equal})
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`q \neq 0`),
        ", we have ",
        math(String.raw`q_k \neq 0`),
        " for some ",
        math(String.raw`k \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        ", and the ",
        math(String.raw`k`),
        "-th entry of the above equation is, by ",
        ref("def_matrix_scalar_multiple"),
        ", ",
        math(String.raw`(\eta\eta-1)\,q_k = 0`),
        ". By ",
        ref("complex_numbers_form_a_field"),
        ", ",
        math(String.raw`\mathbb{C}`),
        " is a field, so ",
        math(String.raw`\eta\eta-1 = 0`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\eta-1)(\eta+1)
&= (\eta-1)\eta + (\eta-1)\cdot 1
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: left distributivity}) \\
&= (\eta-1)\eta + (\eta-1)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}\ (z \cdot 1_{\mathbb{C}} = z,\ z \to \eta-1)) \\
&= \left(\eta + (-1)\right)\eta + \left(\eta + (-1)\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to \eta,\ w \to 1)\text{ applied at 2 places simultaneously}) \\
&= \left(\eta\eta + (-1)\eta\right) + \left(\eta + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: right distributivity}\ ((b+c)a = ba+ca,\ a \to \eta,\ b \to \eta,\ c \to -1)) \\
&= \left(\eta\eta + \left(-(1\eta)\right)\right) + \left(\eta + (-1)\right)
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to 1,\ w \to \eta)) \\
&= \left(\eta\eta + (-\eta)\right) + \left(\eta + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}\ (1_{\mathbb{C}} \cdot z = z,\ z \to \eta)) \\
&= \eta\eta + \left((-\eta) + \left(\eta + (-1)\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: associativity of addition}) \\
&= \eta\eta + \left(\left((-\eta) + \eta\right) + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: associativity of addition, from the right-hand side to the left-hand side}) \\
&= \eta\eta + \left(0_{\mathbb{C}} + (-1)\right)
   \quad (\because \blkref{negation_plus_self_is_zero_in_cc}\ (x \to \eta)) \\
&= \eta\eta + (-1)
   \quad (\because \blkref{complex_zero_plus_is_original}\ (z \to -1)) \\
&= \eta\eta - 1
   \quad (\because \blkref{def_complex_difference}\ (z \to \eta\eta,\ w \to 1)\text{ from the right-hand side to the left-hand side}) \\
&= 0
   \quad (\because \text{shown above: } \eta\eta-1=0)
\end{aligned}`,
      ),
      paragraph([
        "Hence, since ",
        math(String.raw`\mathbb{C}`),
        " is a field, ",
        math(String.raw`\eta-1=0`),
        " or ",
        math(String.raw`\eta+1=0`),
        ", that is, ",
        math(String.raw`\eta \in \{+1,-1\}`),
        ".",
      ]),
      paragraph([
        "Next we prove the matrix equality. Let ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        ". Since ",
        math(String.raw`\check{Q}_\epsilon x \in \mathrm{im}\,\check{Q}_\epsilon = \mathbb{C}q`),
        ", we have ",
        math(String.raw`\check{Q}_\epsilon x = cq`),
        " for some ",
        math(String.raw`c \in \mathbb{C}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\varepsilon\check{Q}_\epsilon\right)x
&= \varepsilon\left(\check{Q}_\epsilon x\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(cq\right)
   \quad (\because \check{Q}_\epsilon x = cq\text{ as set}) \\
&= c\left(\varepsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= c\left(\eta q\right)
   \quad (\because \varepsilon q=\eta q\text{ as set}) \\
&= (c\eta)q
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= (\eta c)q
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}) \\
&= \eta\left(cq\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \eta\left(\check{Q}_\epsilon x\right)
   \quad (\because \check{Q}_\epsilon x = cq\text{ as set}) \\
&= \left(\eta\check{Q}_\epsilon\right)x
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor})
\end{aligned}`,
      ),
      paragraph([
        "Let ",
        math(String.raw`N := 2^{M_{\mathrm{col}}}`),
        " and let ",
        math(String.raw`e_k`),
        " be the ",
        math(String.raw`k`),
        "-th column of ",
        math(String.raw`I`),
        " (",
        ref("def_identity_matrix"),
        "). Then ",
        math(String.raw`I = \left[\,e_1\ \cdots\ e_N\,\right]`),
        ", and applying the above equality with ",
        math(String.raw`x \to e_1,\dots,e_N`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\check{Q}_\epsilon
&= \left(\varepsilon\check{Q}_\epsilon\right)I
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \left(\varepsilon\check{Q}_\epsilon\right)\left[\,e_1\ \cdots\ e_N\,\right]
   \quad (\because I = \left[\,e_1\ \cdots\ e_N\,\right]) \\
&= \left[\,\left(\varepsilon\check{Q}_\epsilon\right)e_1\ \cdots\ \left(\varepsilon\check{Q}_\epsilon\right)e_N\,\right]
   \quad (\because \blkref{mat_columnwise}) \\
&= \left[\,\left(\eta\check{Q}_\epsilon\right)e_1\ \cdots\ \left(\eta\check{Q}_\epsilon\right)e_N\,\right]
   \quad (\because \text{the above equality applied at } N \text{ places simultaneously}) \\
&= \left(\eta\check{Q}_\epsilon\right)\left[\,e_1\ \cdots\ e_N\,\right]
   \quad (\because \blkref{mat_columnwise}) \\
&= \left(\eta\check{Q}_\epsilon\right)I
   \quad (\because I = \left[\,e_1\ \cdots\ e_N\,\right]) \\
&= \eta\check{Q}_\epsilon
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "We prove uniqueness. Suppose that ",
        math(String.raw`\eta' \in \{+1,-1\}`),
        " satisfies ",
        math(String.raw`\varepsilon\check{Q}_\epsilon = \eta'\check{Q}_\epsilon`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\eta' q
&= \eta'\left(\check{Q}_\epsilon q\right)
   \quad (\because \text{shown above: } \check{Q}_\epsilon q = q) \\
&= \left(\eta'\check{Q}_\epsilon\right)q
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(\varepsilon\check{Q}_\epsilon\right)q
   \quad (\because \eta'\text{: assumption}) \\
&= \varepsilon\left(\check{Q}_\epsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon q
   \quad (\because \text{shown above: } \check{Q}_\epsilon q = q) \\
&= \eta q
   \quad (\because \varepsilon q=\eta q\text{ as set})
\end{aligned}`,
      ),
      paragraph([
        "and since ",
        math(String.raw`q \neq 0`),
        ", the uniqueness of the ",
        math(String.raw`\eta`),
        " with ",
        math(String.raw`\varepsilon q = \eta q`),
        " gives ",
        math(String.raw`\eta' = \eta`),
        ". We write ",
        math(String.raw`\eta_\epsilon`),
        " for this ",
        math(String.raw`\eta`),
        ".",
      ]),
      paragraph([
        "(2) Let ",
        math(String.raw`\epsilon_\mu = 0`),
        ", and let ",
        math(String.raw`q`),
        " be an element of ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " other than ",
        math(String.raw`0`),
        ". By the idempotence in ",
        ref("check_joint_eigenspace_decomposition"),
        " (1), ",
        math(String.raw`\check{Q}_\epsilon q = q`),
        ". By (1),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon q
&= \varepsilon\left(\check{Q}_\epsilon q\right)
   \quad (\because \check{Q}_\epsilon q=q) \\
&= \left(\varepsilon\check{Q}_\epsilon\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\eta_\epsilon\check{Q}_\epsilon\right)q
   \quad (\because \text{(1)}) \\
&= \eta_\epsilon\left(\check{Q}_\epsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \eta_\epsilon q
   \quad (\because \check{Q}_\epsilon q=q)
\end{aligned}`,
      ),
      paragraph([
        "**In what follows we use only ",
        math(String.raw`q \neq 0`),
        " and ",
        math(String.raw`\check{Q}_\epsilon q = q`),
        ", and we do not use that ",
        math(String.raw`\mathrm{im}\,\check{Q}_\epsilon`),
        " or ",
        math(String.raw`\mathrm{im}\,\check{Q}_{\epsilon[\mu\to1]}`),
        " is one-dimensional** (one-dimensionality is needed only in (1), to obtain the existence of ",
        math(String.raw`\eta_\epsilon`),
        ").",
      ]),
      paragraph([
        "Step 1 (",
        math(String.raw`\check\psi_\mu^\dagger q \neq 0`),
        "). Since ",
        math(String.raw`\epsilon_\mu = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\mu q
&= \check{n}_\mu\left(\check{Q}_\epsilon q\right)
   \quad (\because \check{Q}_\epsilon q = q) \\
&= \left(\check{n}_\mu\check{Q}_\epsilon\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\epsilon_\mu\check{Q}_\epsilon\right)q
   \quad (\because \blkref{check_joint_eigenspace_decomposition}\text{ (3)}) \\
&= \left(0_{\mathbb{C}}\check{Q}_\epsilon\right)q
   \quad (\because \epsilon_\mu = 0) \\
&= Oq
   \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= 0
   \quad (\because \blkref{zero_matrix_is_left_zero_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "Using this together with ",
        ref("check_number_operator_idempotent"),
        " (2), namely ",
        math(String.raw`\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\mu^\dagger = I - \check{n}_\mu`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check\psi_{M_{\mathrm{col}}+1-\mu}\left(\check\psi_\mu^\dagger q\right)
&= \left(\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(I - \check{n}_\mu\right)q
   \quad (\because \blkref{check_number_operator_idempotent}\text{ (2)}) \\
&= Iq - \check{n}_\mu q
   \quad (\because \blkref{matrix_difference_mul_vector}) \\
&= q - \check{n}_\mu q
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= q-0
   \quad (\because \text{the above } \check n_\mu q=0) \\
&= q
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "Suppose that ",
        math(String.raw`\check\psi_\mu^\dagger q = 0`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= \check\psi_{M_{\mathrm{col}}+1-\mu}\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \text{the computation above}) \\
&= \check\psi_{M_{\mathrm{col}}+1-\mu}\,0
   \quad (\because \text{the assumption } \check\psi_\mu^\dagger q = 0) \\
&= 0
   \quad (\because \blkref{zero_matrix_is_right_zero_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "which contradicts ",
        math(String.raw`q \neq 0`),
        ". Hence ",
        math(String.raw`\check\psi_\mu^\dagger q \neq 0`),
        ".",
      ]),
      paragraph([
        "Step 2 (",
        math(String.raw`\check{Q}_{\epsilon'}\left(\check\psi_\mu^\dagger q\right) = \check\psi_\mu^\dagger q`),
        ", ",
        math(String.raw`\epsilon' := \epsilon[\mu\to1]`),
        "). First we show ",
        math(String.raw`\check{n}_\mu\check\psi_\mu^\dagger = \check\psi_\mu^\dagger`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{n}_\mu\,\check\psi_\mu^\dagger
&= \left(\check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}\right)\check\psi_\mu^\dagger
   \quad (\because \blkref{def_check_number_operator}) \\
&= \check\psi_\mu^\dagger\left(\check\psi_{M_{\mathrm{col}}+1-\mu}\check\psi_\mu^\dagger\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \check\psi_\mu^\dagger\left(I - \check{n}_\mu\right)
   \quad (\because \blkref{check_number_operator_idempotent}\text{ (2)}) \\
&= \check\psi_\mu^\dagger\left(I + \left(-\check{n}_\mu\right)\right)
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \check\psi_\mu^\dagger I + \check\psi_\mu^\dagger\left(-\check{n}_\mu\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \check\psi_\mu^\dagger I + \left(-\left(\check\psi_\mu^\dagger\check{n}_\mu\right)\right)
   \quad (\because \blkref{negation_factors_out_of_right_factor}) \\
&= \check\psi_\mu^\dagger I - \check\psi_\mu^\dagger\check{n}_\mu
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \check\psi_\mu^\dagger - \check\psi_\mu^\dagger\check{n}_\mu
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \check\psi_\mu^\dagger
   - \check\psi_\mu^\dagger\left(\check\psi_\mu^\dagger\check\psi_{M_{\mathrm{col}}+1-\mu}\right)
   \quad (\because \blkref{def_check_number_operator}) \\
&= \check\psi_\mu^\dagger
   - \left(\check\psi_\mu^\dagger\check\psi_\mu^\dagger\right)\check\psi_{M_{\mathrm{col}}+1-\mu}
   \quad (\because \blkref{mat_mult_associative}) \\
&= \check\psi_\mu^\dagger - O\,\check\psi_{M_{\mathrm{col}}+1-\mu}
   \quad (\because \blkref{check_number_operator_idempotent}\text{ (1): }
   \left(\check\psi_\mu^\dagger\right)^2 = O) \\
&= \check\psi_\mu^\dagger - O
   \quad (\because \blkref{zero_matrix_is_left_zero_of_mat_mult}) \\
&= \check\psi_\mu^\dagger
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`\delta \in \{\epsilon, \epsilon'\}`),
        " and ",
        math(String.raw`\nu \in \check{\mathcal{M}}`),
        ", set ",
        math(String.raw`A_\nu^{\delta} := \delta_\nu\,\check{n}_\nu + (1-\delta_\nu)\left(I - \check{n}_\nu\right)`),
        ". By the definition of ",
        math(String.raw`\check{Q}_\delta`),
        " in ",
        ref("check_joint_eigenspace_decomposition"),
        ", ",
        math(String.raw`\check{Q}_\delta = \prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\delta}`),
        ". For ",
        math(String.raw`\nu \neq \mu`),
        " we have ",
        math(String.raw`\epsilon'_\nu = \epsilon_\nu`),
        ", so ",
        math(String.raw`A_\nu^{\epsilon'} = A_\nu^{\epsilon}`),
        ", and below we write this as ",
        math(String.raw`A_\nu`),
        ". For the ",
        math(String.raw`\mu`),
        "-th factor, since ",
        math(String.raw`\epsilon_\mu = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon}
&= 0_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}-0_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad (\because \epsilon_\mu=0) \\
&= 0_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(0_{\mathbb{C}}\right)\right)\right)\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{def_complex_difference}) \\
&= 0_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 0_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{multiply_by_minus_one}) \\
&= 0_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+0_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= 0_{\mathbb{C}}\,\check{n}_\mu + 1_{\mathbb{C}}\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{: additive identity}) \\
&= O + 1_{\mathbb{C}}\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= O + \left(I - \check{n}_\mu\right)
  \quad (\because \blkref{scalar_multiple_by_one}) \\
&= I - \check{n}_\mu
  \quad (\because \blkref{zero_matrix_plus_matrix})
\end{aligned}`,
      ),
      paragraph([
        "and, since ",
        math(String.raw`\epsilon'_\mu = 1`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon'}
&= 1_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}-1_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad (\because \epsilon'_\mu=1) \\
&= 1_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(1_{\mathbb{C}}\right)\right)\right)\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{def_complex_difference}) \\
&= 1_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 1_{\mathbb{C}}\right)\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{multiply_by_minus_one}) \\
&= 1_{\mathbb{C}}\,\check{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\right)\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}) \\
&= 1_{\mathbb{C}}\,\check{n}_\mu + 0_{\mathbb{C}}\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{: additive inverse}) \\
&= \check{n}_\mu + 0_{\mathbb{C}}\left(I - \check{n}_\mu\right)
  \quad (\because \blkref{scalar_multiple_by_one}) \\
&= \check{n}_\mu + O
  \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= \check{n}_\mu
  \quad (\because \blkref{matrix_plus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "Next we show commutativity. Let ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", ",
        math(String.raw`\nu \in \check{\mathcal{M}}`),
        ", and ",
        math(String.raw`\delta \in \{\epsilon,\epsilon'\}`),
        " satisfy ",
        math(String.raw`X\check{n}_\nu = \check{n}_\nu X`),
        ". From ",
        math(String.raw`XI = X = IX`),
        " (",
        ref("identity_matrix_is_right_unit_of_mat_mult"),
        " and ",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        ") and ",
        ref("commuting_with_difference"),
        ", we get ",
        math(String.raw`X\left(I-\check{n}_\nu\right) = \left(I-\check{n}_\nu\right)X`),
        ", and by ",
        ref("commuting_with_scalar_multiple"),
        ", ",
        math(String.raw`X\left(\delta_\nu\check{n}_\nu\right) = \left(\delta_\nu\check{n}_\nu\right)X`),
        " and ",
        math(String.raw`X\left((1-\delta_\nu)\left(I-\check{n}_\nu\right)\right) = \left((1-\delta_\nu)\left(I-\check{n}_\nu\right)\right)X`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
XA_\nu^{\delta}
&= X\left(\delta_\nu\check{n}_\nu + (1-\delta_\nu)\left(I-\check{n}_\nu\right)\right)
   \quad (\because A_\nu^{\delta}\text{ as set}) \\
&= X\left(\delta_\nu\check{n}_\nu\right) + X\left((1-\delta_\nu)\left(I-\check{n}_\nu\right)\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \left(\delta_\nu\check{n}_\nu\right)X + \left((1-\delta_\nu)\left(I-\check{n}_\nu\right)\right)X
   \quad (\because \text{the above 2 formulas}) \\
&= \left(\delta_\nu\check{n}_\nu + (1-\delta_\nu)\left(I-\check{n}_\nu\right)\right)X
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= A_\nu^{\delta}X
   \quad (\because A_\nu^{\delta}\text{ as set})
\end{aligned}`,
      ),
      paragraph([
        "Applying this with ",
        math(String.raw`X \to \check{n}_\kappa`),
        " (",
        math(String.raw`\kappa \in \check{\mathcal{M}}`),
        "; ",
        ref("check_number_operators_commute"),
        " (2); for ",
        math(String.raw`\kappa = \nu`),
        " both sides are the same product ",
        math(String.raw`\check{n}_\nu\check{n}_\nu`),
        ") gives ",
        math(String.raw`\check{n}_\kappa A_\nu^{\delta} = A_\nu^{\delta}\check{n}_\kappa`),
        ", and applying it further with ",
        math(String.raw`X \to A_\kappa^{\delta}`),
        " gives ",
        math(String.raw`A_\kappa^{\delta}A_\nu^{\delta} = A_\nu^{\delta}A_\kappa^{\delta}`),
        " (commutativity of the factors). Also, for ",
        math(String.raw`\nu \neq \mu`),
        ", by ",
        ref("check_number_operators_commute"),
        " (1), ",
        math(String.raw`\check\psi_\mu^\dagger\check{n}_\nu = \check{n}_\nu\check\psi_\mu^\dagger`),
        ", so applying it with ",
        math(String.raw`X \to \check\psi_\mu^\dagger`),
        " gives ",
        math(String.raw`\check\psi_\mu^\dagger A_\nu = A_\nu\check\psi_\mu^\dagger`),
        ". Setting ",
        math(String.raw`\Pi' := \prod_{\nu=1,\ \nu\neq\mu}^{M_{\mathrm{col}}}A_\nu`),
        " (",
        ref("def_finite_product_of_matrices_omitting_one_index"),
        " (",
        math(String.raw`r \to M_{\mathrm{col}},\ \nu \to \mu`),
        "); ",
        math(String.raw`\Pi' = \prod_{j=1}^{M_{\mathrm{col}}-1}A_{s(j)}`),
        " with ",
        math(String.raw`s(j) \neq \mu`),
        "), we have, by ",
        ref("matrix_commuting_with_each_factor_commutes_with_finite_product"),
        ", ",
        math(String.raw`\check\psi_\mu^\dagger\Pi' = \Pi'\check\psi_\mu^\dagger`),
        ". Using all this, we prove the following 3 formulas.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon}q
&= \left(I - \check{n}_\mu\right)q
   \quad (\because \text{the above } A_\mu^{\epsilon} = I - \check{n}_\mu) \\
&= Iq - \check{n}_\mu q
   \quad (\because \blkref{matrix_difference_mul_vector}) \\
&= q - \check{n}_\mu q
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= q - 0
   \quad (\because \text{Step 1: } \check{n}_\mu q = 0) \\
&= q
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\Pi' q
&= \Pi'\left(A_\mu^{\epsilon}q\right)
   \quad (\because \text{the above } A_\mu^{\epsilon}q = q) \\
&= \left(\Pi' A_\mu^{\epsilon}\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\epsilon}\right)q
   \quad (\because \blkref{moving_one_factor_of_finite_product_to_the_end}\text{ and the commutativity of the factors}) \\
&= \check{Q}_\epsilon q
   \quad (\because \check{Q}_\epsilon\text{: definition}) \\
&= q
   \quad (\because \check{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{\epsilon'}\left(\check\psi_\mu^\dagger q\right)
&= \left(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\epsilon'}\right)\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \check{Q}_{\epsilon'}\text{: definition}) \\
&= \left(\Pi' A_\mu^{\epsilon'}\right)\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \blkref{moving_one_factor_of_finite_product_to_the_end}\text{ and the commutativity of the factors; for } \nu\neq\mu\text{, } A_\nu^{\epsilon'} = A_\nu) \\
&= \left(\Pi'\check{n}_\mu\right)\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \text{the above } A_\mu^{\epsilon'} = \check{n}_\mu) \\
&= \Pi'\left(\check{n}_\mu\left(\check\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \Pi'\left(\left(\check{n}_\mu\check\psi_\mu^\dagger\right)q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \Pi'\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \text{the beginning of Step 2: } \check{n}_\mu\check\psi_\mu^\dagger
   = \check\psi_\mu^\dagger) \\
&= \left(\Pi'\check\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\check\psi_\mu^\dagger\Pi'\right)q
   \quad (\because \text{the above } \check\psi_\mu^\dagger\Pi' = \Pi'\check\psi_\mu^\dagger) \\
&= \check\psi_\mu^\dagger\left(\Pi' q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \check\psi_\mu^\dagger q
   \quad (\because \text{the above } \Pi' q = q)
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (the sign).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\left(\check\psi_\mu^\dagger q\right)
&= \left(\varepsilon\check\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(-\left(\check\psi_\mu^\dagger\varepsilon\right)\right)q
   \quad (\because \blkref{epsilon_anticommutes_with_check_Z_Y}\text{ (3)}) \\
&= -\left(\left(\check\psi_\mu^\dagger\varepsilon\right)q\right)
   \quad (\because \blkref{negation_factors_out_of_left_factor}) \\
&= -\left(\check\psi_\mu^\dagger\left(\varepsilon q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= -\left(\check\psi_\mu^\dagger\left(\eta_\epsilon q\right)\right)
   \quad (\because \text{the beginning of (2): } \varepsilon q = \eta_\epsilon q) \\
&= -\left(\eta_\epsilon\left(\check\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(-1_{\mathbb{C}}\right)\left(\eta_\epsilon\left(\check\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \left(\left(-1_{\mathbb{C}}\right)\eta_\epsilon\right)\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(-\eta_\epsilon\right)\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \blkref{multiply_by_minus_one})
\end{aligned}`,
      ),
      paragraph([
        "On the other hand, applying (1) to ",
        math(String.raw`\epsilon'`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\eta_{\epsilon'}\left(\check\psi_\mu^\dagger q\right)
&= \eta_{\epsilon'}\left(\check{Q}_{\epsilon'}\left(\check\psi_\mu^\dagger q\right)\right)
   \quad (\because \text{Step 2: } \check{Q}_{\epsilon'}\left(\check\psi_\mu^\dagger q\right) = \check\psi_\mu^\dagger q) \\
&= \left(\eta_{\epsilon'}\check{Q}_{\epsilon'}\right)\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(\varepsilon\check{Q}_{\epsilon'}\right)\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \text{(1): } \varepsilon\check{Q}_{\epsilon'} = \eta_{\epsilon'}\check{Q}_{\epsilon'}) \\
&= \varepsilon\left(\check{Q}_{\epsilon'}\left(\check\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \text{Step 2: } \check{Q}_{\epsilon'}\left(\check\psi_\mu^\dagger q\right) = \check\psi_\mu^\dagger q) \\
&= \left(-\eta_\epsilon\right)\left(\check\psi_\mu^\dagger q\right)
   \quad (\because \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "By Step 1, ",
        math(String.raw`\check\psi_\mu^\dagger q \neq 0`),
        ", so, comparing a nonzero entry as in the step of (1) that gives ",
        math(String.raw`\eta\eta-1 = 0`),
        ", we get ",
        math(String.raw`\eta_{\epsilon'} = -\eta_\epsilon`),
        ".",
      ]),
      paragraph([
        "(3) We prove this by induction on ",
        math(String.raw`k := M_{\mathrm{col}} - |\epsilon| \in \{0,1,\dots,M_{\mathrm{col}}\}`),
        ". If ",
        math(String.raw`k = 0`),
        ", then for all ",
        math(String.raw`\mu`),
        " we have ",
        math(String.raw`\epsilon_\mu = 1`),
        ", that is, ",
        math(String.raw`\epsilon = (1,\dots,1)`),
        ", and ",
        math(String.raw`\eta_\epsilon = \eta_{(1,\dots,1)} = \eta_{(1,\dots,1)}(-1)^{0}`),
        ". Let ",
        math(String.raw`k \geq 1`),
        ", and assume that (3) holds for every ",
        math(String.raw`\epsilon`),
        " with ",
        math(String.raw`M_{\mathrm{col}} - |\epsilon| = k - 1`),
        ". Since ",
        math(String.raw`k \geq 1`),
        ", we have ",
        math(String.raw`\epsilon_\mu = 0`),
        " for some ",
        math(String.raw`\mu`),
        ", and ",
        math(String.raw`\epsilon' := \epsilon[\mu\to1]`),
        " satisfies ",
        math(String.raw`|\epsilon'| = |\epsilon| + 1`),
        ", that is, ",
        math(String.raw`M_{\mathrm{col}} - |\epsilon'| = k - 1`),
        ". Multiplying both sides of ",
        math(String.raw`\eta_{\epsilon'} = -\eta_\epsilon`),
        " from (2) by ",
        math(String.raw`-1`),
        " gives ",
        math(String.raw`\eta_\epsilon = -\eta_{\epsilon'}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\eta_\epsilon
&= -\eta_{\epsilon'}
   \quad (\because \text{(2)}) \\
&= -\left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon'|}\right)
   \quad (\because \text{induction hypothesis}) \\
&= -\left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)
   \quad (\because |\epsilon'| = |\epsilon|+1) \\
&= (-1)\left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= \left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)(-1)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}) \\
&= \eta_{(1,\dots,1)}\left((-1)^{M_{\mathrm{col}}-|\epsilon|-1}(-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}) \\
&= \eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}
   \quad (\because \blkref{def_power_of_complex_number}\text{: } z^{m+1} = z^m z)
\end{aligned}`,
      ),
      paragraph([
        "so (3) holds for ",
        math(String.raw`k`),
        ".",
      ]),
      paragraph([
        "(4) First, for each ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(I - 2\check{n}_\mu\right)\check{Q}_\epsilon
&= \left(I + \left(-\left(2\check{n}_\mu\right)\right)\right)\check{Q}_\epsilon
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= I\check{Q}_\epsilon + \left(-\left(2\check{n}_\mu\right)\right)\check{Q}_\epsilon
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= I\check{Q}_\epsilon + \left(-\left(\left(2\check{n}_\mu\right)\check{Q}_\epsilon\right)\right)
   \quad (\because \blkref{negation_factors_out_of_left_factor}) \\
&= I\check{Q}_\epsilon - \left(2\check{n}_\mu\right)\check{Q}_\epsilon
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \check{Q}_\epsilon - \left(2\check{n}_\mu\right)\check{Q}_\epsilon
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \check{Q}_\epsilon - 2\left(\check{n}_\mu\check{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \check{Q}_\epsilon - 2\left(\epsilon_\mu\check{Q}_\epsilon\right)
   \quad (\because \blkref{check_joint_eigenspace_decomposition}\text{ (3)}) \\
&= 1\check{Q}_\epsilon - 2\left(\epsilon_\mu\check{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_by_one}) \\
&= 1\check{Q}_\epsilon - \left(2\epsilon_\mu\right)\check{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(1 - 2\epsilon_\mu\right)\check{Q}_\epsilon
   \quad (\because \blkref{difference_of_scalar_multiples_of_one_matrix})
\end{aligned}`,
      ),
      paragraph([
        "We set ",
        math(String.raw`P_k := \prod_{\mu=1}^{k}\left(I - 2\check{n}_\mu\right)`),
        ", ",
        math(String.raw`p_k := \prod_{\mu=1}^{k}\left(1 - 2\epsilon_\mu\right) \in \mathbb{C}`),
        " (",
        ref("def_finite_product_of_matrices"),
        ", ",
        ref("def_finite_product_of_complex_numbers"),
        "; ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        "), and prove ",
        math(String.raw`P_k\check{Q}_\epsilon = p_k\check{Q}_\epsilon`),
        " by induction on ",
        math(String.raw`k`),
        ". The case ",
        math(String.raw`k = 1`),
        " is the above formula (with ",
        math(String.raw`\mu \to 1`),
        "). Assume it holds for some ",
        math(String.raw`k < M_{\mathrm{col}}`),
        "; then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P_{k+1}\check{Q}_\epsilon
&= \left(P_k\left(I - 2\check{n}_{k+1}\right)\right)\check{Q}_\epsilon
   \quad (\because \blkref{def_finite_product_of_matrices}) \\
&= P_k\left(\left(I - 2\check{n}_{k+1}\right)\check{Q}_\epsilon\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= P_k\left(\left(1 - 2\epsilon_{k+1}\right)\check{Q}_\epsilon\right)
   \quad (\because \text{the above formula } (\mu \to k+1)) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(P_k\check{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(p_k\check{Q}_\epsilon\right)
   \quad (\because \text{induction hypothesis}) \\
&= \left(\left(1 - 2\epsilon_{k+1}\right)p_k\right)\check{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(p_k\left(1 - 2\epsilon_{k+1}\right)\right)\check{Q}_\epsilon
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}) \\
&= p_{k+1}\check{Q}_\epsilon
   \quad (\because \blkref{def_finite_product_of_complex_numbers})
\end{aligned}`,
      ),
      paragraph([
        "so it also holds for ",
        math(String.raw`k+1`),
        ". Since ",
        math(String.raw`1 - 2\epsilon_\mu`),
        " equals ",
        math(String.raw`-1`),
        " if ",
        math(String.raw`\epsilon_\mu = 1`),
        " and ",
        math(String.raw`+1`),
        " if ",
        math(String.raw`\epsilon_\mu = 0`),
        ", ",
        math(String.raw`p_{M_{\mathrm{col}}}`),
        " is the product of ",
        math(String.raw`-1`),
        " taken ",
        math(String.raw`|\epsilon|`),
        " times and ",
        math(String.raw`+1`),
        " taken the remaining number of times, and hence ",
        math(String.raw`p_{M_{\mathrm{col}}} = (-1)^{|\epsilon|}`),
        ". Below we set ",
        math(String.raw`P := P_{M_{\mathrm{col}}}`),
        " and ",
        math(String.raw`c := \eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}} \in \{+1,-1\}`),
        ". By (1) and (3),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\check{Q}_\epsilon
&= \eta_\epsilon\check{Q}_\epsilon
   \quad (\because \text{(1)}) \\
&= \left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}\right)\check{Q}_\epsilon
   \quad (\because \text{(3)}) \\
&= \left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}\left((-1)^{|\epsilon|}(-1)^{|\epsilon|}\right)\right)\check{Q}_\epsilon
   \quad (\because (-1)^{|\epsilon|}(-1)^{|\epsilon|} = \left((-1)(-1)\right)^{|\epsilon|} = 1^{|\epsilon|} = 1) \\
&= \left(\eta_{(1,\dots,1)}\left((-1)^{M_{\mathrm{col}}-|\epsilon|}(-1)^{|\epsilon|}\right)(-1)^{|\epsilon|}\right)\check{Q}_\epsilon
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}) \\
&= \left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}(-1)^{|\epsilon|}\right)\check{Q}_\epsilon
   \quad (\because \text{law of exponents for nonnegative exponents } z^{a}z^{b} = z^{a+b}\text{ (from }\blkref{def_power_of_complex_number}\text{ by induction on } b \text{)}) \\
&= c\left((-1)^{|\epsilon|}\check{Q}_\epsilon\right)
   \quad (\because c\text{ as set, and }\blkref{scalar_multiple_is_associative}) \\
&= c\left(P\check{Q}_\epsilon\right)
   \quad (\because \text{the above } P\check{Q}_\epsilon = p_{M_{\mathrm{col}}}\check{Q}_\epsilon = (-1)^{|\epsilon|}\check{Q}_\epsilon)
\end{aligned}`,
      ),
      paragraph([
        "The sum ",
        math(String.raw`\sum_\epsilon`),
        " is taken as in ",
        ref("def_sum_over_binary_words"),
        ". Using ",
        ref("check_joint_eigenspace_decomposition"),
        " (2), namely ",
        math(String.raw`\sum_\epsilon\check{Q}_\epsilon = I`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon
&= \varepsilon I
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \varepsilon\sum_{\epsilon}\check{Q}_\epsilon
   \quad (\because \blkref{check_joint_eigenspace_decomposition}\text{ (2)}) \\
&= \sum_{\epsilon}\varepsilon\check{Q}_\epsilon
   \quad (\because \blkref{sum_over_binary_words_distributes_in_right_factor}) \\
&= \sum_{\epsilon}c\left(P\check{Q}_\epsilon\right)
   \quad (\because \text{the above formula applied at } 2^{M_{\mathrm{col}}} \text{ places simultaneously}) \\
&= \sum_{\epsilon}\left(cP\right)\check{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(cP\right)\sum_{\epsilon}\check{Q}_\epsilon
   \quad (\because \blkref{sum_over_binary_words_distributes_in_right_factor}) \\
&= \left(cP\right)I
   \quad (\because \blkref{check_joint_eigenspace_decomposition}\text{ (2)}) \\
&= cP
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)
   \quad (\because c,\ P\text{ as set})
\end{aligned}`,
      ),
      paragraph([
        "which gives (4).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "(4) は「ε は数演算子の言葉でパリティ Π(I − 2ň_μ) に一致する」ことを述べているが、全体の符号 η_{(1,…,1)} はこの段階では未定である。この 1 つの符号を決めるのがこの章の実質的な内容で、max_eigenvector_in_even_sector で η_{(1,…,1)} = +1 と確定し、ε = (−1)^M Π(I − 2ň_μ) となる。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-11-04（全証明の SageMath 検算）: 鎖の行の根拠の名前だけの引用（check_joint_eigenspace_decomposition (1)(3)・epsilon_anticommutes_with_check_Z_Y (3)(4)・check_number_operator_idempotent (1)(2)・check_number_operators_commute (1)(2)・「行列積の結合則」「恒等行列の定義」「零ベクトルの減法」「分配法則と差の定義」）を blkref に直し、結合則・分配（差は matrix_difference_is_sum_with_negation・matrix_difference_mul_vector 経由）・単位行列・スカラー倍の外出しを一行ずつに分けた。散文の推論を (∵) 付きの鎖にした: (1) の η² = 1 から η ∈ {±1}、「任意の x について … 行列としても」（(εQ̌_ϵ)x の鎖と mat_columnwise による列の鎖）、主張の ∃! の一意性の鎖（足した）。(2) の Step 1 の ň_μq = 0 と背理法を鎖に、Step 2 は他のブロックの証明の途中（check_joint_eigenspace_decomposition の証明の記号 R と Q̌_ϵ = ΠR）を引いていたのをやめ、Q̌_δ の定義の因子 A_ν^δ を直接使う形にした（A_μ^ϵ = I − ň_μ・A_μ^{ϵ'} = ň_μ の鎖、因子どうし・ψ̌_μ^† との可換性、Π_{ν≠μ} は def_finite_product_of_matrices_omitting_one_index と moving_one_factor_of_finite_product_to_the_end）。Step 3 の最初の行を 4 行に分け、「生成元なので (1) の一意性から」を η_{ϵ'}(ψ̌_μ^†q) の鎖と ψ̌_μ^†q ≠ 0 にした（1 次元性を使わないという証明中の注記と合わせた）。(3) の「1 つずつ取り替えていく」を k := M_col − |ϵ| の帰納法の鎖に、(4) の Π(I − 2ň_μ)Q̌_ϵ を P_k の帰納法の鎖に、定義の無い負の冪 (−1)^{−|ϵ|} を非負の冪の鎖に、「Σ_ϵ Q̌_ϵ = I を掛ければ」を ε = εI から始まる 10 行の鎖にした。主張は変えていない。計算の誤りは無かった。",
        "数値検証: sagemath/check/epsilon_eigenvalue_on_check_Q/（厳密計算。本文の ψ̌ で M_col = 2, 3、結合定数 3 組）。旧い浮動小数点の検算 sagemath/check/053_claim_even_sector_closing/check_02 も残っている。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: (1) の (η − 1)(η + 1) の鎖の (ηη − η) + (η − 1) = ηη − 1 を、complex_numbers_form_a_field の「加法の結合則と逆元」の 1 行で当てていた（差の定義・和の結合律 2 回・左から足す逆元・左から足す 0_C を束ねており、後の 2 つは体の公理に無い）。def_complex_difference（2 か所へ同時適用）・和の結合律・和の結合律（右辺から左辺へ）・negation_plus_self_is_zero_in_cc・complex_zero_plus_is_original・def_complex_difference（右辺から左辺へ）を 1 行に 1 つずつ当てる 6 行に割った（鎖は 4 行から 9 行）。式の両端と主張は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: (1) の (η − 1)(η + 1) の鎖の 2 行目 (η − 1)η + (η − 1)·1 = (ηη − η) + (η − 1) を、complex_numbers_form_a_field の「分配則と乗法の単位元」の 1 行で当てていた（差についての右からの分配と、積の単位元の 2 か所を束ねていた。差についての分配律は本文に無い）。積の単位元（z·1_C = z）・def_complex_difference（2 か所へ同時適用）・右からの分配律・negation_times_complex_is_negation_of_product_in_cc（z → 1, w → η）・積の単位元（1_C·z = z）を 1 行に 1 つずつ当てる 5 行に割り、続く def_complex_difference の行はこの中へ入った（鎖は 9 行から 12 行）。1 行目の根拠の書き方を「左からの分配律」に揃えた。式の両端と主張は不変。",
      ],
    },
  },
  {
    id: "closing_003_claim_trace_epsilon_V_plus_via_eigenvalues",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 5 },
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
\text{ expressed in terms of } \eta_{(1,\dots,1)} \text{}`,
    },
    labels: ["trace_of_epsilon_V_plus_via_check_eigenvalues"],
    lean: ["Ising2D.VPlusData.trace_epsilon_mul_V", "Ising2D.VPlusData.traceFactor_pos", "Ising2D.VPlusData.eta_univ_eq_one_iff_trace_pos", "Ising2D.VPlusData.trace_epsilon_mul_V_step1", "Ising2D.checkU_prod_eq_neg_one_pow", "Ising2D.checkU_prod_univ_eq_neg_one_pow", "Ising2D.VPlusData.eta_mul_checkLambda_eq_checkT_mul_checkH", "Ising2D.VPlusData.checkT_eq_prod_checkW_mul", "Ising2D.VPlusData.sum_checkT_eq_traceFactor", "Ising2D.VPlusData.trace_epsilon_mul_V_step5", "Ising2D.VPlusData.trace_epsilon_mul_V_step5_rows_one_to_six", "Ising2D.VPlusData.gam_half_pos", "Ising2D.VPlusData.sinh_gam_half_pos", "Ising2D.VPlusData.two_sinh_gam_half_pos", "Ising2D.VPlusData.prod_two_sinh_gam_half_pos", "Ising2D.VPlusData.traceFactor_pos_step6", "Ising2D.VPlusData.eta_univ_eq_one_of_trace_pos_step7", "Ising2D.VPlusData.trace_pos_of_eta_univ_eq_one_step7", "Ising2D.VPlusData.eta_univ_eq_one_iff_trace_pos_step7"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\eta_{(1,\dots,1)} \in \{+1,-1\}`),
        " (the elements ",
        math(String.raw`1_{\mathbb{C}}`),
        " and ",
        math(String.raw`-1_{\mathbb{C}}`),
        " of ",
        math(String.raw`\mathbb{C}`),
        ") from ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1), ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " from ",
        ref("def_second_transfer_matrix_prefactor"),
        ", and ",
        math(String.raw`\gamma(\tilde\theta_\mu) \in \mathbb{R}`),
        " (",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        ") from ",
        ref("def_gamma_theta"),
        ", set",
      ]),
      displayMath(
        String.raw`\varkappa := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right) \in \mathbb{R}`,
      ),
      paragraph([
        "The product is the finite product of real numbers from ",
        ref("def_finite_product_of_real_numbers"),
        " (",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "), and ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " is the inclusion from ",
        ref("inclusion_rr_to_cc"),
        ". For ",
        math(String.raw`z \in \mathbb{C}`),
        ", ",
        math(String.raw`z > 0`),
        " means that there exists ",
        math(String.raw`r \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`z = r_{\mathbb{C}}`),
        ". Then the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \mathrm{tr}\!\left(\varepsilon\,V^{(+)}\right)
= \eta_{(1,\dots,1)}\,\varkappa_{\mathbb{C}}`),
        ],
        [math(String.raw`\text{(2)}\quad \varkappa > 0`)],
        [
          math(String.raw`\text{(3)}\quad \eta_{(1,\dots,1)} = +1 \iff \mathrm{tr}\!\left(\varepsilon V^{(+)}\right) > 0`),
        ],
      ]),
      paragraph([
        "The size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " of the matrices is the power of an integer ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " from ",
        ref("def_power_of_integer"),
        ", and ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " holds by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ". The trace ",
        math(String.raw`\mathrm{tr}`),
        " is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Sums of matrices over ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}}`),
        " are those of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        "), sums of complex numbers are those of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        ", and sums of real numbers are those of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        " (in both cases ",
        math(String.raw`r \to M_{\mathrm{col}}`),
        ") (by ",
        ref("def_check_index_set"),
        ", ",
        math(String.raw`\{0,1\}^{\check{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "). The scalar multiple of a matrix ",
        math(String.raw`\check\Lambda_\epsilon\check{Q}_\epsilon`),
        " by ",
        math(String.raw`\check\Lambda_\epsilon \in \mathbb{R}`),
        " from ",
        ref("eigenvalues_of_V_plus"),
        " is read as ",
        math(String.raw`\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\check{Q}_\epsilon`),
        " (",
        ref("def_matrix_scalar_multiple"),
        ") via the image under ",
        ref("inclusion_rr_to_cc"),
        ". Here ",
        math(String.raw`\pm 1_{\mathbb{C}}`),
        " is the shorthand ",
        math(String.raw`r_{\mathbb{C}}`),
        " from ",
        ref("inclusion_rr_to_cc"),
        " with ",
        math(String.raw`r \to \pm 1`),
        ". Since ",
        math(String.raw`\eta_{(1,\dots,1)} \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        ", we choose ",
        math(String.raw`\check{h} \in \{1,-1\} \subset \mathbb{R}`),
        " so that ",
        math(String.raw`\check{h}_{\mathbb{C}} = \eta_{(1,\dots,1)}`),
        ". For ",
        math(String.raw`e \in \{0,1\}`),
        ", set ",
        math(String.raw`\check{u}^{(1)} := 1,\ \check{u}^{(0)} := -1 \in \mathbb{R}`),
        ", and for ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        " and ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", set ",
        math(String.raw`|\epsilon|_k := \#\{\mu \in \{1,\dots,k\} \mid \epsilon_\mu = 1\}`),
        ". Then ",
        math(String.raw`|\epsilon|_{M_{\mathrm{col}}} = |\epsilon|`),
        ", ",
        math(String.raw`|\epsilon|_1 = \epsilon_1`),
        ", ",
        math(String.raw`|\epsilon|_{k+1} = |\epsilon|_k + \epsilon_{k+1}`),
        ", and ",
        math(String.raw`0 \le |\epsilon|_k \le k`),
        " hold (by the definition of the count).",
      ]),
      paragraph([
        "Step 1 (decomposition of the trace).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
&= \mathrm{tr}\!\left(\left(\varepsilon V^{(+)}\right)I\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \varepsilon V^{(+)})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}\!\left(\left(\varepsilon V^{(+)}\right)\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(2), from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}\!\left(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\left(\varepsilon V^{(+)}\right)\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to \varepsilon V^{(+)},\ X_\epsilon \to \check{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\varepsilon V^{(+)}\right)\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_sum_over_binary_words}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ B_\epsilon \to (\varepsilon V^{(+)})\check{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\varepsilon\left(V^{(+)}\check{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{mat_mult_associative}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\varepsilon\left(\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\check{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{eigenvalues_of_V_plus}\ \text{(1):}\ V^{(+)}\check{Q}_\epsilon = \check\Lambda_\epsilon\check{Q}_\epsilon\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\left(\varepsilon\check{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to (\check\Lambda_\epsilon)_{\mathbb{C}},\ A \to \varepsilon,\ B \to \check{Q}_\epsilon)\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\left(\eta_\epsilon\check{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\ \text{(1):}\ \varepsilon\check{Q}_\epsilon = \eta_\epsilon\check{Q}_\epsilon\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\eta_\epsilon\right)\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a \to (\check\Lambda_\epsilon)_{\mathbb{C}},\ b \to \eta_\epsilon,\ A \to \check{Q}_\epsilon)\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \left(\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\eta_\epsilon\right)\mathrm{tr}\!\left(\check{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_scalar_multiple}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to (\check\Lambda_\epsilon)_{\mathbb{C}}\eta_\epsilon,\ A \to \check{Q}_\epsilon)\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \left(\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\eta_\epsilon\right)1_{\mathbb{C}}
&&\bigl(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(4):}\ \mathrm{tr}(\check{Q}_\epsilon) = 1\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \left(\check\Lambda_\epsilon\right)_{\mathbb{C}}\eta_\epsilon
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \eta_\epsilon\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication, applied to each term simultaneously}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (expressing the power of the sign as the inclusion of a product of real numbers). Fix ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        "; for ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " we show ",
        math(String.raw`\Bigl(\prod_{\mu=1}^{k}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}} = \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}`),
        " (the power is that of ",
        ref("def_power_of_complex_number"),
        ") by induction on ",
        math(String.raw`k`),
        ". For ",
        math(String.raw`k = 1`),
        ", if ",
        math(String.raw`\epsilon_1 = 1`),
        ", then ",
        math(String.raw`|\epsilon|_1 = 1`),
        " and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{1}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \left(\check{u}^{(\epsilon_1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \left(\check{u}^{(1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_1 = 1\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \check{u}^{(1)} := 1\ \text{and the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{0}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^0 := 1_{\mathbb{C}}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1-|\epsilon|_1}
&&\bigl(\because\ |\epsilon|_1 = 1\bigr)
\end{aligned}`,
      ),
      paragraph([
        "If ",
        math(String.raw`\epsilon_1 = 0`),
        ", then ",
        math(String.raw`|\epsilon|_1 = 0`),
        " and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{1}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \left(\check{u}^{(\epsilon_1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \left(\check{u}^{(0)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_1 = 0\bigr)\\
&= -1_{\mathbb{C}}
&&\bigl(\because\ \check{u}^{(0)} := -1\ \text{and the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{}\bigr)\\
&= 1_{\mathbb{C}}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{0}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^0 := 1_{\mathbb{C}}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^m z\ (m \to 0)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1-|\epsilon|_1}
&&\bigl(\because\ |\epsilon|_1 = 0\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Assume that it holds for ",
        math(String.raw`k < M_{\mathrm{col}}`),
        ". If ",
        math(String.raw`\epsilon_{k+1} = 1`),
        ", then ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k`),
        " and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{k+1}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \Bigl(\Bigl(\prod_{\mu=1}^{k}\check{u}^{(\epsilon_\mu)}\Bigr)\check{u}^{(\epsilon_{k+1})}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{k}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\check{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\check{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}1_{\mathbb{C}}
&&\bigl(\because\ \epsilon_{k+1} = 1,\ \check{u}^{(1)} := 1\ \text{and the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k+1)-|\epsilon|_{k+1}}
&&\bigl(\because\ (k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k\bigr)
\end{aligned}`,
      ),
      paragraph([
        "If ",
        math(String.raw`\epsilon_{k+1} = 0`),
        ", then ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1`),
        " and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{k+1}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \Bigl(\Bigl(\prod_{\mu=1}^{k}\check{u}^{(\epsilon_\mu)}\Bigr)\check{u}^{(\epsilon_{k+1})}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{k}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\check{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\check{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ \epsilon_{k+1} = 0,\ \check{u}^{(0)} := -1\ \text{and the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k-|\epsilon|_k)+1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^m z\ (m \to k - |\epsilon|_k)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k+1)-|\epsilon|_{k+1}}
&&\bigl(\because\ (k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1\bigr)
\end{aligned}`,
      ),
      paragraph([
        "so it also holds for ",
        math(String.raw`k+1`),
        ". From ",
        math(String.raw`k = M_{\mathrm{col}}`),
        " and ",
        math(String.raw`|\epsilon|_{M_{\mathrm{col}}} = |\epsilon|`),
        " we obtain ",
        math(String.raw`\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}} = \left(-1_{\mathbb{C}}\right)^{M_{\mathrm{col}}-|\epsilon|}`),
        ".",
      ]),
      paragraph([
        "Step 3 (expressing each term as the inclusion of a real number). For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", set ",
        math(String.raw`\check{t}_\epsilon := \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)\check\Lambda_\epsilon \in \mathbb{R}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\eta_\epsilon\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}
&= \left(\eta_{(1,\dots,1)}\left(-1_{\mathbb{C}}\right)^{M_{\mathrm{col}}-|\epsilon|}\right)\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\ \text{(3)}\bigr)\\
&= \Bigl(\eta_{(1,\dots,1)}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\Bigr)\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \text{the formula of Step 2 with}\ k = M_{\mathrm{col}}\ \text{, from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\check{h}_{\mathbb{C}}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\Bigr)\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \check{h}\ \text{as chosen:}\ \check{h}_{\mathbb{C}} = \eta_{(1,\dots,1)}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\check{h}\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \bigl(a \to \check{h},\ b \to \textstyle\prod_{\mu}\check{u}^{(\epsilon_\mu)}\bigr)\bigr)\\
&= \Bigl(\Bigl(\check{h}\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)\check\Lambda_\epsilon\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \bigl(a \to \check{h}\textstyle\prod_{\mu}\check{u}^{(\epsilon_\mu)},\ b \to \check\Lambda_\epsilon\bigr)\bigr)\\
&= \Bigl(\Bigl(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)\check\Lambda_\epsilon\Bigr)\check{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ (ab)c = (bc)a\ \text{(commutativity and associativity of multiplication)}\bigr)\\
&= \left(\check{t}_\epsilon\check{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \check{t}_\epsilon\ \text{as set}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 4 (decomposing the sum of real numbers into a product). For ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        " and ",
        math(String.raw`e \in \{0,1\}`),
        ", set ",
        math(String.raw`\check{w}_\mu^{(e)} := \check{u}^{(e)}\exp\!\left(\gamma(\tilde\theta_\mu)\left(e - \tfrac12\right)\right) \in \mathbb{R}`),
        ". Here ",
        math(String.raw`\exp`),
        " is the exp of real numbers from ",
        ref("def_scalar_exp"),
        ", and we use ",
        math(String.raw`\mathbb{R}`),
        " because its value is a limit of partial sums (escape via the evaluation of the exponential). For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{t}_\epsilon
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)\check\Lambda_\epsilon
&&\bigl(\because\ \check{t}_\epsilon\ \text{as set}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)
   \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{eigenvalues_of_V_plus}\ \text{: the definition of}\ \check\Lambda_\epsilon\ \text{}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)
   \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}\exp\!\left(\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&\bigl(\because\ \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \gamma(\tilde\theta_\mu)(\epsilon_\mu - \tfrac12))\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   \Bigl(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\check{u}^{(\epsilon_\mu)}\Bigr)\prod_{\mu=1}^{M_{\mathrm{col}}}\exp\!\left(\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ a(bc) = b(ac)\ \text{(commutativity and associativity of multiplication)}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   \prod_{\mu=1}^{M_{\mathrm{col}}}\left(\check{u}^{(\epsilon_\mu)}\exp\!\left(\gamma(\tilde\theta_\mu)\left(\epsilon_\mu - \tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{finite_product_of_real_products}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \check{u}^{(\epsilon_\mu)},\ y_j \to \exp(\gamma(\tilde\theta_\mu)(\epsilon_\mu - \tfrac12)))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}} \check{w}_\mu^{(\epsilon_\mu)}
&&\bigl(\because\ \check{w}_\mu^{(e)}\ \text{as set}\ (e \to \epsilon_\mu)\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} \check{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "We substitute this into each term of the sum.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\check{t}_\epsilon
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} \check{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \text{the preceding chain, applied to each term simultaneously}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}}\prod_{\mu=1}^{M_{\mathrm{col}}} \check{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ \bigl(r \to M_{\mathrm{col}},\ x_\epsilon \to \textstyle\prod_{\mu} \check{w}_\mu^{(\epsilon_\mu)},\ c \to (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\check{w}_\mu^{(1)} + \check{w}_\mu^{(0)}\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}},\ j \to \mu,\ a_j^{(e)} \to \check{w}_\mu^{(e)})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\check{u}^{(1)}\exp\!\left(\gamma(\tilde\theta_\mu)\left(1 - \tfrac12\right)\right) + \check{u}^{(0)}\exp\!\left(\gamma(\tilde\theta_\mu)\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \check{w}_\mu^{(e)}\ \text{as set}\ (e \to 1,\ e \to 0)\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(1\cdot\exp\!\left(\gamma(\tilde\theta_\mu)\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(\gamma(\tilde\theta_\mu)\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \check{u}^{(1)} := 1,\ \check{u}^{(0)} := -1\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\gamma(\tilde\theta_\mu)\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(\gamma(\tilde\theta_\mu)\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative identity}\ 1\cdot x = x\ (x \to \exp(\gamma(\tilde\theta_\mu)(1 - \tfrac12)))\ \text{(}\blkref{set_and_algebra_notation}\text{), applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\gamma(\tilde\theta_\mu)\left(1 - \tfrac12\right)\right) + \left(-\exp\!\left(\gamma(\tilde\theta_\mu)\left(0 - \tfrac12\right)\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to \exp(\gamma(\tilde\theta_\mu)(0 - \tfrac12)))\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\gamma(\tilde\theta_\mu)\left(1 - \tfrac12\right)\right) - \exp\!\left(\gamma(\tilde\theta_\mu)\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \exp(\gamma(\tilde\theta_\mu)(1 - \tfrac12)),\ z \to \exp(\gamma(\tilde\theta_\mu)(0 - \tfrac12)))\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\gamma(\tilde\theta_\mu)\cdot\tfrac12\right) - \exp\!\left(\gamma(\tilde\theta_\mu)\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_one_minus_half_is_half}\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\gamma(\tilde\theta_\mu)\cdot\tfrac12\right) - \exp\!\left(\gamma(\tilde\theta_\mu)\left(-\tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{satisfies}\ 0 - a = -a\ (a \to \tfrac12)\ \text{, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\gamma(\tilde\theta_\mu)\cdot\tfrac12\right) - \exp\!\left(-\left(\gamma(\tilde\theta_\mu)\cdot\tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to \gamma(\tilde\theta_\mu),\ t \to \tfrac12)\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right) - \exp\!\left(-\frac{\gamma(\tilde\theta_\mu)}{2}\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to \gamma(\tilde\theta_\mu))\ \text{applied at 2 places in each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}2\cdot\frac{\exp\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right) - \exp\!\left(-\frac{\gamma(\tilde\theta_\mu)}{2}\right)}{2}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \bigl(b \to \exp\!\left(\tfrac{\gamma(\tilde\theta_\mu)}{2}\right) - \exp\!\left(-\tfrac{\gamma(\tilde\theta_\mu)}{2}\right)\bigr)\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ \text{:}\ \sinh\ (x \to \tfrac{\gamma(\tilde\theta_\mu)}{2})\ \text{applied to each factor simultaneously, from the right-hand side to the left-hand side}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\bigr)\\
&= \varkappa
&&\bigl(\because\ \varkappa\ \text{as set}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 5 (the equality (1)).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \eta_\epsilon\left(\check\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain of Step 1}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \left(\check{t}_\epsilon\check{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain of Step 3, applied to each term simultaneously}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check{t}_\epsilon\check{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \check{t}_\epsilon\check{h})\bigr)\\
&= \Bigl(\Bigl(\sum_{\epsilon \in \{0,1\}^{\check{\mathcal{M}}}} \check{t}_\epsilon\Bigr)\check{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \check{t}_\epsilon,\ c \to \check{h})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(\varkappa\check{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain of Step 4}\bigr)\\
&= \left(\check{h}\varkappa\right)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\bigr)\\
&= \check{h}_{\mathbb{C}}\varkappa_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \check{h},\ b \to \varkappa)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \eta_{(1,\dots,1)}\varkappa_{\mathbb{C}}
&&\bigl(\because\ \check{h}\ \text{as chosen:}\ \check{h}_{\mathbb{C}} = \eta_{(1,\dots,1)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 6 (the inequality (2)). For ",
        math(String.raw`\mu \in \check{\mathcal{M}}`),
        ", ",
        math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
        " holds by ",
        ref("gamma_theta_tilde_mu_positive"),
        ". Here ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " from ",
        ref("def_real_two"),
        ", and since ",
        math(String.raw`2 \neq 0`),
        " by ",
        ref("real_two_is_nonzero"),
        ", there is the multiplicative inverse ",
        math(String.raw`2^{-1} \in \mathbb{R}`),
        " (",
        math(String.raw`z \to 2`),
        ") from ",
        ref("def_real_quotient"),
        ". Applying ",
        ref("real_inverse_of_positive_is_positive"),
        " (",
        math(String.raw`a \to 2`),
        ") to ",
        math(String.raw`0 < 2`),
        " from ",
        ref("real_zero_less_than_two"),
        " gives ",
        math(String.raw`0 < 2^{-1}`),
        ". We obtain the following 5 chains.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\gamma(\tilde\theta_\mu)}{2}
&= \gamma(\tilde\theta_\mu)\cdot 2^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to \gamma(\tilde\theta_\mu),\ z \to 2)\bigr)\\
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{: a product of positive numbers is positive (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{); applied to }\gamma(\tilde\theta_\mu) > 0\ \text{and}\ 0 < 2^{-1}\ \text{}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sinh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(3):}\ \sinh x > 0\ (x \to \tfrac{\gamma(\tilde\theta_\mu)}{2})\ \text{, applied to the chain above}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
2\sinh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{: a product of positive numbers is positive (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{); applied to }\blkref{real_zero_less_than_two}\ \text{:}\ 0 < 2\ \text{and the preceding chain}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \blkref{finite_product_of_positive_reals_is_positive}\ \bigl(m \to M_{\mathrm{col}},\ j \to \mu,\ r_\mu \to 2\sinh(\tfrac{\gamma(\tilde\theta_\mu)}{2})\bigr)\ \text{, applied to the preceding chain for each}\ \mu\ \text{, namely}\ r_\mu > 0\ \text{}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\varkappa
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\gamma(\tilde\theta_\mu)}{2}\right)
&&\bigl(\because\ \varkappa\ \text{as set}\bigr)\\
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{: a product of positive numbers is positive (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{); applied to }\blkref{def_second_transfer_matrix_prefactor}\ \text{:}\ (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}\ \text{and the preceding chain}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 7 (the equivalence (3)). If ",
        math(String.raw`\eta_{(1,\dots,1)} = +1`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
&= 1_{\mathbb{C}}\varkappa_{\mathbb{C}}
&&\bigl(\because\ \text{(1) and}\ \eta_{(1,\dots,1)} = 1_{\mathbb{C}}\bigr)\\
&= \varkappa_{\mathbb{C}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "and taking ",
        math(String.raw`\varkappa \in \mathbb{R}_{>0}`),
        " from (2) as ",
        math(String.raw`r`),
        " gives ",
        math(String.raw`\mathrm{tr}(\varepsilon V^{(+)}) > 0`),
        ". Conversely, assume ",
        math(String.raw`\mathrm{tr}(\varepsilon V^{(+)}) > 0`),
        " and take ",
        math(String.raw`r \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`\mathrm{tr}(\varepsilon V^{(+)}) = r_{\mathbb{C}}`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
r_{\mathbb{C}}
&= \mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
&&\bigl(\because\ r\ \text{as chosen}\bigr)\\
&= \left(\check{h}\varkappa\right)_{\mathbb{C}}
&&\bigl(\because\ \text{lines 1 to 6 of the chain of Step 5}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "holds. Assuming ",
        math(String.raw`\check{h} = -1`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
r
&= \check{h}\varkappa
&&\bigl(\because\ \text{the preceding chain gives}\ r_{\mathbb{C}} = \left(\check{h}\varkappa\right)_{\mathbb{C}}\ \text{; apply}\ \blkref{inclusion_rr_to_cc_is_injective}\ (a \to r,\ b \to \check{h}\varkappa)\ \text{to it}\bigr)\\
&= (-1)\varkappa
&&\bigl(\because\ \text{assumption}\ \check{h} = -1\bigr)\\
&= -\varkappa
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to \varkappa)\bigr)\\
&< 0
&&\bigl(\because\ \blkref{real_negation_of_positive_is_negative}\ (a \to \varkappa)\ \text{applied to (2), namely}\ \varkappa > 0\ \text{}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "This contradicts the fact that ",
        math(String.raw`r < 0`),
        " does not hold, which is obtained by applying ",
        ref("real_less_than_is_asymmetric"),
        " (",
        math(String.raw`a \to 0,\ b \to r`),
        ") to ",
        math(String.raw`r > 0`),
        ". Since ",
        math(String.raw`\check{h} \in \{1,-1\}`),
        ", we have ",
        math(String.raw`\check{h} = 1`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\eta_{(1,\dots,1)}
&= \check{h}_{\mathbb{C}}
&&\bigl(\because\ \check{h}\ \text{as chosen}\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \check{h} = 1\ \text{and the shorthand from}\ \blkref{inclusion_rr_to_cc}\ \text{}\bigr)
\end{aligned}`,
      ),
      paragraph(["holds."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "trace_of_check_Vprime が Σ_ε Λ̌_ε = Π 2cosh(γ/2) を与えるのと対をなす計算で、符号 η_ε が入ることで cosh が sinh に変わる。γ(θ~_μ) > 0（半整数運動量に固有）なので sinh の積が 0 にならないのが要点である。整数運動量では臨界点で γ(θ_M) = 0 になりうるため、この論法はそのままでは使えない。",
        "数値検証: sagemath/check/trace_of_epsilon_V_plus_via_check_eigenvalues/（旧い記録は sagemath/check/053_claim_even_sector_closing/check_03）。",
        "2026-11-04: SageMath の検算を付けるときに、名前だけの根拠と散文の推論を (∵) 付きの鎖にした。Step 1 は「トレースの線型性」と名前だけで和・スカラー倍・ε の積の段を省いていたので、trace_of_check_Vprime の Step 1 と同じ根拠の 13 行にした（ε を V^{(+)}Q̌_ε の前から作用させる mat_mult_associative・scalar_multiple_factors_out_of_right_factor・scalar_multiple_is_associative の行を足した）。Step 2 の「(−1)^{M−|ϵ|} = Π_μ(−1)^{1−ϵ_μ}」「theorem_exp_product（n=1）」「有限個の因子の積の展開」は、実数の符号 ǔ^{(e)} の有限積の包含が (−1_ℂ)^{M−|ϵ|} に等しいことの帰納法（Step 2）、各項を実数の包含 (ť_ϵȟ)_ℂ で表す鎖（Step 3）、real_exp_of_finite_sum・新しく足した finite_product_of_real_products・real_sum_over_binary_words_distributes_in_left_factor・expansion_of_finite_product_of_two_term_sums_of_real_numbers・def_cosh_sinh の sinh を引く鎖（Step 4）にした。theorem_exp_product は二つの行列の主張で M_col 個の和には届かない。Step 3 の sinh の正値性に引いていた cosh_sinh_basic_properties は (3) を明示し、正数の有限積は finite_product_of_positive_reals_is_positive を引いた。主張文は ℂ の値 tr(εV^{(+)}) と実数の因子を包含を書かずに等号で結び、ℂ の値に > 0 を書いていたので、実数の因子を ϰ ∈ ℝ と置いて (1) tr(εV^{(+)}) = η_{(1,…,1)}ϰ_ℂ、(2) ϰ > 0、(3) 同値に分け、ℂ の元の > 0 を「正の実数の包含に等しい」と定めた（下流の max_eigenvector_in_even_sector・max_eigenvector_in_even_sector_via_trace_of_epsilon_V_plus が引く同値の形は変わらない）。値は変えていない。Lean（ClaimTraceEpsilonVPlusViaCheckEigenvalues.lean）は旧い Step の分け方のままで、新しい鎖との 1 対 1 と finite_product_of_real_products の Lean は Lean の作業で扱う。",
        "2026-11-15: Step 6 の 1 本目の鎖の最後の行の名前だけの根拠「0·½ = 0」を real_zero_times_is_zero（x → ½）の参照に、2 本目の鎖の最後の行の「2·0 = 0」を real_times_zero_is_zero（x → 2）の参照に替えた。式と主張は変えていない。",
        "2026-11-16: Step 6 の 1 本目の鎖の名前だけの根拠「ℝ で a/2 = a·½」「γ(θ̃_μ) > 0 の両辺に ½ > 0 を掛ける」を、def_real_quotient（y → γ(θ̃_μ)、z → 2）の行と、順序体 ℝ（set_and_algebra_notation）の「正の数どうしの積は正」に γ(θ̃_μ) > 0 と 0 < 2^{-1} を当てる行の 2 行にした（0·½ = 0 の行は要らなくなった）。2 ≠ 0（real_two_is_nonzero）と 0 < 2^{-1}（real_inverse_of_positive_is_positive（a → 2）と real_zero_less_than_two）を鎖の前に書いた。鎖の両端と主張は変えていない。",
        "2026-11-16: Step 6 の 2 本目の鎖の 1 行目「sinh x > 0 に上の鎖を当て、両辺に 2 > 0 を掛ける」が 2 つの事実を束ねていたので、cosh_sinh_basic_properties (3)（x → γ(θ̃_μ)/2）で sinh(γ(θ̃_μ)/2) > 0 を述べる鎖を 1 本前に足し、2sinh(γ(θ̃_μ)/2) > 0 の鎖を、順序体 ℝ（set_and_algebra_notation）の「正の数どうしの積は正」に real_zero_less_than_two の 0 < 2 とその鎖を当てる 1 行にした（2·0 = 0 の行は要らなくなった）。鎖を 4 つから 5 つにした。鎖の両端と主張は変えていない。",
        "2026-11-16: Step 6 の 5 本目の鎖の 2 行目の名前だけの根拠「ℝ で a > 0, b > 0 なら ab > 0」を、1・3 本目の鎖と同じ「ℝ で正の数どうしの積は正（ℝ は順序体 set_and_algebra_notation）」の参照にした。当てる 2 つの事実（def_second_transfer_matrix_prefactor の (2sinh 2K_2)^{M_col/2} ∈ ℝ_{>0} と直前の鎖）と、鎖の両端・主張は変えていない。",
        "2026-11-17: Step 7 の ȟ = −1 の背理の鎖の 3 行目の名前だけの根拠「ℝ で (−1)a = −a（a → ϰ）」を real_minus_one_times_is_negation（a → ϰ）の参照にした。式と主張は変えていない。",
        "2026-11-17: Step 7 の ȟ = −1 の背理の鎖の 4 行目の名前だけの根拠「ℝ で a > 0 なら −a < 0（a → ϰ）」を、新しく足した real_negation_of_positive_is_negative（a → ϰ）の参照にした。当てる (2) の ϰ > 0 と、式・主張は変えていない。",
        "2026-11-17: Step 7 の ⟸ の散文の根拠 2 つを参照にした。「ℂ = ℝ×ℝ の元の等号は成分ごとなので r = ȟϰ」は、鎖を r_ℂ = tr(εV^{(+)}) = (ȟϰ)_ℂ の 2 行にし（両端の (r,0)・(ȟϰ,0) への書き換えの 2 行は要らなくなった）、背理の鎖の 1 行目の根拠を inclusion_rr_to_cc_is_injective（a → r, b → ȟϰ）にした。「r > 0 に反する」は、新しく足した real_less_than_is_asymmetric（a → 0, b → r）を当てた「r < 0 は成り立たない」に反する、とした。主張は変えていない。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: exp(γ(θ~_μ)(−½)) = exp(−(γ(θ~_μ)·½)) の行の根拠「ℝ で a(−b) = −(ab)」を、主張 real_times_negation_is_negation_of_product（x → γ(θ~_μ), t → ½ を各因子へ同時に）の参照にした。式・鎖の両端・段数は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: Step 4 の 2 本目の和の鎖の「ℝ で a + (−1)b = a − b を各因子へ同時に」の行を、real_minus_one_times_is_negation（a → exp(γ(θ̃_μ)(0 − ½))）を各因子へ当てる行と def_real_difference（y → exp(γ(θ̃_μ)(1 − ½))、z → exp(γ(θ̃_μ)(0 − ½))）を右辺から左辺へ各因子へ当てる行の 2 行に割った。鎖の両端と主張は不変。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認）: Step 4 の 2 本目の和の鎖の名前だけの根拠のうち、「ℝ で 1·b = b」を ℝ の乗法の単位元 1·x = x（x → exp(γ(θ̃_μ)(1 − ½))、set_and_algebra_notation）に、「ℝ で 1 − 1/2 = 1/2」を新しく足した主張 real_one_minus_half_is_half の参照に替えた。鎖の両端と主張は不変。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認）: 同じ鎖の「ℝ で a·1/2 = a/2（a → γ(θ̃_μ)）」を、新しく足した主張 real_times_half_is_quotient_by_two の参照に替えた。鎖の両端と主張は不変。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認）: 同じ鎖の「ℝ で 2 ≠ 0 なので b = 2·(b/2)」を、新しく足した主張 real_twice_quotient_by_two_is_original（b → exp(γ(θ̃_μ)/2) − exp(−γ(θ̃_μ)/2) を右辺から左辺へ）の参照に替えた。鎖の両端と主張は不変。",
      ],
    },
  },
  {
    id: "closing_definition_D0_open_chain_operator",
    kind: "definition",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 6 },
    title: { tex: String.raw`\text{Open-chain term } D_0` },
    labels: ["def_D0_open_chain_operator"],
    lean: ["Ising2D.openChainD0"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". Using the site operators of ",
        ref("def_transfer_matrix_symbols"),
        ", set",
      ]),
      displayMath(String.raw`D_0 := \sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z`),
      paragraph(["This defines the open-chain term."]),
    ],
    conversion: { status: "added" },
  },
  {
    id: "closing_definition_G_boundary_operator",
    kind: "definition",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 6 },
    title: { tex: String.raw`\text{Periodic boundary term } G` },
    labels: ["def_G_boundary_operator"],
    lean: ["Ising2D.boundaryG"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". Using the site operators of ",
        ref("def_transfer_matrix_symbols"),
        ", set",
      ]),
      displayMath(String.raw`G := \sigma_{M_{\mathrm{col}}}^z\sigma_1^z`),
      paragraph(["This defines the periodic boundary term."]),
    ],
    conversion: { status: "added" },
  },
  {
    id: "closing_004_claim_H1_plus_in_sigma_z_form",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 6 },
    title: {
      tex: String.raw`i H_1^{(+)} = \sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z
+ \varepsilon\,\sigma_{M_{\mathrm{col}}}^z\sigma_1^z`,
    },
    labels: ["H1_plus_in_sigma_z_form"],
    lean: ["Ising2D.H1_plus_in_sigma_z_form"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`H_1^{(+)} = Y_1Z_2 + Y_2Z_3 + \cdots + Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}} - Y_{M_{\mathrm{col}}}Z_1`),
        " from ",
        ref("def_H1_plus"),
        ", the open-chain term ",
        math(String.raw`D_0`),
        " from ",
        ref("def_D0_open_chain_operator"),
        ", and the periodic boundary term ",
        math(String.raw`G`),
        " from ",
        ref("def_G_boundary_operator"),
        ", we have",
      ]),
      displayMath(String.raw`i\,H_1^{(+)} = D_0 + \varepsilon G`),
    ],
    proof: [
      paragraph([
        "Below we write ",
        math(String.raw`M := M_{\mathrm{col}}`),
        " and ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        "; ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z`),
        " are the Pauli matrices of ",
        ref("pauli_matrix_products"),
        ", and ",
        math(String.raw`\boxtimes`),
        " is the Kronecker product of ",
        ref("def_kronecker"),
        ". The expression ",
        math(String.raw`\overbrace{A\boxtimes\cdots\boxtimes A}^{k}`),
        " denotes ",
        math(String.raw`k`),
        " copies of ",
        math(String.raw`A`),
        " placed side by side, and when ",
        math(String.raw`k = 0`),
        " nothing is placed.",
      ]),
      paragraph([
        "Preparation 1 (Kronecker product form of the factors for the interior edges). First let ",
        math(String.raw`m \in \{1,\dots,M\}`),
        ", and for ",
        math(String.raw`j \in \{1,\dots,m\}`),
        " set",
      ]),
      displayMath(
        String.raw`a_j^{(z)}:=\begin{cases}x & (j<m)\\ z & (j=m)\end{cases}
\qquad
a_j^{(y)}:=\begin{cases}x & (j<m)\\ y & (j=m)\end{cases}`,
      ),
      paragraph([
        "(",
        math(String.raw`a_j^{(z)},a_j^{(y)}\in\{x,y,z\}`),
        "). For the factors ",
        math(String.raw`F_j^{(z)},F_j^{(y)}`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        " and ",
        ref("def_jordan_wigner_Y_matrices"),
        " (the symbols set in the respective definitions with their ",
        math(String.raw`m`),
        " taken to be the present ",
        math(String.raw`m`),
        "), when ",
        math(String.raw`j<m`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
F_j^{(z)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{:}\ F_j^{(z)}\ (j<m))\\
&= \sigma_j^{a_j^{(z)}}
&&(\because\ a_j^{(z)}\ \text{: definition}\ (j<m)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}
\qquad
\begin{aligned}
F_j^{(y)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{:}\ F_j^{(y)}\ (j<m))\\
&= \sigma_j^{a_j^{(y)}}
&&(\because\ a_j^{(y)}\ \text{: definition}\ (j<m)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["and when ", math(String.raw`j=m`), ","]),
      displayMath(String.raw`\begin{aligned}
F_m^{(z)}
&= \sigma_m^z
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{:}\ F_m^{(z)})\\
&= \sigma_m^{a_m^{(z)}}
&&(\because\ a_m^{(z)}\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}
\qquad
\begin{aligned}
F_m^{(y)}
&= \sigma_m^y
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{:}\ F_m^{(y)})\\
&= \sigma_m^{a_m^{(y)}}
&&(\because\ a_m^{(y)}\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "hold. We call these (k). Then (when ",
        math(String.raw`m = 1`),
        " there are no factors ",
        math(String.raw`\sigma^x`),
        ", and when ",
        math(String.raw`m = M`),
        " there are no factors ",
        math(String.raw`I`),
        ")",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_m
&= \prod_{j=1}^{m}F_j^{(z)}
&&(\because\ \blkref{def_jordan_wigner_Z_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(z)}}
&&(\because\ \text{(k) applied to the}\ m\ \text{factors})\\
&= \sigma^{a_1^{(z)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(z)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(z)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ a_j^{(z)}\ \text{: definition, applied at}\ m\ \text{places})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \prod_{j=1}^{m}F_j^{(y)}
&&(\because\ \blkref{def_jordan_wigner_Y_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(y)}}
&&(\because\ \text{(k) applied to the}\ m\ \text{factors})\\
&= \sigma^{a_1^{(y)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(y)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(y)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ a_j^{(y)}\ \text{: definition, applied at}\ m\ \text{places})
\end{aligned}`),
      paragraph([
        "hold. Since ",
        math(String.raw`m \in \{1,\dots,M\}`),
        " was arbitrary, these 2 forms (below, the forms of ",
        math(String.raw`Z_m`),
        " and ",
        math(String.raw`Y_m`),
        " in Preparation 1) hold for all ",
        math(String.raw`m \in \{1,\dots,M\}`),
        ". In the rest of Preparation 1 and in Preparation 3, let ",
        math(String.raw`m \in \{1,\dots,M-1\}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_m
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ \text{the form of}\ Y_m\ \text{in Preparation 1}\ (m \leq M-1\ \text{, so it applies}))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Z_{m+1}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because\ \text{the form of}\ Z_m\ \text{in Preparation 1}\ (m \to m+1\text{; }m+1 \leq M))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma_m^z\sigma_{m+1}^z
&= \left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}\right)
   \left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{def_site_pauli_matrices}\ \text{applied at 2 places simultaneously}) \\
&= \overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{m-1}\boxtimes(\sigma^zI)\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-m-1}
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes(I\sigma^z)\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied simultaneously to the factors of the form}\ AI\ \text{}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "Preparation 2 (Kronecker product form of the boundary factors).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_{M}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-1}\boxtimes\sigma^y
&&(\because\ \text{the form of}\ Y_m\ \text{in Preparation 1}\ (m \to M)\text{; since }M-M = 0\ \text{, there are no factors}\ I\ \text{})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Z_1
&= \sigma_1^z
&&(\because \blkref{def_jordan_wigner_Z_matrices}\ (m = 1)) \\
&= \sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-1}
&&(\because \blkref{def_site_pauli_matrices})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\varepsilon = \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M}
\qquad (\because \blkref{global_spin_flip_kronecker_form})`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma_{M}^z\sigma_1^z
&= \left(\overbrace{I\boxtimes\cdots\boxtimes I}^{M-1}\boxtimes\sigma^z\right)
   \left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-1}\right)
&&(\because \blkref{def_site_pauli_matrices}\ \text{applied at 2 places simultaneously}) \\
&= (I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-2}\boxtimes(\sigma^zI)
&&(\because \blkref{kronecker_product_rule}\ (1)\text{; }M \geq 2\ \text{implies that factor}\ 1\ \text{and factor}\ M\ \text{are distinct}) \\
&= (I\sigma^z)\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied simultaneously to the factors of the form}\ AI\ \text{}) \\
&= \sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "Preparation 3 (interior edges). Let ",
        math(String.raw`m \in \{1,\dots,M-1\}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
i\,(Y_mZ_{m+1})
&= i\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}\right)Z_{m+1}\right)
&&(\because \text{the line for } Y_m \text{ in Preparation 1}) \\
&= i\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}\right)
   \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)\right)
&&(\because \text{the line for } Z_{m+1} \text{ in Preparation 1}) \\
&= i\left(\overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-m-1}\right)
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-m-1}\right)
&&(\because \blkref{pauli_matrix_products}\ \text{:}\ \sigma^x\sigma^x = I\ \text{applied at}\ m-1\ \text{places simultaneously}) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied simultaneously to the factors of the form}\ IA\ \text{}) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\bigl((-i)\,\sigma^z\bigr)\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{pauli_y_times_pauli_x}) \\
&= i\left((-i)\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{: the formula for}\ r=1\ \text{}\ (j \to m)) \\
&= \bigl(i\cdot(-i)\bigr)\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \mathbb{C}\ \text{satisfies}\ i\cdot(-i)=1_{\mathbb{C}}\text{; }\blkref{definition_of_cc}\ \text{: the product}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{scalar_multiple_by_one}) \\
&= \sigma_m^z\sigma_{m+1}^z
&&(\because \text{the chain for}\ \sigma_m^z\sigma_{m+1}^z\ \text{in Preparation 1, from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph(["Preparation 4 (boundary edge)."]),
      displayMath(
        String.raw`\begin{aligned}
-\bigl(i\,(Y_{M}Z_1)\bigr)
&= (-1_{\mathbb{C}})\bigl(i\,(Y_{M}Z_1)\bigr)
&&(\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \bigl((-1_{\mathbb{C}})\cdot i\bigr)(Y_{M}Z_1)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= (-i)\,(Y_{M}Z_1)
&&(\because \blkref{multiply_by_minus_one}) \\
&= (-i)\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-1}\boxtimes\sigma^y\right)Z_1\right)
&&(\because \text{the line for } Y_M \text{ in Preparation 2}) \\
&= (-i)\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-1}\boxtimes\sigma^y\right)
   \left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-1}\right)\right)
&&(\because \text{the chain for } Z_1 \text{ in Preparation 2}) \\
&= (-i)\left((\sigma^x\sigma^z)\boxtimes\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{M-2}\boxtimes(\sigma^yI)\right)
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= (-i)\left((\sigma^x\sigma^z)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied simultaneously to the factors of the form}\ AI\ \text{}) \\
&= (-i)\left(\bigl((-i)\,\sigma^y\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)
&&(\because \blkref{pauli_x_times_pauli_z}) \\
&= (-i)\left((-i)\left(\sigma^y\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{: the formula for}\ r=1\ \text{}\ (j \to 1)) \\
&= (-i)\left(\sigma^y\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\bigl((-i)\,\sigma^y\bigr)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{: the formula for}\ r=1\ \text{}\ (j \to M)\ \text{from the right-hand side to the left-hand side}) \\
&= \bigl((-i)\,\sigma^y\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\bigl((-i)\,\sigma^y\bigr)
&&(\because \blkref{kronecker_multilinear}\ \text{: the formula for}\ r=1\ \text{}\ (j \to 1)\ \text{from the right-hand side to the left-hand side}) \\
&= (\sigma^x\sigma^z)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes(\sigma^x\sigma^z)
&&(\because \blkref{pauli_x_times_pauli_z}\ \text{applied at 2 places simultaneously, from the right-hand side to the left-hand side}) \\
&= (\sigma^x\sigma^z)\boxtimes\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{M-2}\boxtimes(\sigma^x\sigma^z)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied simultaneously, from the right-hand side to the left-hand side}) \\
&= \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M}\right)
   \left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z\right)
&&(\because \blkref{kronecker_product_rule}\ (1)\ \text{from the right-hand side to the left-hand side}) \\
&= \varepsilon\left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z\right)
&&(\because \text{the formula for}\ \varepsilon\ \text{in Preparation 2, from the right-hand side to the left-hand side}) \\
&= \varepsilon\left(\sigma_{M}^z\sigma_1^z\right)
&&(\because \text{the chain for}\ \sigma_M^z\sigma_1^z\ \text{in Preparation 2, from the right-hand side to the left-hand side}) \\
&= \varepsilon\,G
&&(\because \blkref{def_G_boundary_operator})
\end{aligned}`,
      ),
      paragraph(["We compute starting from the left-hand side of the claim."]),
      displayMath(
        String.raw`\begin{aligned}
i\,H_1^{(+)}
&= i\left(\sum_{m=1}^{M-1}Y_mZ_{m+1} - Y_{M}Z_1\right)
&&(\because \blkref{def_H1_plus}) \\
&= i\left(\sum_{m=1}^{M-1}Y_mZ_{m+1}\right) - \bigl(i\,(Y_{M}Z_1)\bigr)
&&(\because \blkref{scalar_multiple_distributes_over_matrix_difference}) \\
&= \sum_{m=1}^{M-1}\bigl(i\,(Y_mZ_{m+1})\bigr) - \bigl(i\,(Y_{M}Z_1)\bigr)
&&(\because \blkref{finite_sum_of_scalar_multiples}\ \text{from the right-hand side to the left-hand side}) \\
&= \sum_{m=1}^{M-1}\sigma_m^z\sigma_{m+1}^z - \bigl(i\,(Y_{M}Z_1)\bigr)
&&(\because \text{Preparation 3, applied to each term simultaneously}) \\
&= D_0 - \bigl(i\,(Y_{M}Z_1)\bigr)
&&(\because \blkref{def_D0_open_chain_operator}) \\
&= D_0 + \Bigl(-\bigl(i\,(Y_{M}Z_1)\bigr)\Bigr)
&&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= D_0 + \varepsilon G
&&(\because \text{Preparation 4})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "V1_in_Z_Y_epsilon は V_1 = exp(iK_1(Y_1Z_2+⋯+Y_{M-1}Z_M − εY_MZ_1)) を主張しており、この表示はその指数の中身を σ^z の言葉へ戻したものにあたる。右辺は F^{(+)} 上（ε = +1）で K_1 D の 1/K_1 倍に一致し、F^{(-)} 上では最後の項の符号が反転する。これが V^{(+)} が「周期境界」、V^{(-)} が「反周期境界」に対応する具体的な形である。",
        "数値検証: sagemath/check/053_claim_even_sector_closing/check_03（M=2,3,4,5 で残差 0.0）。",
        "2026-11-04（全証明の SageMath 検算）: 証明をクロネッカー積表示の鎖に書き直した。以前の証明は「V1_in_Z_Y_epsilon の Step 0」という他のブロックの証明の途中と、相異なるサイトの因子の並べ替え・同じサイトの因子の積を一度に行う段（ラベルの無い「相異なるサイトの因子は可換」）を根拠にしていた。1 サイトの積 σ^yσ^x = (−i)σ^z・σ^xσ^z = (−i)σ^y を新しい主張 pauli_y_times_pauli_x・pauli_x_times_pauli_z にし、Y_m・Z_{m+1}・Y_M・Z_1・ε・σ_m^zσ_{m+1}^z・σ_M^zσ_1^z の表示を準備 1・2 に、内部の辺と境界の辺の等式を準備 3・4 の (∵) 付きの鎖に、最後の鎖を主張の左辺から始まる一続きにした（主張は不変）。数値検証: sagemath/check/H1_plus_in_sigma_z_form/。",
      ],
    },
  },
  {
    id: "closing_claim_D0_G_diagonal_action",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 6 },
    title: { tex: String.raw`D_0, G \text{: diagonal action on the configuration basis}` },
    labels: ["D0_G_diagonal_action"],
    lean: ["Ising2D.openChainD0_mulVec_basisVec", "Ising2D.boundaryG_mulVec_basisVec", "Ising2D.openChainD0_mulVec_basisVec_eq_energy", "Ising2D.sigmaZ_mul_sigmaZ_mulVec_basisVec_spin"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". On the basis vectors ",
        math(String.raw`f_{\iota(s)} \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " (",
        math(String.raw`s\in\mathfrak M`),
        ") of ",
        ref("def_config_basis_iso"),
        ", the matrix ",
        math(String.raw`D_0`),
        " of ",
        ref("def_D0_open_chain_operator"),
        " and the matrix ",
        math(String.raw`G`),
        " of ",
        ref("def_G_boundary_operator"),
        " act as follows.",
      ]),
      displayMath(String.raw`D_0 f_{\iota(s)}
=\left(\sum_{m=1}^{M_{\mathrm{col}}-1}s(m)s(m+1)\right)_{\mathbb{C}}f_{\iota(s)},
\qquad
G f_{\iota(s)}=\bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}f_{\iota(s)}`),
      paragraph([
        "Here ",
        math(String.raw`s(m)\in\{-1,1\}\subset\mathbb{R}`),
        ", the product inside the parentheses is the product in ",
        math(String.raw`\mathbb{R}`),
        ", the sum is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ", ",
        math(String.raw`r_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", the right-hand side is the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        ", and the product on the left-hand side is the action of ",
        ref("mat_mult"),
        " on column vectors. We write the spin configuration as ",
        math(String.raw`s`),
        " because ",
        math(String.raw`\mu`),
        " is used for elements of ",
        math(String.raw`\check{\mathcal{M}}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For each ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}-1\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(\sigma_m^z\sigma_{m+1}^z)f_{\iota(s)}
&=\sigma_m^z\bigl(\sigma_{m+1}^zf_{\iota(s)}\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\sigma_m^z\bigl(s(m+1)_{\mathbb{C}}f_{\iota(s)}\bigr)
&&\bigl(\because\ \blkref{sigma_z_diagonal_action}\ (\mu\to s,\ m\to m+1)\bigr)\\
&=s(m+1)_{\mathbb{C}}\bigl(\sigma_m^zf_{\iota(s)}\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr)\\
&=s(m+1)_{\mathbb{C}}\bigl(s(m)_{\mathbb{C}}f_{\iota(s)}\bigr)
&&\bigl(\because\ \blkref{sigma_z_diagonal_action}\ (\mu\to s,\ m\to m)\bigr)\\
&=\bigl(s(m+1)_{\mathbb{C}}\,s(m)_{\mathbb{C}}\bigr)f_{\iota(s)}
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&=\bigl(s(m+1)s(m)\bigr)_{\mathbb{C}}f_{\iota(s)}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\bigr)\\
&=\bigl(s(m)s(m+1)\bigr)_{\mathbb{C}}f_{\iota(s)}
&&\bigl(\because\ \mathbb{R}\text{: commutativity of multiplication}\bigr).
\end{aligned}`),
      paragraph(["For the open-chain term."]),
      displayMath(String.raw`\begin{aligned}
D_0f_{\iota(s)}
&=\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\right)f_{\iota(s)}
&&\bigl(\because\ \blkref{def_D0_open_chain_operator}\bigr)\\
&=\sum_{m=1}^{M_{\mathrm{col}}-1}\Bigl((\sigma_m^z\sigma_{m+1}^z)f_{\iota(s)}\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (r\to M_{\mathrm{col}}-1)\bigr)\\
&=\sum_{m=1}^{M_{\mathrm{col}}-1}\Bigl(\bigl(s(m)s(m+1)\bigr)_{\mathbb{C}}f_{\iota(s)}\Bigr)
&&\bigl(\because\ \text{the equality of the Preparation applied simultaneously to each }m\text{}\bigr)\\
&=\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\bigl(s(m)s(m+1)\bigr)_{\mathbb{C}}\right)f_{\iota(s)}
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (r\to M_{\mathrm{col}}-1,\ c_j\to(s(j)s(j+1))_{\mathbb{C}})\bigr)\\
&=\left(\sum_{m=1}^{M_{\mathrm{col}}-1}s(m)s(m+1)\right)_{\mathbb{C}}f_{\iota(s)}
&&\bigl(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m\to M_{\mathrm{col}}-1,\ r_j\to s(j)s(j+1))\bigr).
\end{aligned}`),
      paragraph(["For the periodic boundary term."]),
      displayMath(String.raw`\begin{aligned}
Gf_{\iota(s)}
&=(\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)f_{\iota(s)}
&&\bigl(\because\ \blkref{def_G_boundary_operator}\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl(\sigma_1^zf_{\iota(s)}\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl(s(1)_{\mathbb{C}}f_{\iota(s)}\bigr)
&&\bigl(\because\ \blkref{sigma_z_diagonal_action}\ (\mu\to s,\ m\to 1)\bigr)\\
&=s(1)_{\mathbb{C}}\bigl(\sigma_{M_{\mathrm{col}}}^zf_{\iota(s)}\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr)\\
&=s(1)_{\mathbb{C}}\bigl(s(M_{\mathrm{col}})_{\mathbb{C}}f_{\iota(s)}\bigr)
&&\bigl(\because\ \blkref{sigma_z_diagonal_action}\ (\mu\to s,\ m\to M_{\mathrm{col}})\bigr)\\
&=\bigl(s(1)_{\mathbb{C}}\,s(M_{\mathrm{col}})_{\mathbb{C}}\bigr)f_{\iota(s)}
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&=\bigl(s(1)s(M_{\mathrm{col}})\bigr)_{\mathbb{C}}f_{\iota(s)}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\bigr)\\
&=\bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}f_{\iota(s)}
&&\bigl(\because\ \mathbb{R}\text{: commutativity of multiplication}\bigr).
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "数値検証: sagemath/check/D0_G_diagonal_action/。",
        "2026-11-04: SageMath の検算を付けるときに、証明の名前だけの根拠をラベル参照にした。旧い証明は (σ_m^zσ_{m+1}^z)f = σ_m^z(s(m+1)f) の一行で積の結合律と sigma_z_diagonal_action の二つを使っていたので、mat_mult_associative の行を分けた。「行列作用の複素線型性」を scalar_multiple_factors_out_of_right_factor、「スカラー倍の結合律」を scalar_multiple_is_associative、「行列作用の有限和への分配法則」を finite_sum_of_matrices_distributes_in_left_factor、「ベクトルの有限和の分配法則」を finite_sum_of_scalar_multiples_of_one_matrix で引いた。sigma_z_diagonal_action の係数は実数の包含 μ(m)_ℂ なので、主張と証明の係数に ℝ→ℂ の包含を書き、包含と積・有限和の入れ替えを real_inclusion_preserves_product・real_inclusion_preserves_finite_sum で引いた。主張文に M_col ∈ ℤ_{≥2}（有限和の項数 M_col − 1 ≥ 1）を書いた。値は変えていない。",
      ],
    },
  },
  {
    id: "closing_claim_epsilon_D0_G_pairwise_commute",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 6 },
    title: { tex: String.raw`\varepsilon, D_0, G \text{: pairwise commutativity}` },
    labels: ["epsilon_D0_G_pairwise_commute"],
    lean: ["Ising2D.epsilon_mul_openChainD0", "Ising2D.epsilon_mul_boundaryG", "Ising2D.openChainD0_mul_boundaryG", "Ising2D.epsilon_mul_sigmaZ_mul_sigmaZ", "Ising2D.sigmaZ_mul_sigmaZ_comm", "Ising2D.sigmaZ_mul_sigmaZ_mul_boundaryG"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". The matrix ",
        math(String.raw`D_0`),
        " of ",
        ref("def_D0_open_chain_operator"),
        ", the matrix ",
        math(String.raw`G`),
        " of ",
        ref("def_G_boundary_operator"),
        ", and the matrix ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " commute pairwise in ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", that is,",
      ]),
      displayMath(String.raw`\varepsilon D_0 = D_0\varepsilon, \qquad
\varepsilon G = G\varepsilon, \qquad D_0G = GD_0`),
    ],
    proof: [
      paragraph([
        "Preparation (commutation of ", math(String.raw`\varepsilon`), " with pairs of ", math(String.raw`\sigma^z`), "). For each ",
        math(String.raw`k\in\{1,\dots,M_{\mathrm{col}}\}`),
        " we have ",
        math(String.raw`\varepsilon\sigma_k^z=-(\sigma_k^z\varepsilon)`),
        " (",
        ref("epsilon_anticommutes_with_site_sigma_z"),
        "). For each ",
        math(String.raw`j,k\in\{1,\dots,M_{\mathrm{col}}\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon(\sigma_j^z\sigma_k^z)
&=(\varepsilon\sigma_j^z)\sigma_k^z
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\bigl(-(\sigma_j^z\varepsilon)\bigr)\sigma_k^z
&&\bigl(\because\ \blkref{epsilon_anticommutes_with_site_sigma_z}\ (k\to j)\bigr)\\
&=-\bigl((\sigma_j^z\varepsilon)\sigma_k^z\bigr)
&&\bigl(\because\ \blkref{negation_factors_out_of_left_factor}\bigr)\\
&=-\bigl(\sigma_j^z(\varepsilon\sigma_k^z)\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=-\Bigl(\sigma_j^z\bigl(-(\sigma_k^z\varepsilon)\bigr)\Bigr)
&&\bigl(\because\ \blkref{epsilon_anticommutes_with_site_sigma_z}\ (k\to k)\bigr)\\
&=-\Bigl(-\bigl(\sigma_j^z(\sigma_k^z\varepsilon)\bigr)\Bigr)
&&\bigl(\because\ \blkref{negation_factors_out_of_right_factor}\bigr)\\
&=\sigma_j^z(\sigma_k^z\varepsilon)
&&\bigl(\because\ \blkref{matrix_double_negation}\bigr)\\
&=(\sigma_j^z\sigma_k^z)\varepsilon
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr).
\end{aligned}`),
      paragraph([
        "Preparation (commutation among the ", math(String.raw`\sigma^z`), "). For each ",
        math(String.raw`j,k\in\{1,\dots,M_{\mathrm{col}}\}`),
        " we have ",
        math(String.raw`\sigma_j^z\sigma_k^z=\sigma_k^z\sigma_j^z`),
        ". If ",
        math(String.raw`j\neq k`),
        ", this follows from ",
        ref("distinct_site_pauli_matrices_commute"),
        " (",
        math(String.raw`a=b=z`),
        "); if ",
        math(String.raw`j=k`),
        ", both sides are the same matrix.",
      ]),
      paragraph([
        "Preparation (commutation of pairs of ", math(String.raw`\sigma^z`), " with ", math(String.raw`G`), "). For each ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}-1\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(\sigma_m^z\sigma_{m+1}^z)G
&=(\sigma_m^z\sigma_{m+1}^z)(\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)
&&\bigl(\because\ \blkref{def_G_boundary_operator}\bigr)\\
&=\sigma_m^z\bigl(\sigma_{m+1}^z(\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\sigma_m^z\bigl((\sigma_{m+1}^z\sigma_{M_{\mathrm{col}}}^z)\sigma_1^z\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\sigma_m^z\bigl((\sigma_{M_{\mathrm{col}}}^z\sigma_{m+1}^z)\sigma_1^z\bigr)
&&\bigl(\because\ \text{Preparation (commutation among the }\sigma^z\text{)}\ (j\to m+1,\ k\to M_{\mathrm{col}})\bigr)\\
&=\sigma_m^z\bigl(\sigma_{M_{\mathrm{col}}}^z(\sigma_{m+1}^z\sigma_1^z)\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\sigma_m^z\bigl(\sigma_{M_{\mathrm{col}}}^z(\sigma_1^z\sigma_{m+1}^z)\bigr)
&&\bigl(\because\ \text{Preparation (commutation among the }\sigma^z\text{)}\ (j\to m+1,\ k\to 1)\bigr)\\
&=(\sigma_m^z\sigma_{M_{\mathrm{col}}}^z)(\sigma_1^z\sigma_{m+1}^z)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=(\sigma_{M_{\mathrm{col}}}^z\sigma_m^z)(\sigma_1^z\sigma_{m+1}^z)
&&\bigl(\because\ \text{Preparation (commutation among the }\sigma^z\text{)}\ (j\to m,\ k\to M_{\mathrm{col}})\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl(\sigma_m^z(\sigma_1^z\sigma_{m+1}^z)\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl((\sigma_m^z\sigma_1^z)\sigma_{m+1}^z\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl((\sigma_1^z\sigma_m^z)\sigma_{m+1}^z\bigr)
&&\bigl(\because\ \text{Preparation (commutation among the }\sigma^z\text{)}\ (j\to m,\ k\to 1)\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl(\sigma_1^z(\sigma_m^z\sigma_{m+1}^z)\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=(\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)(\sigma_m^z\sigma_{m+1}^z)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=G(\sigma_m^z\sigma_{m+1}^z)
&&\bigl(\because\ \blkref{def_G_boundary_operator}\bigr).
\end{aligned}`),
      paragraph(["For ", math(String.raw`\varepsilon D_0 = D_0\varepsilon`), "."]),
      displayMath(String.raw`\begin{aligned}
\varepsilon D_0
&=\varepsilon\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\right)
&&\bigl(\because\ \blkref{def_D0_open_chain_operator}\bigr)\\
&=\sum_{m=1}^{M_{\mathrm{col}}-1}\varepsilon(\sigma_m^z\sigma_{m+1}^z)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (r\to M_{\mathrm{col}}-1)\bigr)\\
&=\sum_{m=1}^{M_{\mathrm{col}}-1}(\sigma_m^z\sigma_{m+1}^z)\varepsilon
&&\bigl(\because\ \text{Preparation (commutation of }\varepsilon\text{ with pairs of }\sigma^z\text{)}\ (j\to m,\ k\to m+1)\bigr)\\
&=\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\right)\varepsilon
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (r\to M_{\mathrm{col}}-1)\bigr)\\
&=D_0\varepsilon
&&\bigl(\because\ \blkref{def_D0_open_chain_operator}\bigr).
\end{aligned}`),
      paragraph(["For ", math(String.raw`\varepsilon G = G\varepsilon`), "."]),
      displayMath(String.raw`\begin{aligned}
\varepsilon G
&=\varepsilon(\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)
&&\bigl(\because\ \blkref{def_G_boundary_operator}\bigr)\\
&=(\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)\varepsilon
&&\bigl(\because\ \text{Preparation (commutation of }\varepsilon\text{ with pairs of }\sigma^z\text{)}\ (j\to M_{\mathrm{col}},\ k\to 1)\bigr)\\
&=G\varepsilon
&&\bigl(\because\ \blkref{def_G_boundary_operator}\bigr).
\end{aligned}`),
      paragraph(["For ", math(String.raw`D_0G = GD_0`), "."]),
      displayMath(String.raw`\begin{aligned}
D_0G
&=\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\right)G
&&\bigl(\because\ \blkref{def_D0_open_chain_operator}\bigr)\\
&=\sum_{m=1}^{M_{\mathrm{col}}-1}(\sigma_m^z\sigma_{m+1}^z)G
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (r\to M_{\mathrm{col}}-1)\bigr)\\
&=\sum_{m=1}^{M_{\mathrm{col}}-1}G(\sigma_m^z\sigma_{m+1}^z)
&&\bigl(\because\ \text{Preparation (commutation of pairs of }\sigma^z\text{ with }G\text{)}\bigr)\\
&=G\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\right)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (r\to M_{\mathrm{col}}-1)\bigr)\\
&=GD_0
&&\bigl(\because\ \blkref{def_D0_open_chain_operator}\bigr).
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "数値検証: sagemath/check/epsilon_D0_G_pairwise_commute/。",
        "2026-11-04: SageMath の検算を付けるときに、名前だけの根拠をラベル参照にした。旧い証明は「(−σ_m^zε)σ_{m+1}^z = −σ_m^z(εσ_{m+1}^z)」で符号の括り出しと結合律を一行にまとめ、「(−1)(−1) = 1」で符号の括り出しと二重の符号反転をまとめ、D_0G の段で「kronecker_product_rule (1) を各サイトへ適用」して四つの因子を一度に並べ替えていた。符号の行を negation_factors_out_of_left_factor・negation_factors_out_of_right_factor・matrix_double_negation の行に分け、ε と二つの σ^z の積の可換を準備（ε と σ^z の対の可換）として一度だけ示して ε D_0・εG の両方で引き、並べ替えを distinct_site_pauli_matrices_commute（準備「σ^z どうしの可換」）と mat_mult_associative の行の鎖（準備「σ^z の対と G の可換」）にした。主張文に M_col ∈ ℤ_{≥2} と ε の定義を書いた。主張は変えていない。",
      ],
    },
  },
  {
    id: "closing_claim_epsilon_G_is_involution",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 6 },
    title: { tex: String.raw`\varepsilon G \text{: its square}` },
    labels: ["epsilon_G_is_involution"],
    lean: ["Ising2D.epsilon_mul_boundaryG_sq", "Ising2D.sigmaZ_mul_self"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For the matrix ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and the matrix ",
        math(String.raw`G`),
        " of ",
        ref("def_G_boundary_operator"),
        ",",
      ]),
      displayMath(String.raw`(\varepsilon G)^2=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
      paragraph([
        "Here, for ",
        math(String.raw`X\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", we set ",
        math(String.raw`X^2:=XX`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`I:=I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". For each ",
        math(String.raw`k\in\{1,\dots,M_{\mathrm{col}}\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\sigma_k^z\sigma_k^z
&=\bigl(I\boxtimes\cdots\boxtimes\overbrace{\sigma^z}^{k\text{th}}\boxtimes\cdots\boxtimes I\bigr)
  \bigl(I\boxtimes\cdots\boxtimes\overbrace{\sigma^z}^{k\text{th}}\boxtimes\cdots\boxtimes I\bigr)
&&\bigl(\because\ \blkref{def_site_pauli_matrices}\bigr)\\
&=(II)\boxtimes\cdots\boxtimes\overbrace{(\sigma^z\sigma^z)}^{k\text{th}}\boxtimes\cdots\boxtimes(II)
&&\bigl(\because\ \blkref{kronecker_product_rule}\ (1)\bigr)\\
&=I\boxtimes\cdots\boxtimes\overbrace{(\sigma^z\sigma^z)}^{k\text{th}}\boxtimes\cdots\boxtimes I
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied at each site other than the }k\text{-th}\bigr)\\
&=I\boxtimes\cdots\boxtimes\overbrace{I}^{k\text{th}}\boxtimes\cdots\boxtimes I
&&\bigl(\because\ \blkref{pauli_matrix_products}\ \text{: }\sigma^z\sigma^z=I\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{kronecker_product_rule}\ (2)\bigr).
\end{aligned}`),
      paragraph([
        "For the claim. Since ",
        math(String.raw`M_{\mathrm{col}}\geq 2`),
        ", we have ",
        math(String.raw`M_{\mathrm{col}}\neq 1`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(\varepsilon G)^2
&=(\varepsilon G)(\varepsilon G)
&&\bigl(\because\ X^2:=XX\bigr)\\
&=\bigl((\varepsilon G)\varepsilon\bigr)G
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\bigl(\varepsilon(G\varepsilon)\bigr)G
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\bigl(\varepsilon(\varepsilon G)\bigr)G
&&\bigl(\because\ \blkref{epsilon_D0_G_pairwise_commute}\ \text{: }\varepsilon G=G\varepsilon\bigr)\\
&=\bigl((\varepsilon\varepsilon)G\bigr)G
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\bigl(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}G\bigr)G
&&\bigl(\because\ \blkref{epsilon_square_and_eigenvalues}\ \text{: }\varepsilon^2=\varepsilon\varepsilon=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\bigr)\\
&=GG
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
&=(\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)(\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)
&&\bigl(\because\ \blkref{def_G_boundary_operator}\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl(\sigma_1^z(\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl((\sigma_1^z\sigma_{M_{\mathrm{col}}}^z)\sigma_1^z\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl((\sigma_{M_{\mathrm{col}}}^z\sigma_1^z)\sigma_1^z\bigr)
&&\bigl(\because\ \blkref{distinct_site_pauli_matrices_commute}\ (j\to 1,\ k\to M_{\mathrm{col}},\ a=b=z)\bigr)\\
&=\sigma_{M_{\mathrm{col}}}^z\bigl(\sigma_{M_{\mathrm{col}}}^z(\sigma_1^z\sigma_1^z)\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=(\sigma_{M_{\mathrm{col}}}^z\sigma_{M_{\mathrm{col}}}^z)(\sigma_1^z\sigma_1^z)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \text{the Preparation with }k=M_{\mathrm{col}}\text{ and with }k=1\text{, respectively}\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr).
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "数値検証: sagemath/check/epsilon_G_is_involution/。",
        "2026-11-04: SageMath の検算を付けるときに、旧い証明の「(εG)(εG) = ε^2G^2」（可換と結合律を一行にまとめた段）と「G^2 = (σ_{M_col}^z)^2(σ_1^z)^2」（相異なるサイトの因子の並べ替えを名前だけで行った段）を mat_mult_associative・epsilon_D0_G_pairwise_commute・distinct_site_pauli_matrices_commute の行の鎖に分け、(σ_k^z)^2 = I を準備の鎖にした。ε^2 = I の根拠が epsilon_projector_properties (1)（(P^{(+)})^2 = P^{(+)}）を指していた誤りを epsilon_square_and_eigenvalues に直した。主張文に M_col ∈ ℤ_{≥2}、ε の定義、右辺の単位行列の次数、X^2 := XX を書いた。主張は変えていない。",
      ],
    },
  },
  {
    id: "closing_005_definition_open_chain_spin_energy",
    kind: "definition",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 7 },
    title: { text: "Spin configurations and energy of the one-dimensional open chain" },
    labels: ["def_open_chain_spin_energy"],
    lean: ["Ising2D.openChainEnergy"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`\mathfrak{M} = \mathrm{Map}(\{1,\dots,M_{\mathrm{col}}\},\{-1,1\})`),
        " of ",
        ref("def_row_configurations"),
        ". For each ",
        math(String.raw`s\in\mathfrak M`),
        ", we define the energy of the one-dimensional open chain by",
      ]),
      displayMath(
        String.raw`E(s) := \sum_{m=1}^{M_{\mathrm{col}}-1}s(m)\,s(m+1) \in \mathbb{R}
\qquad (s \in \mathfrak{M})`,
      ),
      paragraph([
        "Here ",
        math(String.raw`s(m)\in\{-1,1\}\subset\mathbb{R}`),
        ", ",
        math(String.raw`s(m)\,s(m+1)`),
        " is the product in ",
        math(String.raw`\mathbb{R}`),
        ", and the sum is the finite sum of ",
        ref("def_finite_sum_of_real_numbers"),
        ".",
      ])],
    conversion: {
      status: "added",
      notes: [
        "転送行列の行長 N を M と読み替えることと、開鎖エネルギーの共通記法を独立した定義にした。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。読み替えの断り書きを除き、𝔐 の参照先を <def_row_configurations> にした。",
        "2026-12-07（Lean の点検で見つかった欠け）: E(s) は s(m) ∈ {-1,1} ⊂ ℝ（D0_G_diagonal_action）の ℝ の積の有限和なのに「∈ ℤ」と書き、ℤ と ℝ の元を写像なしに同一視していた。どの証明も整数であることを使わないので、定義を「∈ ℝ」にして積と和が ℝ のものであることを書き、「E(s) は整数である」は参照用ノート（claims_unused_by_chapter_goals_not_adopted）へ移した。E(s) を使う側は既に ℝ の元として使っているので変えていない。",
      ],
    },
  },
  {
    id: "closing_005_claim_open_chain_partition_sum",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 7 },
    title: { text: "Spin sum of the one-dimensional open chain without endpoint factors" },
    labels: ["open_chain_partition_sum"],
    lean: ["Ising2D.open_chain_partition_sum", "Ising2D.openChainPhi_bijective", "Ising2D.varsigmaWord_bijective"],
    statement: [
      paragraph([
        "We use the notation (",
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq 2}`),
        ", ",
        math(String.raw`\mathfrak M`),
        ", ",
        math(String.raw`E`),
        ") of ",
        ref("def_open_chain_spin_energy"),
        ", and let ",
        math(String.raw`K\in\mathbb R`),
        ". Here ",
        math(String.raw`\exp`),
        " is the real exp of ",
        ref("def_scalar_exp"),
        ", ",
        math(String.raw`\cosh`),
        " is that of ",
        ref("def_cosh_sinh"),
        ", and ",
        math(String.raw`x^{n}`),
        " (",
        math(String.raw`x\in\mathbb R`),
        ", ",
        math(String.raw`n\in\mathbb Z_{\geq1}`),
        ") is ",
        math(String.raw`\prod_{j=1}^{n}x`),
        " of ",
        ref("def_finite_product_of_real_numbers"),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{s\in\mathfrak M}\exp(K E(s))
=2\left(2\cosh K\right)^{M_{\mathrm{col}}-1}`),
      paragraph([
        "holds. (Escape to ",
        math(String.raw`\mathbb R`),
        " via the evaluation of the exponential.) Here we use the real-valued exponential function.",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1 (change of variables). The map",
      ]),
      displayMath(
        String.raw`\Phi : \mathfrak{M} \longrightarrow \{-1,1\}\times\{-1,1\}^{M_{\mathrm{col}}-1},
\qquad
\Phi(s) := \left(s(1);\ t_1(s),\dots,t_{M_{\mathrm{col}}-1}(s)\right), \quad t_m(s) := s(m)s(m+1)\in\{-1,1\}`,
      ),
      paragraph([
        "is a bijection. Indeed, given ",
        math(String.raw`(u; \tau_1,\dots,\tau_{M_{\mathrm{col}}-1})\in\{-1,1\}\times\{-1,1\}^{M_{\mathrm{col}}-1}`),
        ", the rules ",
        math(String.raw`s(1) := u`),
        " and ",
        math(String.raw`s(m+1) := s(m)\tau_m`),
        " determine ",
        math(String.raw`s(2),\dots,s(M_{\mathrm{col}})`),
        " uniquely in this order (since ",
        math(String.raw`s(m)s(m) = 1`),
        ", ",
        math(String.raw`s(m+1) = s(m)\tau_m`),
        " is equivalent to ",
        math(String.raw`\tau_m = s(m)s(m+1)`),
        "), and conversely the ",
        math(String.raw`s`),
        " built by this procedure gives back the original tuple as ",
        math(String.raw`\Phi(s)`),
        ". Both sets have ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " elements.",
      ]),
      paragraph([
        "Further, define the map ",
        math(String.raw`\varsigma : \{0,1\} \to \{-1,1\}`),
        " by ",
        math(String.raw`\varsigma(e) := 2e - 1`),
        " (",
        math(String.raw`\varsigma(1) = 1`),
        ", ",
        math(String.raw`\varsigma(0) = -1`),
        "). Since ",
        math(String.raw`\varsigma`),
        " is a bijection, the map ",
        math(String.raw`\epsilon \mapsto (\varsigma(\epsilon_1),\dots,\varsigma(\epsilon_{M_{\mathrm{col}}-1}))`),
        " from ",
        math(String.raw`\{0,1\}^{M_{\mathrm{col}}-1}`),
        " of ",
        ref("def_sum_over_binary_words"),
        " to ",
        math(String.raw`\{-1,1\}^{M_{\mathrm{col}}-1}`),
        " is also a bijection (its inverse map is obtained by applying the inverse map ",
        math(String.raw`\tau \mapsto (\tau+1)/2`),
        " of ",
        math(String.raw`\varsigma`),
        " componentwise).",
      ]),
      paragraph([
        "Step 2 (computation of the spin sum). As a preparation, for each ",
        math(String.raw`s\in\mathfrak M`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(KE(s))
&= \exp\Bigl(K\sum_{m=1}^{M_{\mathrm{col}}-1}t_m(s)\Bigr)
   \quad (\because \blkref{def_open_chain_spin_energy}\text{ and, from Step 1, } t_m(s) := s(m)s(m+1)) \\
&= \exp\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1}Kt_m(s)\Bigr)
   \quad (\because \blkref{finite_sum_of_real_scalar_multiples}\ (m \to M_{\mathrm{col}}-1,\ c \to K,\ j \to m,\ x_j \to t_m(s))\text{ applied from the right-hand side to the left-hand side}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}-1}\exp(Kt_m(s))
   \quad (\because \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}}-1,\ j \to m,\ x_j \to Kt_m(s)))
\end{aligned}`,
      ),
      paragraph(["holds. Using this, we obtain"]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{s\in\mathfrak{M}}\exp(KE(s))
&= \sum_{s\in\mathfrak{M}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\exp(Kt_m(s))
   \quad (\because \text{the equality of the preparation applied to each term}) \\
&= \sum_{u\in\{-1,1\}}\ \sum_{\tau_1,\dots,\tau_{M_{\mathrm{col}}-1}\in\{-1,1\}}
   \prod_{m=1}^{M_{\mathrm{col}}-1}\exp(K\tau_m)
   \quad (\because \text{by the bijection }\Phi\text{ of Step 1, change the summation index from }s\text{ to }(u;\tau_1,\dots,\tau_{M_{\mathrm{col}}-1})=\Phi(s)\text{}) \\
&= \sum_{u\in\{-1,1\}}\ \sum_{\epsilon\in\{0,1\}^{M_{\mathrm{col}}-1}}
   \prod_{m=1}^{M_{\mathrm{col}}-1}\exp(K\varsigma(\epsilon_m))
   \quad (\because \text{by the bijection }\epsilon \mapsto (\varsigma(\epsilon_1),\dots,\varsigma(\epsilon_{M_{\mathrm{col}}-1}))\text{ of Step 1, reindex the inner sum}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K\varsigma(1))+\exp(K\varsigma(0))\right)
   \quad (\because \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}}-1,\ j \to m,\ a_j^{(e)} \to \exp(K\varsigma(e)))\text{ applied from the right-hand side to the left-hand side, to the term for each }u\text{}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K\cdot 1)+\exp(K\cdot(-1))\right)
   \quad (\because \varsigma(1)=1,\ \varsigma(0)=-1\text{ applied to each factor}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+\exp(K\cdot(-1))\right)
   \quad (\because 1\ \text{is the identity element for multiplication in}\ \mathbb{R}\ \text{, that is,}\ p\cdot 1 = p\ (p \to K)\ \text{(}\blkref{set_and_algebra_notation}\text{), applied to each factor}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+\exp((-1)\cdot K)\right)
   \quad (\because \mathbb{R}\ \text{: commutativity of multiplication}\ p\cdot q = q\cdot p\ (p \to K,\ q \to -1)\ \text{(}\blkref{set_and_algebra_notation}\text{), applied to each factor}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+\exp(-K)\right)
   \quad (\because \blkref{real_minus_one_times_is_negation}\ (a \to K)\text{ applied to each factor}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+\exp(-K)\right)
   + \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+\exp(-K)\right)
   \quad (\because u\text{ does not appear in the real number }c\text{, and the sum of such a term over the two-element set }\{-1,1\}\text{ is }c + c) \\
&= 2\prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+\exp(-K)\right)
   \quad \left(\because \blkref{real_sum_of_two_equal_terms_is_twice}\ \left(a \to \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+\exp(-K)\right)\right)\right) \\
&= 2\prod_{m=1}^{M_{\mathrm{col}}-1}\left(2\cdot\frac{\exp(K)+\exp(-K)}{2}\right)
   \quad \left(\because \blkref{real_twice_quotient_by_two_is_original}\ (b \to \exp(K)+\exp(-K))\text{ applied from the right-hand side to the left-hand side, to each factor}\right) \\
&= 2\prod_{m=1}^{M_{\mathrm{col}}-1}\left(2\cosh K\right)
   \quad \left(\because \blkref{def_cosh_sinh}\ \text{:}\ \cosh\ (x \to K)\text{ applied from the right-hand side to the left-hand side, to each factor}\right) \\
&= 2\left(2\cosh K\right)^{M_{\mathrm{col}}-1}
   \quad (\because \text{the definition in the claim } x^{n} := \textstyle\prod_{j=1}^{n}x\ (x \to 2\cosh K,\ n \to M_{\mathrm{col}}-1))
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "数値検証: sagemath/check/open_chain_partition_sum/（旧: sagemath/check/053_claim_even_sector_closing/check_03 の M=2,…,8 の全配置の直接列挙）。",
        "2026-11-04: SageMath の検算を付けるときに、exp(KE(s)) = Π_m exp(Kt_m) の根拠が theorem_exp_product（二つの行列の主張）の n = 1 を指していた誤りを real_exp_of_finite_sum に直し、E(s) の書き替え・分配則・指数法則を準備の鎖に分けた。和の付け替えの行が準備の等式の適用も兼ねていたので二行に分けた。付け替えた後の和の添字を s(1)・t_m と同じ記号で書いていたのを u・τ_m にし、Step 1 の t_m を s の関数 t_m(s) と書いた。名前だけだった「有限個の因子の積の展開」は、写像 ς(e) := 2e − 1 で {0,1}^{M_col−1} の和へ付け替えて expansion_of_finite_product_of_two_term_sums_of_real_numbers を引く行にし、「二元集合上の二つの有限和」を ς の値・a·1 = a・a(−1) = −a・c + c = 2c の行に分けた。cosh の定義の行の前に置いていた文を行末のラベル参照にし、主張文に M_col ∈ ℤ_{≥2}・exp・cosh・冪の定義を書いた。主張は変えていない。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 最後の鎖の「ℝ で a·(−1) = −a を各因子へ」の行を、ℝ の乗法の可換則（set_and_algebra_notation）を各因子へ当てる行と real_minus_one_times_is_negation（a → K）を各因子へ当てる行の 2 行に割った。鎖の両端と主張は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w13)。単位元・交換律の名前だけの根拠の件）: 最後の鎖の名前だけの根拠「ℝ で a·1 = a を各因子へ」を、set_and_algebra_notation の乗法の単位元 p·1 = p（p → K）の参照にした。主張・鎖・段数は不変。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w22b)。有限積の並べ替えの行を割る件）: Step 2 の M_col ≥ 3 の鎖の 2 行目「ℝ の乗法の可換則と結合則を有限積の因子の並べ替えへ」を、finite_product_of_real_products で二つの積に分ける行・finite_product_of_real_numbers_splits_off_first_factor で先頭の因子 s(1) を出す行・def_finite_product_of_real_numbers の帰納の式で末尾の因子 s(M_col) を出す行・ℝ の乗法の結合則の 3 行・finite_product_of_real_products を右辺から左辺へ当てる行の 7 行に割った。中間の積は、def_finite_product_of_real_numbers が下端 1 の積しか定めないので、Π_{m=2}^{M_col−1}s(m)s(m) を Π_{m=1}^{M_col−2}s(m+1)s(m+1) と書き直した（同じ因子を同じ順に掛ける）。結合則の行で括弧を明示したので、続く 2 行にも外側の括弧を書き、finite_product_of_real_products を引く 2 行目の左辺（1 行目の式）と 8 行目の積の因子にも主張の (x_j y_j) と同じ括弧を書いた。鎖の両端と主張は不変。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w46)。1 の有限積の行を割る件）: Step 2 の M_col ≥ 3 の鎖の最後の行は、名前だけの根拠「1 の有限積は 1」で、1 の有限積を 1 にする段と s(1)·1 = s(1) の段の 2 つを 1 行で当てていた。新しく足した主張 finite_product_of_real_ones（m → M_col−2）の行と、ℝ の乗法の単位元 p·1 = p（p → s(1)、set_and_algebra_notation）の行の 2 行に割った（鎖は 10 行から 11 行）。鎖の両端と主張は不変。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w25)。開鎖のスピン和の c + c = 2c の件）: 最後の鎖の 9 行目は、名前だけの根拠「u に依らない実数 c の二元集合 {-1,1} 上の和は c + c = 2c」で、{-1,1} 上の和を c + c にする段と c + c = 2c の段の 2 つを 1 行で当てていた。前者の行と、新しく足した主張 real_sum_of_two_equal_terms_is_twice（a → Π_{m=1}^{M_col−1}(exp(K) + exp(−K))）の行の 2 行に割った（鎖は 11 行から 12 行）。{-1,1} 上の和の行は、有限集合の上の和の添字の付け方を本文で定める件が残るので名前だけの根拠のまま残した。鎖の両端と主張は不変。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w42)。2·(b/2) = b を名前を出さずに使う件）: 最後の鎖の def_cosh_sinh の行は、2·(b/2) = b を名前を出さずに使って exp(K) + exp(−K) を 2cosh K に置いていた。real_twice_quotient_by_two_is_original（b → exp(K) + exp(−K)）を右辺から左辺へ当てる行と、def_cosh_sinh の cosh（x → K）を右辺から左辺へ当てる行の 2 行に割った（鎖は 12 行から 13 行）。鎖の両端と主張は不変。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w48)。有限和の各項への分配の件）: Step 2 の準備の exp(KE(s)) の鎖の 2 行目の名前だけの根拠「ℝ の分配律を有限和の各項へ」を、finite_sum_of_real_scalar_multiples（m → M_col−1、c → K、j → m、x_j → t_m(s)）を右辺から左辺へ当てる参照にした（t_m(s) ∈ {−1,1} ⊂ ℝ、M_col − 1 ≥ 1）。鎖の式・段数・両端と主張は不変。",
      ],
    },
  },
  {
    id: "closing_005_claim_open_chain_endpoint_product_sum",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 7 },
    title: { text: "Spin sum of the one-dimensional open chain multiplied by the product of the spins at both ends" },
    labels: ["open_chain_endpoint_product_sum"],
    lean: ["Ising2D.open_chain_endpoint_product_sum", "Ising2D.prod_bondSpin_eq_first_mul_last", "Ising2D.prod_bondSpin_of_two", "Ising2D.prod_bondSpin_of_ge_three", "Ising2D.endpoint_mul_exp_openChainEnergy_eq_prod"],
    statement: [
      paragraph([
        "We use the notation of ",
        ref("def_open_chain_spin_energy"),
        " (",
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq 2}`),
        ", ",
        math(String.raw`\mathfrak M`),
        ", ",
        math(String.raw`E`),
        ") and let ",
        math(String.raw`K\in\mathbb R`),
        ". Here ",
        math(String.raw`\exp`),
        " is the real exp of ",
        ref("def_scalar_exp"),
        ", ",
        math(String.raw`\sinh`),
        " is that of ",
        ref("def_cosh_sinh"),
        ", ",
        math(String.raw`x^{n}`),
        " (",
        math(String.raw`x\in\mathbb R`),
        ", ",
        math(String.raw`n\in\mathbb Z_{\geq1}`),
        ") is ",
        math(String.raw`\prod_{j=1}^{n}x`),
        " of ",
        ref("def_finite_product_of_real_numbers"),
        ", and ",
        math(String.raw`s(M_{\mathrm{col}})s(1)\in\{-1,1\}\subset\mathbb R`),
        ". Then",
      ]),
      displayMath(String.raw`\sum_{s\in\mathfrak M}s(M_{\mathrm{col}})s(1)\exp(K E(s))
=2\left(2\sinh K\right)^{M_{\mathrm{col}}-1}`),
      paragraph([
        "holds. (Escape to ",
        math(String.raw`\mathbb R`),
        " via the evaluation of the exponential.) Here we use the real-valued exponential function.",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1 (change of variables). We use the bijection from Step 1 of the proof of ",
        ref("open_chain_partition_sum"),
        ",",
      ]),
      displayMath(
        String.raw`\Phi : \mathfrak{M} \longrightarrow \{-1,1\}\times\{-1,1\}^{M_{\mathrm{col}}-1},
\qquad
\Phi(s) := \left(s(1);\ t_1(s),\dots,t_{M_{\mathrm{col}}-1}(s)\right), \quad t_m(s) := s(m)s(m+1)\in\{-1,1\}`,
      ),
      paragraph([
        "From ",
        math(String.raw`(u;\tau_1,\dots,\tau_{M_{\mathrm{col}}-1})`),
        ", setting ",
        math(String.raw`s(1):=u`),
        " and using the recurrence ",
        math(String.raw`s(m+1):=s(m)\tau_m`),
        ", the values ",
        math(String.raw`s(2),\dots,s(M_{\mathrm{col}})`),
        " are uniquely recovered, and this recovery is the inverse map of ",
        math(String.raw`\Phi`),
        ". We also use ",
        math(String.raw`\varsigma(e) := 2e-1`),
        " and the bijection ",
        math(String.raw`\epsilon \mapsto (\varsigma(\epsilon_1),\dots,\varsigma(\epsilon_{M_{\mathrm{col}}-1}))`),
        " (",
        math(String.raw`\{0,1\}^{M_{\mathrm{col}}-1}\to\{-1,1\}^{M_{\mathrm{col}}-1}`),
        ") from Step 1 of the same proof.",
      ]),
      paragraph([
        "Step 2 (rewriting the endpoint factor). For each ",
        math(String.raw`s\in\mathfrak M`),
        ", when ",
        math(String.raw`M_{\mathrm{col}} = 2`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{m=1}^{1}t_m(s)
&= t_1(s)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ (m \to 1)\bigr)\\
&= s(1)s(2)
&&\bigl(\because\ t_1(s):=s(1)s(2)\bigr)\\
&= s(1)s(M_{\mathrm{col}})
&&\bigl(\because\ M_{\mathrm{col}} = 2\bigr)
\end{aligned}`,
      ),
      paragraph([
        "and, when ",
        math(String.raw`M_{\mathrm{col}} \geq 3`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{m=1}^{M_{\mathrm{col}}-1}t_m(s)
&= \prod_{m=1}^{M_{\mathrm{col}}-1}\bigl(s(m)s(m+1)\bigr)
&&\bigl(\because\ t_m(s):=s(m)s(m+1)\bigr)\\
&= \left(\prod_{m=1}^{M_{\mathrm{col}}-1}s(m)\right)\left(\prod_{m=1}^{M_{\mathrm{col}}-1}s(m+1)\right)
&&\bigl(\because\ \blkref{finite_product_of_real_products}\ (m \to M_{\mathrm{col}}-1,\ j \to m,\ x_j \to s(m),\ y_j \to s(m+1))\bigr)\\
&= \left(s(1)\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\right)\left(\prod_{m=1}^{M_{\mathrm{col}}-1}s(m+1)\right)
&&\bigl(\because\ \blkref{finite_product_of_real_numbers_splits_off_first_factor}\ (m \to M_{\mathrm{col}}-2,\ j \to m,\ r_j \to s(m))\bigr)\\
&= \left(s(1)\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\right)\left(\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\,s(M_{\mathrm{col}})\right)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{: its inductive formula}\ (m \to M_{\mathrm{col}}-2,\ j \to m,\ r_j \to s(m+1))\bigr)\\
&= s(1)\left(\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\left(\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\,s(M_{\mathrm{col}})\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of multiplication}\ (xy)t = x(yt)\ (x \to s(1),\ y \to \left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right),\ t \to \left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\,s(M_{\mathrm{col}}))\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= s(1)\left(\left(\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\,\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\right)s(M_{\mathrm{col}})\right)
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of multiplication}\ (xy)t = x(yt)\ (x \to \left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right),\ y \to \left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right),\ t \to s(M_{\mathrm{col}}))\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= \left(s(1)\left(\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\,\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\right)\right)s(M_{\mathrm{col}})
&&\bigl(\because\ \mathbb{R}\ \text{satisfies associativity of multiplication}\ (xy)t = x(yt)\ (x \to s(1),\ y \to \left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right)\,\left(\prod_{m=1}^{M_{\mathrm{col}}-2}s(m+1)\right),\ t \to s(M_{\mathrm{col}}))\ \text{(}\blkref{set_and_algebra_notation}\text{) from the right-hand side to the left-hand side}\bigr)\\
&= \left(s(1)\left(\prod_{m=1}^{M_{\mathrm{col}}-2}\bigl(s(m+1)s(m+1)\bigr)\right)\right)s(M_{\mathrm{col}})
&&\bigl(\because\ \blkref{finite_product_of_real_products}\ (m \to M_{\mathrm{col}}-2,\ j \to m,\ x_j \to s(m+1),\ y_j \to s(m+1))\text{ from the right-hand side to the left-hand side}\bigr)\\
&= \left(s(1)\left(\prod_{m=1}^{M_{\mathrm{col}}-2}1\right)\right)s(M_{\mathrm{col}})
&&\bigl(\because\ \blkref{real_plus_or_minus_one_times_itself_is_one}\ (\sigma \to s(m+1))\ \text{applied simultaneously to each }m\text{; }s(m+1)\in\{-1,1\}\ \text{is a value of an element of}\ \blkref{def_row_configurations}\ \text{(the set}\ \mathfrak{M}\ \text{)}\bigr)\\
&= \bigl(s(1)\cdot 1\bigr)s(M_{\mathrm{col}})
&&\bigl(\because\ \blkref{finite_product_of_real_ones}\ (m \to M_{\mathrm{col}}-2,\ j \to m)\bigr)\\
&= s(1)s(M_{\mathrm{col}})
&&\bigl(\because\ \mathbb{R}\ \text{: the multiplicative identity}\ p\cdot 1 = p\ (p \to s(1))\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(adjacent factors pair up to give ",
        math(String.raw`1`),
        "; ",
        math(String.raw`\prod_{m=1}^{M_{\mathrm{col}}-2}`),
        " is the product of ",
        ref("def_finite_product_of_real_numbers"),
        " with ",
        math(String.raw`M_{\mathrm{col}}-2\geq1`),
        " factors, and ",
        math(String.raw`s(m+1)`),
        " (",
        math(String.raw`m=1,\dots,M_{\mathrm{col}}-2`),
        ") are the spins at the sites ",
        math(String.raw`2,\dots,M_{\mathrm{col}}-1`),
        ", that is, the sites other than the two ends). Also,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(KE(s))
&= \exp\Bigl(K\sum_{m=1}^{M_{\mathrm{col}}-1}t_m(s)\Bigr)
   \quad (\because \blkref{def_open_chain_spin_energy}\text{ and, from Step 1, } t_m(s) := s(m)s(m+1)) \\
&= \exp\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1}Kt_m(s)\Bigr)
   \quad (\because \blkref{finite_sum_of_real_scalar_multiples}\ (m \to M_{\mathrm{col}}-1,\ c \to K,\ j \to m,\ x_j \to t_m(s))\text{ from the right-hand side to the left-hand side}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}-1}\exp(Kt_m(s))
   \quad (\because \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}}-1,\ j \to m,\ x_j \to Kt_m(s)))
\end{aligned}`,
      ),
      paragraph(["From these,"]),
      displayMath(
        String.raw`\begin{aligned}
s(M_{\mathrm{col}})s(1)\exp(KE(s))
&= s(1)s(M_{\mathrm{col}})\exp(KE(s))
&&\bigl(\because\ \mathbb{R}\ \text{satisfies commutativity of multiplication}\ p\cdot q = q\cdot p\ (p \to s(M_{\mathrm{col}}),\ q \to s(1))\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \left(\prod_{m=1}^{M_{\mathrm{col}}-1}t_m(s)\right)\exp(KE(s))
&&\bigl(\because\ \text{the equality above, from the right-hand side to the left-hand side}\bigr)\\
&= \left(\prod_{m=1}^{M_{\mathrm{col}}-1}t_m(s)\right)\prod_{m=1}^{M_{\mathrm{col}}-1}\exp(Kt_m(s))
&&\bigl(\because\ \text{the chain for }\exp(KE(s))\text{ above}\bigr)\\
&= \prod_{m=1}^{M_{\mathrm{col}}-1}\bigl(t_m(s)\exp(Kt_m(s))\bigr)
&&\bigl(\because\ \blkref{finite_product_of_real_products}\ (m \to M_{\mathrm{col}}-1,\ j \to m,\ x_j \to t_m(s),\ y_j \to \exp(Kt_m(s)))\text{ from the right-hand side to the left-hand side}\bigr)
\end{aligned}`,
      ),
      paragraph(["Therefore,"]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{s\in\mathfrak{M}}s(M_{\mathrm{col}})s(1)\exp(KE(s))
&= \sum_{s\in\mathfrak{M}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\bigl(t_m(s)\exp(Kt_m(s))\bigr)
   \quad (\because \text{the preceding equality applied to each term}) \\
&= \sum_{u\in\{-1,1\}}\ \sum_{\tau_1,\dots,\tau_{M_{\mathrm{col}}-1}\in\{-1,1\}}
   \prod_{m=1}^{M_{\mathrm{col}}-1}\bigl(\tau_m\exp(K\tau_m)\bigr)
   \quad (\because \text{the bijection }\Phi\text{ of Step 1 changes the summation index from }s\text{ to }(u;\tau_1,\dots,\tau_{M_{\mathrm{col}}-1})=\Phi(s)\text{}) \\
&= \sum_{u\in\{-1,1\}}\ \sum_{\epsilon\in\{0,1\}^{M_{\mathrm{col}}-1}}
   \prod_{m=1}^{M_{\mathrm{col}}-1}\bigl(\varsigma(\epsilon_m)\exp(K\varsigma(\epsilon_m))\bigr)
   \quad (\because \text{reindexing the inner sum by the bijection }\epsilon \mapsto (\varsigma(\epsilon_1),\dots,\varsigma(\epsilon_{M_{\mathrm{col}}-1}))\text{ of Step 1}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\varsigma(1)\exp(K\varsigma(1))+\varsigma(0)\exp(K\varsigma(0))\right)
   \quad (\because \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}}-1,\ j \to m,\ a_j^{(e)} \to \varsigma(e)\exp(K\varsigma(e)))\text{ from the right-hand side to the left-hand side, applied to the term for each }u\text{}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(1\cdot\exp(K\cdot 1)+(-1)\exp(K\cdot(-1))\right)
   \quad (\because \varsigma(1)=1,\ \varsigma(0)=-1\text{ applied to each factor}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K\cdot 1)+(-1)\exp(K\cdot(-1))\right)
   \quad (\because 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ 1\cdot p = p\ (p \to \exp(K\cdot 1))\ \text{(}\blkref{set_and_algebra_notation}\text{), applied to each factor}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+(-1)\exp(K\cdot(-1))\right)
   \quad (\because 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{in the form}\ p\cdot 1 = p\ (p \to K)\ \text{(}\blkref{set_and_algebra_notation}\text{), applied to each factor}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+(-1)\exp((-1)\cdot K)\right)
   \quad (\because \mathbb{R}\ \text{satisfies commutativity of multiplication}\ p\cdot q = q\cdot p\ (p \to K,\ q \to -1)\ \text{(}\blkref{set_and_algebra_notation}\text{), applied to each factor}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+(-1)\exp(-K)\right)
   \quad (\because \blkref{real_minus_one_times_is_negation}\ (a \to K)\text{ applied to each factor}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)+\left(-\exp(-K)\right)\right)
   \quad (\because \blkref{real_minus_one_times_is_negation}\ (a \to \exp(-K))\text{ applied to each factor}) \\
&= \sum_{u\in\{-1,1\}}\ \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)-\exp(-K)\right)
   \quad (\because \blkref{def_real_difference}\ (y \to \exp(K),\ z \to \exp(-K))\text{ from the right-hand side to the left-hand side, applied to each factor}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)-\exp(-K)\right)
   + \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)-\exp(-K)\right)
   \quad (\because u\text{ does not appear in the real number }c\text{, and the sum of such a summand over the two-element set }\{-1,1\}\text{ is }c + c) \\
&= 2\prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)-\exp(-K)\right)
   \quad \left(\because \blkref{real_sum_of_two_equal_terms_is_twice}\ \left(a \to \prod_{m=1}^{M_{\mathrm{col}}-1}\left(\exp(K)-\exp(-K)\right)\right)\right) \\
&= 2\prod_{m=1}^{M_{\mathrm{col}}-1}\left(2\cdot\frac{\exp(K)-\exp(-K)}{2}\right)
   \quad \left(\because \blkref{real_twice_quotient_by_two_is_original}\ (b \to \exp(K)-\exp(-K))\text{ from the right-hand side to the left-hand side, applied to each factor}\right) \\
&= 2\prod_{m=1}^{M_{\mathrm{col}}-1}\left(2\sinh K\right)
   \quad \left(\because \blkref{def_cosh_sinh}\ \text{for}\ \sinh\ (x \to K)\text{ from the right-hand side to the left-hand side, applied to each factor}\right) \\
&= 2\left(2\sinh K\right)^{M_{\mathrm{col}}-1}
   \quad (\because \text{the definition in the claim, } x^{n} := \textstyle\prod_{j=1}^{n}x\ (x \to 2\sinh K,\ n \to M_{\mathrm{col}}-1))
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "数値検証: sagemath/check/open_chain_endpoint_product_sum/（旧: sagemath/check/053_claim_even_sector_closing/check_03 の M=2,…,8 の全配置の直接列挙）。",
        "2026-11-04: SageMath の検算を付けるときに、exp(KE(s)) = Π_m exp(Kt_m) の根拠が theorem_exp_product（二つの行列の主張）の n = 1 を指していた誤りを、open_chain_partition_sum の準備の等式（real_exp_of_finite_sum）に直した。Step 2 の Π_{m=2}^{M_col−1} は M_col = 2 で因子が無く def_finite_product_of_real_numbers が定めない積だったので、M_col = 2 を別の鎖にした。主張の左辺の因子 s(M_col)s(1) を Step 2 の s(1)s(M_col) へ移す可換性の行と、二つの有限積の因子を対にする行（finite_product_of_real_products）を、名前だけの「Step 1 の全単射と直前の等式」から分けた。別のブロックの証明の途中の等式を引かないよう、exp(KE(s)) の鎖をこの証明にも置いた。付け替えた後の和の添字を u・τ_m にし、積の展開を open_chain_partition_sum と同じく ς で expansion_of_finite_product_of_two_term_sums_of_real_numbers を引く行にした。主張文に M_col ∈ ℤ_{≥2}・exp・sinh・冪の定義を書いた。主張は変えていない。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: 最後の鎖の「ℝ で a·(−1) = −a を各因子へ」の行を、ℝ の乗法の可換則（set_and_algebra_notation）を各因子へ当てる行と real_minus_one_times_is_negation（a → K）を各因子へ当てる行の 2 行に割った。続く「ℝ で a + (−1)b = a − b を各因子へ」の行も、real_minus_one_times_is_negation（a → exp(−K)）を各因子へ当てる行と def_real_difference（y → exp(K)、z → exp(−K)）を右辺から左辺へ当てる行の 2 行に割った。鎖の両端と主張は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認）: Step 2 の M_col ≥ 3 の鎖の 2 行目の名前だけの根拠「ℝ の乗法の可換性と結合性」と、被加数の鎖の 1 行目の「ℝ の乗法の可換性」を、set_and_algebra_notation（ℝ は順序体）の参照にした（1 行目は p → s(M_col)、q → s(1) の代入つき）。鎖と主張は不変。",
        "2026-11-18（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w13)。単位元・交換律の名前だけの根拠の件）: 最後の鎖の名前だけの根拠「ℝ で 1·b = b を各因子へ」「ℝ で a·1 = a を各因子へ」を、set_and_algebra_notation の乗法の単位元 1·p = p（p → exp(K·1)）と p·1 = p（p → K）の参照にした。主張・鎖・段数は不変。",
        "2026-11-19（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w25)。開鎖のスピン和の c + c = 2c の件）: 最後の鎖の 12 行目は、名前だけの根拠「u に依らない実数 c の二元集合 {-1,1} 上の和は c + c = 2c」で、{-1,1} 上の和を c + c にする段と c + c = 2c の段の 2 つを 1 行で当てていた。前者の行と、新しく足した主張 real_sum_of_two_equal_terms_is_twice（a → Π_{m=1}^{M_col−1}(exp(K) − exp(−K))）の行の 2 行に割った（鎖は 14 行から 15 行）。{-1,1} 上の和の行は、有限集合の上の和の添字の付け方を本文で定める件が残るので名前だけの根拠のまま残した。鎖の両端と主張は不変。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w42)。2·(b/2) = b を名前を出さずに使う件）: 最後の鎖の def_cosh_sinh の行は、2·(b/2) = b を名前を出さずに使って exp(K) − exp(−K) を 2sinh K に置いていた。real_twice_quotient_by_two_is_original（b → exp(K) − exp(−K)）を右辺から左辺へ当てる行と、def_cosh_sinh の sinh（x → K）を右辺から左辺へ当てる行の 2 行に割った（鎖は 15 行から 16 行）。鎖の両端と主張は不変。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w47)。スピンの値の二乗が 1 の件）: Step 2 の M_col ≥ 3 の鎖の 9 行目は、根拠「s(m+1)s(m+1) = 1 を各 m へ同時適用」をラベルで引いていなかった。新しく足した主張 real_plus_or_minus_one_times_itself_is_one（σ → s(m+1)）を各 m へ同時適用する行にし、s(m+1) ∈ {-1,1} が def_row_configurations の 𝔐 の元の値であることを添えた。鎖の式・段数・両端と主張は不変。",
        "2026-11-20（Lean の通しの証明のゴールラインの確認、状態台帳の (d4c44p15f15p38w48)。有限和の各項への分配の件）: Step 2 の exp(KE(s)) の鎖の 2 行目の名前だけの根拠「ℝ の分配律を有限和の各項へ」を、finite_sum_of_real_scalar_multiples（m → M_col−1、c → K、j → m、x_j → t_m(s)）を右辺から左辺へ当てる参照にした（t_m(s) ∈ {−1,1} ⊂ ℝ、M_col − 1 ≥ 1）。鎖の式・段数・両端と主張は不変。",
      ],
    },
  },
  {
    id: "closing_005_claim_open_chain_spin_sums_positive",
    kind: "claim",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 7 },
    title: { text: "Positivity of the two spin sums of the one-dimensional open chain" },
    labels: ["open_chain_spin_sums_positive"],
    lean: ["Ising2D.open_chain_partition_sum_pos", "Ising2D.open_chain_endpoint_product_sum_pos"],
    statement: [
      paragraph([
        "We use ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        " of ",
        ref("def_open_chain_spin_energy"),
        " and let ",
        math(String.raw`K\in\mathbb R_{>0}`),
        ". Then the two spin sums of ",
        ref("open_chain_partition_sum"),
        " and ",
        ref("open_chain_endpoint_product_sum"),
        " are both positive real numbers.",
      ]),
    ],
    proof: [
      paragraph(["As preparation, we have"]),
      displayMath(
        String.raw`\begin{aligned}
\cosh K &> 0
   \quad (\because \blkref{cosh_sinh_basic_properties}\ (1)\ (x \to K)) \\
2\cosh K &> 0
   \quad (\because 2>0\text{ and the preceding line; the product of positive real numbers is positive}) \\
\sinh K &> 0
   \quad (\because \blkref{cosh_sinh_basic_properties}\ (3)\ (x \to K>0)) \\
2\sinh K &> 0
   \quad (\because 2>0\text{ and the preceding line; the product of positive real numbers is positive}) \\
\prod_{j=1}^{M_{\mathrm{col}}-1}(2\cosh K) &> 0
   \quad (\because \blkref{finite_product_of_positive_reals_is_positive}\ (m \to M_{\mathrm{col}}-1\in\mathbb Z_{\geq1},\ r_j \to 2\cosh K)) \\
\prod_{j=1}^{M_{\mathrm{col}}-1}(2\sinh K) &> 0
   \quad (\because \blkref{finite_product_of_positive_reals_is_positive}\ (m \to M_{\mathrm{col}}-1\in\mathbb Z_{\geq1},\ r_j \to 2\sinh K))
\end{aligned}`,
      ),
      paragraph(["From these,"]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{s\in\mathfrak M}\exp(K E(s))
&=2\left(2\cosh K\right)^{M_{\mathrm{col}}-1}
   \quad (\because \blkref{open_chain_partition_sum}) \\
&=2\prod_{j=1}^{M_{\mathrm{col}}-1}\left(2\cosh K\right)
   \quad (\because \blkref{open_chain_partition_sum}\text{: the definition of the power in the claim}) \\
&>0
   \quad (\because \text{from the preparation above, }\textstyle\prod_{j=1}^{M_{\mathrm{col}}-1}(2\cosh K)>0\text{, and }2>0\text{; the product of positive real numbers is positive})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sum_{s\in\mathfrak M}s(M_{\mathrm{col}})s(1)\exp(K E(s))
&=2\left(2\sinh K\right)^{M_{\mathrm{col}}-1}
   \quad (\because \blkref{open_chain_endpoint_product_sum}) \\
&=2\prod_{j=1}^{M_{\mathrm{col}}-1}\left(2\sinh K\right)
   \quad (\because \blkref{open_chain_endpoint_product_sum}\text{: the definition of the power in the claim}) \\
&>0
   \quad (\because \text{from the preparation above, }\textstyle\prod_{j=1}^{M_{\mathrm{col}}-1}(2\sinh K)>0\text{, and }2>0\text{; the product of positive real numbers is positive})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "1次元 Ising 開鎖の分配関数と両端相関を挿入した和の正値性であり、trace_of_epsilon_V_plus の符号を決める。",
        "数値検証: sagemath/check/open_chain_spin_sums_positive/（旧: sagemath/check/053_claim_even_sector_closing/check_03）。",
        "式変形の書き方の統一（2026-09-04）。二つの正値性を、それぞれ主張の左辺から既証明の公式を経て正値へ至る一続きの式変形にし、使用した公式と双曲線関数の正値性を各行末から参照した。内容と根拠は変えていない。",
        "2026-11-04: SageMath の検算を付けるときに、名前だけで引いていた cosh_sinh_basic_properties の項を (1)（cosh K > 0）と (3)（K > 0 で sinh K > 0）と書き、冪を有限積に開く行を足し、「> 0」の根拠を一行ずつの準備の鎖（cosh K > 0・2cosh K > 0・sinh K > 0・2sinh K > 0・finite_product_of_positive_reals_is_positive の二行）に分けた。主張は変えていない。",
      ],
    },
  },
  {
    id: "bridge_claim_V1_pm_square_root_squares_to_V1_pm",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`\left(V_1^{(+)}\right)^{1/2} \text{: the square-root property}` },
    labels: ["V1_plus_square_root_property"],
    lean: ["Ising2D.V1_plus_square_root_property"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}`),
        " of ",
        ref("def_V1_plus_square_root"),
        " and ",
        math(String.raw`V_1^{(+)}`),
        " of ",
        ref("def_V1_plus"),
        ",",
      ]),
      displayMath(String.raw`\left(\left(V_1^{(+)}\right)^{1/2}\right)^2=V_1^{(+)}`),
      paragraph([
        "holds. Here, for ",
        math(String.raw`A\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", ",
        math(String.raw`A^2:=AA`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`\kappa := (K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " (the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "), ",
        math(String.raw`c := \tfrac{i}{2}\kappa = \bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa \in \mathbb{C}`),
        " (",
        math(String.raw`\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1}`),
        " is the quotient of ",
        ref("def_complex_quotient"),
        " (",
        math(String.raw`z\to i,\ w\to2_{\mathbb{C}}`),
        "); ",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        " is stated in the reading of ",
        ref("def_V1_plus_square_root"),
        "), and ",
        math(String.raw`X := cH_1^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (the way of reading ",
        math(String.raw`\tfrac{i}{2}K_1H_1^{(+)}`),
        " in ",
        ref("def_V1_plus_square_root"),
        "). ",
        math(String.raw`X`),
        " commutes with itself.",
      ]),
      displayMath(String.raw`XX=XX\qquad\left(\because\ \text{reflexivity of equality}\right)`),
      paragraph([
        "Adding two copies of ",
        math(String.raw`c`),
        " gives ",
        math(String.raw`i\kappa`),
        " (below, associativity, commutativity, distributivity, and the identity elements are the field axioms of ",
        math(String.raw`\mathbb{C}`),
        " in ",
        ref("complex_numbers_form_a_field"),
        ", and the inverse is the inverse in ",
        ref("multiplicative_group_of_cc"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c+c
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa+\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa
&&\left(\because\ c\ \text{: its definition, applied at 2 places}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(\kappa+\kappa)
&&\left(\because\ \text{distributivity}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa 1_{\mathbb{C}}+\kappa 1_{\mathbb{C}}\bigr)
&&\left(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; applied at 2 places}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa (1_{\mathbb{C}}+1_{\mathbb{C}})\bigr)
&&\left(\because\ \text{distributivity}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa 2_{\mathbb{C}}\bigr)
&&\left(\because\ \blkref{one_plus_one_is_two_in_cc}\ \text{(}2_{\mathbb{C}}\ \text{is the element written in}\ \blkref{def_V1_plus_square_root}\ \text{as}\ (2_{\mathbb{R}})_{\mathbb{C}}\text{)}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(2_{\mathbb{C}}\kappa\bigr)
&&\left(\because\ \text{commutativity of multiplication}\right)\\
&=i\bigl(2_{\mathbb{C}}^{-1}\bigl(2_{\mathbb{C}}\kappa\bigr)\bigr)
&&\left(\because\ \text{associativity of multiplication}\right)\\
&=i\bigl(\bigl(2_{\mathbb{C}}^{-1}2_{\mathbb{C}}\bigr)\kappa\bigr)
&&\left(\because\ \text{associativity of multiplication}\right)\\
&=i\bigl(1_{\mathbb{C}}\kappa\bigr)
&&\left(\because\ 2_{\mathbb{C}}^{-1}\ \text{is the inverse of}\ 2_{\mathbb{C}}\in\mathbb{C}^{\times}\ \text{; }\blkref{multiplicative_group_of_cc}\right)\\
&=i\kappa
&&\left(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity}\right).
\end{aligned}`,
      ),
      paragraph([
        "The claim. Set ",
        math(String.raw`c_1 := c`),
        " and ",
        math(String.raw`c_2 := c`),
        ". The ",
        math(String.raw`iK_1H_1^{(+)}`),
        " on the right-hand side of ",
        ref("V1_plus_exponential_representation"),
        " is read as ",
        math(String.raw`(i\kappa)H_1^{(+)}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left(V_1^{(+)}\right)^{1/2}\right)^2
&=\left(V_1^{(+)}\right)^{1/2}\left(V_1^{(+)}\right)^{1/2}
&&\left(\because\ A^2:=AA\right)\\
&=\exp\!\left(X\right)\exp\!\left(X\right)
&&\left(\because\ \blkref{def_V1_plus_square_root}\ \text{and the definition of}\ X\ \text{, applied at 2 places}\right)\\
&=\exp\!\left(X+X\right)
&&\left(\because\ \blkref{theorem_exp_product}\ (n\to 2^{M_{\mathrm{col}}},\ K\to\mathbb{C},\ A,B\to X)\ \text{and, from the Preparation,}\ XX=XX\right)\\
&=\exp\!\left(cH_1^{(+)}+cH_1^{(+)}\right)
&&\left(\because\ X\ \text{: its definition, applied at 2 places}\right)\\
&=\exp\!\left(\sum_{j=1}^{2}\left(c_jH_1^{(+)}\right)\right)
&&\left(\because\ c_1=c_2=c\ \text{and}\ \blkref{def_finite_sum_of_matrices}\ (r\to 1,\ X_j\to c_jH_1^{(+)})\ \text{at the steps}\ r=1\ \text{and}\ r+1=2\ \text{of its recursion}\right)\\
&=\exp\!\left(\left(\sum_{j=1}^{2}c_j\right)H_1^{(+)}\right)
&&\left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n\to 2^{M_{\mathrm{col}}},\ r\to 2,\ A\to H_1^{(+)})\right)\\
&=\exp\!\left((c+c)H_1^{(+)}\right)
&&\left(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m\to 1,\ z_j\to c_j)\ \text{at the steps}\ m=1\ \text{and}\ m+1=2\ \text{of its recursion, and}\ c_1=c_2=c\right)\\
&=\exp\!\left((i\kappa)H_1^{(+)}\right)
&&\left(\because\ \text{from the Preparation,}\ c+c=i\kappa\right)\\
&=V_1^{(+)}
&&\left(\because\ \blkref{V1_plus_exponential_representation}\right).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "平方根として用いる半指数行列の定義と、その二乗が V_1^{(\pm)} になる主張を 1 ブロック 1 主張に従って分離した。",
        "式変形の書き方の統一（2026-09-03）: 計算前の参照一覧を削り、既に各式変形行の行末にある \\blkref だけを残した。内容・式変形・根拠・参照は不変である。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。偶セクターの章にあった同じ主張の重複ブロック（旧ラベル <V1_plus_square_root_property>）と統合し、ラベルを <V1_plus_square_root_property> に一本化した（旧ラベル <V1_pm_square_root_squares_to_V1_pm> は廃止）。",
        "2026-11-04（全証明の SageMath 検算）: 主張文に M_col ∈ ℤ_{≥2} と A^2 := AA を書いた。証明の「X の定義と同類項の加法」の一行を、c := (i 2_ℂ^{-1})(K_1)_ℂ を二つ足すと i(K_1)_ℂ になる準備の鎖（1_ℂ + 1_ℂ = 2_ℂ を含む）と、def_finite_sum_of_matrices・finite_sum_of_scalar_multiples_of_one_matrix（r = 2）・def_finite_sum_of_complex_numbers の行に分け、冪の定義の行を足した（主張は不変）。数値検証: sagemath/check/V1_plus_square_root_property/。",
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: 準備の c の i/2 = i·2_C^{-1} を def_complex_quotient（z→i, w→2_C）の参照にし、2_C^{-1}2_C = 1_C の行の逆元と、鎖の前の段落の逆元の出典を multiplicative_group_of_cc の参照にした。鎖の式は変えていない。",
        "2026-11-10（Lean の通しの証明）: 準備の 1_ℂ+1_ℂ = 2_ℂ の 4 行の鎖を、同じ鎖を置いていたほかの証明と合わせて主張 one_plus_one_is_two_in_cc にし、ここではその参照にした。",
      ],
    },
  },
  {
    id: "closing_006_theorem_trace_of_epsilon_V_plus",
    kind: "theorem",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 8 },
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}} > 0`,
    },
    labels: ["trace_of_epsilon_V_plus"],
    lean: ["Ising2D.trace_of_epsilon_V_plus", "Ising2D.trace_epsilon_VPlusOfTransfer_pos", "Ising2D.trace_epsilon_VPlusOfTransfer_closed_form", "Ising2D.closed_form_of_trace_epsilon_V_plus_pos", "Ising2D.spin_sums_combination_eq_closed_form", "Ising2D.trace_epsilon_VPlusOfTransfer_eq_spin_sums", "Ising2D.trace_epsilon_VPlusOfTransfer", "Ising2D.I_mul_smul_H1plus", "Ising2D.openChainD0_mul_smul_epsilon_mul_boundaryG", "Ising2D.smul_epsilon_mul_boundaryG_mul_smul_openChainD0", "Ising2D.pow_two_mul_of_sq_eq_one", "Ising2D.pow_two_mul_add_one_of_sq_eq_one", "Ising2D.V1plus_eq_exp_openChainD0_mul_exp", "Ising2D.smul_epsilon_mul_boundaryG_pow_of_even", "Ising2D.smul_epsilon_mul_boundaryG_pow_of_odd", "Ising2D.exp_epsilon_mul_boundaryG", "Ising2D.epsilon_mul_V1plus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`V^{(+)} = \left(V_1^{(+)}\right)^{1/2}V_2\left(V_1^{(+)}\right)^{1/2}`),
        " of ",
        ref("def_V_plus"),
        ",",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\varepsilon\,V^{(+)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}}
+ \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}
\ \in\ \mathbb{R}_{>0}`,
      ),
      paragraph([
        "holds. Here the left-hand side is an element of ",
        math(String.raw`\mathbb{C}`),
        " and the right-hand side is an element of ",
        math(String.raw`\mathbb{R}`),
        "; the equality means that the left-hand side equals the image ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        ") of the right-hand side, and ",
        math(String.raw`\in \mathbb{R}_{>0}`),
        " means that the real number on the right-hand side is positive. On the right-hand side, ",
        math(String.raw`\exp`),
        " is the real exp of ",
        ref("def_scalar_exp"),
        ", ",
        math(String.raw`\cosh, \sinh`),
        " are those of ",
        ref("def_cosh_sinh"),
        ", and ",
        math(String.raw`x^{n}`),
        " is ",
        math(String.raw`\prod_{j=1}^{n}x`),
        " of ",
        ref("def_finite_product_of_real_numbers"),
        ".",
      ]),
      paragraph([
        "**Neither ",
        math(String.raw`\check{Z},\check{Y},\check\psi`),
        " nor ",
        math(String.raw`\tilde\theta_\mu`),
        " appears in this computation.** We only view the transfer matrix in the configuration basis (",
        ref("def_config_basis_iso"),
        ") and carry out the spin sums of the one-dimensional open chain (",
        ref("open_chain_partition_sum"),
        ", ",
        ref("open_chain_endpoint_product_sum"),
        ").",
      ]),
      paragraph([
        "The size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " of the matrices is the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        ref("def_power_of_integer"),
        ", and ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ". The trace ",
        math(String.raw`\mathrm{tr}`),
        " is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. We set up notation. Let ",
        math(String.raw`\kappa := (K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "), ",
        math(String.raw`B := \left(V_1^{(+)}\right)^{1/2}`),
        " (",
        ref("def_V1_plus_square_root"),
        "), and ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ", and we use ",
        math(String.raw`D_0`),
        " of ",
        ref("def_D0_open_chain_operator"),
        " and ",
        math(String.raw`G`),
        " of ",
        ref("def_G_boundary_operator"),
        ". For ",
        math(String.raw`s \in \mathfrak{M}`),
        ", define ",
        math(String.raw`-s \in \mathfrak{M}`),
        " by ",
        math(String.raw`(-s)(m) := -s(m)`),
        ". Since ",
        math(String.raw`\mathrm{ord} : \mathfrak{M} \to \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " is a bijection by ",
        ref("row_configuration_numbering_bijective"),
        ", for ",
        math(String.raw`a : \mathfrak{M} \to \mathbb{C}`),
        " we define ",
        math(String.raw`\sum_{s\in\mathfrak{M}} a(s) := \sum_{k=1}^{2^{M_{\mathrm{col}}}} a\bigl(\mathrm{ord}^{-1}(k)\bigr)`),
        " (",
        ref("def_finite_sum_of_complex_numbers"),
        "), and for ",
        math(String.raw`a : \mathfrak{M} \to \mathbb{R}`),
        " we define the sum of ",
        ref("def_finite_sum_of_real_numbers"),
        " by the same formula (the sums on the left-hand sides of ",
        ref("open_chain_partition_sum"),
        " and ",
        ref("open_chain_endpoint_product_sum"),
        " are also this sum). We read ",
        math(String.raw`iK_1H_1^{(+)}`),
        " on the right-hand side of ",
        ref("V1_plus_exponential_representation"),
        " as ",
        math(String.raw`(i\kappa)H_1^{(+)}`),
        ".",
      ]),
      paragraph(["(P1) Decomposing the argument of exp."]),
      displayMath(
        String.raw`\begin{aligned}
(i\kappa)H_1^{(+)}
&= (\kappa i)H_1^{(+)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication}) \\
&= \kappa\bigl(iH_1^{(+)}\bigr)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \kappa\bigl(D_0 + \varepsilon G\bigr)
&&(\because \blkref{H1_plus_in_sigma_z_form}) \\
&= \kappa D_0 + \kappa(\varepsilon G)
&&(\because \blkref{scalar_multiple_distributes_over_matrix_sum})
\end{aligned}`,
      ),
      paragraph(["(P2) Two instances of commutativity."]),
      displayMath(
        String.raw`\begin{aligned}
D_0(\varepsilon G)
&= (D_0\varepsilon)G
&&(\because \blkref{mat_mult_associative}) \\
&= (\varepsilon D_0)G
&&(\because \blkref{epsilon_D0_G_pairwise_commute}\ \text{:}\ \varepsilon D_0 = D_0\varepsilon) \\
&= \varepsilon(D_0G)
&&(\because \blkref{mat_mult_associative}) \\
&= \varepsilon(GD_0)
&&(\because \blkref{epsilon_D0_G_pairwise_commute}\ \text{:}\ D_0G = GD_0) \\
&= (\varepsilon G)D_0
&&(\because \blkref{mat_mult_associative})
\end{aligned}`,
      ),
      paragraph([
        "Applying ",
        ref("commuting_with_scalar_multiple"),
        " to this with ",
        math(String.raw`(G, X, c) = (D_0, \varepsilon G, \kappa)`),
        " gives ",
        math(String.raw`D_0\bigl(\kappa(\varepsilon G)\bigr) = \bigl(\kappa(\varepsilon G)\bigr)D_0`),
        ", and applying it further with ",
        math(String.raw`(G, X, c) = (\kappa(\varepsilon G), D_0, \kappa)`),
        " gives ",
        math(String.raw`\bigl(\kappa(\varepsilon G)\bigr)(\kappa D_0) = (\kappa D_0)\bigl(\kappa(\varepsilon G)\bigr)`),
        ". Also, applying ",
        ref("commuting_with_scalar_multiple"),
        " with ",
        math(String.raw`(G, X, c) = (\varepsilon, D_0, \kappa)`),
        " to ",
        math(String.raw`\varepsilon D_0 = D_0\varepsilon`),
        " of ",
        ref("epsilon_D0_G_pairwise_commute"),
        " gives ",
        math(String.raw`\varepsilon(\kappa D_0) = (\kappa D_0)\varepsilon`),
        ".",
      ]),
      paragraph([
        "(P3) Powers of ",
        math(String.raw`\varepsilon G`),
        ". For the powers ",
        math(String.raw`A^0 := I`),
        ", ",
        math(String.raw`A^{n+1} := A^nA`),
        " of ",
        ref("def_exp"),
        ", we show ",
        math(String.raw`(\varepsilon G)^{2j} = I`),
        " and ",
        math(String.raw`(\varepsilon G)^{2j+1} = \varepsilon G`),
        " by induction on ",
        math(String.raw`j \in \mathbb{Z}_{\geq 0}`),
        ". For ",
        math(String.raw`j = 0`),
        ", ",
        math(String.raw`(\varepsilon G)^{0} = I`),
        " (definition of powers), and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\varepsilon G)^{2j+1}
&= (\varepsilon G)^{2j}(\varepsilon G)
&&(\because \text{definition of powers}) \\
&= I(\varepsilon G)
&&(\because \text{induction hypothesis}\ (\varepsilon G)^{2j} = I) \\
&= \varepsilon G
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\[4pt]
(\varepsilon G)^{2j+2}
&= (\varepsilon G)^{2j+1}(\varepsilon G)
&&(\because \text{definition of powers}) \\
&= (\varepsilon G)(\varepsilon G)
&&(\because \text{the preceding}\ (\varepsilon G)^{2j+1} = \varepsilon G) \\
&= (\varepsilon G)^2
&&(\because \blkref{epsilon_G_is_involution}\ \text{:}\ X^2 := XX) \\
&= I
&&(\because \blkref{epsilon_G_is_involution})
\end{aligned}`,
      ),
      paragraph([
        "(P4) Powers of a scalar multiple. We show ",
        math(String.raw`\bigl(\kappa(\varepsilon G)\bigr)^{n} = \kappa^{n}(\varepsilon G)^{n}`),
        " (",
        math(String.raw`\kappa^n`),
        " is that of ",
        ref("def_power_of_complex_number"),
        ") by induction on ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ". For ",
        math(String.raw`n = 0`),
        ", both sides are ",
        math(String.raw`I`),
        " (",
        math(String.raw`\kappa^0 = 1_{\mathbb{C}}`),
        ", ",
        ref("scalar_multiple_by_one"),
        "). Writing ",
        math(String.raw`X := \varepsilon G`),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\kappa X)^{n+1}
&= (\kappa X)^{n}(\kappa X)
&&(\because \text{definition of powers}) \\
&= \bigl(\kappa^{n}X^{n}\bigr)(\kappa X)
&&(\because \text{induction hypothesis}) \\
&= \kappa^{n}\bigl(X^{n}(\kappa X)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \kappa^{n}\bigl(\kappa(X^{n}X)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\kappa^{n}\kappa)(X^{n}X)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \kappa^{n+1}X^{n+1}
&&(\because \blkref{def_power_of_complex_number}\ \text{and the definition of powers})
\end{aligned}`,
      ),
      paragraph([
        "(P5) Entries of the basis vectors. For ",
        math(String.raw`s, s' \in \mathfrak{M}`),
        ", let ",
        math(String.raw`\delta_{s=s'} \in \{0_{\mathbb{C}},1_{\mathbb{C}}\}`),
        " be ",
        math(String.raw`1_{\mathbb{C}}`),
        " if ",
        math(String.raw`s = s'`),
        " and ",
        math(String.raw`0_{\mathbb{C}}`),
        " otherwise. Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&= \bigl(f_{\iota(s)}\bigr)_{\nu(\iota(s'))}
&&(\because \blkref{config_numbering_equals_kronecker_numbering}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}}\bigl(e_{\iota(s)_m}\bigr)_{\iota(s')_m}
&&(\because \blkref{def_end_iso}\ \text{:}\ f_I \text{ and } \blkref{def_kronecker}\ \text{(1): the formula for the entries}) \\
&= \delta_{s=s'}
&&(\because \text{the case distinction below})
\end{aligned}`,
      ),
      paragraph([
        "The case distinction in the last line: if ",
        math(String.raw`s = s'`),
        ", every factor is ",
        math(String.raw`(e_i)_i = 1_{\mathbb{C}}`),
        " (",
        math(String.raw`e_1 = (1,0),\ e_2 = (0,1)`),
        "), so the product is ",
        math(String.raw`1_{\mathbb{C}}`),
        " by ",
        ref("finite_product_of_complex_ones"),
        ". If ",
        math(String.raw`s \neq s'`),
        ", then since ",
        math(String.raw`\iota`),
        " of ",
        ref("def_config_basis_iso"),
        " is injective (",
        math(String.raw`s(m)`),
        " can be read back from ",
        math(String.raw`i_m`),
        "), we have ",
        math(String.raw`\iota(s)_m \neq \iota(s')_m`),
        " for some ",
        math(String.raw`m`),
        ", and that factor is ",
        math(String.raw`0_{\mathbb{C}}`),
        ". The product is ",
        math(String.raw`0_{\mathbb{C}}`),
        " by ",
        ref("finite_product_with_zero_factor_is_zero"),
        ".",
      ]),
      paragraph([
        "Reading off columns: for ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", by ",
        ref("row_configuration_numbering_bijective"),
        " every index ",
        math(String.raw`l \neq \mathrm{ord}(s)`),
        " can be written as ",
        math(String.raw`l = \mathrm{ord}(t)`),
        " with ",
        math(String.raw`t \neq s`),
        ", so the formula above gives ",
        math(String.raw`(f_{\iota(s)})_l = 0_{\mathbb{C}}`),
        ", and ",
        math(String.raw`X_{\mathrm{ord}(s'),l}(f_{\iota(s)})_l = 0_{\mathbb{C}}`),
        " by ",
        ref("complex_times_zero_is_zero"),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(Xf_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&= \sum_{l=1}^{2^{M_{\mathrm{col}}}} X_{\mathrm{ord}(s'),l}\bigl(f_{\iota(s)}\bigr)_{l}
&&(\because \blkref{mat_mult}) \\
&= X_{\mathrm{ord}(s'),\mathrm{ord}(s)}\bigl(f_{\iota(s)}\bigr)_{\mathrm{ord}(s)}
&&(\because \blkref{finite_sum_with_single_nonzero_term}) \\
&= X_{\mathrm{ord}(s'),\mathrm{ord}(s)}\,1_{\mathbb{C}}
&&(\because \text{(P5) with}\ s' = s) \\
&= X_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`,
      ),
      paragraph([
        "Step 1 (moving ",
        math(String.raw`\varepsilon`),
        " in front of ",
        math(String.raw`V_1^{(+)}V_2`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
&= \mathrm{tr}\!\left(\varepsilon\,B\,V_2\,B\right)
&&(\because \blkref{def_V_plus}) \\
&= \mathrm{tr}\!\left(B\,\varepsilon\,V_2\,B\right)
&&(\because \blkref{epsilon_commutes_with_V1_plus_square_root}\ \text{:}\ \varepsilon B = B\varepsilon) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_2\,B\,B\right)
&&(\because \blkref{trace_basic_properties}\ \text{(2) with}\ A = B,\ B' = \varepsilon V_2B \text{}) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_2\,V_1^{(+)}\right)
&&\left(\because \blkref{V1_plus_square_root_property}\ \text{:}\ BB = V_1^{(+)}\right) \\
&= \mathrm{tr}\!\left(V_1^{(+)}\,\varepsilon\,V_2\right)
&&(\because \blkref{trace_basic_properties}\ \text{(2) with}\ A = \varepsilon V_2,\ B' = V_1^{(+)} \text{}) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_1^{(+)}\,V_2\right)
&&(\because \blkref{epsilon_commutes_with_V1_plus}\ \text{:}\ V_1^{(+)}\varepsilon=\varepsilon V_1^{(+)})
\end{aligned}`,
      ),
      paragraph([
        "(The parentheses in the products are omitted by ",
        ref("mat_mult_associative"),
        ".)",
      ]),
      paragraph([
        "Step 2 (writing ",
        math(String.raw`\varepsilon V_1^{(+)}`),
        " in terms of a diagonal matrix, ",
        math(String.raw`\varepsilon`),
        ", and ",
        math(String.raw`G`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V_1^{(+)}
&= \exp\!\left((i\kappa)H_1^{(+)}\right)
&&(\because \blkref{V1_plus_exponential_representation}) \\
&= \exp\!\left(\kappa D_0 + \kappa(\varepsilon G)\right)
&&(\because \text{(P1)}) \\
&= \exp\!\left(\kappa D_0\right)\exp\!\left(\kappa(\varepsilon G)\right)
&&(\because \blkref{theorem_exp_product}\ \text{with}\ A = \kappa D_0,\ B = \kappa(\varepsilon G) \text{; commutativity by (P2)})
\end{aligned}`,
      ),
      paragraph([
        "By (P4) and (P3), ",
        math(String.raw`T_n := \bigl(\kappa(\varepsilon G)\bigr)^{n}`),
        " (",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ") is ",
        math(String.raw`\kappa^{n}I`),
        " when ",
        math(String.raw`n`),
        " is even and ",
        math(String.raw`\kappa^{n}(\varepsilon G) = (1_{\mathbb{C}}\kappa^{n})(\varepsilon G)`),
        " when it is odd (",
        ref("complex_numbers_form_a_field"),
        ", the multiplicative identity). Hence the assumptions of ",
        ref("exponential_series_of_even_odd_power_terms"),
        " are satisfied with ",
        math(String.raw`d = 2^{M_{\mathrm{col}}}`),
        ", ",
        math(String.raw`x = K_1`),
        ", ",
        math(String.raw`A = I`),
        ", ",
        math(String.raw`B = \varepsilon G`),
        ", ",
        math(String.raw`c = 1_{\mathbb{C}}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp\!\left(\kappa(\varepsilon G)\right)
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\bigl(\kappa(\varepsilon G)\bigr)^{n}
&&(\because \blkref{def_exp}\ \text{(1)}) \\
&= (\cosh K_1)_{\mathbb{C}}\,I + \bigl(1_{\mathbb{C}}(\sinh K_1)_{\mathbb{C}}\bigr)(\varepsilon G)
&&(\because \blkref{exponential_series_of_even_odd_power_terms}) \\
&= (\cosh K_1)_{\mathbb{C}}\,I + (\sinh K_1)_{\mathbb{C}}(\varepsilon G)
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon V_1^{(+)}
&= \varepsilon\Bigl(\exp(\kappa D_0)\exp\!\bigl(\kappa(\varepsilon G)\bigr)\Bigr)
&&(\because \text{the first chain of this Step}) \\
&= \bigl(\varepsilon\exp(\kappa D_0)\bigr)\exp\!\bigl(\kappa(\varepsilon G)\bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \bigl(\exp(\kappa D_0)\varepsilon\bigr)\exp\!\bigl(\kappa(\varepsilon G)\bigr)
&&(\because \blkref{commuting_matrix_commutes_with_exp}\ \text{with}\ A = \varepsilon,\ B = \kappa D_0 \text{; commutativity by (P2)}) \\
&= \exp(\kappa D_0)\Bigl(\varepsilon\exp\!\bigl(\kappa(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \exp(\kappa D_0)\Bigl(\varepsilon\bigl((\cosh K_1)_{\mathbb{C}}I + (\sinh K_1)_{\mathbb{C}}(\varepsilon G)\bigr)\Bigr)
&&(\because \text{the preceding chain for}\ \exp(\kappa(\varepsilon G)) \text{}) \\
&= \exp(\kappa D_0)\Bigl(\varepsilon\bigl((\cosh K_1)_{\mathbb{C}}I\bigr) + \varepsilon\bigl((\sinh K_1)_{\mathbb{C}}(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon I) + (\sinh K_1)_{\mathbb{C}}\bigl(\varepsilon(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}\bigl(\varepsilon(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}\bigl((\varepsilon\varepsilon)G\bigr)\Bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}(IG)\Bigr)
&&(\because \blkref{epsilon_square_and_eigenvalues}\ \text{:}\ \varepsilon^2 = I) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}\,G\Bigr)
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (reading off entries). Let ",
        math(String.raw`s, s' \in \mathfrak{M}`),
        ".",
      ]),
      paragraph([
        "(a) The entries of ",
        math(String.raw`D_0`),
        " and ",
        math(String.raw`G`),
        ": we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(D_0)_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&= \bigl(D_0f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(P5): reading off columns}) \\
&= \Bigl(\bigl(E(s)\bigr)_{\mathbb{C}}f_{\iota(s)}\Bigr)_{\mathrm{ord}(s')}
&&(\because \blkref{D0_G_diagonal_action}\ \text{and}\ \blkref{def_open_chain_spin_energy}) \\
&= \bigl(E(s)\bigr)_{\mathbb{C}}\bigl(f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \bigl(E(s)\bigr)_{\mathbb{C}}\,\delta_{s=s'}
&&(\because \text{(P5)})
\end{aligned}`,
      ),
      paragraph([
        "and the same 4 lines give ",
        math(String.raw`G_{\mathrm{ord}(s'),\mathrm{ord}(s)} = \bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}\,\delta_{s=s'}`),
        " (the formula for ",
        math(String.raw`G`),
        " in ",
        ref("D0_G_diagonal_action"),
        "). Since every index is of the form ",
        math(String.raw`\mathrm{ord}(s)`),
        " by ",
        ref("row_configuration_numbering_bijective"),
        ", both ",
        math(String.raw`D_0`),
        " and ",
        math(String.raw`G`),
        " are diagonal matrices (",
        ref("def_diagonal_matrix"),
        "), ",
        math(String.raw`\kappa D_0`),
        " is also a diagonal matrix (",
        ref("def_matrix_scalar_multiple"),
        ", ",
        ref("complex_times_zero_is_zero"),
        "), and its diagonal entries are",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\kappa D_0)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \kappa\,\bigl(E(s)\bigr)_{\mathbb{C}}
&&(\because \blkref{def_matrix_scalar_multiple}\ \text{and (a)}) \\
&= \bigl(K_1E(s)\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product})
\end{aligned}`,
      ),
      paragraph([
        "Hence, by ",
        ref("exp_of_diagonal_matrix"),
        ", ",
        math(String.raw`\exp(\kappa D_0)`),
        " is a diagonal matrix and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \exp\!\Bigl(\bigl(K_1E(s)\bigr)_{\mathbb{C}}\Bigr)
&&(\because \blkref{exp_of_diagonal_matrix}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{complex_exp_of_real_argument})
\end{aligned}`,
      ),
      paragraph([
        "(b) ",
        math(String.raw`\varepsilon f_{\iota(s)} = f_{\iota(-s)}`),
        ". Reason: the basis of ",
        ref("def_end_iso"),
        " is ",
        math(String.raw`f_I = e_{i_1}\boxtimes\cdots\boxtimes e_{i_{M_{\mathrm{col}}}}`),
        ", and by ",
        ref("kronecker_product_rule"),
        ", ",
        math(String.raw`\sigma_m^x`),
        " lets ",
        math(String.raw`\sigma^x`),
        " act only on the ",
        math(String.raw`m`),
        "-th factor. Since ",
        math(String.raw`\sigma^xe_1 = e_2`),
        " and ",
        math(String.raw`\sigma^xe_2 = e_1`),
        ", ",
        math(String.raw`\sigma_m^xf_I`),
        " swaps only the ",
        math(String.raw`m`),
        "-th component. Since ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        " (",
        ref("def_global_spin_flip_matrix"),
        ") swaps all components, we have ",
        math(String.raw`\varepsilon f_{\iota(s)} = f_{\iota(-s)}`),
        " under ",
        math(String.raw`\iota`),
        " of ",
        ref("def_config_basis_iso"),
        " (",
        math(String.raw`+1\mapsto1`),
        ", ",
        math(String.raw`-1\mapsto2`),
        "). From this and (P5),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&= \bigl(\varepsilon f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(P5): reading off columns}) \\
&= \bigl(f_{\iota(-s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(b)}) \\
&= \delta_{-s=s'}
&&(\because \text{(P5)})
\end{aligned}`,
      ),
      paragraph([
        "(c) By ",
        ref("def_transfer_matrix"),
        ", ",
        math(String.raw`(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s')} = \Bigl(\exp\!\Bigl(K_2\sum_{m=1}^{M_{\mathrm{col}}}s(m)s'(m)\Bigr)\Bigr)_{\mathbb{C}}`),
        " (the inner exp on the right-hand side is the real exp of ",
        ref("def_scalar_exp"),
        "). Summing ",
        math(String.raw`s(m)s(m) = 1`),
        " and ",
        math(String.raw`(-s(m))s(m) = -1`),
        " over ",
        math(String.raw`m = 1,\dots,M_{\mathrm{col}}`),
        " gives ",
        math(String.raw`(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)} = \bigl(\exp(K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}`),
        " and ",
        math(String.raw`(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)} = \bigl(\exp(-K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}`),
        ".",
      ]),
      paragraph([
        "Step 4 (diagonal entries). Let ",
        math(String.raw`s \in \mathfrak{M}`),
        ". In the sum ",
        math(String.raw`\sum_{k=1}^{2^{M_{\mathrm{col}}}}`),
        " of ",
        ref("mat_mult"),
        ", by the diagonality in (a) and the fact from (b) that ",
        math(String.raw`\varepsilon_{\mathrm{ord}(s),k}`),
        " is ",
        math(String.raw`0_{\mathbb{C}}`),
        " for ",
        math(String.raw`k \neq \mathrm{ord}(-s)`),
        ", the terms multiplied by ",
        math(String.raw`0_{\mathbb{C}}`),
        " become ",
        math(String.raw`0_{\mathbb{C}}`),
        " by ",
        ref("complex_zero_times_is_zero"),
        ", and only one term remains by ",
        ref("finite_sum_with_single_nonzero_term"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,(\varepsilon V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{mat_mult}\ \text{and (a): diagonality of}\ \exp(\kappa D_0) \text{; } \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(\varepsilon_{\mathrm{ord}(s),\mathrm{ord}(-s)}(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}\bigr)
&&(\because \blkref{mat_mult}\ \text{and (b); } \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(1_{\mathbb{C}}(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}\bigr)
&&(\because \text{(b):}\ \delta_{-(-s)=s} = 1_{\mathbb{C}}\ \text{(by the definition of}\ -s\ \text{in the Preparation,}\ (-(-s))(m) = -(-s(m)) = s(m)\text{)}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\,(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}
&&(\because \text{(a)}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\,\bigl(\exp(-K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}
&&(\because \text{(c)}) \\
&= \Bigl(\exp(-K_2M_{\mathrm{col}})\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}\ \text{and}\ \mathbb{R}\ \text{: commutativity of multiplication})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\exp(\kappa D_0)(GV_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,(GV_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{mat_mult}\ \text{and (a): diagonality of}\ \exp(\kappa D_0) \text{; } \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(G_{\mathrm{ord}(s),\mathrm{ord}(s)}(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}\bigr)
&&(\because \blkref{mat_mult}\ \text{and (a): diagonality of}\ G \text{; } \blkref{finite_sum_with_single_nonzero_term}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\Bigl(\bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}\Bigr)
&&(\because \text{(a)}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\Bigl(\bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}\bigl(\exp(K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}\Bigr)
&&(\because \text{(c)}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\Bigl(s(M_{\mathrm{col}})s(1)\exp(K_2M_{\mathrm{col}})\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\,s(M_{\mathrm{col}})s(1)\exp(K_2M_{\mathrm{col}})\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \Bigl(\exp(K_2M_{\mathrm{col}})\bigl(s(M_{\mathrm{col}})s(1)\exp(K_1E(s))\bigr)\Bigr)_{\mathbb{C}}
&&(\because \mathbb{R}\ \text{: commutativity and associativity of multiplication})
\end{aligned}`,
      ),
      paragraph([
        "Step 5 (computing the trace). Set ",
        math(String.raw`S_{\cosh} := \sum_{s\in\mathfrak{M}}\exp\bigl(K_1E(s)\bigr) \in \mathbb{R}`),
        " and ",
        math(String.raw`S_{\sinh} := \sum_{s\in\mathfrak{M}}s(M_{\mathrm{col}})s(1)\exp\bigl(K_1E(s)\bigr) \in \mathbb{R}`),
        ". By ",
        ref("def_trace"),
        " and the definition of the sum in the Preparation, ",
        math(String.raw`\mathrm{tr}(X) = \sum_{s\in\mathfrak{M}}X_{\mathrm{ord}(s),\mathrm{ord}(s)}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\exp(\kappa D_0)(\varepsilon V_2)\right)
&= \sum_{s\in\mathfrak{M}}\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{def_trace}\ \text{and the definition of the sum in the Preparation}) \\
&= \sum_{s\in\mathfrak{M}}\Bigl(\exp(-K_2M_{\mathrm{col}})\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \text{Step 4}) \\
&= \Bigl(\sum_{s\in\mathfrak{M}}\exp(-K_2M_{\mathrm{col}})\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \bigl(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}\bigr)_{\mathbb{C}}
&&(\because \blkref{finite_sum_of_real_scalar_multiples}) \\[4pt]
\mathrm{tr}\!\left(\exp(\kappa D_0)(GV_2)\right)
&= \sum_{s\in\mathfrak{M}}\bigl(\exp(\kappa D_0)(GV_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{def_trace}\ \text{and the definition of the sum in the Preparation}) \\
&= \sum_{s\in\mathfrak{M}}\Bigl(\exp(K_2M_{\mathrm{col}})\bigl(s(M_{\mathrm{col}})s(1)\exp(K_1E(s))\bigr)\Bigr)_{\mathbb{C}}
&&(\because \text{Step 4}) \\
&= \Bigl(\sum_{s\in\mathfrak{M}}\exp(K_2M_{\mathrm{col}})\bigl(s(M_{\mathrm{col}})s(1)\exp(K_1E(s))\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \bigl(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}\bigr)_{\mathbb{C}}
&&(\because \blkref{finite_sum_of_real_scalar_multiples})
\end{aligned}`,
      ),
      paragraph(["Using these,"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
&= \mathrm{tr}\!\left(\varepsilon V_1^{(+)}V_2\right)
&&(\because \text{Step 1}) \\
&= \mathrm{tr}\!\Bigl(\Bigl(\exp(\kappa D_0)\bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}\,G\bigr)\Bigr)V_2\Bigr)
&&(\because \text{Step 2}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\Bigl(\bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}\,G\bigr)V_2\Bigr)\Bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\Bigl(\bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon\bigr)V_2 + \bigl((\sinh K_1)_{\mathbb{C}}\,G\bigr)V_2\Bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon V_2) + (\sinh K_1)_{\mathbb{C}}(GV_2)\Bigr)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon V_2)\bigr) + \exp(\kappa D_0)\bigl((\sinh K_1)_{\mathbb{C}}(GV_2)\bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \mathrm{tr}\!\Bigl((\cosh K_1)_{\mathbb{C}}\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr) + (\sinh K_1)_{\mathbb{C}}\bigl(\exp(\kappa D_0)(GV_2)\bigr)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\cosh K_1)_{\mathbb{C}}\,\mathrm{tr}\!\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr) + (\sinh K_1)_{\mathbb{C}}\,\mathrm{tr}\!\bigl(\exp(\kappa D_0)(GV_2)\bigr)
&&(\because \blkref{trace_basic_properties}\ \text{(1)}) \\
&= (\cosh K_1)_{\mathbb{C}}\bigl(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}\bigr)_{\mathbb{C}} + (\sinh K_1)_{\mathbb{C}}\bigl(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}\bigr)_{\mathbb{C}}
&&(\because \text{the preceding two chains}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh})\bigr)_{\mathbb{C}} + \bigl(\sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}) + \sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_sum})
\end{aligned}`,
      ),
      paragraph([
        "and, using ",
        math(String.raw`x^{n} := \prod_{j=1}^{n}x`),
        " (",
        ref("def_finite_product_of_real_numbers"),
        "; ",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        ") and ",
        math(String.raw`\sum_{j=1}^{M_{\mathrm{col}}}(\mp K_2) = \mp K_2M_{\mathrm{col}}`),
        ", the real number inside the parentheses equals",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}) + \sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}) \\
&= \cosh K_1\,\Bigl(\exp(-K_2M_{\mathrm{col}})\cdot 2\left(2\cosh K_1\right)^{M_{\mathrm{col}}-1}\Bigr)
 + \sinh K_1\,\Bigl(\exp(K_2M_{\mathrm{col}})\cdot 2\left(2\sinh K_1\right)^{M_{\mathrm{col}}-1}\Bigr)
&&(\because \blkref{open_chain_partition_sum}\ \text{and}\ \blkref{open_chain_endpoint_product_sum}\ \text{with}\ K = K_1 \text{}) \\
&= \exp(-K_2M_{\mathrm{col}})\Bigl(\left(2\cosh K_1\right)^{M_{\mathrm{col}}-1}\left(2\cosh K_1\right)\Bigr)
 + \exp(K_2M_{\mathrm{col}})\Bigl(\left(2\sinh K_1\right)^{M_{\mathrm{col}}-1}\left(2\sinh K_1\right)\Bigr)
&&(\because \mathbb{R}\ \text{: commutativity and associativity of multiplication}) \\
&= \exp(-K_2M_{\mathrm{col}})\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 + \exp(K_2M_{\mathrm{col}})\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \blkref{def_finite_product_of_real_numbers}\ \text{: the inductive definition}) \\
&= \exp\Bigl(\sum_{j=1}^{M_{\mathrm{col}}}(-K_2)\Bigr)\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 + \exp\Bigl(\sum_{j=1}^{M_{\mathrm{col}}}K_2\Bigr)\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \mathbb{R}\ \text{: finite sum; adding the same real number}\ \mp K_2 \text{ }\ M_{\mathrm{col}} \text{ times gives}\ \mp K_2M_{\mathrm{col}}) \\
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(-K_2)\Bigr)\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 + \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(K_2)\Bigr)\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \blkref{real_exp_of_finite_sum}) \\
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(-K_2)\Bigr)\Bigl(\prod_{j=1}^{M_{\mathrm{col}}}2\cosh K_1\Bigr)
 + \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(K_2)\Bigr)\Bigl(\prod_{j=1}^{M_{\mathrm{col}}}2\sinh K_1\Bigr)
&&(\because \text{definition of powers}\ x^{n} := \textstyle\prod_{j=1}^{n}x) \\
&= \prod_{j=1}^{M_{\mathrm{col}}}\bigl(\exp(-K_2)\cdot 2\cosh K_1\bigr)
 + \prod_{j=1}^{M_{\mathrm{col}}}\bigl(\exp(K_2)\cdot 2\sinh K_1\bigr)
&&(\because \blkref{finite_product_of_real_products}) \\
&= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \mathbb{R}\ \text{: commutativity and associativity of multiplication, and the definition of powers})
\end{aligned}`,
      ),
      paragraph([
        "Hence the equality of the claim holds.",
      ]),
      paragraph([
        "Step 6 (positivity). By ",
        ref("open_chain_spin_sums_positive"),
        " with ",
        math(String.raw`K = K_1`),
        ", ",
        math(String.raw`S_{\cosh} > 0`),
        " and ",
        math(String.raw`S_{\sinh} > 0`),
        ". From ",
        ref("cosh_sinh_basic_properties"),
        " (3) and ",
        math(String.raw`K_1 > 0`),
        ", ",
        math(String.raw`\cosh K_1 > 0`),
        " and ",
        math(String.raw`\sinh K_1 > 0`),
        ". From ",
        ref("real_exp_positive"),
        ", ",
        math(String.raw`\exp(\mp K_2M_{\mathrm{col}}) > 0`),
        ". Since a product of positive real numbers is positive, the two terms on the left-hand side of the last chain of Step 5 are both positive, and since a sum of positive real numbers is positive, the left-hand side is positive. Since it equals the right-hand side, ",
        math(String.raw`\left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}} \in \mathbb{R}_{>0}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-04（全証明の SageMath 検算。sagemath/check/trace_of_epsilon_V_plus/）: 名前だけの根拠と散文の推論を (∵) 付きの鎖にした。準備に κ := (K_1)_ℂ・-s・𝔐 の上の和（ord による）を置き、(P1) (iκ)H_1^{(+)} = κD_0 + κ(εG)、(P2) 可換性、(P3) (εG)^{2j} = I・(εG)^{2j+1} = εG の帰納法、(P4) (κ(εG))^n = κ^n(εG)^n、(P5) f_{ι(s)} の成分を足した。exp(K_1εG) の偶奇の分割は exponential_series_of_even_odd_power_terms（A = I、B = εG、c = 1_ℂ）に、εV_1^{(+)} の分配則の一行を分配・スカラーの括り出し・単位元・結合律の行に分けた。Step 3 の成分は行列の番号を ord(s)（= ν(ι(s))）で書き、G_{ord(s),ord(s)} = (s(M_col)s(1))_ℂ・exp(κD_0) の対角成分 = (exp(K_1E(s)))_ℂ と包含を書いた（complex_exp_of_real_argument）。Step 4・5 は対角成分と和を包含の形で書き、2·2^{M−1} = 2^M の一行を (2cosh K_1)^{M−1}(2cosh K_1) = (2cosh K_1)^M・real_exp_of_finite_sum・finite_product_of_real_products の行に分けた。主張文に、左辺 ∈ ℂ と右辺 ∈ ℝ の等号を包含で読むことを書いた。値は変えていない。Lean（ClaimTraceEpsilonVPlusReduction.lean・ClaimTraceEpsilonVPlusClosedForm.lean）は旧い Step の分け方のままで、新しい鎖との 1 対 1 は Lean の作業で扱う。",
        "2026-11-04（Lean の通しの証明のゴールラインの確認）: 証明の冒頭の B の右辺 exp((1/2)iK_1H_1^{(+)}) を、def_V1_plus_square_root の式どおり exp((i/2)K_1H_1^{(+)}) に書いた（i/2 := i·2_C^{-1} の読みと食い違わないように。値は不変）。",
        "この主張が章 C′ の最後の欠けていた入力である。ε の固有値 η がどちらになるかは固有値 Λ̌_ε の値からは読めないが、tr(εV^{(+)}) は転送行列の側で完全に初等的に計算でき、しかも正であることが分かる。",
        "数値検証: sagemath/check/trace_of_epsilon_V_plus/（旧い記録は sagemath/check/053_claim_even_sector_closing/check_03）。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照を新しいラベル（<partition_function_via_transfer_matrix>・<def_transfer_matrix>・<config_numbering_equals_kronecker_numbering>・<def_row_configurations>）へ付け替え、Z(J,J') を Z(K_1,K_2) にし、読み替えの断り書きを除いた。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
      ],
    },
  },
  {
    id: "closing_007_theorem_max_eigenvector_in_even_sector",
    kind: "theorem",
    origin: { path: "structured-latex/content/018_even_sector_closing.ts", ordinal: 9 },
    title: {
      tex: String.raw`\varepsilon \text{: its eigenvalue is } +1, \ 
\mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`,
    },
    labels: ["max_eigenvector_in_even_sector"],
    lean: ["Ising2D.max_eigenvector_in_even_sector", "Ising2D.vPlusDataOf_eta_univ_eq_one", "Ising2D.neg_one_pow_mul_neg_one_pow", "Ising2D.card_le_of_finset", "Ising2D.CheckFermi.eta_eq_neg_one_pow_sub_card", "Ising2D.CheckFermi.eta_eq_neg_one_pow_add_card", "Ising2D.CheckFermi.epsilon_mul_Qproj_eq_neg_one_pow_add_card", "Ising2D.CheckFermi.epsilon_eq_neg_one_pow_smul_parityProd", "Ising2D.eigenspace_VPlus_max_subset_evenSector", "Ising2D.CheckFermi.epsilon_mul_Qproj_univ_of_eta", "Ising2D.CheckFermi.Qproj_univ_mulVec_of_mem_range", "Ising2D.CheckFermi.epsilon_mulVec_of_mem_range_univ"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For the ",
        math(String.raw`\eta_\epsilon`),
        " of ",
        ref("epsilon_eigenvalue_on_check_Q"),
        ", the following hold.",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \eta_{(1,\dots,1)} = +1`)],
        [
          math(String.raw`\text{(2)}\quad \eta_\epsilon = (-1)^{M_{\mathrm{col}}-|\epsilon|}
= (-1)^{M_{\mathrm{col}}+|\epsilon|}`),
          ", that is, ",
          math(String.raw`\varepsilon\check{Q}_\epsilon
= (-1)^{M_{\mathrm{col}}+|\epsilon|}\check{Q}_\epsilon`),
          ".",
        ],
        [
          math(String.raw`\text{(3)}\quad \varepsilon
= (-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)`),
        ],
        [
          math(String.raw`\text{(4)}\quad \mathrm{im}\,\check{Q}_{(1,\dots,1)}
\subseteq \mathcal{F}^{(+)}`),
          " (the ",
          math(String.raw`\mathcal{F}^{(+)}`),
          " of ",
          ref("def_even_eigenvectors_of_epsilon"),
          "). That is, **the eigenvectors of ",
          math(String.raw`V^{(+)}`),
          " for the largest eigenvalue ",
          math(String.raw`\check\Lambda_{\max}`),
          " belong to ",
          math(String.raw`\mathcal{F}^{(+)}`),
          "**.",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. The ",
        math(String.raw`+1, -1`),
        " in ",
        math(String.raw`\eta_\epsilon \in \{+1,-1\}`),
        " are the elements ",
        math(String.raw`1_{\mathbb{C}}`),
        " and ",
        math(String.raw`-1_{\mathbb{C}}`),
        " of ",
        math(String.raw`\mathbb{C}`),
        " (the ",
        math(String.raw`\eta_\epsilon`),
        " of ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1) is the coefficient of a scalar multiple of a matrix, so it is an element of ",
        math(String.raw`\mathbb{C}`),
        "; ",
        ref("trace_of_epsilon_V_plus_via_check_eigenvalues"),
        " also reads ",
        math(String.raw`\eta_{(1,\dots,1)}`),
        " in this way), where ",
        math(String.raw`-1_{\mathbb{C}}`),
        " is shorthand for the image ",
        math(String.raw`(-1)_{\mathbb{C}}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        " (a symbol different from the ",
        math(String.raw`-z`),
        " of ",
        ref("multiply_by_minus_one"),
        "), and ",
        math(String.raw`(-1)^{k}`),
        " (",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        ") is the ",
        math(String.raw`(-1_{\mathbb{C}})^{k}`),
        " of ",
        ref("def_power_of_complex_number"),
        ". (P1) For ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-1)^{k}(-1)^{k}
&= \left((-1_{\mathbb{C}})(-1_{\mathbb{C}})\right)^{k}
&&(\because\ \text{product of powers of two commuting numbers } z^{k}w^{k} = (zw)^{k}\text{ (from }\blkref{def_power_of_complex_number}\text{ by induction on } k \text{, and }\blkref{complex_numbers_form_a_field}\text{: associativity and commutativity of multiplication)}) \\
&= \left(\left((-1)(-1)\right)_{\mathbb{C}}\right)^{k}
&&(\because\ \blkref{real_inclusion_preserves_product}) \\
&= 1_{\mathbb{C}}^{\,k}
&&(\because\ \mathbb{R}\ \text{: arithmetic operations,}\ (-1)(-1) = 1) \\
&= 1_{\mathbb{C}}
&&(\because\ 1_{\mathbb{C}}^{\,k+1} = 1_{\mathbb{C}}^{\,k}1_{\mathbb{C}}\text{ (}\blkref{def_power_of_complex_number}\text{) and the fact that } 1_{\mathbb{C}}\text{ is the multiplicative identity (}\blkref{complex_numbers_form_a_field}\text{), by induction on } k \text{})
\end{aligned}`,
      ),
      paragraph([
        "(P2) For ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ", since ",
        math(String.raw`\{\mu \in \check{\mathcal{M}} \mid \epsilon_\mu = 1\} \subseteq \check{\mathcal{M}}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
|\epsilon|
&= \#\{\mu \in \check{\mathcal{M}} \mid \epsilon_\mu = 1\}
&&(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\text{: } |\epsilon| \text{ as set}) \\
&\leq \#\check{\mathcal{M}}
&&(\because\ \text{the number of elements of a subset of a finite set is at most the number of elements of the whole set}) \\
&= M_{\mathrm{col}}
&&(\because\ \blkref{def_check_index_set}\text{: } \check{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\})
\end{aligned}`,
      ),
      paragraph([
        "and ",
        math(String.raw`M_{\mathrm{col}} - |\epsilon| \in \mathbb{Z}_{\geq 0}`),
        ".",
      ]),
      paragraph([
        "(1) Let ",
        math(String.raw`r := \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}} \in \mathbb{R}`),
        ".",
        " The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The trace ",
        math(String.raw`\mathrm{tr}`),
        " is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
& \mathrm{tr}\!\left(\varepsilon V^{(+)}\right) = r_{\mathbb{C}}\ \text{and}\ r \in \mathbb{R}_{>0}
&&(\because\ \blkref{trace_of_epsilon_V_plus}\text{: how its equality and } \in \mathbb{R}_{>0} \text{ are read}) \\
\Longrightarrow\ & \mathrm{tr}\!\left(\varepsilon V^{(+)}\right) > 0
&&(\because\ \blkref{trace_of_epsilon_V_plus_via_check_eigenvalues}\text{: for elements of } \mathbb{C} \text{, how } z > 0 \text{ is defined}\ (z \to \mathrm{tr}(\varepsilon V^{(+)})\text{, with } r \text{ taken as the real number that exists})) \\
\Longrightarrow\ & \eta_{(1,\dots,1)} = +1
&&(\because\ \blkref{trace_of_epsilon_V_plus_via_check_eigenvalues}\ \text{(3): the direction of the equivalence}\ \Longleftarrow)
\end{aligned}`,
      ),
      paragraph([
        "(2) Take ",
        math(String.raw`\epsilon \in \{0,1\}^{\check{\mathcal{M}}}`),
        ". By (P2), all exponents are elements of ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\eta_\epsilon
&= \eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}
&&(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\ \text{(3)}) \\
&= 1_{\mathbb{C}}(-1)^{M_{\mathrm{col}}-|\epsilon|}
&&(\because\ \text{(1)}) \\
&= (-1)^{M_{\mathrm{col}}-|\epsilon|}
&&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= (-1)^{M_{\mathrm{col}}-|\epsilon|}\,1_{\mathbb{C}}
&&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= (-1)^{M_{\mathrm{col}}-|\epsilon|}\left((-1)^{|\epsilon|}(-1)^{|\epsilon|}\right)
&&(\because\ \text{(P1)}\ (k \to |\epsilon|)\ \text{applied from the right-hand side to the left-hand side}) \\
&= \left((-1)^{M_{\mathrm{col}}-|\epsilon|}(-1)^{|\epsilon|}\right)(-1)^{|\epsilon|}
&&(\because\ \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}) \\
&= (-1)^{M_{\mathrm{col}}}(-1)^{|\epsilon|}
&&(\because\ \text{law of exponents for nonnegative exponents } z^{a}z^{b} = z^{a+b}\text{ (from }\blkref{def_power_of_complex_number}\text{ by induction on } b \text{)}\ (a \to M_{\mathrm{col}}-|\epsilon|,\ b \to |\epsilon|)) \\
&= (-1)^{M_{\mathrm{col}}+|\epsilon|}
&&(\because\ \text{the same law of exponents}\ (a \to M_{\mathrm{col}},\ b \to |\epsilon|))
\end{aligned}`,
      ),
      paragraph([
        "We have thus obtained ",
        math(String.raw`\eta_\epsilon = (-1)^{M_{\mathrm{col}}-|\epsilon|} = (-1)^{M_{\mathrm{col}}+|\epsilon|}`),
        " (the third line and the last line). The formula for the matrices is",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\check{Q}_\epsilon
&= \eta_\epsilon\check{Q}_\epsilon
&&(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\ \text{(1)}) \\
&= (-1)^{M_{\mathrm{col}}+|\epsilon|}\check{Q}_\epsilon
&&(\because\ \text{the chain above: } \eta_\epsilon = (-1)^{M_{\mathrm{col}}+|\epsilon|})
\end{aligned}`,
      ),
      paragraph(["(3)"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon
&= \left(\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}\right)\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)
&&(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\ \text{(4)}) \\
&= \left(1_{\mathbb{C}}(-1)^{M_{\mathrm{col}}}\right)\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)
&&(\because\ \text{(1)}) \\
&= (-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\check{n}_\mu\right)
&&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "(4) First we show ",
        math(String.raw`\varepsilon\check{Q}_{(1,\dots,1)} = \check{Q}_{(1,\dots,1)}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\check{Q}_{(1,\dots,1)}
&= \eta_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}
&&(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\ \text{(1)}\ (\epsilon \to (1,\dots,1))) \\
&= 1_{\mathbb{C}}\check{Q}_{(1,\dots,1)}
&&(\because\ \text{(1)}) \\
&= \check{Q}_{(1,\dots,1)}
&&(\because\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        "Take ",
        math(String.raw`y \in \mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        "; then we can take ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " with ",
        math(String.raw`y = \check{Q}_{(1,\dots,1)}x`),
        " (a column vector is a matrix with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " rows and 1 column, as in ",
        ref("mat_mult"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{(1,\dots,1)}y
&= \check{Q}_{(1,\dots,1)}\left(\check{Q}_{(1,\dots,1)}x\right)
&&(\because\ y = \check{Q}_{(1,\dots,1)}x \text{ as chosen}) \\
&= \left(\check{Q}_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}\right)x
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_{(1,\dots,1)}x
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(1):}\ \check{Q}_\epsilon^2 = \check{Q}_\epsilon\ (\epsilon \to (1,\dots,1))) \\
&= y
&&(\because\ y = \check{Q}_{(1,\dots,1)}x \text{ as chosen})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\check{Q}_{(1,\dots,1)}y\right)
&&(\because\ \text{the preceding chain: } \check{Q}_{(1,\dots,1)}y = y) \\
&= \left(\varepsilon\check{Q}_{(1,\dots,1)}\right)y
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_{(1,\dots,1)}y
&&(\because\ \text{the chain above: } \varepsilon\check{Q}_{(1,\dots,1)} = \check{Q}_{(1,\dots,1)}) \\
&= y
&&(\because\ \text{the preceding chain: } \check{Q}_{(1,\dots,1)}y = y)
\end{aligned}`,
      ),
      paragraph([
        "so by ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`y \in \mathcal{F}^{(+)}`),
        ". Since ",
        math(String.raw`y`),
        " is an arbitrary element of ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        ", we have ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`),
        ". For the rephrased part,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left\{x \in \mathbb{C}^{2^{M_{\mathrm{col}}}} \;\middle|\; V^{(+)}x = \check\Lambda_{\max}x\right\}
&= \mathrm{im}\,\check{Q}_{(1,\dots,1)}
&&(\because\ \blkref{max_eigenvalue_of_V_plus_simple}\ \text{(3)}) \\
&\subseteq \mathcal{F}^{(+)}
&&(\because\ \text{the inclusion shown above})
\end{aligned}`,
      ),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "(3) は 004 章の ε = i^M (Z_1Y_1)⋯(Z_MY_M) の半整数運動量フェルミオンによる言い換えであり、「ε は数演算子のパリティである」という物理でよく知られた事実にあたる。本文ではこれを Λ̌_max の固有ベクトルが偶セクターに属することを示すためだけに使う。",
        "符号 (−1)^M が付くのは ň_μ = ψ̌_μ^† ψ̌_{M+1−μ} が「同じモードの ψ^†ψ」ではなく共役なモードの対で定義されているためで、真空 ε = (0,…,0) の側のパリティが (−1)^M になる。M の偶奇によらず最大固有ベクトル（ε = (1,…,1)）のパリティが +1 になる点が重要である。",
        "数値検証: sagemath/check/053_claim_even_sector_closing/check_02（η_ε = (−1)^{M+|ε|} と ε = (−1)^M Π(I − 2ň_μ) を M=2,3,4,5・6 組の (K_1,K_2) で確認。残差 ≤ 2e-14）。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-11-04（全証明の SageMath 検算）: 散文の推論を (∵) 付きの鎖にした。主張は変えていない。(1) は trace_of_epsilon_V_plus の読み方（左辺が右辺の像 r_ℂ、r ∈ ℝ_{>0}）と trace_of_epsilon_V_plus_via_check_eigenvalues の z > 0 の定め方をつなぐ行を足した 3 行の含意の鎖に、(2) の「(1) を代入して」と定義の無い負の冪 (−1)^{−|ϵ|} を、準備 (P1) (−1)^k(−1)^k = 1_ℂ・(P2) |ϵ| ≤ M_col と非負の冪だけの 8 行の鎖に、(3) を 3 行の鎖に、(4) の εQ̌_{(1,…,1)} = Q̌_{(1,…,1)} を、Lean の具体版の epsilon_mul_Qproj_univ と同じ η_{(1,…,1)} = +1 を代入する 3 行の鎖に、「冪等性より y = Q̌y」を y = Q̌x からの 4 行の鎖に、言い換えを max_eigenvalue_of_V_plus_simple (3) を引く 2 行の鎖にした。計算の誤りは無かった。",
        "数値検証: sagemath/check/max_eigenvector_in_even_sector/（厳密計算。本文の ψ̌ と実際の V^{(+)} で M_col = 2, 3、結合定数 3 組）。旧い浮動小数点の検算 sagemath/check/053_claim_even_sector_closing/check_02 も残っている。",
      ],
    },
  },
  {
    id: "eigenvector_of_max_eigenvalue_claim_trace_positive_implies_even_eigenvector",
    kind: "claim",
    standing: "mainTheorem",
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\varepsilon V^{(+)}\right) > 0 \text{ implies } \mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`,
    },
    labels: ["max_eigenvector_in_even_sector_via_trace_of_epsilon_V_plus"],
    lean: ["Ising2D.max_eigenvector_in_even_sector_via_trace_of_epsilon_V_plus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For the ",
        math(String.raw`V^{(+)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_V_plus"),
        ", the ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", the ",
        math(String.raw`\check{Q}_{(1,\dots,1)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("check_joint_eigenspace_decomposition"),
        ", and the ",
        math(String.raw`\mathcal{F}^{(+)} \subseteq \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " of ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \mathrm{tr}\!\left(\varepsilon V^{(+)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}
\ \in\ \mathbb{R}_{>0}`),
          " (the right-hand side lives in ",
          math(String.raw`\mathbb{R}`),
          " because the values of the ",
          math(String.raw`\exp`),
          " of ",
          ref("def_exp"),
          " and the ",
          math(String.raw`\cosh, \sinh`),
          " of ",
          ref("def_cosh_sinh"),
          " are determined as limits of the series of ",
          ref("real_exp_series_converges"),
          "; an escape by evaluation of the exponential)",
        ],
        [
          math(String.raw`\text{(2)}\quad \mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`),
        ],
      ]),
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is, in the sense of ",
        ref("def_power_of_integer"),
        ", the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        ", ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". The trace ",
        math(String.raw`\mathrm{tr}`),
        " is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "(1) This is ",
        ref("trace_of_epsilon_V_plus"),
        " itself.",
      ]),
      paragraph([
        "(2) Let ",
        math(String.raw`\eta_{(1,\dots,1)} \in \{+1,-1\}`),
        " be the sign in ",
        ref("epsilon_eigenvalue_on_check_Q"),
        " (1) (",
        math(String.raw`+1, -1`),
        " are the elements ",
        math(String.raw`1_{\mathbb{C}}`),
        " and ",
        math(String.raw`-1_{\mathbb{C}}`),
        " of ",
        math(String.raw`\mathbb{C}`),
        ", read in the same way as in the preparation of the proof of ",
        ref("max_eigenvector_in_even_sector"),
        "), and let ",
        math(String.raw`r := \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} + \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}} \in \mathbb{R}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
& \mathrm{tr}\!\left(\varepsilon V^{(+)}\right) = r_{\mathbb{C}}\ \text{and}\ r \in \mathbb{R}_{>0}
&&(\because\ \text{(1) (}\blkref{trace_of_epsilon_V_plus}\text{) and how its equality and } \in \mathbb{R}_{>0} \text{ are read}) \\
\Longrightarrow\ & \mathrm{tr}\!\left(\varepsilon V^{(+)}\right) > 0
&&(\because\ \blkref{trace_of_epsilon_V_plus_via_check_eigenvalues}\text{: for elements of } \mathbb{C} \text{, how } z > 0 \text{ is defined}\ (z \to \mathrm{tr}(\varepsilon V^{(+)})\text{, with } r \text{ taken as the real number that exists})) \\
\Longrightarrow\ & \eta_{(1,\dots,1)} = +1
&&(\because\ \blkref{trace_of_epsilon_V_plus_via_check_eigenvalues}\ \text{(3): the direction of the equivalence}\ \Longleftarrow)
\end{aligned}`,
      ),
      paragraph([
        "Next we show ",
        math(String.raw`\varepsilon\check{Q}_{(1,\dots,1)} = \check{Q}_{(1,\dots,1)}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\check{Q}_{(1,\dots,1)}
&= \eta_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}
&&(\because\ \blkref{epsilon_eigenvalue_on_check_Q}\ \text{(1)}\ (\epsilon \to (1,\dots,1))) \\
&= 1_{\mathbb{C}}\check{Q}_{(1,\dots,1)}
&&(\because\ \text{the chain of implications above: } \eta_{(1,\dots,1)} = +1) \\
&= \check{Q}_{(1,\dots,1)}
&&(\because\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        "Take ",
        math(String.raw`y \in \mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        "; then we can take ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " with ",
        math(String.raw`y = \check{Q}_{(1,\dots,1)}x`),
        " (a column vector is a matrix with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " rows and 1 column, as in ",
        ref("mat_mult"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\check{Q}_{(1,\dots,1)}y
&= \check{Q}_{(1,\dots,1)}\left(\check{Q}_{(1,\dots,1)}x\right)
&&(\because\ y = \check{Q}_{(1,\dots,1)}x \text{ as chosen}) \\
&= \left(\check{Q}_{(1,\dots,1)}\check{Q}_{(1,\dots,1)}\right)x
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_{(1,\dots,1)}x
&&(\because\ \blkref{check_joint_eigenspace_decomposition}\ \text{(1):}\ \check{Q}_\epsilon^2 = \check{Q}_\epsilon\ (\epsilon \to (1,\dots,1))) \\
&= y
&&(\because\ y = \check{Q}_{(1,\dots,1)}x \text{ as chosen})
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\check{Q}_{(1,\dots,1)}y\right)
&&(\because\ \text{the preceding chain: } \check{Q}_{(1,\dots,1)}y = y) \\
&= \left(\varepsilon\check{Q}_{(1,\dots,1)}\right)y
&&(\because\ \blkref{mat_mult_associative}) \\
&= \check{Q}_{(1,\dots,1)}y
&&(\because\ \text{the chain above: } \varepsilon\check{Q}_{(1,\dots,1)} = \check{Q}_{(1,\dots,1)}) \\
&= y
&&(\because\ \text{the preceding chain: } \check{Q}_{(1,\dots,1)}y = y)
\end{aligned}`,
      ),
      paragraph([
        "so by ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`y \in \mathcal{F}^{(+)}`),
        ". Since ",
        math(String.raw`y`),
        " is an arbitrary element of ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)}`),
        ", we have ",
        math(String.raw`\mathrm{im}\,\check{Q}_{(1,\dots,1)} \subseteq \mathcal{F}^{(+)}`),
        ". This is the same conclusion as ",
        ref("max_eigenvector_in_even_sector"),
        " (4).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: 章立ての組み直しで、V^{(+)} の最大固有値に属する固有ベクトルの章のゴールの式（tr(εV^{(+)}) = … > 0 ⟹ im Q̌_{(1,…,1)} ⊆ F^{(+)}）を一つの主張として立てた。既存の主張 trace_of_epsilon_V_plus・trace_of_epsilon_V_plus_via_check_eigenvalues・epsilon_eigenvalue_on_check_Q と、max_eigenvector_in_even_sector (4) の証明の計算を並べるだけで、新しい証明は無い。",
        "2026-11-05: (2) を一ステップ一定理に揃えた。含意の鎖の 1 行目を、(1) の右辺 r の置き方と trace_of_epsilon_V_plus_via_check_eigenvalues の z > 0 の定め方を分けた 2 行にし（max_eigenvector_in_even_sector (1) と同じ）、εQ̌_{(1,…,1)} = Q̌_{(1,…,1)} を epsilon_eigenvalue_on_check_Q (1)・η の代入・scalar_multiple_by_one の 3 行の鎖に、「冪等性より y = Q̌y」を y = Q̌x からの 4 行の鎖に、εy = y を mat_mult_associative の行を入れた 4 行の鎖にした（max_eigenvector_in_even_sector (4) と同じ行）。η の ±1 を ℂ の元 ±1_ℂ と読むことを冒頭に書いた。主張は変えていない。",
      ],
    },
  },
]);
