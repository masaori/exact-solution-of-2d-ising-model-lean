import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * Part "Eigenvalue problem", chapter "ε: selection rule on the eigenvalue −1 side". Arranged in dependency order within the chapter.
 * tr(εV^{(−)}) is computed by the same spin sum over a one-dimensional open chain as trace_of_epsilon_V_plus on the (+) side.
 * Comparing it with tr(εV^{(−)}) computed from the eigenvalues determines the condition for the simultaneous eigenspace im Q̂_ϵ to lie in F^{(−)}.
 */

export default defineBlocks([
  {
    id: "heading_chapter_minus_sector_selection_rule",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`\varepsilon\text{: selection rule on the eigenvalue }-1\text{ side}` },
    labels: [],
  },
  {
    id: "minus_sector_selection_rule_claim_H1_minus_in_sigma_z_form",
    kind: "claim",
    title: {
      tex: String.raw`i H_1^{(-)} = \sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z
- \varepsilon\,\sigma_{M_{\mathrm{col}}}^z\sigma_1^z`,
    },
    labels: ["H1_minus_in_sigma_z_form"],
    lean: ["Ising2D.H1_minus_in_sigma_z_form"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`H_1^{(-)} = Y_1Z_2 + Y_2Z_3 + \cdots + Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}} + Y_{M_{\mathrm{col}}}Z_1`),
        " of ",
        ref("def_H1_minus"),
        ", the open-chain term ",
        math(String.raw`D_0`),
        " of ",
        ref("def_D0_open_chain_operator"),
        ", the periodic boundary term ",
        math(String.raw`G`),
        " of ",
        ref("def_G_boundary_operator"),
        ", and ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        ",",
      ]),
      displayMath(String.raw`i\,H_1^{(-)} = D_0 - \varepsilon G`),
      paragraph([
        "holds. The difference is that of ",
        ref("def_matrix_difference"),
        ", and ",
        math(String.raw`\varepsilon G`),
        " is the product of ",
        ref("mat_mult"),
        ".",
      ]),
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
        ". ",
        math(String.raw`\overbrace{A\boxtimes\cdots\boxtimes A}^{k}`),
        " denotes ",
        math(String.raw`A`),
        " placed ",
        math(String.raw`k`),
        " times; when ",
        math(String.raw`k = 0`),
        ", nothing is placed.",
      ]),
      paragraph([
        "Preparation 1 (Kronecker-product form of the factors of the interior edges). First let ",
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
        " (the symbols obtained by taking ",
        math(String.raw`m`),
        " in each definition to be the ",
        math(String.raw`m`),
        " here), when ",
        math(String.raw`j<m`),
        " we have",
      ]),
      displayMath(String.raw`\begin{aligned}
F_j^{(z)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{, the factor}\ F_j^{(z)}\ (j<m))\\
&= \sigma_j^{a_j^{(z)}}
&&(\because\ a_j^{(z)}\ \text{: definition}\ (j<m)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}
\qquad
\begin{aligned}
F_j^{(y)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{, the factor}\ F_j^{(y)}\ (j<m))\\
&= \sigma_j^{a_j^{(y)}}
&&(\because\ a_j^{(y)}\ \text{: definition}\ (j<m)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["and when ", math(String.raw`j=m`), ","]),
      displayMath(String.raw`\begin{aligned}
F_m^{(z)}
&= \sigma_m^z
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{, the factor}\ F_m^{(z)})\\
&= \sigma_m^{a_m^{(z)}}
&&(\because\ a_m^{(z)}\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}
\qquad
\begin{aligned}
F_m^{(y)}
&= \sigma_m^y
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{, the factor}\ F_m^{(y)})\\
&= \sigma_m^{a_m^{(y)}}
&&(\because\ a_m^{(y)}\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "We call these (k). Then (when ",
        math(String.raw`m = 1`),
        " there is no factor ",
        math(String.raw`\sigma^x`),
        ", and when ",
        math(String.raw`m = M`),
        " there is no factor ",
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
        "Since ",
        math(String.raw`m \in \{1,\dots,M\}`),
        " was arbitrary, these 2 forms (below, the forms of ",
        math(String.raw`Z_m`),
        " and ",
        math(String.raw`Y_m`),
        " in Preparation 1) hold for all ",
        math(String.raw`m \in \{1,\dots,M\}`),
        ". Below, in the rest of Preparation 1 and in Preparation 3, let ",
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
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied to the factors of the form}\ AI\ \text{simultaneously}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "Preparation 2 (Kronecker-product form of the boundary factors).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_{M}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-1}\boxtimes\sigma^y
&&(\because\ \text{the form of}\ Y_m\ \text{in Preparation 1}\ (m \to M)\text{; }M-M = 0\ \text{, so the factor}\ I\ \text{is absent})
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
&&(\because \blkref{kronecker_product_rule}\ (1)\text{; since }M \geq 2\ \text{, the factors at positions}\ 1\ \text{and}\ M\ \text{are distinct}) \\
&= (I\sigma^z)\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied to the factors of the form}\ AI\ \text{simultaneously}) \\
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
&&(\because \blkref{pauli_matrix_products}\ \text{, the case}\ \sigma^x\sigma^x = I\ \text{, applied at}\ m-1\ \text{places simultaneously}) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied to the factors of the form}\ IA\ \text{simultaneously}) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\bigl((-i)\,\sigma^z\bigr)\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{pauli_y_times_pauli_x}) \\
&= i\left((-i)\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{, the case}\ r=1\ \text{of the formula}\ (j \to m)) \\
&= \bigl(i\cdot(-i)\bigr)\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \mathbb{C}\ \text{satisfies}\ i\cdot(-i)=1_{\mathbb{C}}\text{; }\blkref{definition_of_cc}\ \text{, product}) \\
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
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied to the factors of the form}\ AI\ \text{simultaneously}) \\
&= (-i)\left(\bigl((-i)\,\sigma^y\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)
&&(\because \blkref{pauli_x_times_pauli_z}) \\
&= (-i)\left((-i)\left(\sigma^y\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{, the case}\ r=1\ \text{of the formula}\ (j \to 1)) \\
&= (-i)\left(\sigma^y\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\bigl((-i)\,\sigma^y\bigr)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{, the case}\ r=1\ \text{of the formula}\ (j \to M)\ \text{, from the right-hand side to the left-hand side}) \\
&= \bigl((-i)\,\sigma^y\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\bigl((-i)\,\sigma^y\bigr)
&&(\because \blkref{kronecker_multilinear}\ \text{, the case}\ r=1\ \text{of the formula}\ (j \to 1)\ \text{, from the right-hand side to the left-hand side}) \\
&= (\sigma^x\sigma^z)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes(\sigma^x\sigma^z)
&&(\because \blkref{pauli_x_times_pauli_z}\ \text{applied at 2 places simultaneously, from the right-hand side to the left-hand side}) \\
&= (\sigma^x\sigma^z)\boxtimes\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{M-2}\boxtimes(\sigma^x\sigma^z)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied simultaneously, from the right-hand side to the left-hand side}) \\
&= \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M}\right)
   \left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z\right)
&&(\because \blkref{kronecker_product_rule}\ (1)\ \text{, from the right-hand side to the left-hand side}) \\
&= \varepsilon\left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z\right)
&&(\because \text{the formula for}\ \varepsilon\ \text{in Preparation 2, from the right-hand side to the left-hand side}) \\
&= \varepsilon\left(\sigma_{M}^z\sigma_1^z\right)
&&(\because \text{the chain for}\ \sigma_M^z\sigma_1^z\ \text{in Preparation 2, from the right-hand side to the left-hand side}) \\
&= \varepsilon\,G
&&(\because \blkref{def_G_boundary_operator})
\end{aligned}`,
      ),
      paragraph(["We compute from the left-hand side of the claim."]),
      displayMath(
        String.raw`\begin{aligned}
i\,H_1^{(-)}
&= i\left(\left(\sum_{m=1}^{M-1}Y_mZ_{m+1}\right) + Y_{M}Z_1\right)
&&(\because \blkref{def_H1_minus}) \\
&= i\left(\sum_{m=1}^{M-1}Y_mZ_{m+1}\right) + i\,(Y_{M}Z_1)
&&(\because \blkref{scalar_multiple_distributes_over_matrix_sum}) \\
&= \sum_{m=1}^{M-1}\bigl(i\,(Y_mZ_{m+1})\bigr) + i\,(Y_{M}Z_1)
&&(\because \blkref{finite_sum_of_scalar_multiples}\ \text{from the right-hand side to the left-hand side}) \\
&= \sum_{m=1}^{M-1}\sigma_m^z\sigma_{m+1}^z + i\,(Y_{M}Z_1)
&&(\because \text{Preparation 3 applied to each term simultaneously}) \\
&= D_0 + i\,(Y_{M}Z_1)
&&(\because \blkref{def_D0_open_chain_operator}) \\
&= D_0 + \Bigl(-\Bigl(-\bigl(i\,(Y_{M}Z_1)\bigr)\Bigr)\Bigr)
&&(\because \blkref{matrix_double_negation}\ \text{from the right-hand side to the left-hand side}) \\
&= D_0 + \bigl(-(\varepsilon G)\bigr)
&&(\because \text{Preparation 4}) \\
&= D_0 - \varepsilon G
&&(\because \blkref{matrix_difference_is_sum_with_negation}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の H1_plus_in_sigma_z_form と同じ筋で、境界の項の符号が違う H_1^{(−)} について足した。準備 1〜4 は (+) の側の証明をそのまま写した（準備 4 の −(i(Y_MZ_1)) = εG は H_1 の符号に依らない）。違うのは最後の鎖だけで、境界の項が +Y_MZ_1 なので、scalar_multiple_distributes_over_matrix_sum で i を配り、i(Y_MZ_1) = −(−(i(Y_MZ_1))) = −(εG)（matrix_double_negation と準備 4）として D_0 − εG に着く。数値検証: sagemath/check/H1_minus_in_sigma_z_form/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_V1_minus_square_root_property",
    kind: "claim",
    title: { tex: String.raw`\left(V_1^{(-)}\right)^{1/2} \text{: the square-root property}` },
    labels: ["V1_minus_square_root_property"],
    lean: ["Ising2D.V1_minus_square_root_property"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}`),
        " of ",
        ref("def_V1_minus_square_root"),
        " and ",
        math(String.raw`V_1^{(-)}`),
        " of ",
        ref("def_V1_minus"),
        ",",
      ]),
      displayMath(String.raw`\left(\left(V_1^{(-)}\right)^{1/2}\right)^2=V_1^{(-)}`),
      paragraph([
        "holds. Here, for ",
        math(String.raw`A\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", we set ",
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
        " is stated in the reading in ",
        ref("def_V1_minus_square_root"),
        "), and ",
        math(String.raw`X := cH_1^{(-)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (the reading of ",
        math(String.raw`\tfrac{i}{2}K_1H_1^{(-)}`),
        " in ",
        ref("def_V1_minus_square_root"),
        "). ",
        math(String.raw`X`),
        " commutes with itself.",
      ]),
      displayMath(String.raw`XX=XX\qquad\left(\because\ \text{reflexivity of equality}\right)`),
      paragraph([
        "Adding ",
        math(String.raw`c`),
        " to itself gives ",
        math(String.raw`i\kappa`),
        " (below, associativity, commutativity, distributivity, and identity elements are the field axioms of ",
        math(String.raw`\mathbb{C}`),
        " in ",
        ref("complex_numbers_form_a_field"),
        ", and inverses are the inverses of ",
        ref("multiplicative_group_of_cc"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c+c
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa+\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa 
&&\left(\because\ c\ \text{: definition, at 2 places}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(\kappa+\kappa)
&&\left(\because\ \text{distributivity}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa 1_{\mathbb{C}}+\kappa 1_{\mathbb{C}}\bigr)
&&\left(\because\ 1_{\mathbb{C}}\ \text{is the identity element for multiplication; at 2 places}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa (1_{\mathbb{C}}+1_{\mathbb{C}})\bigr)
&&\left(\because\ \text{distributivity}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa 2_{\mathbb{C}}\bigr)
&&\left(\because\ \blkref{one_plus_one_is_two_in_cc}\ \text{(}2_{\mathbb{C}}\ \text{is, in}\ \blkref{def_V1_plus_square_root}\ \text{, the symbol}\ (2_{\mathbb{R}})_{\mathbb{C}}\text{)}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(2_{\mathbb{C}}\kappa\bigr)
&&\left(\because\ \text{commutativity of multiplication}\right)\\
&=i\bigl(2_{\mathbb{C}}^{-1}\bigl(2_{\mathbb{C}}\kappa\bigr)\bigr)
&&\left(\because\ \text{associativity of multiplication}\right)\\
&=i\bigl(\bigl(2_{\mathbb{C}}^{-1}2_{\mathbb{C}}\bigr)\kappa\bigr)
&&\left(\because\ \text{associativity of multiplication}\right)\\
&=i\bigl(1_{\mathbb{C}}\kappa\bigr)
&&\left(\because\ 2_{\mathbb{C}}^{-1}\ \text{is the inverse of}\ 2_{\mathbb{C}}\in\mathbb{C}^{\times}\ \text{; }\blkref{multiplicative_group_of_cc}\right)\\
&=i\kappa
&&\left(\because\ 1_{\mathbb{C}}\ \text{is the identity element for multiplication}\right).
\end{aligned}`,
      ),
      paragraph([
        "On the claim. Set ",
        math(String.raw`c_1 := c`),
        " and ",
        math(String.raw`c_2 := c`),
        ". We read ",
        math(String.raw`iK_1H_1^{(-)}`),
        " on the right-hand side of ",
        ref("def_V1_minus"),
        " as ",
        math(String.raw`(i\kappa)H_1^{(-)}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left(V_1^{(-)}\right)^{1/2}\right)^2
&=\left(V_1^{(-)}\right)^{1/2}\left(V_1^{(-)}\right)^{1/2}
&&\left(\because\ A^2:=AA\right)\\
&=\exp\!\left(X\right)\exp\!\left(X\right)
&&\left(\because\ \blkref{def_V1_minus_square_root}\ \text{and}\ X\ \text{: definitions, at 2 places}\right)\\
&=\exp\!\left(X+X\right)
&&\left(\because\ \blkref{theorem_exp_product}\ (n\to 2^{M_{\mathrm{col}}},\ K\to\mathbb{C},\ A,B\to X)\ \text{and the Preparation's}\ XX=XX\right)\\
&=\exp\!\left(cH_1^{(-)}+cH_1^{(-)}\right)
&&\left(\because\ X\ \text{: definition, at 2 places}\right)\\
&=\exp\!\left(\sum_{j=1}^{2}\left(c_jH_1^{(-)}\right)\right)
&&\left(\because\ c_1=c_2=c\ \text{and}\ \blkref{def_finite_sum_of_matrices}\ (r\to 1,\ X_j\to c_jH_1^{(-)})\ \text{, the cases}\ r=1\ \text{and}\ r+1=2\ \text{of the recursive definition}\right)\\
&=\exp\!\left(\left(\sum_{j=1}^{2}c_j\right)H_1^{(-)}\right)
&&\left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n\to 2^{M_{\mathrm{col}}},\ r\to 2,\ A\to H_1^{(-)})\right)\\
&=\exp\!\left((c+c)H_1^{(-)}\right)
&&\left(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m\to 1,\ z_j\to c_j)\ \text{, the cases}\ m=1\ \text{and}\ m+1=2\ \text{of the recursive definition, and}\ c_1=c_2=c\right)\\
&=\exp\!\left((i\kappa)H_1^{(-)}\right)
&&\left(\because\ \text{the Preparation's}\ c+c=i\kappa\right)\\
&=V_1^{(-)}
&&\left(\because\ \blkref{def_V1_minus}\right).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の V1_plus_square_root_property と同じ鎖を (V_1^{(−)})^{1/2} について足した。最後の行の根拠は、(+) の側の指数表示 V1_plus_exponential_representation に当たる def_V1_minus（指数表示そのものが定義）にした。2_ℂ ∈ ℂ^× の出所は def_V1_minus_square_root の読みに書いてあるのでそれを引き、2_ℂ := (2_ℝ)_ℂ の定めは def_V1_minus_square_root に無いので def_V1_plus_square_root を引いた。数値検証: sagemath/check/V1_minus_square_root_property/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_theorem_trace_of_epsilon_V_minus",
    kind: "theorem",
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} - \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}`,
    },
    labels: ["trace_of_epsilon_V_minus"],
    lean: ["Ising2D.trace_of_epsilon_V_minus", "Ising2D.trace_epsilon_VMinusOfTransfer_eq_spin_sums", "Ising2D.spin_sums_difference_eq_closed_form", "Ising2D.trace_epsilon_VMinusOfTransfer", "Ising2D.epsilon_mul_V1minus_eq", "Ising2D.V1minus_eq_exp_openChainD0_mul_exp", "Ising2D.exp_neg_epsilon_mul_boundaryG", "Ising2D.smul_neg_epsilon_mul_boundaryG_pow_of_even", "Ising2D.smul_neg_epsilon_mul_boundaryG_pow_of_odd", "Ising2D.epsilon_mul_neg_epsilon_mul_boundaryG", "Ising2D.I_mul_smul_H1minus", "Ising2D.commute_openChainD0_neg_epsilon_mul_boundaryG", "Ising2D.openChainD0_mul_smul_neg_epsilon_mul_boundaryG", "Ising2D.smul_neg_epsilon_mul_boundaryG_mul_smul_openChainD0", "Ising2D.neg_epsilon_mul_boundaryG_mul_self", "Ising2D.pow_two_mul_of_mul_self_eq_one", "Ising2D.pow_two_mul_add_one_of_mul_self_eq_one", "Ising2D.epsilon_mul_smul_H1minus", "Ising2D.epsilon_mul_V1minus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`V^{(-)} = \left(V_1^{(-)}\right)^{1/2}V_2\left(V_1^{(-)}\right)^{1/2}`),
        " of ",
        ref("def_V_minus"),
        ",",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\varepsilon\,V^{(-)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}}
- \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}`,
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
        ") of the right-hand side. The difference on the right-hand side is that of ",
        ref("def_real_difference"),
        ", ",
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
        "**Neither the Fourier transform of ",
        math(String.raw`Y_m, Z_m`),
        " nor wave numbers appear in this computation.** We only view the transfer matrix in the configuration basis (",
        ref("def_config_basis_iso"),
        ") and carry out the spin sums of the one-dimensional open chain (",
        ref("open_chain_partition_sum"),
        ", ",
        ref("open_chain_endpoint_product_sum"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        ref("def_power_of_integer"),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        " we have ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". When we apply the definition and properties of the trace below to matrices of size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        ", this fulfills the premise that the matrix size is at least 1.",
      ]),
      paragraph([
        "Preparation. We set up notation. Let ",
        math(String.raw`\kappa := (K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "), ",
        math(String.raw`B := \left(V_1^{(-)}\right)^{1/2}`),
        " (",
        ref("def_V1_minus_square_root"),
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
        ". Set ",
        math(String.raw`\Xi := -(\varepsilon G) \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (",
        ref("def_matrix_negation"),
        "). For ",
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
        math(String.raw`iK_1H_1^{(-)}`),
        " on the right-hand side of ",
        ref("def_V1_minus"),
        " as ",
        math(String.raw`(i\kappa)H_1^{(-)}`),
        ".",
      ]),
      paragraph(["(P1) Decomposition of the argument of exp."]),
      displayMath(
        String.raw`\begin{aligned}
(i\kappa)H_1^{(-)}
&= (\kappa i)H_1^{(-)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication}) \\
&= \kappa\bigl(iH_1^{(-)}\bigr)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \kappa\bigl(D_0 - \varepsilon G\bigr)
&&(\because \blkref{H1_minus_in_sigma_z_form}) \\
&= \kappa D_0 - \kappa(\varepsilon G)
&&(\because \blkref{scalar_multiple_distributes_over_matrix_difference}) \\
&= \kappa D_0 + \bigl(-\bigl(\kappa(\varepsilon G)\bigr)\bigr)
&&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \kappa D_0 + \kappa\bigl(-(\varepsilon G)\bigr)
&&(\because \blkref{scalar_multiple_of_negated_matrix}\ \text{with}\ a = \kappa,\ A = \varepsilon G \text{, from the right-hand side to the left-hand side}) \\
&= \kappa D_0 + \kappa \Xi
&&(\because \text{the definition of}\ \Xi \text{ in the Preparation})
\end{aligned}`,
      ),
      paragraph(["(P2) Two commutations."]),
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
&&(\because \blkref{mat_mult_associative}) \\[4pt]
D_0\Xi
&= D_0\bigl(-(\varepsilon G)\bigr)
&&(\because \text{the definition of}\ \Xi \text{ in the Preparation}) \\
&= -\bigl(D_0(\varepsilon G)\bigr)
&&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= -\bigl((\varepsilon G)D_0\bigr)
&&(\because \text{the preceding}\ D_0(\varepsilon G) = (\varepsilon G)D_0) \\
&= \bigl(-(\varepsilon G)\bigr)D_0
&&(\because \blkref{negation_factors_out_of_left_factor}) \\
&= \Xi D_0
&&(\because \text{the definition of}\ \Xi \text{ in the Preparation})
\end{aligned}`,
      ),
      paragraph([
        "Applying ",
        ref("commuting_with_scalar_multiple"),
        " to this with ",
        math(String.raw`(G, X, c) = (D_0, \Xi, \kappa)`),
        " gives ",
        math(String.raw`D_0(\kappa \Xi) = (\kappa \Xi)D_0`),
        ", and applying it further with ",
        math(String.raw`(G, X, c) = (\kappa \Xi, D_0, \kappa)`),
        " gives ",
        math(String.raw`(\kappa \Xi)(\kappa D_0) = (\kappa D_0)(\kappa \Xi)`),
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
        math(String.raw`\Xi`),
        ". First, ",
        math(String.raw`\Xi\Xi = I`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Xi\Xi
&= \bigl(-(\varepsilon G)\bigr)\bigl(-(\varepsilon G)\bigr)
&&(\because \text{the definition of}\ \Xi \text{ in the Preparation}) \\
&= -\Bigl((\varepsilon G)\bigl(-(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{negation_factors_out_of_left_factor}) \\
&= -\Bigl(-\bigl((\varepsilon G)(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= (\varepsilon G)(\varepsilon G)
&&(\because \blkref{matrix_double_negation}) \\
&= (\varepsilon G)^2
&&(\because \blkref{epsilon_G_is_involution}\ \text{:}\ X^2 := XX) \\
&= I
&&(\because \blkref{epsilon_G_is_involution})
\end{aligned}`,
      ),
      paragraph([
        "For the powers ",
        math(String.raw`A^0 := I`),
        " and ",
        math(String.raw`A^{n+1} := A^nA`),
        " of ",
        ref("def_exp"),
        ", we show ",
        math(String.raw`\Xi^{2j} = I`),
        " and ",
        math(String.raw`\Xi^{2j+1} = \Xi`),
        " by induction on ",
        math(String.raw`j \in \mathbb{Z}_{\geq 0}`),
        ". For ",
        math(String.raw`j = 0`),
        " we have ",
        math(String.raw`\Xi^{0} = I`),
        " (definition of powers), and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Xi^{2j+1}
&= \Xi^{2j}\Xi
&&(\because \text{definition of powers}) \\
&= I\Xi
&&(\because \text{induction hypothesis}\ \Xi^{2j} = I) \\
&= \Xi
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\[4pt]
\Xi^{2j+2}
&= \Xi^{2j+1}\Xi
&&(\because \text{definition of powers}) \\
&= \Xi\Xi
&&(\because \text{the preceding}\ \Xi^{2j+1} = \Xi) \\
&= I
&&(\because \text{the chain for}\ \Xi\Xi = I \text{ above})
\end{aligned}`,
      ),
      paragraph([
        "(P4) Powers of a scalar multiple. We show ",
        math(String.raw`(\kappa \Xi)^{n} = \kappa^{n}\Xi^{n}`),
        " (",
        math(String.raw`\kappa^n`),
        " is that of ",
        ref("def_power_of_complex_number"),
        ") by induction on ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ". For ",
        math(String.raw`n = 0`),
        " both sides are ",
        math(String.raw`I`),
        " (",
        math(String.raw`\kappa^0 = 1_{\mathbb{C}}`),
        ", ",
        ref("scalar_multiple_by_one"),
        "). The induction step is",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\kappa \Xi)^{n+1}
&= (\kappa \Xi)^{n}(\kappa \Xi)
&&(\because \text{definition of powers}) \\
&= \bigl(\kappa^{n}\Xi^{n}\bigr)(\kappa \Xi)
&&(\because \text{induction hypothesis}) \\
&= \kappa^{n}\bigl(\Xi^{n}(\kappa \Xi)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \kappa^{n}\bigl(\kappa(\Xi^{n}\Xi)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\kappa^{n}\kappa)(\Xi^{n}\Xi)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \kappa^{n+1}\Xi^{n+1}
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
&&(\because \blkref{def_end_iso}\ \text{:}\ f_I \text{ and } \blkref{def_kronecker}\ \text{: the formula (1) for the entries}) \\
&= \delta_{s=s'}
&&(\because \text{the case distinction below})
\end{aligned}`,
      ),
      paragraph([
        "Case distinction in the last line: if ",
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
        "), there is an ",
        math(String.raw`m`),
        " with ",
        math(String.raw`\iota(s)_m \neq \iota(s')_m`),
        ", and that factor is ",
        math(String.raw`0_{\mathbb{C}}`),
        ". The product is ",
        math(String.raw`0_{\mathbb{C}}`),
        " by ",
        ref("finite_product_with_zero_factor_is_zero"),
        ".",
      ]),
      paragraph([
        "Reading off a column: for ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", by ",
        ref("row_configuration_numbering_bijective"),
        " an index ",
        math(String.raw`l \neq \mathrm{ord}(s)`),
        " can be written as ",
        math(String.raw`l = \mathrm{ord}(t)`),
        " with ",
        math(String.raw`t \neq s`),
        ", so the formula above gives ",
        math(String.raw`(f_{\iota(s)})_l = 0_{\mathbb{C}}`),
        ", and by ",
        ref("complex_times_zero_is_zero"),
        " we have ",
        math(String.raw`X_{\mathrm{ord}(s'),l}(f_{\iota(s)})_l = 0_{\mathbb{C}}`),
        ". Therefore",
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
        "(P6) Commutativity of ",
        math(String.raw`\varepsilon`),
        " and ",
        math(String.raw`V_1^{(-)}`),
        ". Applying ",
        ref("commuting_with_scalar_multiple"),
        " with ",
        math(String.raw`(G, X, c) = (\varepsilon, H_1^{(-)}, i\kappa)`),
        " to ",
        math(String.raw`\varepsilon H_1^{(-)} = H_1^{(-)}\varepsilon`),
        " of ",
        ref("epsilon_commutes_with_H1_minus"),
        " gives ",
        math(String.raw`\varepsilon\bigl((i\kappa)H_1^{(-)}\bigr) = \bigl((i\kappa)H_1^{(-)}\bigr)\varepsilon`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon V_1^{(-)}
&= \varepsilon\exp\!\left((i\kappa)H_1^{(-)}\right)
&&(\because \blkref{def_V1_minus}) \\
&= \exp\!\left((i\kappa)H_1^{(-)}\right)\varepsilon
&&(\because \blkref{commuting_matrix_commutes_with_exp}\ \text{with}\ A = \varepsilon,\ B = (i\kappa)H_1^{(-)} \text{}) \\
&= V_1^{(-)}\varepsilon
&&(\because \blkref{def_V1_minus})
\end{aligned}`,
      ),
      paragraph([
        "Step 1 (moving ",
        math(String.raw`\varepsilon`),
        " in front of ",
        math(String.raw`V_1^{(-)}V_2`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \mathrm{tr}\!\left(\varepsilon\,B\,V_2\,B\right)
&&(\because \blkref{def_V_minus}) \\
&= \mathrm{tr}\!\left(B\,\varepsilon\,V_2\,B\right)
&&(\because \blkref{epsilon_commutes_with_V1_minus_square_root}\ \text{:}\ \varepsilon B = B\varepsilon) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_2\,B\,B\right)
&&(\because \blkref{trace_basic_properties}\ \text{(2) with}\ A = B,\ B' = \varepsilon V_2B \text{}) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_2\,V_1^{(-)}\right)
&&\left(\because \blkref{V1_minus_square_root_property}\ \text{:}\ BB = V_1^{(-)}\right) \\
&= \mathrm{tr}\!\left(V_1^{(-)}\,\varepsilon\,V_2\right)
&&(\because \blkref{trace_basic_properties}\ \text{(2) with}\ A = \varepsilon V_2,\ B' = V_1^{(-)} \text{}) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_1^{(-)}\,V_2\right)
&&(\because \text{(P6):}\ V_1^{(-)}\varepsilon=\varepsilon V_1^{(-)})
\end{aligned}`,
      ),
      paragraph([
        "(Parentheses in products are omitted by ",
        ref("mat_mult_associative"),
        ".)",
      ]),
      paragraph([
        "Step 2 (writing ",
        math(String.raw`\varepsilon V_1^{(-)}`),
        " in terms of a diagonal matrix and ",
        math(String.raw`\varepsilon`),
        " and ",
        math(String.raw`G`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V_1^{(-)}
&= \exp\!\left((i\kappa)H_1^{(-)}\right)
&&(\because \blkref{def_V1_minus}) \\
&= \exp\!\left(\kappa D_0 + \kappa \Xi\right)
&&(\because \text{(P1)}) \\
&= \exp\!\left(\kappa D_0\right)\exp\!\left(\kappa \Xi\right)
&&(\because \blkref{theorem_exp_product}\ \text{with}\ A = \kappa D_0,\ B = \kappa \Xi \text{; the commutativity is (P2)})
\end{aligned}`,
      ),
      paragraph([
        "By (P4) and (P3), ",
        math(String.raw`T_n := (\kappa \Xi)^{n}`),
        " (",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        ") equals ",
        math(String.raw`\kappa^{n}I`),
        " when ",
        math(String.raw`n`),
        " is even and ",
        math(String.raw`\kappa^{n}\Xi = (1_{\mathbb{C}}\kappa^{n})\Xi`),
        " (multiplicative identity of ",
        ref("complex_numbers_form_a_field"),
        ") when it is odd. Hence the assumptions of ",
        ref("exponential_series_of_even_odd_power_terms"),
        " are satisfied with ",
        math(String.raw`d = 2^{M_{\mathrm{col}}}`),
        ", ",
        math(String.raw`x = K_1`),
        ", ",
        math(String.raw`A = I`),
        ", ",
        math(String.raw`B = \Xi`),
        ", ",
        math(String.raw`c = 1_{\mathbb{C}}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp\!\left(\kappa \Xi\right)
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}(\kappa \Xi)^{n}
&&(\because \blkref{def_exp}\ \text{(1)}) \\
&= (\cosh K_1)_{\mathbb{C}}\,I + \bigl(1_{\mathbb{C}}(\sinh K_1)_{\mathbb{C}}\bigr)\Xi
&&(\because \blkref{exponential_series_of_even_odd_power_terms}) \\
&= (\cosh K_1)_{\mathbb{C}}\,I + (\sinh K_1)_{\mathbb{C}}\,\Xi
&&(\because \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity})
\end{aligned}`,
      ),
      paragraph([
        "holds. Moreover, ",
        math(String.raw`\varepsilon \Xi = -G`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon \Xi
&= \varepsilon\bigl(-(\varepsilon G)\bigr)
&&(\because \text{the definition of}\ \Xi \text{ in the Preparation}) \\
&= -\bigl(\varepsilon(\varepsilon G)\bigr)
&&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= -\bigl((\varepsilon\varepsilon)G\bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= -(IG)
&&(\because \blkref{epsilon_square_and_eigenvalues}\ \text{:}\ \varepsilon^2 = I) \\
&= -G
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon V_1^{(-)}
&= \varepsilon\Bigl(\exp(\kappa D_0)\exp(\kappa \Xi)\Bigr)
&&(\because \text{the first chain of this Step}) \\
&= \bigl(\varepsilon\exp(\kappa D_0)\bigr)\exp(\kappa \Xi)
&&(\because \blkref{mat_mult_associative}) \\
&= \bigl(\exp(\kappa D_0)\varepsilon\bigr)\exp(\kappa \Xi)
&&(\because \blkref{commuting_matrix_commutes_with_exp}\ \text{with}\ A = \varepsilon,\ B = \kappa D_0 \text{; the commutativity is (P2)}) \\
&= \exp(\kappa D_0)\bigl(\varepsilon\exp(\kappa \Xi)\bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \exp(\kappa D_0)\Bigl(\varepsilon\bigl((\cosh K_1)_{\mathbb{C}}I + (\sinh K_1)_{\mathbb{C}}\,\Xi\bigr)\Bigr)
&&(\because \text{the preceding chain for}\ \exp(\kappa \Xi) \text{}) \\
&= \exp(\kappa D_0)\Bigl(\varepsilon\bigl((\cosh K_1)_{\mathbb{C}}I\bigr) + \varepsilon\bigl((\sinh K_1)_{\mathbb{C}}\,\Xi\bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon I) + (\sinh K_1)_{\mathbb{C}}(\varepsilon \Xi)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}(\varepsilon \Xi)\Bigr)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}(-G)\Bigr)
&&(\because \text{the chain for}\ \varepsilon \Xi = -G \text{ above}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-\bigl((\sinh K_1)_{\mathbb{C}}\,G\bigr)\bigr)\Bigr)
&&(\because \blkref{scalar_multiple_of_negated_matrix}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (-1_{\mathbb{C}})\bigl((\sinh K_1)_{\mathbb{C}}\,G\bigr)\Bigr)
&&(\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl((-1_{\mathbb{C}})(\sinh K_1)_{\mathbb{C}}\bigr)G\Bigr)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)G\Bigr)
&&(\because \blkref{multiply_by_minus_one}\ \text{from the right-hand side to the left-hand side})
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
        " are",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(D_0)_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&= \bigl(D_0f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(P5), reading off a column}) \\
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
        "). Since by ",
        ref("row_configuration_numbering_bijective"),
        " every index has the form ",
        math(String.raw`\mathrm{ord}(s)`),
        ", both ",
        math(String.raw`D_0`),
        " and ",
        math(String.raw`G`),
        " are diagonal matrices (",
        ref("def_diagonal_matrix"),
        "), and ",
        math(String.raw`\kappa D_0`),
        " is also a diagonal matrix (",
        ref("def_matrix_scalar_multiple"),
        ", ",
        ref("complex_times_zero_is_zero"),
        "), whose diagonal entries are",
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
        " is a diagonal matrix, and",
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
        ") swaps every component, under ",
        math(String.raw`\iota`),
        " of ",
        ref("def_config_basis_iso"),
        " (",
        math(String.raw`+1\mapsto1`),
        ", ",
        math(String.raw`-1\mapsto2`),
        ") we have ",
        math(String.raw`\varepsilon f_{\iota(s)} = f_{\iota(-s)}`),
        ". From this and (P5),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&= \bigl(\varepsilon f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(P5), reading off a column}) \\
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
        ", by the diagonality in (a) and since ",
        math(String.raw`\varepsilon_{\mathrm{ord}(s),k}`),
        " in (b) is ",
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
&&(\because \blkref{mat_mult}\ \text{and the diagonality in (a) of}\ \exp(\kappa D_0) \text{, } \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(\varepsilon_{\mathrm{ord}(s),\mathrm{ord}(-s)}(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}\bigr)
&&(\because \blkref{mat_mult}\ \text{and (b), } \blkref{finite_sum_with_single_nonzero_term}) \\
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
&&(\because \blkref{mat_mult}\ \text{and the diagonality in (a) of}\ \exp(\kappa D_0) \text{, } \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(G_{\mathrm{ord}(s),\mathrm{ord}(s)}(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}\bigr)
&&(\because \blkref{mat_mult}\ \text{and the diagonality in (a) of}\ G \text{, } \blkref{finite_sum_with_single_nonzero_term}) \\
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
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \mathrm{tr}\!\left(\varepsilon V_1^{(-)}V_2\right)
&&(\because \text{Step 1}) \\
&= \mathrm{tr}\!\Bigl(\Bigl(\exp(\kappa D_0)\bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)G\bigr)\Bigr)V_2\Bigr)
&&(\because \text{Step 2}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\Bigl(\bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)G\bigr)V_2\Bigr)\Bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\Bigl(\bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon\bigr)V_2 + \Bigl(\bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)G\Bigr)V_2\Bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon V_2) + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)(GV_2)\Bigr)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \mathrm{tr}\!\Bigl(\exp(\kappa D_0)\bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon V_2)\bigr) + \exp(\kappa D_0)\Bigl(\bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)(GV_2)\Bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \mathrm{tr}\!\Bigl((\cosh K_1)_{\mathbb{C}}\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr) + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)\bigl(\exp(\kappa D_0)(GV_2)\bigr)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\cosh K_1)_{\mathbb{C}}\,\mathrm{tr}\!\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr) + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)\,\mathrm{tr}\!\bigl(\exp(\kappa D_0)(GV_2)\bigr)
&&(\because \blkref{trace_basic_properties}\ \text{(1)}) \\
&= (\cosh K_1)_{\mathbb{C}}\bigl(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}\bigr)_{\mathbb{C}} + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)\bigl(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}\bigr)_{\mathbb{C}}
&&(\because \text{the preceding two chains}) \\
&= (\cosh K_1)_{\mathbb{C}}\bigl(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}\bigr)_{\mathbb{C}} + \Bigl(-\Bigl((\sinh K_1)_{\mathbb{C}}\bigl(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}\bigr)_{\mathbb{C}}\Bigr)\Bigr)
&&(\because \blkref{negation_times_complex_is_negation_of_product_in_cc}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh})\bigr)_{\mathbb{C}} + \Bigl(-\bigl(\sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}\Bigr)
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh})\bigr)_{\mathbb{C}} - \bigl(\sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}
&&(\because \blkref{def_complex_difference}\ \text{from the right-hand side to the left-hand side}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}) - \sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_difference})
\end{aligned}`,
      ),
      paragraph([
        "and the real number inside the parentheses is computed, using ",
        math(String.raw`x^{n} := \prod_{j=1}^{n}x`),
        " (",
        ref("def_finite_product_of_real_numbers"),
        "; ",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        ") and ",
        math(String.raw`\sum_{j=1}^{M_{\mathrm{col}}}(\mp K_2) = \mp K_2M_{\mathrm{col}}`),
        ", as",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}) - \sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}) \\
&= \cosh K_1\,\Bigl(\exp(-K_2M_{\mathrm{col}})\cdot 2\left(2\cosh K_1\right)^{M_{\mathrm{col}}-1}\Bigr)
 - \sinh K_1\,\Bigl(\exp(K_2M_{\mathrm{col}})\cdot 2\left(2\sinh K_1\right)^{M_{\mathrm{col}}-1}\Bigr)
&&(\because \blkref{open_chain_partition_sum}\ \text{and}\ \blkref{open_chain_endpoint_product_sum}\ \text{with}\ K = K_1 \text{}) \\
&= \exp(-K_2M_{\mathrm{col}})\Bigl(\left(2\cosh K_1\right)^{M_{\mathrm{col}}-1}\left(2\cosh K_1\right)\Bigr)
 - \exp(K_2M_{\mathrm{col}})\Bigl(\left(2\sinh K_1\right)^{M_{\mathrm{col}}-1}\left(2\sinh K_1\right)\Bigr)
&&(\because \mathbb{R}\ \text{: commutativity and associativity of multiplication}) \\
&= \exp(-K_2M_{\mathrm{col}})\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 - \exp(K_2M_{\mathrm{col}})\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \blkref{def_finite_product_of_real_numbers}\ \text{: recursive definition}) \\
&= \exp\Bigl(\sum_{j=1}^{M_{\mathrm{col}}}(-K_2)\Bigr)\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 - \exp\Bigl(\sum_{j=1}^{M_{\mathrm{col}}}K_2\Bigr)\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \mathbb{R}\ \text{: finite sum; summing the same real number}\ \mp K_2 \text{, repeated}\ M_{\mathrm{col}} \text{ times, gives}\ \mp K_2M_{\mathrm{col}}) \\
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(-K_2)\Bigr)\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 - \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(K_2)\Bigr)\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \blkref{real_exp_of_finite_sum}) \\
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(-K_2)\Bigr)\Bigl(\prod_{j=1}^{M_{\mathrm{col}}}2\cosh K_1\Bigr)
 - \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(K_2)\Bigr)\Bigl(\prod_{j=1}^{M_{\mathrm{col}}}2\sinh K_1\Bigr)
&&(\because \text{definition of powers}\ x^{n} := \textstyle\prod_{j=1}^{n}x) \\
&= \prod_{j=1}^{M_{\mathrm{col}}}\bigl(\exp(-K_2)\cdot 2\cosh K_1\bigr)
 - \prod_{j=1}^{M_{\mathrm{col}}}\bigl(\exp(K_2)\cdot 2\sinh K_1\bigr)
&&(\because \blkref{finite_product_of_real_products}) \\
&= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} - \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \mathbb{R}\ \text{: commutativity and associativity of multiplication, and the definition of powers})
\end{aligned}`,
      ),
      paragraph([
        "Hence the equality of the claim holds.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の trace_of_epsilon_V_plus と同じ 1 次元開鎖のスピン和で、(−) の側の tr(εV^{(−)}) を足した。違う段は、iH_1^{(−)} = D_0 − εG（H1_minus_in_sigma_z_form）から exp の中身を κD_0 + κΞ（Ξ := −(εG)、Ξ^2 = I）に分けたことと、εΞ = −G から sinh の項の符号が反転して右辺が差になることだけである。ε と V_1^{(−)} の可換性は証明の準備 (P6) で epsilon_commutes_with_H1_minus から導いた。(+) の側の正値の段（Step 6）は、右辺が差なので落とした（正値は主張しない）。",
        "数値検証: sagemath/check/trace_of_epsilon_V_minus/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_remark_selection_rule_overview",
    kind: "remark",
    title: { tex: String.raw`\hat{Q}_\epsilon \text{: outline of determining which sector its image lies in}` },
    labels: [],
    statement: [
      paragraph([
        "By ",
        ref("eigenvalues_of_V_minus"),
        ", the eigenvalues ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " of ",
        math(String.raw`V^{(-)}`),
        " and the joint eigenspaces ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " are all available. On the (−) side of the transfer matrix we use only the eigenvectors that lie in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " of ",
        ref("def_odd_eigenvectors_of_epsilon"),
        ", so we determine for which ",
        math(String.raw`\epsilon`),
        " the space ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " lies in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        ". The procedure is the same as on the (+) side (",
        ref("epsilon_eigenvalue_on_check_Q"),
        ", ",
        ref("trace_of_epsilon_V_plus_via_check_eigenvalues"),
        ", ",
        ref("max_eigenvector_in_even_sector"),
        "): we show that ",
        math(String.raw`\varepsilon`),
        " acts on ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " by a sign ",
        math(String.raw`\hat\eta_\epsilon`),
        ", and we determine the overall sign ",
        math(String.raw`\hat\eta_{(1,\dots,1)}`),
        " by comparing the value of ",
        math(String.raw`\mathrm{tr}(\varepsilon V^{(-)})`),
        " computed from the eigenvalues with the value computed directly from the configuration basis in ",
        ref("trace_of_epsilon_V_minus"),
        ".",
      ]),
      paragraph([
        "The difference from the (+) side is that ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        " (",
        ref("def_hat_epsilon"),
        ") of the zero mode ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " can be positive, negative, or zero. The trace on the eigenvalue side has the factor ",
        math(String.raw`2\sinh(e(0)/2)`),
        ", and the directly computed side has the same factor. If ",
        math(String.raw`e(0) \neq 0`),
        ", dividing by this factor determines ",
        math(String.raw`\hat\eta_{(1,\dots,1)} = +1`),
        " (",
        ref("selection_rule_of_V_minus_off_critical_point"),
        "). At the critical point ",
        math(String.raw`e(0) = 0`),
        " both sides are ",
        math(String.raw`0`),
        " and the trace does not determine the sign, but two ",
        math(String.raw`\epsilon`),
        " that differ only in the zero-mode component have the same eigenvalue, and exactly one of them lies in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " (",
        ref("selection_rule_of_V_minus_at_critical_point"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (−) の側で同時固有空間 im Q̂_ϵ が F^{(−)} に入る条件を決める一連のブロックの道筋として置いた。数値検証は個々のブロックに付ける。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_epsilon_anticommutes_with_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ and } \hat{Z}, \hat{Y}, \hat\psi \text{ anticommute}` },
    labels: ["epsilon_anticommutes_with_hat_Z_Y"],
    lean: ["Ising2D.epsilon_anticommutes_with_hat_Z_Y", "Ising2D.epsilon_anticomm_hat_phase_sum", "Ising2D.epsilon_anticomm_integerHatZ_succ", "Ising2D.epsilon_anticomm_integerHatY_succ", "Ising2D.epsilon_anticomm_integerHatZ", "Ising2D.epsilon_anticomm_integerHatY", "Ising2D.epsilon_anticomm_hat_two_term", "Ising2D.epsilon_anticomm_hatPsiDag", "Ising2D.epsilon_anticomm_hatPsi", "Ising2D.HatFermiSetup.epsilon_anticomm_cre", "Ising2D.HatFermiSetup.epsilon_anticomm_ann", "Ising2D.HatFermiSetup.commute_epsilon_nOp", "Ising2D.HatFermiSetup.epsilon_mul_one_eq_one_mul_epsilon", "Ising2D.HatFermiSetup.commute_epsilon_coefFactor", "Ising2D.HatFermiSetup.commute_epsilon_Qproj_succ", "Ising2D.HatFermiSetup.commute_epsilon_Qproj"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " (",
        ref("def_hat_index_set"),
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
          math(String.raw`\text{(2)}\quad \varepsilon\,\hat{Z}_\mu = -\hat{Z}_\mu\,\varepsilon,
\qquad \varepsilon\,\hat{Y}_\mu = -\hat{Y}_\mu\,\varepsilon`),
        ],
        [
          math(String.raw`\text{(3)}\quad \varepsilon\,\hat\psi_\mu^\dagger = -\hat\psi_\mu^\dagger\,\varepsilon,
\qquad \varepsilon\,\hat\psi_\mu = -\hat\psi_\mu\,\varepsilon`),
        ],
        [
          math(String.raw`\text{(4)}\quad \varepsilon\,\hat{n}_\mu = \hat{n}_\mu\,\varepsilon,
\qquad \varepsilon\,\hat{Q}_\epsilon = \hat{Q}_\epsilon\,\varepsilon
\qquad \left(\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}\right)`),
        ],
      ]),
      paragraph([
        "(",
        math(String.raw`\hat{n}_\mu`),
        " is that of ",
        ref("def_hat_number_operator"),
        ", and ",
        math(String.raw`\hat{Q}_\epsilon`),
        " is that of ",
        ref("hat_joint_eigenspace_decomposition"),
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
        "; expressions such as ",
        math(String.raw`-Z_j\,\varepsilon`),
        " on the right-hand sides of Claims (1)(2)(3) mean ",
        math(String.raw`-\bigl(Z_j\,\varepsilon\bigr)`),
        ").",
      ]),
      paragraph([
        "(2) Let ",
        math(String.raw`(\hat{W}_\mu, W)`),
        " be either ",
        math(String.raw`(\hat{Z}_\mu, Z)`),
        " or ",
        math(String.raw`(\hat{Y}_\mu, Y)`),
        ", and call ",
        ref("def_integer_momentum_hatZ"),
        " in the case of ",
        math(String.raw`\hat{Z}_\mu`),
        " and ",
        ref("def_integer_momentum_hatY"),
        " in the case of ",
        math(String.raw`\hat{Y}_\mu`),
        " “the definition of ",
        math(String.raw`\hat{W}_\mu`),
        "”. For ",
        math(String.raw`j \in \{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        " write ",
        math(String.raw`c_j := \exp(-i(j_{\mathbb R}\theta_\mu)_{\mathbb C}) \in \mathbb{C}`),
        " (",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}`),
        ", ",
        math(String.raw`j_{\mathbb Z}`),
        ", and ",
        math(String.raw`j_{\mathbb R}`),
        " are the symbols of the definition of ",
        math(String.raw`\hat{W}_\mu`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\hat{W}_\mu
&= \varepsilon\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\bigl(c_j W_{j_{\mathbb Z}}\bigr)
&&\bigl(\because\ \hat{W}_\mu\text{: definition}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(\varepsilon\bigl(c_j W_{j_{\mathbb Z}}\bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (C \to \varepsilon)\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(c_j\bigl(\varepsilon\,W_{j_{\mathbb Z}}\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(c_j\Bigl(-\bigl(W_{j_{\mathbb Z}}\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \text{(1) with }j \to j_{\mathbb Z}\text{, applied to each term simultaneously}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(-\Bigl(c_j\bigl(W_{j_{\mathbb Z}}\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_of_negated_matrix}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(-\Bigl(\bigl(c_j W_{j_{\mathbb Z}}\bigr)\varepsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{applied to each term simultaneously}\bigr)\\
&= -\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(\bigl(c_j W_{j_{\mathbb Z}}\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_negated_matrices}\bigr)\\
&= -\Biggl(\biggl(\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\bigl(c_j W_{j_{\mathbb Z}}\bigr)\biggr)\varepsilon\Biggr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (C \to \varepsilon)\bigr)\\
&= -\bigl(\hat{W}_\mu\,\varepsilon\bigr)
&&\bigl(\because\ \hat{W}_\mu\text{: definition}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(3) Writing the entries of ",
        math(String.raw`\hat{P}_\mu \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_hat_P"),
        " as ",
        math(String.raw`(\hat{P}_\mu)_{kl} \in \mathbb{C}`),
        ", expanding the product of the row vector and the ",
        math(String.raw`2\times 2`),
        " matrix in ",
        ref("def_hat_fermi"),
        " gives ",
        math(String.raw`\hat\psi_\mu^\dagger = (\hat{P}_\mu)_{11}\hat{Z}_\mu + (\hat{P}_\mu)_{21}\hat{Y}_\mu`),
        " and ",
        math(String.raw`\hat\psi_\mu = (\hat{P}_\mu)_{12}\hat{Z}_\mu + (\hat{P}_\mu)_{22}\hat{Y}_\mu`),
        ". Let ",
        math(String.raw`(\Psi, p, q)`),
        " be either of the two triples ",
        math(String.raw`\bigl(\hat\psi_\mu^\dagger,\ (\hat{P}_\mu)_{11},\ (\hat{P}_\mu)_{21}\bigr)`),
        " and ",
        math(String.raw`\bigl(\hat\psi_\mu,\ (\hat{P}_\mu)_{12},\ (\hat{P}_\mu)_{22}\bigr)`),
        " (",
        math(String.raw`p, q \in \mathbb{C}`),
        ", ",
        math(String.raw`\Psi = p\hat{Z}_\mu + q\hat{Y}_\mu`),
        "; the zero mode ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " has the same form, and we do not split into cases).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\Psi
&= \varepsilon\bigl(p\hat{Z}_\mu + q\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)\\
&= \varepsilon\bigl(p\hat{Z}_\mu\bigr) + \varepsilon\bigl(q\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\bigr)\\
&= p\bigl(\varepsilon\,\hat{Z}_\mu\bigr) + q\bigl(\varepsilon\,\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{applied to 2 terms simultaneously}\bigr)\\
&= p\Bigl(-\bigl(\hat{Z}_\mu\,\varepsilon\bigr)\Bigr) + q\Bigl(-\bigl(\hat{Y}_\mu\,\varepsilon\bigr)\Bigr)
&&\bigl(\because\ \text{(2) applied to 2 terms simultaneously}\bigr)\\
&= \Bigl(-\Bigl(p\bigl(\hat{Z}_\mu\,\varepsilon\bigr)\Bigr)\Bigr) + \Bigl(-\Bigl(q\bigl(\hat{Y}_\mu\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_of_negated_matrix}\ \text{applied to 2 terms simultaneously}\bigr)\\
&= \Bigl(-\Bigl(\bigl(p\hat{Z}_\mu\bigr)\varepsilon\Bigr)\Bigr) + \Bigl(-\Bigl(\bigl(q\hat{Y}_\mu\bigr)\varepsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{applied to 2 terms simultaneously}\bigr)\\
&= -\Bigl(\bigl(p\hat{Z}_\mu\bigr)\varepsilon + \bigl(q\hat{Y}_\mu\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{negation_distributes_over_matrix_sum}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= -\Bigl(\bigl(p\hat{Z}_\mu + q\hat{Y}_\mu\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= -\bigl(\Psi\,\varepsilon\bigr)
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(4) Since ",
        math(String.raw`\bar\mu \in \hat{\mathcal{M}}`),
        " by the closedness under the conjugate index in ",
        ref("def_hat_index_set"),
        ", (3) gives ",
        math(String.raw`\varepsilon\,\hat\psi_\mu^\dagger = -\bigl(\hat\psi_\mu^\dagger\,\varepsilon\bigr)`),
        " and ",
        math(String.raw`\varepsilon\,\hat\psi_{\bar\mu} = -\bigl(\hat\psi_{\bar\mu}\,\varepsilon\bigr)`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\hat{n}_\mu
&= \varepsilon\bigl(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}\bigr)
&&\bigl(\because\ \blkref{def_hat_number_operator}\bigr)\\
&= \bigl(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}\bigr)\varepsilon
&&\bigl(\because\ \blkref{product_of_anticommuting_matrices_commutes}\ (G \to \varepsilon,\ X \to \hat\psi_\mu^\dagger,\ Y \to \hat\psi_{\bar\mu})\text{; the assumptions are the 2 equalities of (3) above}\bigr)\\
&= \hat{n}_\mu\,\varepsilon
&&\bigl(\because\ \blkref{def_hat_number_operator}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Let ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ", and for ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " write the factor in the definition of ",
        math(String.raw`\hat{Q}_\epsilon`),
        " in ",
        ref("hat_joint_eigenspace_decomposition"),
        " as ",
        math(String.raw`A_\nu := \epsilon_\nu\,\hat{n}_\nu + (1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)`),
        " (",
        math(String.raw`\epsilon_\nu`),
        " and ",
        math(String.raw`1-\epsilon_\nu`),
        " are the scalars of that definition). First, ",
        math(String.raw`\varepsilon`),
        " commutes with ",
        math(String.raw`I`),
        ".",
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
        "From this and ",
        math(String.raw`\varepsilon\,\hat{n}_\nu = \hat{n}_\nu\,\varepsilon`),
        " above (",
        math(String.raw`\mu \to \nu`),
        "), the following 3 equalities hold.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\left(I - \hat{n}_\nu\right) &= \left(I - \hat{n}_\nu\right)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_difference}\ (G \to \varepsilon,\ X \to I,\ W \to \hat{n}_\nu)\text{; the assumptions are }\varepsilon I = I\varepsilon\text{ and }\varepsilon\hat{n}_\nu = \hat{n}_\nu\varepsilon\bigr)\\
\varepsilon\bigl(\epsilon_\nu\,\hat{n}_\nu\bigr) &= \bigl(\epsilon_\nu\,\hat{n}_\nu\bigr)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ c \to \epsilon_\nu,\ X \to \hat{n}_\nu)\text{; the assumption is }\varepsilon\hat{n}_\nu = \hat{n}_\nu\varepsilon\bigr)\\
\varepsilon\Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr) &= \Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ c \to 1-\epsilon_\nu,\ X \to I - \hat{n}_\nu)\text{; the assumption is the first line}\bigr)
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,A_\nu
&= \varepsilon\Bigl(\epsilon_\nu\,\hat{n}_\nu + (1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)
&&\bigl(\because\ A_\nu\text{ as set}\bigr)\\
&= \varepsilon\bigl(\epsilon_\nu\,\hat{n}_\nu\bigr) + \varepsilon\Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\bigr)\\
&= \bigl(\epsilon_\nu\,\hat{n}_\nu\bigr)\varepsilon + \Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \text{the 2nd and 3rd lines of the 3 equalities above, applied to 2 terms simultaneously}\bigr)\\
&= \Bigl(\epsilon_\nu\,\hat{n}_\nu + (1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= A_\nu\,\varepsilon
&&\bigl(\because\ A_\nu\text{ as set}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "holds for every ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\hat{Q}_\epsilon
&= \varepsilon\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\text{: the definition of }\hat{Q}_\epsilon\text{, and }A_\nu\text{ as set}\bigr)\\
&= \Bigl(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu\Bigr)\varepsilon
&&\bigl(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to \varepsilon,\ A_j \to A_\nu)\bigr)\\
&= \hat{Q}_\epsilon\,\varepsilon
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\text{: the definition of }\hat{Q}_\epsilon\text{, and }A_\nu\text{ as set}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の epsilon_anticommutes_with_check_Z_Y と同じ鎖を (−) の側の Ẑ_μ・Ŷ_μ・ψ̂_μ・n̂_μ・Q̂_ε について置いた。違いは三つで、(2) の位相が整数運動量 θ_μ であること、(3) の係数を def_hat_P の P̂_μ の成分で書くので零モードを場合に分けないこと、(4) の共役添字が μ̄ であること（def_hat_index_set の共役添字の閉性で μ̄ ∈ 𝓜̂）である。数値検証: sagemath/check/epsilon_anticommutes_with_hat_Z_Y/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_idempotent_with_trace_one_has_nonzero_fixed_column",
    kind: "claim",
    title: { tex: String.raw`QQ = Q,\ \mathrm{tr}(Q) = 1_{\mathbb{C}} \text{ imply that the columns of } Q \text{ include, for } Qq = q \text{, a nonzero solution } q \text{}` },
    labels: ["idempotent_with_trace_one_has_nonzero_fixed_column"],
    lean: ["Ising2D.idempotent_with_trace_one_has_nonzero_fixed_column", "Ising2D.tensorPow_trace_eq_zero_of_columns_eq_zero", "Ising2D.tensorPow_exists_column_ne_zero_of_trace_eq_one", "Ising2D.tensorPow_mulVec_column_of_mul_self"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`N := 2^{M_{\mathrm{col}}}`),
        ", and suppose that ",
        math(String.raw`Q \in \mathrm{Mat}(N,\mathbb{C})`),
        " satisfies ",
        math(String.raw`QQ = Q`),
        " and ",
        math(String.raw`\mathrm{tr}\left(Q\right) = 1_{\mathbb{C}}`),
        " (",
        ref("def_trace"),
        "). Column vectors are matrices with ",
        math(String.raw`N`),
        " rows and 1 column in the sense of ",
        ref("mat_mult"),
        ", ",
        math(String.raw`O`),
        " is the zero vector of ",
        ref("def_zero_matrix"),
        ", and for ",
        math(String.raw`k \in \{1,\dots,N\}`),
        " we define the ",
        math(String.raw`k`),
        "-th column ",
        math(String.raw`q_k \in \mathbb{C}^{N}`),
        " of ",
        math(String.raw`Q`),
        " by ",
        math(String.raw`(q_k)_{i1} := Q_{ik}`),
        " (",
        math(String.raw`i \in \{1,\dots,N\}`),
        "). Then",
      ]),
      displayMath(String.raw`q_k \neq O, \qquad Qq_k = q_k`),
      paragraph([
        "holds for some ",
        math(String.raw`k \in \{1,\dots,N\}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        ref("def_power_of_integer"),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        " we have ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". When we apply the definition and properties of the trace below to matrices of size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        ", this fulfills the premise that the matrix size is at least 1.",
      ]),
      paragraph([
        "Since the corresponding entries of both sides are equal, ",
        math(String.raw`Q = \left[\,q_1\ \cdots\ q_{N}\,\right]`),
        " for the matrix formed by arranging columns of ",
        ref("mat_columnwise"),
        ". Suppose that ",
        math(String.raw`q_k = O`),
        " for every ",
        math(String.raw`k`),
        ". Then for each ",
        math(String.raw`i \in \{1,\dots,N\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
Q_{ii}
&= (q_i)_{i1}
&&(\because\ q_k\ \text{as defined}\ (k \to i)) \\
&= 0_{\mathbb{C}}
&&(\because\ \text{the assumption}\ q_i = O\ \text{, at the}\ (i,1)\ \text{entry; }\blkref{def_zero_matrix})
\end{aligned}`),
      paragraph(["so"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(Q\right)
&= \sum_{i=1}^{N}Q_{ii}
&&(\because\ \blkref{def_trace}) \\
&= \sum_{i=1}^{N}0_{\mathbb{C}}
&&(\because\ Q_{ii} = 0_{\mathbb{C}}\ \text{applied to each term simultaneously}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_complex_zeros})
\end{aligned}`),
      paragraph([
        "which contradicts the assumption ",
        math(String.raw`\mathrm{tr}\left(Q\right) = 1_{\mathbb{C}}`),
        " and ",
        math(String.raw`1_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        " (",
        ref("complex_numbers_form_a_field"),
        "). Hence there exists ",
        math(String.raw`k`),
        " with ",
        math(String.raw`q_k \neq O`),
        ". For that ",
        math(String.raw`k`),
        " and each ",
        math(String.raw`i \in \{1,\dots,N\}`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(Qq_k\right)_{i1}
&= \left(\left[\,Qq_1\ \cdots\ Qq_{N}\,\right]\right)_{ik}
&&(\because\ \text{definition of the entries of the matrix formed by arranging columns}) \\
&= \left(Q\left[\,q_1\ \cdots\ q_{N}\,\right]\right)_{ik}
&&(\because\ \blkref{mat_columnwise}\ (A \to Q)\ \text{from the right-hand side to the left-hand side}) \\
&= \left(QQ\right)_{ik}
&&(\because\ Q = \left[\,q_1\ \cdots\ q_{N}\,\right]) \\
&= Q_{ik}
&&(\because\ \text{the assumption}\ QQ = Q) \\
&= \left(q_k\right)_{i1}
&&(\because\ q_k\ \text{as defined})
\end{aligned}`),
      paragraph([
        "so ",
        math(String.raw`Qq_k = q_k`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: hat_Q_has_nonzero_fixed_column と full_spectrum_of_symmetrized_transfer_matrix の準備 (P1) が同じ論法（tr Q = 1 ≠ 0 から Q の零でない列を取り、QQ = Q を列ごとに読む）で零でない固定の列を取っていたので、冪等でトレースが 1 の一般の Q について一つの主張にした。次元・基底の一般論は使わない。数値検証: sagemath/check/idempotent_with_trace_one_has_nonzero_fixed_column/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_hat_Q_has_nonzero_fixed_column",
    kind: "claim",
    title: { tex: String.raw`\hat{Q}_\epsilon \text{: its columns include, for } \hat{Q}_\epsilon q = q \text{, a nonzero solution } q \text{}` },
    labels: ["hat_Q_has_nonzero_fixed_column"],
    lean: ["Ising2D.HatFermiSetup.hat_Q_has_nonzero_fixed_column"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " and ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ", and take ",
        math(String.raw`\hat{Q}_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("hat_joint_eigenspace_decomposition"),
        ". Then",
      ]),
      displayMath(String.raw`q \neq O, \qquad \hat{Q}_\epsilon q = q`),
      paragraph([
        "holds for some ",
        math(String.raw`q \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " among the columns of ",
        math(String.raw`\hat{Q}_\epsilon`),
        " (",
        math(String.raw`O`),
        " is the zero vector of ",
        ref("def_zero_matrix"),
        "; column vectors are matrices with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " rows and 1 column in the sense of ",
        ref("mat_mult"),
        "). In particular, since ",
        math(String.raw`q = \hat{Q}_\epsilon q`),
        ", we have ",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Since ",
        math(String.raw`\hat{Q}_\epsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon`),
        " of ",
        ref("hat_joint_eigenspace_decomposition"),
        " (1) and ",
        math(String.raw`\mathrm{tr}\left(\hat{Q}_\epsilon\right) = 1_{\mathbb{C}}`),
        " of (4) of the same block are the assumptions of ",
        ref("idempotent_with_trace_one_has_nonzero_fixed_column"),
        " (",
        math(String.raw`Q \to \hat{Q}_\epsilon`),
        "), for some ",
        math(String.raw`k`),
        " the column ",
        math(String.raw`q_k`),
        " of ",
        math(String.raw`\hat{Q}_\epsilon`),
        " satisfies ",
        math(String.raw`q_k \neq O`),
        " and ",
        math(String.raw`\hat{Q}_\epsilon q_k = q_k`),
        ". It suffices to set ",
        math(String.raw`q := q_k`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: epsilon_eigenvalue_on_hat_Q (2)・hat_Q_image_sector_by_eta・each_hat_Lambda_is_eigenvalue_of_V_minus が im Q̂_ϵ の零でない元を取るところを、hat_joint_eigenspace_decomposition (4) の dim im Q̂_ϵ = 1（次元の一般論）ではなく、同 (4) の tr Q̂_ϵ = 1 ≠ 0 から Q̂_ϵ の零でない列を取り、Q̂_ϵQ̂_ϵ = Q̂_ϵ を列ごとに読んで出す補題として置いた。full_spectrum_of_symmetrized_transfer_matrix (3) の ⊇ の議論と同じ形である。数値検証: sagemath/check/hat_Q_has_nonzero_fixed_column/。",
        "2026-12-10（レビューの直し）: 題が「零でない列 q は Q̂_ϵq = q を満たす」と全称に読めたので、主張どおりの存在の形に直した。列ごとの論法は一般の Q についての idempotent_with_trace_one_has_nonzero_fixed_column に移し、ここではそれを Q → Q̂_ϵ で当てる。主張は変えていない。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_epsilon_eigenvalue_on_hat_Q",
    kind: "claim",
    title: { tex: String.raw`\varepsilon\hat{Q}_\epsilon = \hat\eta_\epsilon\hat{Q}_\epsilon
\text{ and the sign-flip rule}` },
    labels: ["epsilon_eigenvalue_on_hat_Q"],
    lean: ["Ising2D.HatFermiSetup.epsilon_eigenvalue_on_hat_Q", "Ising2D.HatFermiSetup.exists_Qproj_spanning_vector", "Ising2D.HatFermiSetup.Qproj_mulVec_generator", "Ising2D.HatFermiSetup.Qproj_mulVec_epsilon_mulVec_generator", "Ising2D.HatFermiSetup.generator_eq_eta_mul_eta_smul", "Ising2D.HatFermiSetup.eta_mul_eta_sub_one_smul_generator", "Ising2D.HatFermiSetup.eta_mem_of_mul_self_sub_one", "Ising2D.HatFermiSetup.smul_generator_cancel", "Ising2D.HatFermiSetup.epsilon_mul_Qproj_mulVec", "Ising2D.HatFermiSetup.epsilon_mul_Qproj_eq_smul_of_mulVec", "Ising2D.HatFermiSetup.exists_eta_with_generator", "Ising2D.HatFermiSetup.exists_eta", "Ising2D.HatFermiSetup.eta_mem", "Ising2D.HatFermiSetup.epsilon_mul_Qproj", "Ising2D.HatFermiSetup.exists_generator_of_eta", "Ising2D.HatFermiSetup.smul_generator_eq_eta_smul", "Ising2D.HatFermiSetup.eta_unique", "Ising2D.HatFermiSetup.epsilon_mulVec_generator_eq_eta_smul", "Ising2D.HatFermiSetup.nOp_mul_Qproj_eq_epsC_smul", "Ising2D.HatFermiSetup.nOp_mulVec_generator_eq_zero", "Ising2D.HatFermiSetup.ann_mulVec_cre_mulVec_generator", "Ising2D.HatFermiSetup.cre_mulVec_generator_ne_zero", "Ising2D.HatFermiSetup.epsilon_mulVec_cre_mulVec_generator", "Ising2D.HatFermiSetup.nOp_mul_cre", "Ising2D.HatFermiSetup.coefFactor_insert_of_ne", "Ising2D.HatFermiSetup.coefFactor_eq_one_sub_nOp_of_notMem", "Ising2D.HatFermiSetup.coefFactor_insert_self", "Ising2D.HatFermiSetup.commute_coefFactor_of_commute", "Ising2D.HatFermiSetup.commute_nOp_nOp", "Ising2D.HatFermiSetup.nOp_mul_coefFactor", "Ising2D.HatFermiSetup.coefFactor_mul_coefFactor", "Ising2D.HatFermiSetup.cre_mul_coefFactor_of_ne", "Ising2D.HatFermiSetup.cre_mul_omittingCoefFactor", "Ising2D.HatFermiSetup.coefFactor_mulVec_generator_of_notMem", "Ising2D.HatFermiSetup.omittingCoefFactor_mulVec_generator", "Ising2D.HatFermiSetup.omittingCoefFactor_insert", "Ising2D.HatFermiSetup.Qproj_insert_mulVec_cre_mulVec_generator", "Ising2D.HatFermiSetup.Qproj_insert_mulVec_cre_mulVec_of_notMem", "Ising2D.HatFermiSetup.eta_insert_smul_cre_mulVec_generator", "Ising2D.HatFermiSetup.eta_insert", "Ising2D.HatFermiSetup.eta_eq_neg_eta_insert", "Ising2D.HatFermiSetup.eta_eq_eta_univ_mul_of_sub_card", "Ising2D.HatFermiSetup.eta_eq_eta_univ_mul", "Ising2D.HatFermiSetup.parityFactor_mul_Qproj", "Ising2D.HatFermiSetup.finProdLeft_mul_Qproj", "Ising2D.HatFermiSetup.parityScalarProd_eq_neg_one_pow", "Ising2D.HatFermiSetup.parityProd_mul_Qproj", "Ising2D.HatFermiSetup.neg_one_pow_mul_self", "Ising2D.HatFermiSetup.epsilon_mul_Qproj_eq_smul_parityProd_mul", "Ising2D.HatFermiSetup.epsilon_eq_parityProd_succ", "Ising2D.HatFermiSetup.epsilon_eq_parityProd"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " set ",
        math(String.raw`|\epsilon| := \#\{\mu \in \hat{\mathcal{M}} \mid \epsilon_\mu = 1\}`),
        ". The following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \exists!\,\hat\eta_\epsilon \in \{+1,-1\}:\quad
\varepsilon\,\hat{Q}_\epsilon = \hat\eta_\epsilon\,\hat{Q}_\epsilon`),
        ],
        [
          math(String.raw`\text{(2)}\quad \epsilon_\mu = 0 \ \Longrightarrow\
\hat\eta_{\epsilon[\mu\to1]} = -\hat\eta_\epsilon`),
          ". Here ",
          math(String.raw`\epsilon[\mu\to1]`),
          " is ",
          math(String.raw`\epsilon`),
          " with only its ",
          math(String.raw`\mu`),
          "-th component replaced by ",
          math(String.raw`1`),
          ".",
        ],
        [
          math(String.raw`\text{(3)}\quad \hat\eta_\epsilon
= \hat\eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        ],
        [
          math(String.raw`\text{(4)}\quad \varepsilon
= \hat\eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\hat{n}_\mu\right)`),
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(1) Since ",
        math(String.raw`\dim_{\mathbb{C}}\mathrm{im}\,\hat{Q}_\epsilon = 1`),
        " by ",
        ref("hat_joint_eigenspace_decomposition"),
        " (4), we can take ",
        math(String.raw`q \neq 0`),
        " with ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon = \mathbb{C}q`),
        ". Since ",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        ", we can take ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " with ",
        math(String.raw`q = \hat{Q}_\epsilon x`),
        ". First we check ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon q
&= \hat{Q}_\epsilon\left(\hat{Q}_\epsilon x\right)
   \quad (\because q = \hat{Q}_\epsilon x \text{ as set}) \\
&= \left(\hat{Q}_\epsilon\hat{Q}_\epsilon\right)x
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat{Q}_\epsilon x
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (1): }
   \hat{Q}_\epsilon^2 = \hat{Q}_\epsilon) \\
&= q
   \quad (\because q = \hat{Q}_\epsilon x \text{ as set})
\end{aligned}`,
      ),
      paragraph([
        "Next, since ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon\varepsilon`),
        " by ",
        ref("epsilon_anticommutes_with_hat_Z_Y"),
        " (4),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon\left(\varepsilon q\right)
&= \left(\hat{Q}_\epsilon\varepsilon\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{epsilon_anticommutes_with_hat_Z_Y}\text{ (4)}) \\
&= \varepsilon\left(\hat{Q}_\epsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon q
   \quad (\because \text{shown above: } \hat{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`\varepsilon q \in \mathrm{im}\,\hat{Q}_\epsilon = \mathbb{C}q`),
        ", and ",
        math(String.raw`\hat\eta \in \mathbb{C}`),
        " with ",
        math(String.raw`\varepsilon q = \hat\eta q`),
        " is uniquely determined (",
        math(String.raw`q \neq 0`),
        "). The following computation shows ",
        math(String.raw`\hat\eta^2 = 1`),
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
&= \varepsilon\left(\hat\eta q\right)
   \quad (\because \varepsilon q=\hat\eta q\text{ as set}) \\
&= \hat\eta\left(\varepsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \hat\eta\left(\hat\eta q\right)
   \quad (\because \varepsilon q=\hat\eta q\text{ as set}) \\
&= \left(\hat\eta\hat\eta\right)q
   \quad (\because \blkref{scalar_multiple_is_associative})
\end{aligned}`,
      ),
      paragraph([
        "The two ends of the computation above give ",
        math(String.raw`q = (\hat\eta\hat\eta)q`),
        ". Using this,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\hat\eta\hat\eta-1\right)q
&= (\hat\eta\hat\eta)q - 1q
   \quad (\because \blkref{difference_of_scalar_multiples_of_one_matrix}) \\
&= q - 1q
   \quad (\because \text{the computation above: } q = (\hat\eta\hat\eta)q) \\
&= q - q
   \quad (\because \blkref{scalar_multiple_by_one}) \\
&= O
   \quad (\because \blkref{matrix_difference_zero_iff_equal})
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`q \neq 0`),
        ", we can take ",
        math(String.raw`k \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " with ",
        math(String.raw`q_k \neq 0`),
        ", and the ",
        math(String.raw`k`),
        "-th entry of the formula above is ",
        math(String.raw`(\hat\eta\hat\eta-1)\,q_k = 0`),
        " by ",
        ref("def_matrix_scalar_multiple"),
        ". Since ",
        math(String.raw`\mathbb{C}`),
        " is a field by ",
        ref("complex_numbers_form_a_field"),
        ", ",
        math(String.raw`\hat\eta\hat\eta-1 = 0`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\hat\eta-1)(\hat\eta+1)
&= (\hat\eta-1)\hat\eta + (\hat\eta-1)\cdot 1
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: distributivity from the left}) \\
&= (\hat\eta-1)\hat\eta + (\hat\eta-1)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}\ (z \cdot 1_{\mathbb{C}} = z,\ z \to \hat\eta-1)) \\
&= \left(\hat\eta + (-1)\right)\hat\eta + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to \hat\eta,\ w \to 1)\text{ applied at 2 places simultaneously}) \\
&= \left(\hat\eta\hat\eta + (-1)\hat\eta\right) + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: distributivity from the right}\ ((b+c)a = ba+ca,\ a \to \hat\eta,\ b \to \hat\eta,\ c \to -1)) \\
&= \left(\hat\eta\hat\eta + \left(-(1\hat\eta)\right)\right) + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to 1,\ w \to \hat\eta)) \\
&= \left(\hat\eta\hat\eta + (-\hat\eta)\right) + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}\ (1_{\mathbb{C}} \cdot z = z,\ z \to \hat\eta)) \\
&= \hat\eta\hat\eta + \left((-\hat\eta) + \left(\hat\eta + (-1)\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: associativity of addition}) \\
&= \hat\eta\hat\eta + \left(\left((-\hat\eta) + \hat\eta\right) + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: associativity of addition, from the right-hand side to the left-hand side}) \\
&= \hat\eta\hat\eta + \left(0_{\mathbb{C}} + (-1)\right)
   \quad (\because \blkref{negation_plus_self_is_zero_in_cc}\ (x \to \hat\eta)) \\
&= \hat\eta\hat\eta + (-1)
   \quad (\because \blkref{complex_zero_plus_is_original}\ (z \to -1)) \\
&= \hat\eta\hat\eta - 1
   \quad (\because \blkref{def_complex_difference}\ (z \to \hat\eta\hat\eta,\ w \to 1)\text{ from the right-hand side to the left-hand side}) \\
&= 0
   \quad (\because \text{shown above: } \hat\eta\hat\eta-1=0)
\end{aligned}`,
      ),
      paragraph([
        "so in the field ",
        math(String.raw`\mathbb{C}`),
        " we have ",
        math(String.raw`\hat\eta-1=0`),
        " or ",
        math(String.raw`\hat\eta+1=0`),
        ", that is, ",
        math(String.raw`\hat\eta \in \{+1,-1\}`),
        ".",
      ]),
      paragraph([
        "Next we show the matrix equality. Let ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        ". Since ",
        math(String.raw`\hat{Q}_\epsilon x \in \mathrm{im}\,\hat{Q}_\epsilon = \mathbb{C}q`),
        ", we can take ",
        math(String.raw`c \in \mathbb{C}`),
        " with ",
        math(String.raw`\hat{Q}_\epsilon x = cq`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\varepsilon\hat{Q}_\epsilon\right)x
&= \varepsilon\left(\hat{Q}_\epsilon x\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(cq\right)
   \quad (\because \hat{Q}_\epsilon x = cq\text{ as set}) \\
&= c\left(\varepsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= c\left(\hat\eta q\right)
   \quad (\because \varepsilon q=\hat\eta q\text{ as set}) \\
&= (c\hat\eta)q
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= (\hat\eta c)q
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}) \\
&= \hat\eta\left(cq\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \hat\eta\left(\hat{Q}_\epsilon x\right)
   \quad (\because \hat{Q}_\epsilon x = cq\text{ as set}) \\
&= \left(\hat\eta\hat{Q}_\epsilon\right)x
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor})
\end{aligned}`,
      ),
      paragraph([
        "holds. Let ",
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
        ", and using the equality above for ",
        math(String.raw`x \to e_1,\dots,e_N`),
        " gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\hat{Q}_\epsilon
&= \left(\varepsilon\hat{Q}_\epsilon\right)I
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)\left[\,e_1\ \cdots\ e_N\,\right]
   \quad (\because I = \left[\,e_1\ \cdots\ e_N\,\right]) \\
&= \left[\,\left(\varepsilon\hat{Q}_\epsilon\right)e_1\ \cdots\ \left(\varepsilon\hat{Q}_\epsilon\right)e_N\,\right]
   \quad (\because \blkref{mat_columnwise}) \\
&= \left[\,\left(\hat\eta\hat{Q}_\epsilon\right)e_1\ \cdots\ \left(\hat\eta\hat{Q}_\epsilon\right)e_N\,\right]
   \quad (\because \text{the equality above applied at } N \text{ places simultaneously}) \\
&= \left(\hat\eta\hat{Q}_\epsilon\right)\left[\,e_1\ \cdots\ e_N\,\right]
   \quad (\because \blkref{mat_columnwise}) \\
&= \left(\hat\eta\hat{Q}_\epsilon\right)I
   \quad (\because I = \left[\,e_1\ \cdots\ e_N\,\right]) \\
&= \hat\eta\hat{Q}_\epsilon
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "We show uniqueness. Suppose that ",
        math(String.raw`\hat\eta' \in \{+1,-1\}`),
        " satisfies ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat\eta'\hat{Q}_\epsilon`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta' q
&= \hat\eta'\left(\hat{Q}_\epsilon q\right)
   \quad (\because \text{shown above: } \hat{Q}_\epsilon q = q) \\
&= \left(\hat\eta'\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)q
   \quad (\because \hat\eta'\text{: assumption}) \\
&= \varepsilon\left(\hat{Q}_\epsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon q
   \quad (\because \text{shown above: } \hat{Q}_\epsilon q = q) \\
&= \hat\eta q
   \quad (\because \varepsilon q=\hat\eta q\text{ as set})
\end{aligned}`,
      ),
      paragraph([
        "and since ",
        math(String.raw`q \neq 0`),
        ", the uniqueness of ",
        math(String.raw`\hat\eta`),
        " with ",
        math(String.raw`\varepsilon q = \hat\eta q`),
        " gives ",
        math(String.raw`\hat\eta' = \hat\eta`),
        ". We write this ",
        math(String.raw`\hat\eta`),
        " as ",
        math(String.raw`\hat\eta_\epsilon`),
        ".",
      ]),
      paragraph([
        "(2) Let ",
        math(String.raw`\epsilon_\mu = 0`),
        ", and by ",
        ref("hat_Q_has_nonzero_fixed_column"),
        " take ",
        math(String.raw`q \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " satisfying ",
        math(String.raw`q \neq 0`),
        " and ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        ". By (1),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon q
&= \varepsilon\left(\hat{Q}_\epsilon q\right)
   \quad (\because \hat{Q}_\epsilon q=q) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\hat\eta_\epsilon\hat{Q}_\epsilon\right)q
   \quad (\because \text{(1)}) \\
&= \hat\eta_\epsilon\left(\hat{Q}_\epsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \hat\eta_\epsilon q
   \quad (\because \hat{Q}_\epsilon q=q)
\end{aligned}`,
      ),
      paragraph([
        "holds. **Below we use only ",
        math(String.raw`q \neq 0`),
        " and ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        "; we do not use that ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " or ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon[\mu\to1]}`),
        " is 1-dimensional** (1-dimensionality is needed only to obtain the existence of ",
        math(String.raw`\hat\eta_\epsilon`),
        " in (1)).",
      ]),
      paragraph([
        "Step 1 (",
        math(String.raw`\hat\psi_\mu^\dagger q \neq 0`),
        "). Since ",
        math(String.raw`\epsilon_\mu = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\mu q
&= \hat{n}_\mu\left(\hat{Q}_\epsilon q\right)
   \quad (\because \hat{Q}_\epsilon q = q) \\
&= \left(\hat{n}_\mu\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\epsilon_\mu\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (3)}) \\
&= \left(0_{\mathbb{C}}\hat{Q}_\epsilon\right)q
   \quad (\because \epsilon_\mu = 0) \\
&= Oq
   \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= 0
   \quad (\because \blkref{zero_matrix_is_left_zero_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "holds. Using this and ",
        math(String.raw`\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger = I - \hat{n}_\mu`),
        " of ",
        ref("hat_number_operator_idempotent"),
        " (2),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_{\bar\mu}\left(\hat\psi_\mu^\dagger q\right)
&= \left(\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(I - \hat{n}_\mu\right)q
   \quad (\because \blkref{hat_number_operator_idempotent}\text{ (2)}) \\
&= Iq - \hat{n}_\mu q
   \quad (\because \blkref{matrix_difference_mul_vector}) \\
&= q - \hat{n}_\mu q
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= q-0
   \quad (\because \text{the above } \hat n_\mu q=0) \\
&= q
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "holds. Suppose that ",
        math(String.raw`\hat\psi_\mu^\dagger q = 0`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= \hat\psi_{\bar\mu}\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{the computation above}) \\
&= \hat\psi_{\bar\mu}\,0
   \quad (\because \text{assumption } \hat\psi_\mu^\dagger q = 0) \\
&= 0
   \quad (\because \blkref{zero_matrix_is_right_zero_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "which contradicts ",
        math(String.raw`q \neq 0`),
        ". Hence ",
        math(String.raw`\hat\psi_\mu^\dagger q \neq 0`),
        ".",
      ]),
      paragraph([
        "Step 2 (",
        math(String.raw`\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right) = \hat\psi_\mu^\dagger q`),
        ", ",
        math(String.raw`\epsilon' := \epsilon[\mu\to1]`),
        "). First we show ",
        math(String.raw`\hat{n}_\mu\hat\psi_\mu^\dagger = \hat\psi_\mu^\dagger`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\mu\,\hat\psi_\mu^\dagger
&= \left(\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}\right)\hat\psi_\mu^\dagger
   \quad (\because \blkref{def_hat_number_operator}) \\
&= \hat\psi_\mu^\dagger\left(\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat\psi_\mu^\dagger\left(I - \hat{n}_\mu\right)
   \quad (\because \blkref{hat_number_operator_idempotent}\text{ (2)}) \\
&= \hat\psi_\mu^\dagger\left(I + \left(-\hat{n}_\mu\right)\right)
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \hat\psi_\mu^\dagger I + \hat\psi_\mu^\dagger\left(-\hat{n}_\mu\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \hat\psi_\mu^\dagger I + \left(-\left(\hat\psi_\mu^\dagger\hat{n}_\mu\right)\right)
   \quad (\because \blkref{negation_factors_out_of_right_factor}) \\
&= \hat\psi_\mu^\dagger I - \hat\psi_\mu^\dagger\hat{n}_\mu
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \hat\psi_\mu^\dagger - \hat\psi_\mu^\dagger\hat{n}_\mu
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \hat\psi_\mu^\dagger
   - \hat\psi_\mu^\dagger\left(\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}\right)
   \quad (\because \blkref{def_hat_number_operator}) \\
&= \hat\psi_\mu^\dagger
   - \left(\hat\psi_\mu^\dagger\hat\psi_\mu^\dagger\right)\hat\psi_{\bar\mu}
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat\psi_\mu^\dagger - O\,\hat\psi_{\bar\mu}
   \quad (\because \blkref{hat_number_operator_idempotent}\text{ (1): }
   \left(\hat\psi_\mu^\dagger\right)^2 = O) \\
&= \hat\psi_\mu^\dagger - O
   \quad (\because \blkref{zero_matrix_is_left_zero_of_mat_mult}) \\
&= \hat\psi_\mu^\dagger
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "For ",
        math(String.raw`\delta \in \{\epsilon, \epsilon'\}`),
        " and ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " set ",
        math(String.raw`A_\nu^{\delta} := \delta_\nu\,\hat{n}_\nu + (1-\delta_\nu)\left(I - \hat{n}_\nu\right)`),
        ". By the definition of ",
        math(String.raw`\hat{Q}_\delta`),
        " in ",
        ref("hat_joint_eigenspace_decomposition"),
        ", ",
        math(String.raw`\hat{Q}_\delta = \prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\delta}`),
        ". For ",
        math(String.raw`\nu \neq \mu`),
        ", ",
        math(String.raw`\epsilon'_\nu = \epsilon_\nu`),
        ", so ",
        math(String.raw`A_\nu^{\epsilon'} = A_\nu^{\epsilon}`),
        ", which we write below as ",
        math(String.raw`A_\nu`),
        ". The ",
        math(String.raw`\mu`),
        "-th factor is, from ",
        math(String.raw`\epsilon_\mu = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon}
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}-0_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \epsilon_\mu=0) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(0_{\mathbb{C}}\right)\right)\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{def_complex_difference}) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 0_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{multiply_by_minus_one}) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+0_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + 1_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{: additive identity}) \\
&= O + 1_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= O + \left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{scalar_multiple_by_one}) \\
&= I - \hat{n}_\mu
  \quad (\because \blkref{zero_matrix_plus_matrix})
\end{aligned}`,
      ),
      paragraph([
        "and, from ",
        math(String.raw`\epsilon'_\mu = 1`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon'}
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}-1_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \epsilon'_\mu=1) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(1_{\mathbb{C}}\right)\right)\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{def_complex_difference}) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 1_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{multiply_by_minus_one}) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + 0_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{: additive inverse}) \\
&= \hat{n}_\mu + 0_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{scalar_multiple_by_one}) \\
&= \hat{n}_\mu + O
  \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= \hat{n}_\mu
  \quad (\because \blkref{matrix_plus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "Next we show commutativity. Suppose that ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        ", and ",
        math(String.raw`\delta \in \{\epsilon,\epsilon'\}`),
        " satisfy ",
        math(String.raw`X\hat{n}_\nu = \hat{n}_\nu X`),
        ". By ",
        math(String.raw`XI = X = IX`),
        " (",
        ref("identity_matrix_is_right_unit_of_mat_mult"),
        ", ",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        ") and ",
        ref("commuting_with_difference"),
        ", ",
        math(String.raw`X\left(I-\hat{n}_\nu\right) = \left(I-\hat{n}_\nu\right)X`),
        "; by ",
        ref("commuting_with_scalar_multiple"),
        ", ",
        math(String.raw`X\left(\delta_\nu\hat{n}_\nu\right) = \left(\delta_\nu\hat{n}_\nu\right)X`),
        " and ",
        math(String.raw`X\left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right) = \left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)X`),
        "; and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
XA_\nu^{\delta}
&= X\left(\delta_\nu\hat{n}_\nu + (1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)
   \quad (\because A_\nu^{\delta}\text{ as set}) \\
&= X\left(\delta_\nu\hat{n}_\nu\right) + X\left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \left(\delta_\nu\hat{n}_\nu\right)X + \left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)X
   \quad (\because \text{the 2 equalities above}) \\
&= \left(\delta_\nu\hat{n}_\nu + (1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)X
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= A_\nu^{\delta}X
   \quad (\because A_\nu^{\delta}\text{ as set})
\end{aligned}`,
      ),
      paragraph([
        "holds. Using this with ",
        math(String.raw`X \to \hat{n}_\kappa`),
        " (",
        math(String.raw`\kappa \in \hat{\mathcal{M}}`),
        "; ",
        ref("hat_number_operators_commute"),
        " (2); for ",
        math(String.raw`\kappa = \nu`),
        " both sides are the same product ",
        math(String.raw`\hat{n}_\nu\hat{n}_\nu`),
        ") gives ",
        math(String.raw`\hat{n}_\kappa A_\nu^{\delta} = A_\nu^{\delta}\hat{n}_\kappa`),
        ", and using it further with ",
        math(String.raw`X \to A_\kappa^{\delta}`),
        " gives ",
        math(String.raw`A_\kappa^{\delta}A_\nu^{\delta} = A_\nu^{\delta}A_\kappa^{\delta}`),
        " (commutativity of the factors). Also, for ",
        math(String.raw`\nu \neq \mu`),
        ", ",
        math(String.raw`\hat\psi_\mu^\dagger\hat{n}_\nu = \hat{n}_\nu\hat\psi_\mu^\dagger`),
        " by ",
        ref("hat_number_operators_commute"),
        " (1), so using it with ",
        math(String.raw`X \to \hat\psi_\mu^\dagger`),
        " gives ",
        math(String.raw`\hat\psi_\mu^\dagger A_\nu = A_\nu\hat\psi_\mu^\dagger`),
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
        "), we have ",
        math(String.raw`\hat\psi_\mu^\dagger\Pi' = \Pi'\hat\psi_\mu^\dagger`),
        " by ",
        ref("matrix_commuting_with_each_factor_commutes_with_finite_product"),
        ". Using the above, we show the following 3 equalities.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon}q
&= \left(I - \hat{n}_\mu\right)q
   \quad (\because \text{the above } A_\mu^{\epsilon} = I - \hat{n}_\mu) \\
&= Iq - \hat{n}_\mu q
   \quad (\because \blkref{matrix_difference_mul_vector}) \\
&= q - \hat{n}_\mu q
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= q - 0
   \quad (\because \text{Step 1: } \hat{n}_\mu q = 0) \\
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
   \quad (\because \blkref{moving_one_factor_of_finite_product_to_the_end}\text{ and commutativity of the factors}) \\
&= \hat{Q}_\epsilon q
   \quad (\because \hat{Q}_\epsilon\text{: definition}) \\
&= q
   \quad (\because \hat{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)
&= \left(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \hat{Q}_{\epsilon'}\text{: definition}) \\
&= \left(\Pi' A_\mu^{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \blkref{moving_one_factor_of_finite_product_to_the_end}\text{ and commutativity of the factors; for } \nu\neq\mu\text{, } A_\nu^{\epsilon'} = A_\nu) \\
&= \left(\Pi'\hat{n}_\mu\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{the above } A_\mu^{\epsilon'} = \hat{n}_\mu) \\
&= \Pi'\left(\hat{n}_\mu\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \Pi'\left(\left(\hat{n}_\mu\hat\psi_\mu^\dagger\right)q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \Pi'\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{the beginning of Step 2: } \hat{n}_\mu\hat\psi_\mu^\dagger
   = \hat\psi_\mu^\dagger) \\
&= \left(\Pi'\hat\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\hat\psi_\mu^\dagger\Pi'\right)q
   \quad (\because \text{the above } \hat\psi_\mu^\dagger\Pi' = \Pi'\hat\psi_\mu^\dagger) \\
&= \hat\psi_\mu^\dagger\left(\Pi' q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat\psi_\mu^\dagger q
   \quad (\because \text{the above } \Pi' q = q)
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (the sign).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\left(\hat\psi_\mu^\dagger q\right)
&= \left(\varepsilon\hat\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(-\left(\hat\psi_\mu^\dagger\varepsilon\right)\right)q
   \quad (\because \blkref{epsilon_anticommutes_with_hat_Z_Y}\text{ (3)}) \\
&= -\left(\left(\hat\psi_\mu^\dagger\varepsilon\right)q\right)
   \quad (\because \blkref{negation_factors_out_of_left_factor}) \\
&= -\left(\hat\psi_\mu^\dagger\left(\varepsilon q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= -\left(\hat\psi_\mu^\dagger\left(\hat\eta_\epsilon q\right)\right)
   \quad (\because \text{the beginning of (2): } \varepsilon q = \hat\eta_\epsilon q) \\
&= -\left(\hat\eta_\epsilon\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(-1_{\mathbb{C}}\right)\left(\hat\eta_\epsilon\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \left(\left(-1_{\mathbb{C}}\right)\hat\eta_\epsilon\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(-\hat\eta_\epsilon\right)\left(\hat\psi_\mu^\dagger q\right)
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
\hat\eta_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)
&= \hat\eta_{\epsilon'}\left(\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \text{Step 2: } \hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right) = \hat\psi_\mu^\dagger q) \\
&= \left(\hat\eta_{\epsilon'}\hat{Q}_{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(\varepsilon\hat{Q}_{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{(1): } \varepsilon\hat{Q}_{\epsilon'} = \hat\eta_{\epsilon'}\hat{Q}_{\epsilon'}) \\
&= \varepsilon\left(\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{Step 2: } \hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right) = \hat\psi_\mu^\dagger q) \\
&= \left(-\hat\eta_\epsilon\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{the computation above})
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`\hat\psi_\mu^\dagger q \neq 0`),
        " by Step 1, comparing a nonzero entry as in the step ",
        math(String.raw`\hat\eta\hat\eta-1 = 0`),
        " of (1) gives ",
        math(String.raw`\hat\eta_{\epsilon'} = -\hat\eta_\epsilon`),
        ".",
      ]),
      paragraph([
        "(3) We prove this by induction on ",
        math(String.raw`k := M_{\mathrm{col}} - |\epsilon| \in \{0,1,\dots,M_{\mathrm{col}}\}`),
        ". If ",
        math(String.raw`k = 0`),
        ", then ",
        math(String.raw`\epsilon_\mu = 1`),
        " for every ",
        math(String.raw`\mu`),
        ", that is, ",
        math(String.raw`\epsilon = (1,\dots,1)`),
        ", and ",
        math(String.raw`\hat\eta_\epsilon = \hat\eta_{(1,\dots,1)} = \hat\eta_{(1,\dots,1)}(-1)^{0}`),
        ". Let ",
        math(String.raw`k \geq 1`),
        ", and suppose that (3) holds for every ",
        math(String.raw`\epsilon`),
        " with ",
        math(String.raw`M_{\mathrm{col}} - |\epsilon| = k - 1`),
        ". Since ",
        math(String.raw`k \geq 1`),
        ", we can take ",
        math(String.raw`\mu`),
        " with ",
        math(String.raw`\epsilon_\mu = 0`),
        ", and ",
        math(String.raw`\epsilon' := \epsilon[\mu\to1]`),
        " satisfies ",
        math(String.raw`|\epsilon'| = |\epsilon| + 1`),
        ", that is, ",
        math(String.raw`M_{\mathrm{col}} - |\epsilon'| = k - 1`),
        ". Multiplying both sides of ",
        math(String.raw`\hat\eta_{\epsilon'} = -\hat\eta_\epsilon`),
        " of (2) by ",
        math(String.raw`-1`),
        " gives ",
        math(String.raw`\hat\eta_\epsilon = -\hat\eta_{\epsilon'}`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_\epsilon
&= -\hat\eta_{\epsilon'}
   \quad (\because \text{(2)}) \\
&= -\left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon'|}\right)
   \quad (\because \text{induction hypothesis}) \\
&= -\left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)
   \quad (\because |\epsilon'| = |\epsilon|+1) \\
&= (-1)\left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)(-1)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}) \\
&= \hat\eta_{(1,\dots,1)}\left((-1)^{M_{\mathrm{col}}-|\epsilon|-1}(-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}) \\
&= \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}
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
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(I - 2\hat{n}_\mu\right)\hat{Q}_\epsilon
&= \left(I + \left(-\left(2\hat{n}_\mu\right)\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= I\hat{Q}_\epsilon + \left(-\left(2\hat{n}_\mu\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= I\hat{Q}_\epsilon + \left(-\left(\left(2\hat{n}_\mu\right)\hat{Q}_\epsilon\right)\right)
   \quad (\because \blkref{negation_factors_out_of_left_factor}) \\
&= I\hat{Q}_\epsilon - \left(2\hat{n}_\mu\right)\hat{Q}_\epsilon
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \hat{Q}_\epsilon - \left(2\hat{n}_\mu\right)\hat{Q}_\epsilon
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \hat{Q}_\epsilon - 2\left(\hat{n}_\mu\hat{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \hat{Q}_\epsilon - 2\left(\epsilon_\mu\hat{Q}_\epsilon\right)
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (3)}) \\
&= 1\hat{Q}_\epsilon - 2\left(\epsilon_\mu\hat{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_by_one}) \\
&= 1\hat{Q}_\epsilon - \left(2\epsilon_\mu\right)\hat{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(1 - 2\epsilon_\mu\right)\hat{Q}_\epsilon
   \quad (\because \blkref{difference_of_scalar_multiples_of_one_matrix})
\end{aligned}`,
      ),
      paragraph([
        "holds. Set ",
        math(String.raw`P_k := \prod_{\mu=1}^{k}\left(I - 2\hat{n}_\mu\right)`),
        " and ",
        math(String.raw`p_k := \prod_{\mu=1}^{k}\left(1 - 2\epsilon_\mu\right) \in \mathbb{C}`),
        " (",
        ref("def_finite_product_of_matrices"),
        ", ",
        ref("def_finite_product_of_complex_numbers"),
        "; ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        "), and we show ",
        math(String.raw`P_k\hat{Q}_\epsilon = p_k\hat{Q}_\epsilon`),
        " by induction on ",
        math(String.raw`k`),
        ". The case ",
        math(String.raw`k = 1`),
        " is the formula above (",
        math(String.raw`\mu \to 1`),
        "). If it holds for ",
        math(String.raw`k < M_{\mathrm{col}}`),
        ", then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P_{k+1}\hat{Q}_\epsilon
&= \left(P_k\left(I - 2\hat{n}_{k+1}\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{def_finite_product_of_matrices}) \\
&= P_k\left(\left(I - 2\hat{n}_{k+1}\right)\hat{Q}_\epsilon\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= P_k\left(\left(1 - 2\epsilon_{k+1}\right)\hat{Q}_\epsilon\right)
   \quad (\because \text{the formula above } (\mu \to k+1)) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(P_k\hat{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(p_k\hat{Q}_\epsilon\right)
   \quad (\because \text{induction hypothesis}) \\
&= \left(\left(1 - 2\epsilon_{k+1}\right)p_k\right)\hat{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(p_k\left(1 - 2\epsilon_{k+1}\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}) \\
&= p_{k+1}\hat{Q}_\epsilon
   \quad (\because \blkref{def_finite_product_of_complex_numbers})
\end{aligned}`,
      ),
      paragraph([
        "so it also holds for ",
        math(String.raw`k+1`),
        ". Since ",
        math(String.raw`1 - 2\epsilon_\mu`),
        " is ",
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
        math(String.raw`|\epsilon|`),
        " copies of ",
        math(String.raw`-1`),
        " and the remaining number of copies of ",
        math(String.raw`+1`),
        ", so ",
        math(String.raw`p_{M_{\mathrm{col}}} = (-1)^{|\epsilon|}`),
        ". Below set ",
        math(String.raw`P := P_{M_{\mathrm{col}}}`),
        " and ",
        math(String.raw`c := \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}} \in \{+1,-1\}`),
        ". By (1)(3),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\hat{Q}_\epsilon
&= \hat\eta_\epsilon\hat{Q}_\epsilon
   \quad (\because \text{(1)}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}\right)\hat{Q}_\epsilon
   \quad (\because \text{(3)}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}\left((-1)^{|\epsilon|}(-1)^{|\epsilon|}\right)\right)\hat{Q}_\epsilon
   \quad (\because (-1)^{|\epsilon|}(-1)^{|\epsilon|} = \left((-1)(-1)\right)^{|\epsilon|} = 1^{|\epsilon|} = 1) \\
&= \left(\hat\eta_{(1,\dots,1)}\left((-1)^{M_{\mathrm{col}}-|\epsilon|}(-1)^{|\epsilon|}\right)(-1)^{|\epsilon|}\right)\hat{Q}_\epsilon
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: associativity of multiplication}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}(-1)^{|\epsilon|}\right)\hat{Q}_\epsilon
   \quad (\because \text{law of exponents for nonnegative exponents } z^{a}z^{b} = z^{a+b}\text{ (from }\blkref{def_power_of_complex_number}\text{ by induction on } b \text{)}) \\
&= c\left((-1)^{|\epsilon|}\hat{Q}_\epsilon\right)
   \quad (\because c\text{ as set, and }\blkref{scalar_multiple_is_associative}) \\
&= c\left(P\hat{Q}_\epsilon\right)
   \quad (\because \text{the above } P\hat{Q}_\epsilon = p_{M_{\mathrm{col}}}\hat{Q}_\epsilon = (-1)^{|\epsilon|}\hat{Q}_\epsilon)
\end{aligned}`,
      ),
      paragraph([
        "holds. The sum ",
        math(String.raw`\sum_\epsilon`),
        " is that of ",
        ref("def_sum_over_binary_words"),
        ". Using ",
        math(String.raw`\sum_\epsilon\hat{Q}_\epsilon = I`),
        " of ",
        ref("hat_joint_eigenspace_decomposition"),
        " (2),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon
&= \varepsilon I
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \varepsilon\sum_{\epsilon}\hat{Q}_\epsilon
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (2)}) \\
&= \sum_{\epsilon}\varepsilon\hat{Q}_\epsilon
   \quad (\because \blkref{sum_over_binary_words_distributes_in_right_factor}) \\
&= \sum_{\epsilon}c\left(P\hat{Q}_\epsilon\right)
   \quad (\because \text{the formula above applied at } 2^{M_{\mathrm{col}}} \text{ places simultaneously}) \\
&= \sum_{\epsilon}\left(cP\right)\hat{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(cP\right)\sum_{\epsilon}\hat{Q}_\epsilon
   \quad (\because \blkref{sum_over_binary_words_distributes_in_right_factor}) \\
&= \left(cP\right)I
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (2)}) \\
&= cP
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\hat{n}_\mu\right)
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
        "2026-12-10: (+) の側の epsilon_eigenvalue_on_check_Q と同じ鎖を (−) の側の Q̂_ε・n̂_μ・ψ̂_μ について置いた。使う性質（hat_joint_eigenspace_decomposition (1)〜(4)、hat_number_operator_idempotent (1)(2)、hat_number_operators_commute (1)(2)、epsilon_anticommutes_with_hat_Z_Y (3)(4)）は (+) の側と同じ形なので、鎖は記号を替えただけである。自己共役の添字（零モード μ = M_col と、M_col が偶数のときの μ = M_col/2）も場合に分けずに通る。この段階では η̂_{(1,…,1)} の値は決まっていない。それを決めるのが selection_rule_of_V_minus_off_critical_point である。数値検証: sagemath/check/epsilon_eigenvalue_on_hat_Q/。",
        "2026-12-10（レビューの直し）: (2) の q（零でなく Q̂_ϵq = q を満たす元）を、im Q̂_ϵ の零でない元を取って冪等性を当てる形から、hat_Q_has_nonzero_fixed_column（tr Q̂_ϵ = 1 ≠ 0 から零でない列を取る）を引く形に替えた。(1) は im Q̂_ϵ = ℂq（像が 1 次元であること）を εq ∈ ℂq を出すのに使うので、hat_joint_eigenspace_decomposition (4) の dim im Q̂_ϵ = 1 を引くまま残した。(+) の側の epsilon_eigenvalue_on_check_Q (1) も check_joint_eigenspace_decomposition (4) の次元を同じ形で使っており、(−) の側だけを別の筋にしないためである。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_hat_Q_image_sector_by_eta",
    kind: "claim",
    title: { tex: String.raw`\mathrm{im}\,\hat{Q}_\epsilon \text{: its sector is determined by } \hat\eta_\epsilon \text{}` },
    labels: ["hat_Q_image_sector_by_eta"],
    lean: ["Ising2D.HatFermiSetup.hat_Q_image_sector_by_eta", "Ising2D.two_ne_zero_complex_of_real", "Ising2D.eq_zero_of_mem_even_of_mem_odd", "Ising2D.HatFermiSetup.Qproj_mulVec_of_mem_image", "Ising2D.HatFermiSetup.epsilon_mulVec_of_mem_image", "Ising2D.HatFermiSetup.one_le", "Ising2D.HatFermiSetup.image_subset_odd_of_eta_eq_neg_one", "Ising2D.HatFermiSetup.image_subset_even_of_eta_eq_one", "Ising2D.HatFermiSetup.eta_eq_neg_one_of_image_subset_odd", "Ising2D.HatFermiSetup.eta_eq_one_of_image_subset_even"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ". For ",
        math(String.raw`\hat{Q}_\epsilon`),
        " of ",
        ref("hat_joint_eigenspace_decomposition"),
        ", ",
        math(String.raw`\hat\eta_\epsilon \in \{+1,-1\}`),
        " of ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1), ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " of ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", and ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " of ",
        ref("def_odd_eigenvectors_of_epsilon"),
        ", the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}
\iff \hat\eta_\epsilon = -1`),
        ],
        [
          math(String.raw`\text{(2)}\quad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}
\iff \hat\eta_\epsilon = +1`),
        ],
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For ",
        math(String.raw`\sigma \in \{1,-1\} \subset \mathbb{R}`),
        ", we show that if ",
        math(String.raw`\hat\eta_\epsilon = \sigma_{\mathbb{C}}`),
        ", then ",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " satisfies ",
        math(String.raw`\varepsilon y = \sigma_{\mathbb{C}}y`),
        ". Take ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " with ",
        math(String.raw`y = \hat{Q}_\epsilon x`),
        " (column vectors are matrices with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " rows and 1 column in the sense of ",
        ref("mat_mult"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon y
&= \hat{Q}_\epsilon\left(\hat{Q}_\epsilon x\right)
&&(\because\ y = \hat{Q}_\epsilon x \text{ as chosen}) \\
&= \left(\hat{Q}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \blkref{mat_mult_associative}) \\
&= \hat{Q}_\epsilon x
&&(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(1):}\ \hat{Q}_\epsilon^2 = \hat{Q}_\epsilon) \\
&= y
&&(\because\ y = \hat{Q}_\epsilon x \text{ as chosen})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\hat{Q}_\epsilon y\right)
&&(\because\ \text{the preceding chain: } \hat{Q}_\epsilon y = y) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)y
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\hat\eta_\epsilon\hat{Q}_\epsilon\right)y
&&(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(1)}) \\
&= \hat\eta_\epsilon\left(\hat{Q}_\epsilon y\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \hat\eta_\epsilon,\ A \to \hat{Q}_\epsilon,\ B \to y)) \\
&= \hat\eta_\epsilon y
&&(\because\ \text{the preceding chain: } \hat{Q}_\epsilon y = y) \\
&= \sigma_{\mathbb{C}}y
&&(\because\ \hat\eta_\epsilon = \sigma_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph([
        "The direction ",
        math(String.raw`\Leftarrow`),
        " of (1). Let ",
        math(String.raw`\hat\eta_\epsilon = -1_{\mathbb{C}}`),
        " and take ",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= (-1_{\mathbb{C}})\,y
&&(\because\ \text{the Preparation}\ (\sigma \to -1)) \\
&= -y
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\ (A \to y)\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "By ",
        ref("def_odd_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`y \in \mathcal{F}^{(-)}`),
        ". Since ",
        math(String.raw`y`),
        " is arbitrary, ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        ".",
      ]),
      paragraph([
        "The direction ",
        math(String.raw`\Leftarrow`),
        " of (2). Let ",
        math(String.raw`\hat\eta_\epsilon = 1_{\mathbb{C}}`),
        " and take ",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= 1_{\mathbb{C}}\,y
&&(\because\ \text{the Preparation}\ (\sigma \to 1)) \\
&= y
&&(\because\ \blkref{scalar_multiple_by_one}\ (A \to y))
\end{aligned}`,
      ),
      paragraph([
        "By ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`y \in \mathcal{F}^{(+)}`),
        ". Since ",
        math(String.raw`y`),
        " is arbitrary, ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}`),
        ".",
      ]),
      paragraph([
        "The direction ",
        math(String.raw`\Rightarrow`),
        " of (1)(2). First we show that an element ",
        math(String.raw`y`),
        " of ",
        math(String.raw`\mathcal{F}^{(+)} \cap \mathcal{F}^{(-)}`),
        " is the zero vector. Set ",
        math(String.raw`2_{\mathbb{C}} := 1_{\mathbb{C}} + 1_{\mathbb{C}}`),
        ". Write the entries of ",
        math(String.raw`y`),
        " as ",
        math(String.raw`y_i \in \mathbb{C}`),
        " (",
        math(String.raw`i \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        "). By ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`\varepsilon y = y`),
        ", and by ",
        ref("def_odd_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`\varepsilon y = -y`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
y_i
&= (\varepsilon y)_i
&&(\because\ \varepsilon y = y\ \text{from the right-hand side to the left-hand side}) \\
&= (-y)_i
&&(\because\ \varepsilon y = -y) \\
&= -y_i
&&(\because\ \blkref{def_matrix_negation})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
2_{\mathbb{C}}
&= 1_{\mathbb{C}} + 1_{\mathbb{C}}
&&(\because\ 2_{\mathbb{C}}\ \text{as set}) \\
&= (1 + 1)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to 1,\ b \to 1)) \\
&= (2)_{\mathbb{C}}
&&(\because\ \blkref{def_real_two}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "Suppose that ",
        math(String.raw`(2)_{\mathbb{C}} = 0_{\mathbb{C}} = (0)_{\mathbb{C}}`),
        ". Then by ",
        ref("inclusion_rr_to_cc_is_injective"),
        " we get ",
        math(String.raw`2 = 0`),
        ", which contradicts ",
        ref("real_two_is_nonzero"),
        ". Hence ",
        math(String.raw`2_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        ", and by ",
        ref("complex_numbers_form_a_field"),
        ", ",
        math(String.raw`2_{\mathbb{C}}`),
        " has a multiplicative inverse ",
        math(String.raw`2_{\mathbb{C}}^{-1}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
y_i
&= 1_{\mathbb{C}}\,y_i
&&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}\ \text{, from the right-hand side to the left-hand side}) \\
&= \left(2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}}\right)y_i
&&(\because\ 2_{\mathbb{C}}\ \text{: multiplicative inverse; }\blkref{complex_numbers_form_a_field}\ \text{, from the right-hand side to the left-hand side}) \\
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,y_i\right)
&&(\because\ \mathbb{C}\ \text{: associativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= 2_{\mathbb{C}}^{-1}\left(\left(1_{\mathbb{C}} + 1_{\mathbb{C}}\right)y_i\right)
&&(\because\ 2_{\mathbb{C}}\ \text{as set}) \\
&= 2_{\mathbb{C}}^{-1}\left(1_{\mathbb{C}}\,y_i + 1_{\mathbb{C}}\,y_i\right)
&&(\because\ \mathbb{C}\ \text{: distributivity; }\blkref{complex_numbers_form_a_field}) \\
&= 2_{\mathbb{C}}^{-1}\left(y_i + y_i\right)
&&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}\ \text{, applied at 2 places simultaneously}) \\
&= 2_{\mathbb{C}}^{-1}\left((-y_i) + y_i\right)
&&(\because\ \text{the preceding chain:}\ y_i = -y_i\ \text{, applied to the first term}) \\
&= 2_{\mathbb{C}}^{-1}\,0_{\mathbb{C}}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to y_i)) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z \to 2_{\mathbb{C}}^{-1}))
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`y`),
        " is the zero vector.",
      ]),
      paragraph([
        "Next, by ",
        ref("hat_Q_has_nonzero_fixed_column"),
        ", we can take ",
        math(String.raw`q`),
        " that is not the zero vector and satisfies ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        ", and since ",
        math(String.raw`q = \hat{Q}_\epsilon q`),
        ", ",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        ". The direction ",
        math(String.raw`\Rightarrow`),
        " of (1): let ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        ", and assume ",
        math(String.raw`\hat\eta_\epsilon = +1`),
        ". By the direction ",
        math(String.raw`\Leftarrow`),
        " of (2), ",
        math(String.raw`q \in \mathcal{F}^{(+)}`),
        ", and by the assumption, ",
        math(String.raw`q \in \mathcal{F}^{(-)}`),
        ", so by what we showed above, ",
        math(String.raw`q`),
        " is the zero vector, which contradicts the choice of ",
        math(String.raw`q`),
        ". Since ",
        math(String.raw`\hat\eta_\epsilon \in \{+1,-1\}`),
        ", ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        ". The direction ",
        math(String.raw`\Rightarrow`),
        " of (2) is the same: under ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}`),
        ", assuming ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        ", the direction ",
        math(String.raw`\Leftarrow`),
        " of (1) gives ",
        math(String.raw`q \in \mathcal{F}^{(-)}`),
        ", so ",
        math(String.raw`q`),
        " is the zero vector, a contradiction.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の max_eigenvector_in_even_sector (4) の「εQ̌ = Q̌ から im Q̌ ⊆ F^{(+)}」の鎖を、符号 η̂_ϵ が ±1 のどちらでも使える形にして (−) の側に置いた。逆向きは dim im Q̂_ϵ = 1（hat_joint_eigenspace_decomposition (4)）で零でない元を取り、F^{(+)} ∩ F^{(−)} = {0} から出す。数値検証: sagemath/check/hat_Q_image_sector_by_eta/。",
        "2026-12-10（レビューの直し）: 逆向きで零でない q ∈ im Q̂_ϵ を取るところを、dim im Q̂_ϵ = 1（次元の一般論）ではなく hat_Q_has_nonzero_fixed_column（tr Q̂_ϵ = 1 ≠ 0 から Q̂_ϵ の零でない列を取り、Q̂_ϵq = q）から取る形に替えた。主張は変えていない。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_trace_of_epsilon_V_minus_via_hat_eigenvalues",
    kind: "claim",
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
\text{ expressed in terms of } \hat\eta_{(1,\dots,1)} \text{}`,
    },
    labels: ["trace_of_epsilon_V_minus_via_hat_eigenvalues"],
    lean: ["Ising2D.HatFermiSetup.trace_of_epsilon_V_minus_via_hat_eigenvalues", "Ising2D.HatFermiSetup.hatTraceFactor_def", "Ising2D.HatFermiSetup.hatTraceFactor", "Ising2D.HatFermiSetup.hatH_mem", "Ising2D.HatFermiSetup.hatH_ofReal", "Ising2D.HatFermiSetup.trace_epsilon_mul_VMinus_step1", "Ising2D.HatFermiSetup.binWordSum_Qproj", "Ising2D.HatFermiSetup.eta_mul_minusLambda_eq_hatT_mul_hatH", "Ising2D.HatFermiSetup.hatT_eq_prod_hatW_mul", "Ising2D.HatFermiSetup.minusLambda_finsetOfBinWord", "Ising2D.HatFermiSetup.sum_hatT_eq_hatTraceFactor", "Ising2D.HatFermiSetup.trace_epsilon_mul_VMinus_step5_rows_one_to_six", "Ising2D.HatFermiSetup.trace_epsilon_mul_VMinus_step5", "Ising2D.HatFermiSetup.card_finsetOfBinWord", "Ising2D.hatU_prod_eq_neg_one_pow", "Ising2D.hatU_prod_univ_eq_neg_one_pow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\hat\eta_{(1,\dots,1)} \in \{+1,-1\}`),
        " of ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1) (the elements ",
        math(String.raw`1_{\mathbb{C}}`),
        " and ",
        math(String.raw`-1_{\mathbb{C}}`),
        " of ",
        math(String.raw`\mathbb{C}`),
        "), ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_second_transfer_matrix_prefactor"),
        ", and ",
        math(String.raw`\hat\varepsilon_\mu \in \mathbb{R}`),
        " (",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        ") of ",
        ref("def_hat_epsilon"),
        ", set",
      ]),
      displayMath(
        String.raw`\hat\varkappa := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right) \in \mathbb{R}`,
      ),
      paragraph([
        "Here the product is the finite product of real numbers of ",
        ref("def_finite_product_of_real_numbers"),
        " (",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "), and ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " is the inclusion of ",
        ref("inclusion_rr_to_cc"),
        ". Then",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\varepsilon\,V^{(-)}\right)
= \hat\eta_{(1,\dots,1)}\,\hat\varkappa_{\mathbb{C}}`,
      ),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "The matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " is the integer power ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " of ",
        ref("def_power_of_integer"),
        ", and by ",
        ref("power_of_two_in_integers_is_at_least_one"),
        " we have ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        ". When the definition and the properties of the trace are applied below to the matrix size ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        ", this fulfills the premise that the matrix size is at least 1.",
      ]),
      paragraph([
        "Preparation. Sums of matrices over ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        " are those of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        "), sums of complex numbers are those of ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        ", and sums of real numbers are those of ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        " (both with ",
        math(String.raw`r \to M_{\mathrm{col}}`),
        ") (by ",
        ref("def_hat_index_set"),
        ", ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "). The scalar multiple of a matrix ",
        math(String.raw`\hat\Lambda_\epsilon\hat{Q}_\epsilon`),
        " by ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        " of ",
        ref("eigenvalues_of_V_minus"),
        " is read as the scalar multiple ",
        math(String.raw`\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat{Q}_\epsilon`),
        " (",
        ref("def_matrix_scalar_multiple"),
        ") by the image under ",
        ref("inclusion_rr_to_cc"),
        ". ",
        math(String.raw`\pm 1_{\mathbb{C}}`),
        " is the shorthand ",
        math(String.raw`r_{\mathbb{C}}`),
        " from ",
        ref("inclusion_rr_to_cc"),
        " with ",
        math(String.raw`r \to \pm 1`),
        ". Since ",
        math(String.raw`\hat\eta_{(1,\dots,1)} \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        ", take ",
        math(String.raw`\hat{h} \in \{1,-1\} \subset \mathbb{R}`),
        " such that ",
        math(String.raw`\hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}`),
        ". For ",
        math(String.raw`e \in \{0,1\}`),
        " set ",
        math(String.raw`\hat{u}^{(1)} := 1,\ \hat{u}^{(0)} := -1 \in \mathbb{R}`),
        ", and for ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " and ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " set ",
        math(String.raw`|\epsilon|_k := \#\{\mu \in \{1,\dots,k\} \mid \epsilon_\mu = 1\}`),
        ". Then ",
        math(String.raw`|\epsilon|_{M_{\mathrm{col}}} = |\epsilon|`),
        ", ",
        math(String.raw`|\epsilon|_1 = \epsilon_1`),
        ", ",
        math(String.raw`|\epsilon|_{k+1} = |\epsilon|_k + \epsilon_{k+1}`),
        ", and ",
        math(String.raw`0 \le |\epsilon|_k \le k`),
        " (by the definition of the count).",
      ]),
      paragraph([
        "Step 1 (decomposition of the trace).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \mathrm{tr}\!\left(\left(\varepsilon V^{(-)}\right)I\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \varepsilon V^{(-)})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}\!\left(\left(\varepsilon V^{(-)}\right)\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(2) from the right-hand side to the left-hand side}\bigr)\\
&= \mathrm{tr}\!\left(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\left(\varepsilon V^{(-)}\right)\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to \varepsilon V^{(-)},\ X_\epsilon \to \hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\varepsilon V^{(-)}\right)\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_sum_over_binary_words}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ B_\epsilon \to (\varepsilon V^{(-)})\hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\varepsilon\left(V^{(-)}\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{mat_mult_associative}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\varepsilon\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{:}\ V^{(-)}\hat{Q}_\epsilon = \hat\Lambda_\epsilon\hat{Q}_\epsilon\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\left(\varepsilon\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ A \to \varepsilon,\ B \to \hat{Q}_\epsilon)\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\left(\hat\eta_\epsilon\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(1):}\ \varepsilon\hat{Q}_\epsilon = \hat\eta_\epsilon\hat{Q}_\epsilon\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon\right)\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ b \to \hat\eta_\epsilon,\ A \to \hat{Q}_\epsilon)\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon\right)\mathrm{tr}\!\left(\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_scalar_multiple}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat\eta_\epsilon,\ A \to \hat{Q}_\epsilon)\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon\right)1_{\mathbb{C}}
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(4):}\ \mathrm{tr}(\hat{Q}_\epsilon) = 1\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field}\ \text{applied to each term simultaneously}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat\eta_\epsilon\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication, applied to each term simultaneously}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (expressing the power of the sign as the inclusion of a product of real numbers). Fix ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ". For ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " we show ",
        math(String.raw`\Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}} = \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}`),
        " (the power is that of ",
        ref("def_power_of_complex_number"),
        ") by induction on ",
        math(String.raw`k`),
        ". For ",
        math(String.raw`k = 1`),
        ": if ",
        math(String.raw`\epsilon_1 = 1`),
        ", then ",
        math(String.raw`|\epsilon|_1 = 1`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \left(\hat{u}^{(\epsilon_1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \left(\hat{u}^{(1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_1 = 1\bigr)\\
&= (1)_{\mathbb{C}}
&&\bigl(\because\ \hat{u}^{(1)} := 1\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\bigr)\\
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
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \left(\hat{u}^{(\epsilon_1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \left(\hat{u}^{(0)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_1 = 0\bigr)\\
&= (-1)_{\mathbb{C}}
&&\bigl(\because\ \hat{u}^{(0)} := -1\bigr)\\
&= -1_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\bigr)\\
&= 1_{\mathbb{C}}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{0}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^0 := 1_{\mathbb{C}}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^m z\ (m \to 0)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1-|\epsilon|_1}
&&\bigl(\because\ |\epsilon|_1 = 0\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Suppose the claim holds for ",
        math(String.raw`k < M_{\mathrm{col}}`),
        ". If ",
        math(String.raw`\epsilon_{k+1} = 1`),
        ", then ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{k+1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \Bigl(\Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat{u}^{(\epsilon_{k+1})}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_{k+1} = 1\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}(1)_{\mathbb{C}}
&&\bigl(\because\ \hat{u}^{(1)} := 1\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}1_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k+1)-|\epsilon|_{k+1}}
&&\bigl(\because\ (k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k\bigr)
\end{aligned}`,
      ),
      paragraph([
        "If ",
        math(String.raw`\epsilon_{k+1} = 0`),
        ", then ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{k+1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \Bigl(\Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat{u}^{(\epsilon_{k+1})}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(0)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_{k+1} = 0\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}(-1)_{\mathbb{C}}
&&\bigl(\because\ \hat{u}^{(0)} := -1\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{: the shorthand}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k-|\epsilon|_k)+1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^{m+1} := z^m z\ (m \to k - |\epsilon|_k)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k+1)-|\epsilon|_{k+1}}
&&\bigl(\because\ (k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1\bigr)
\end{aligned}`,
      ),
      paragraph([
        "so the claim also holds for ",
        math(String.raw`k+1`),
        ". From ",
        math(String.raw`k = M_{\mathrm{col}}`),
        " and ",
        math(String.raw`|\epsilon|_{M_{\mathrm{col}}} = |\epsilon|`),
        " we get ",
        math(String.raw`\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}} = \left(-1_{\mathbb{C}}\right)^{M_{\mathrm{col}}-|\epsilon|}`),
        ".",
      ]),
      paragraph([
        "Step 3 (expressing each term as the inclusion of a real number). For ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " set ",
        math(String.raw`\hat{t}_\epsilon := \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon \in \mathbb{R}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_\epsilon\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&= \left(\hat\eta_{(1,\dots,1)}\left(-1_{\mathbb{C}}\right)^{M_{\mathrm{col}}-|\epsilon|}\right)\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(3)}\bigr)\\
&= \Bigl(\hat\eta_{(1,\dots,1)}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\Bigr)\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \text{the formula of Step 2 with}\ k = M_{\mathrm{col}}\ \text{, from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\hat{h}_{\mathbb{C}}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\Bigr)\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \hat{h}\ \text{as chosen}\ \hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\hat{h}\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \bigl(a \to \hat{h},\ b \to \textstyle\prod_{\mu}\hat{u}^{(\epsilon_\mu)}\bigr)\bigr)\\
&= \Bigl(\Bigl(\hat{h}\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \bigl(a \to \hat{h}\textstyle\prod_{\mu}\hat{u}^{(\epsilon_\mu)},\ b \to \hat\Lambda_\epsilon\bigr)\bigr)\\
&= \Bigl(\Bigl(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon\Bigr)\hat{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{:}\ (ab)c = (bc)a\ \text{(commutativity and associativity of multiplication)}\bigr)\\
&= \left(\hat{t}_\epsilon\hat{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \hat{t}_\epsilon\ \text{as set}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 4 (decomposing the sum of real numbers into a product). For ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " and ",
        math(String.raw`e \in \{0,1\}`),
        " set ",
        math(String.raw`\hat{w}_\mu^{(e)} := \hat{u}^{(e)}\exp\!\left(\hat\varepsilon_\mu\left(e - \tfrac12\right)\right) \in \mathbb{R}`),
        ". Here ",
        math(String.raw`\exp`),
        " is the real exp of ",
        ref("def_scalar_exp"),
        ", and ",
        math(String.raw`\mathbb{R}`),
        " is used because its value is a limit of partial sums (escape via the evaluation of the exponential). For ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{t}_\epsilon
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon
&&\bigl(\because\ \hat{t}_\epsilon\ \text{as set}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)
   \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{: the definition of}\ \hat\Lambda_\epsilon\ \text{}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)
   \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&\bigl(\because\ \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \hat\varepsilon_\mu(\epsilon_\mu - \tfrac12))\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   \Bigl(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\prod_{\mu=1}^{M_{\mathrm{col}}}\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{:}\ a(bc) = b(ac)\ \text{(commutativity and associativity of multiplication)}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   \prod_{\mu=1}^{M_{\mathrm{col}}}\left(\hat{u}^{(\epsilon_\mu)}\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{finite_product_of_real_products}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \hat{u}^{(\epsilon_\mu)},\ y_j \to \exp(\hat\varepsilon_\mu(\epsilon_\mu - \tfrac12)))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}
&&\bigl(\because\ \hat{w}_\mu^{(e)}\ \text{as set}\ (e \to \epsilon_\mu)\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "We substitute this into each term of the sum.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{t}_\epsilon
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \text{the preceding chain applied to each term simultaneously}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ \bigl(r \to M_{\mathrm{col}},\ x_\epsilon \to \textstyle\prod_{\mu} \hat{w}_\mu^{(\epsilon_\mu)},\ c \to (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\hat{w}_\mu^{(1)} + \hat{w}_\mu^{(0)}\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}},\ j \to \mu,\ a_j^{(e)} \to \hat{w}_\mu^{(e)})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\hat{u}^{(1)}\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + \hat{u}^{(0)}\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \hat{w}_\mu^{(e)}\ \text{as set}\ (e \to 1,\ e \to 0)\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(1\cdot\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \hat{u}^{(1)} := 1,\ \hat{u}^{(0)} := -1\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{: multiplicative identity}\ 1\cdot x = x\ (x \to \exp(\hat\varepsilon_\mu(1 - \tfrac12)))\ \text{(}\blkref{set_and_algebra_notation}\text{) applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + \left(-\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to \exp(\hat\varepsilon_\mu(0 - \tfrac12)))\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) - \exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \exp(\hat\varepsilon_\mu(1 - \tfrac12)),\ z \to \exp(\hat\varepsilon_\mu(0 - \tfrac12)))\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right) - \exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_one_minus_half_is_half}\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right) - \exp\!\left(\hat\varepsilon_\mu\left(-\tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{:}\ 0 - a = -a\ (a \to \tfrac12)\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right) - \exp\!\left(-\left(\hat\varepsilon_\mu\cdot\tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to \hat\varepsilon_\mu,\ t \to \tfrac12)\ \text{applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\frac{\hat\varepsilon_\mu}{2}\right) - \exp\!\left(-\frac{\hat\varepsilon_\mu}{2}\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to \hat\varepsilon_\mu)\ \text{applied to the 2 places in each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}2\cdot\frac{\exp\!\left(\frac{\hat\varepsilon_\mu}{2}\right) - \exp\!\left(-\frac{\hat\varepsilon_\mu}{2}\right)}{2}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \bigl(b \to \exp\!\left(\tfrac{\hat\varepsilon_\mu}{2}\right) - \exp\!\left(-\tfrac{\hat\varepsilon_\mu}{2}\right)\bigr)\ \text{from the right-hand side to the left-hand side, applied to each factor simultaneously}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ \text{:}\ \sinh\ (x \to \tfrac{\hat\varepsilon_\mu}{2})\ \text{applied to each factor simultaneously, from the right-hand side to the left-hand side}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\bigr)\\
&= \hat\varkappa
&&\bigl(\because\ \hat\varkappa\ \text{as set}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 5 (the equality of the claim).",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat\eta_\epsilon\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain of Step 1}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\hat{t}_\epsilon\hat{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain of Step 3 applied to each term simultaneously}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat{t}_\epsilon\hat{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \hat{t}_\epsilon\hat{h})\bigr)\\
&= \Bigl(\Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat{t}_\epsilon\Bigr)\hat{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \hat{t}_\epsilon,\ c \to \hat{h})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(\hat\varkappa\hat{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{the chain of Step 4}\bigr)\\
&= \left(\hat{h}\hat\varkappa\right)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication}\bigr)\\
&= \hat{h}_{\mathbb{C}}\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \hat{h},\ b \to \hat\varkappa)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \hat\eta_{(1,\dots,1)}\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \hat{h}\ \text{as chosen}\ \hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}\bigr)
\end{aligned}`,
      ),
      paragraph(["which gives the claim."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の trace_of_epsilon_V_plus_via_check_eigenvalues の Step 1 から Step 5 を、(−) の側の Q̂_ε・Λ̂_ε（eigenvalues_of_V_minus）・η̂_ε（epsilon_eigenvalue_on_hat_Q）について置いた。(+) の側は γ(θ̃_μ) > 0 なので ϰ > 0 まで同じブロックで言えるが、(−) の側の ε̂_{M_col} = e(0) は負にも零にもなるので、ϰ̂ の符号は hat_varkappa_factorizes_through_zero_mode で零モードの因子を分けてから扱う。このブロックは等式だけを述べる。数値検証: sagemath/check/trace_of_epsilon_V_minus_via_hat_eigenvalues/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_hat_varkappa_factorizes_through_zero_mode",
    kind: "claim",
    title: { tex: String.raw`\hat\varkappa \text{: splitting off the zero-mode factor } 2\sinh(e(0)/2) \text{}` },
    labels: ["hat_varkappa_factorizes_through_zero_mode"],
    lean: ["Ising2D.HatFermiSetup.hat_varkappa_factorizes_through_zero_mode", "Ising2D.HatFermiSetup.hatTraceFactorNonzero", "Ising2D.HatFermiSetup.hatIdxOfFin_castSucc_val", "Ising2D.HatFermiSetup.nonzeroIndex_of_castSucc", "Ising2D.HatFermiSetup.hatIdxOfFin_last_val", "Ising2D.HatFermiSetup.hatTraceFactor_eq_mul_zero_mode_step1", "Ising2D.HatFermiSetup.gammaFn_thetaInteger_half_pos", "Ising2D.HatFermiSetup.sinh_gammaFn_thetaInteger_half_pos", "Ising2D.HatFermiSetup.two_sinh_gammaFn_thetaInteger_half_pos", "Ising2D.HatFermiSetup.prod_two_sinh_gammaFn_thetaInteger_half_pos", "Ising2D.HatFermiSetup.hatTraceFactorNonzero_pos_step2"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`\hat\varkappa \in \mathbb{R}`),
        " of ",
        ref("trace_of_epsilon_V_minus_via_hat_eigenvalues"),
        ". For the values of ",
        math(String.raw`\gamma`),
        " of ",
        ref("def_gamma_theta"),
        " at ",
        math(String.raw`\theta_\mu`),
        " (",
        ref("def_theta_integer_momentum"),
        ") and ",
        math(String.raw`e(0)`),
        " of ",
        ref("def_zero_mode_energy"),
        ", set",
      ]),
      displayMath(
        String.raw`\hat\varkappa^{\circ} := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right) \in \mathbb{R}`,
      ),
      paragraph([
        "(the product is that of ",
        ref("def_finite_product_of_real_numbers"),
        " (",
        math(String.raw`m \to M_{\mathrm{col}}-1`),
        "); since ",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        ", we have ",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        "). Then the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \hat\varkappa = \hat\varkappa^{\circ}\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)`),
        ],
        [math(String.raw`\text{(2)}\quad \hat\varkappa^{\circ} > 0`)],
      ]),
    ],
    proof: [
      paragraph([
        "(1). Set ",
        math(String.raw`P := (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}`),
        ". By ",
        ref("def_hat_epsilon"),
        ", for ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ} = \{1,\dots,M_{\mathrm{col}}-1\}`),
        " we have ",
        math(String.raw`\hat\varepsilon_\mu = \gamma(\theta_\mu)`),
        ", and for ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " we have ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\varkappa
&= P\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)
&&\bigl(\because\ \hat\varkappa\ \text{as set (}\blkref{trace_of_epsilon_V_minus_via_hat_eigenvalues}\text{) and}\ P\ \text{as set}\bigr)\\
&= P\left(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{\hat\varepsilon_{M_{\mathrm{col}}}}{2}\right)\right)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{: the inductive step}\ (m \to M_{\mathrm{col}}-1)\bigr)\\
&= P\left(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{\hat\varepsilon_{M_{\mathrm{col}}}}{2}\right)\right)
&&\bigl(\because\ \blkref{def_hat_epsilon}\ \text{: the case}\ \mu \in \hat{\mathcal{M}}^{\circ}\ \text{, applied to each factor simultaneously}\bigr)\\
&= P\left(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)\right)
&&\bigl(\because\ \blkref{def_hat_epsilon}\ \text{: the case}\ \mu = M_{\mathrm{col}}\ \text{}\bigr)\\
&= \Bigl(P\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \hat\varkappa^{\circ}\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \hat\varkappa^{\circ}\ \text{and}\ P\ \text{as set}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(2), the inequality. For ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        ", ",
        ref("gamma_theta_integer_momentum_positive"),
        " gives ",
        math(String.raw`\gamma(\theta_\mu) > 0`),
        ". The number ",
        math(String.raw`2`),
        " is ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " of ",
        ref("def_real_two"),
        ", and since ",
        math(String.raw`2 \neq 0`),
        " by ",
        ref("real_two_is_nonzero"),
        ", there is the multiplicative inverse ",
        math(String.raw`2^{-1} \in \mathbb{R}`),
        " (",
        math(String.raw`z \to 2`),
        ") of ",
        ref("def_real_quotient"),
        ". Applying ",
        ref("real_inverse_of_positive_is_positive"),
        " (",
        math(String.raw`a \to 2`),
        ") to ",
        math(String.raw`0 < 2`),
        " of ",
        ref("real_zero_less_than_two"),
        " gives ",
        math(String.raw`0 < 2^{-1}`),
        ". We obtain the following 5 chains.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\gamma(\theta_\mu)}{2}
&= \gamma(\theta_\mu)\cdot 2^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to \gamma(\theta_\mu),\ z \to 2)\bigr)\\
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{: a product of positive numbers is positive (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{), applied to }\gamma(\theta_\mu) > 0\ \text{and}\ 0 < 2^{-1}\ \text{}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(3):}\ \sinh x > 0\ (x \to \tfrac{\gamma(\theta_\mu)}{2})\ \text{, applied with the chain above}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{: a product of positive numbers is positive (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{), applied to }\blkref{real_zero_less_than_two}\ \text{:}\ 0 < 2\ \text{and the preceding chain}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \blkref{finite_product_of_positive_reals_is_positive}\ \bigl(m \to M_{\mathrm{col}}-1,\ j \to \mu,\ r_\mu \to 2\sinh(\tfrac{\gamma(\theta_\mu)}{2})\bigr)\ \text{, applied to the preceding chain for each}\ \mu\ \text{, namely}\ r_\mu > 0\ \text{}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\hat\varkappa^{\circ}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&&\bigl(\because\ \hat\varkappa^{\circ}\ \text{as set}\bigr)\\
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{: a product of positive numbers is positive (}\mathbb{R}\ \text{is an ordered field, }\blkref{set_and_algebra_notation}\text{), applied to }\blkref{def_second_transfer_matrix_prefactor}\ \text{:}\ (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}\ \text{and the preceding chain}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側では γ(θ̃_μ) > 0 がすべての μ で成り立つので ϰ > 0 がそのまま言えた（trace_of_epsilon_V_plus_via_check_eigenvalues (2)）。(−) の側では零モードの ε̂_{M_col} = e(0) だけが正にも負にも零にもなるので、その因子 2sinh(e(0)/2) を積の帰納の最後の段として分け、残りの M_col − 1 個の因子の積 ϰ̂° が正であることを (+) の側の Step 6 と同じ 5 つの鎖で示した。数値検証: sagemath/check/hat_varkappa_factorizes_through_zero_mode/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_difference_of_trace_bases_via_zero_mode_energy",
    kind: "claim",
    title: { tex: String.raw`2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1 \text{ expressed in terms of } \sinh(e(0)/2) \text{}` },
    labels: ["difference_of_trace_bases_via_zero_mode_energy"],
    lean: ["Ising2D.difference_of_trace_bases_via_zero_mode_energy"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", and use ",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_second_dual_coupling_constant"),
        " and ",
        math(String.raw`e(0) = 2(K_2^* - K_1) \in \mathbb{R}`),
        " of ",
        ref("def_zero_mode_energy"),
        ". Here ",
        math(String.raw`\exp`),
        " is the real exp of ",
        ref("def_scalar_exp"),
        ", and ",
        math(String.raw`\cosh, \sinh`),
        " are those of ",
        ref("def_cosh_sinh"),
        ". Then",
      ]),
      displayMath(
        String.raw`2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1
= 4\cosh K_2\,\exp(-K_2^*)\,\sinh\!\left(\frac{e(0)}{2}\right)`,
      ),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`c := \cosh K_2,\ s := \sinh K_2,\ t := \tanh K_2,\ p := \exp(K_1),\ n := \exp(-K_1) \in \mathbb{R}`),
        " (",
        math(String.raw`\tanh`),
        " is that of ",
        ref("def_positive_coupling_tanh"),
        "). By ",
        ref("def_positive_coupling_tanh"),
        ", ",
        math(String.raw`0 < t < 1`),
        ", so ",
        math(String.raw`t \in \mathbb{R}_{>0}`),
        "; by ",
        ref("cosh_sinh_basic_properties"),
        " (1) (",
        math(String.raw`x \to K_2`),
        "), ",
        math(String.raw`c > 0`),
        ", in particular ",
        math(String.raw`c \neq 0`),
        ".",
      ]),
      paragraph(["Step 1 (", math(String.raw`\exp(-2K_2^*) = t`), ")."]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-2K_2^*)
&= \exp\!\left((-2)\left(-\tfrac{1}{2}\log(\tanh K_2)\right)\right)
&&\bigl(\because\ \blkref{def_second_dual_coupling_constant}\ \text{:}\ K_2^* = -\tfrac{1}{2}\log(\tanh K_2)\bigr)\\
&= \exp\!\left((-2)\left(-\tfrac{1}{2}\log t\right)\right)
&&\bigl(\because\ t\ \text{as set}\bigr)\\
&= \exp\!\left(\left((-2)\left(-\tfrac{1}{2}\right)\right)\log t\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \exp\!\left(\left(2\cdot\tfrac{1}{2}\right)\log t\right)
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (a \to 2,\ b \to \tfrac{1}{2})\bigr)\\
&= \exp(1\cdot\log t)
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to 1)\bigr)\\
&= \exp(\log t)
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= t
&&\bigl(\because\ \blkref{def_real_logarithm_positive}\ \text{:}\ \exp(\log y) = y\ (y \to t)\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 2 (", math(String.raw`ct = s`), ")."]),
      displayMath(
        String.raw`\begin{aligned}
ct
&= c\cdot\frac{s}{c}
&&\bigl(\because\ \blkref{def_positive_coupling_tanh}\ \text{:}\ \tanh K_2 = \tfrac{\sinh K_2}{\cosh K_2}\bigr)\\
&= c\left(s\,c^{-1}\right)
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to s,\ z \to c)\bigr)\\
&= s\left(c\,c^{-1}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= s\cdot 1
&&\bigl(\because\ c \neq 0\ \text{: multiplicative inverse}\ c\,c^{-1} = 1\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= s
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 3 (for ",
        math(String.raw`x \in \mathbb{R}`),
        ", ",
        math(String.raw`\tfrac{2x}{2} = x`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{2x}{2}
&= (2x)\cdot\tfrac{1}{2}
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to 2x)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= x\left(2\cdot\tfrac{1}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= x\cdot 1
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to 1)\bigr)\\
&= x
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 4 (the equality of the claim)."]),
      displayMath(
        String.raw`\begin{aligned}
&2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1\\
&= 2(c - s)\cosh K_1 - 2\exp(K_2)\sinh K_1
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(1):}\ \cosh x - \sinh x = \exp(-x)\ (x \to K_2)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 2(c - s)\cosh K_1 - 2(c + s)\sinh K_1
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(1):}\ \cosh x + \sinh x = \exp(x)\ (x \to K_2)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 2(c - s)\,\frac{\exp(K_1) + \exp(-K_1)}{2} - 2(c + s)\,\frac{\exp(K_1) - \exp(-K_1)}{2}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ (x \to K_1)\ \text{applied at 2 places simultaneously}\bigr)\\
&= 2(c - s)\,\frac{p + n}{2} - 2(c + s)\,\frac{p - n}{2}
&&\bigl(\because\ p, n\ \text{as set}\bigr)\\
&= (c - s)\left(2\cdot\frac{p + n}{2}\right) - (c + s)\left(2\cdot\frac{p - n}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication (}\blkref{set_and_algebra_notation}\text{), applied to both terms simultaneously}\bigr)\\
&= (c - s)(p + n) - (c + s)(p - n)
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to p + n,\ b \to p - n)\ \text{applied to both terms simultaneously}\bigr)\\
&= (cp + cn - sp - sn) - (cp - cn + sp - sn)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity (}\blkref{set_and_algebra_notation}\text{), applied to both terms simultaneously}\bigr)\\
&= (cn + cn) - (sp + sp)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of addition and}\ x + (-x) = 0\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 2cn - 2sp
&&\bigl(\because\ \blkref{real_sum_of_two_equal_terms_is_twice}\ (a \to cn,\ a \to sp)\ \text{applied to both terms simultaneously}\bigr)\\
&= 2cn - 2(ct)p
&&\bigl(\because\ \text{Step 2:}\ ct = s\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 2c\,n - 2c\,(tp)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 2c\,(n - tp)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 2c\left(n - \exp(-2K_2^*)\,p\right)
&&\bigl(\because\ \text{Step 1:}\ \exp(-2K_2^*) = t\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 2c\left(\exp(-K_1) - \exp(-2K_2^*)\exp(K_1)\right)
&&\bigl(\because\ p, n\ \text{as set}\bigr)\\
&= 2c\left(\exp(-K_1) - \exp(-2K_2^* + K_1)\right)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R},\ x \to -2K_2^*,\ y \to K_1)\bigr)\\
&= 2c\left(\exp\!\left(-K_2^* + (K_2^* - K_1)\right) - \exp\!\left(-K_2^* + \left(-(K_2^* - K_1)\right)\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of addition and}\ x + (-x) = 0\ \text{(}\blkref{set_and_algebra_notation}\text{), applied to the two exponents}\bigr)\\
&= 2c\left(\exp(-K_2^*)\exp(K_2^* - K_1) - \exp(-K_2^*)\exp(-(K_2^* - K_1))\right)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R})\ \text{from the right-hand side to the left-hand side, applied to the 2 terms simultaneously}\bigr)\\
&= 2c\exp(-K_2^*)\left(\exp(K_2^* - K_1) - \exp(-(K_2^* - K_1))\right)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 2c\exp(-K_2^*)\left(2\cdot\frac{\exp(K_2^* - K_1) - \exp(-(K_2^* - K_1))}{2}\right)
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to \exp(K_2^* - K_1) - \exp(-(K_2^* - K_1)))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 2c\exp(-K_2^*)\left(2\sinh\!\left(K_2^* - K_1\right)\right)
&&\bigl(\because\ \blkref{def_cosh_sinh}\ (x \to K_2^* - K_1)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 4c\exp(-K_2^*)\sinh\!\left(K_2^* - K_1\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication and}\ 2\cdot 2 = 4\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= 4c\exp(-K_2^*)\sinh\!\left(\frac{2(K_2^* - K_1)}{2}\right)
&&\bigl(\because\ \text{Step 3}\ (x \to K_2^* - K_1)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 4c\exp(-K_2^*)\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \blkref{def_zero_mode_energy}\ \text{:}\ e(0) = 2(K_2^* - K_1)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 4\cosh K_2\,\exp(-K_2^*)\,\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ c\ \text{as set}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: trace_of_epsilon_V_minus の右辺の二つの底 2exp(−K_2)cosh K_1 と 2exp(K_2)sinh K_1 の差が、零モードの符号つきエネルギー e(0) の sinh(e(0)/2) に正の数 4cosh K_2·exp(−K_2^*) を掛けたものになることを置いた。selection_rule_of_V_minus_off_critical_point で、固有値の側のトレースが持つ因子 2sinh(e(0)/2)（hat_varkappa_factorizes_through_zero_mode）と突き合わせるのに使う。鍵は exp(−2K_2^*) = tanh K_2（第二の双対結合定数の定義）である。数値検証: sagemath/check/difference_of_trace_bases_via_zero_mode_energy/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_difference_of_real_powers_factors_through_difference",
    kind: "claim",
    title: { tex: String.raw`a^m - b^m = (a - b)S \text{ with } S > 0` },
    labels: ["difference_of_real_powers_factors_through_difference"],
    lean: ["Ising2D.difference_of_real_powers_factors_through_difference"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`a, b \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        ". Here ",
        math(String.raw`\prod_{j=1}^{m} a`),
        " is the finite product of ",
        ref("def_finite_product_of_real_numbers"),
        " (",
        math(String.raw`r_j \to a`),
        "), and the difference is that of ",
        ref("def_real_difference"),
        ". Then",
      ]),
      displayMath(
        String.raw`\prod_{j=1}^{m} a - \prod_{j=1}^{m} b = (a - b)\,S`,
      ),
      paragraph([
        "holds for some ",
        math(String.raw`S \in \mathbb{R}_{>0}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "By induction on ",
        math(String.raw`m`),
        ". For ",
        math(String.raw`m = 1`),
        ", set ",
        math(String.raw`S := 1 \in \mathbb{R}`),
        ". Since ",
        math(String.raw`\mathbb{R}`),
        " is an ordered field (",
        ref("set_and_algebra_notation"),
        "), ",
        math(String.raw`S = 1 > 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{1} a - \prod_{j=1}^{1} b
&= a - b
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{: the base case, applied at 2 places simultaneously}\bigr)\\
&= (a - b)\cdot 1
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{(}\blkref{set_and_algebra_notation}\text{), from the right-hand side to the left-hand side}\bigr)\\
&= (a - b)\,S
&&\bigl(\because\ S\ \text{as set}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Suppose that for ",
        math(String.raw`m`),
        ", ",
        math(String.raw`S_m \in \mathbb{R}_{>0}`),
        " satisfies ",
        math(String.raw`\prod_{j=1}^{m} a - \prod_{j=1}^{m} b = (a - b)S_m`),
        ", and set ",
        math(String.raw`A := \prod_{j=1}^{m} a`),
        ", ",
        math(String.raw`B := \prod_{j=1}^{m} b`),
        ", and ",
        math(String.raw`S_{m+1} := a S_m + B \in \mathbb{R}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{m+1} a - \prod_{j=1}^{m+1} b
&= \Bigl(\prod_{j=1}^{m} a\Bigr)a - \Bigl(\prod_{j=1}^{m} b\Bigr)b
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{: the inductive step, applied at 2 places simultaneously}\bigr)\\
&= A\,a - B\,b
&&\bigl(\because\ A, B\ \text{as set}\bigr)\\
&= (aA - aB) + (aB - bB)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity of multiplication and}\ aB + (-(aB)) = 0\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= a(A - B) + (a - b)B
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity (}\blkref{set_and_algebra_notation}\text{), applied to both terms simultaneously}\bigr)\\
&= a\bigl((a - b)S_m\bigr) + (a - b)B
&&\bigl(\because\ \text{induction hypothesis}\bigr)\\
&= (a - b)(a S_m) + (a - b)B
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (a - b)\left(a S_m + B\right)
&&\bigl(\because\ \mathbb{R}\ \text{: distributivity (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (a - b)\,S_{m+1}
&&\bigl(\because\ S_{m+1}\ \text{as set}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
&a S_m > 0
&&\bigl(\because\ a > 0\ \text{and}\ S_m > 0\ \text{, with the fact that in the ordered field}\ \mathbb{R}\ \text{a product of positive numbers is positive (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&B > 0
&&\bigl(\because\ \blkref{finite_product_of_positive_reals_is_positive}\ (r_j \to b)\ \text{applied to}\ b > 0\ \text{}\bigr)\\
&S_{m+1} = a S_m + B > 0
&&\bigl(\because\ \text{the 2 lines above, with the fact that in the ordered field}\ \mathbb{R}\ \text{a sum of positive numbers is positive (}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`S_{m+1} \in \mathbb{R}_{>0}`),
        " satisfies the claim for the case ",
        math(String.raw`m+1`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: trace_of_epsilon_V_minus の右辺 a^{M_col} − b^{M_col} の符号を、底の差 a − b の符号へ帰着させるために置いた。S は a^{m−1} + a^{m−2}b + ⋯ + b^{m−1} に等しいが、和の記号を持ち込まずに帰納法で正の数として作る。数値検証: sagemath/check/difference_of_real_powers_factors_through_difference/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_theorem_selection_rule_of_V_minus_off_critical_point",
    kind: "theorem",
    standing: "mainTheorem",
    title: { tex: String.raw`e(0) \neq 0 \text{: the selection rule on the } (-) \text{ side}` },
    labels: ["selection_rule_of_V_minus_off_critical_point"],
    lean: ["Ising2D.HatFermiSetup.selection_rule_of_V_minus_off_critical_point", "Ising2D.zeroModeEnergy_half_ne_zero", "Ising2D.sinh_zeroModeEnergy_half_ne_zero", "Ising2D.traceBaseCosh_pos", "Ising2D.traceBaseSinh_pos", "Ising2D.traceDifferenceFactor_pos", "Ising2D.trace_bases_power_difference_eq_mul_sinh", "Ising2D.HatFermiSetup.traceDifferenceFactor_mul_sinh_ofReal_eq", "Ising2D.HatFermiSetup.traceDifferenceFactor_eq_two_hatH_mul", "Ising2D.HatFermiSetup.eta_univ_eq_one_of_zeroModeEnergy_ne_zero", "Ising2D.HatFermiSetup.eta_eq_neg_one_pow_of_eta_univ", "Ising2D.HatFermiSetup.image_sector_iff_neg_one_pow_of_eta_univ"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and suppose that ",
        math(String.raw`e(0)`),
        " of ",
        ref("def_zero_mode_energy"),
        " satisfies ",
        math(String.raw`e(0) \neq 0`),
        ". Then for ",
        math(String.raw`\hat{Q}_\epsilon`),
        " of ",
        ref("hat_joint_eigenspace_decomposition"),
        ", ",
        math(String.raw`\hat\eta_\epsilon`),
        " of ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        ", and ",
        math(String.raw`|\epsilon|`),
        ", the following hold.",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \hat\eta_{(1,\dots,1)} = +1`)],
        [
          math(String.raw`\text{(2)}\quad \hat\eta_\epsilon = (-1)^{M_{\mathrm{col}}-|\epsilon|}
\qquad \left(\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}\right)`),
        ],
        [
          math(String.raw`\text{(3)}\quad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}
\iff (-1)^{M_{\mathrm{col}}-|\epsilon|} = -1,
\qquad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}
\iff (-1)^{M_{\mathrm{col}}-|\epsilon|} = +1`),
          " (",
          math(String.raw`\mathcal{F}^{(-)}`),
          " of ",
          ref("def_odd_eigenvectors_of_epsilon"),
          " and ",
          math(String.raw`\mathcal{F}^{(+)}`),
          " of ",
          ref("def_even_eigenvectors_of_epsilon"),
          ").",
        ],
      ]),
      paragraph([
        "The power ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        " is, as in ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (3), the power in ",
        math(String.raw`\mathbb{C}`),
        " of ",
        ref("def_power_of_complex_number"),
        " (since ",
        math(String.raw`0 \leq |\epsilon| \leq M_{\mathrm{col}}`),
        ", the exponent is an element of ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`A := 2\exp(-K_2)\cosh K_1,\ B := 2\exp(K_2)\sinh K_1 \in \mathbb{R}`),
        ". By ",
        ref("real_exp_positive"),
        ", ",
        math(String.raw`\exp(-K_2) > 0`),
        " and ",
        math(String.raw`\exp(K_2) > 0`),
        "; by ",
        ref("cosh_sinh_basic_properties"),
        " (1) (",
        math(String.raw`x \to K_1`),
        "), ",
        math(String.raw`\cosh K_1 > 0`),
        "; applying (3) of the same block (",
        math(String.raw`x \to K_1`),
        ") to ",
        math(String.raw`K_1 > 0`),
        " gives ",
        math(String.raw`\sinh K_1 > 0`),
        "; and by ",
        ref("real_zero_less_than_two"),
        ", ",
        math(String.raw`2 > 0`),
        ". Since in ",
        math(String.raw`\mathbb{R}`),
        " a product of positive numbers is positive (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, ",
        ref("set_and_algebra_notation"),
        "), we have ",
        math(String.raw`A > 0`),
        " and ",
        math(String.raw`B > 0`),
        ". By ",
        ref("difference_of_real_powers_factors_through_difference"),
        " (",
        math(String.raw`a \to A,\ b \to B,\ m \to M_{\mathrm{col}}`),
        "), take ",
        math(String.raw`S \in \mathbb{R}_{>0}`),
        " satisfying ",
        math(String.raw`\prod_{j=1}^{M_{\mathrm{col}}} A - \prod_{j=1}^{M_{\mathrm{col}}} B = (A - B)S`),
        ". Set ",
        math(String.raw`s := \sinh(e(0)/2) \in \mathbb{R}`),
        " and ",
        math(String.raw`q := 4\cosh K_2\,\exp(-K_2^*)\,S \in \mathbb{R}`),
        ". Since ",
        math(String.raw`4 = 2\cdot 2 > 0`),
        ", ",
        math(String.raw`\cosh K_2 > 0`),
        " (",
        ref("cosh_sinh_basic_properties"),
        " (1)), ",
        math(String.raw`\exp(-K_2^*) > 0`),
        " (",
        ref("real_exp_positive"),
        "), and ",
        math(String.raw`S > 0`),
        ", again because a product of positive numbers is positive, we have ",
        math(String.raw`q > 0`),
        ". We use ",
        math(String.raw`\hat\varkappa^{\circ} > 0`),
        " of ",
        ref("hat_varkappa_factorizes_through_zero_mode"),
        ". Since ",
        math(String.raw`\hat\eta_{(1,\dots,1)} \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        ", take ",
        math(String.raw`\hat{h} \in \{1,-1\} \subset \mathbb{R}`),
        " such that ",
        math(String.raw`\hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}`),
        ".",
      ]),
      paragraph([
        "Step 1 (",
        math(String.raw`s \neq 0`),
        "). Assume ",
        math(String.raw`e(0)/2 = 0`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
e(0)
&= 2\cdot\frac{e(0)}{2}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to e(0))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= 2\cdot 0
&&\bigl(\because\ \text{assumption}\ e(0)/2 = 0\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to 2)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "which contradicts ",
        math(String.raw`e(0) \neq 0`),
        "; hence ",
        math(String.raw`e(0)/2 \neq 0`),
        ". By the trichotomy of the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("set_and_algebra_notation"),
        "), either ",
        math(String.raw`e(0)/2 > 0`),
        " or ",
        math(String.raw`e(0)/2 < 0`),
        ". In the former case, ",
        ref("sinh_strictly_increasing"),
        " (",
        math(String.raw`x \to 0,\ y \to e(0)/2`),
        ") and ",
        ref("sinh_zero"),
        " give ",
        math(String.raw`0 = \sinh 0 < s`),
        "; in the latter case, ",
        ref("sinh_strictly_increasing"),
        " (",
        math(String.raw`x \to e(0)/2,\ y \to 0`),
        ") and ",
        ref("sinh_zero"),
        " give ",
        math(String.raw`s < \sinh 0 = 0`),
        ". In either case ",
        math(String.raw`s \neq 0`),
        ".",
      ]),
      paragraph(["Step 2 (expressing the direct-computation side as ", math(String.raw`qs`), ")."]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{M_{\mathrm{col}}} A - \prod_{j=1}^{M_{\mathrm{col}}} B
&= (A - B)\,S
&&\bigl(\because\ S\ \text{as chosen}\bigr)\\
&= \bigl(2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1\bigr)S
&&\bigl(\because\ A, B\ \text{as set}\bigr)\\
&= \Bigl(4\cosh K_2\,\exp(-K_2^*)\,\sinh\!\left(\frac{e(0)}{2}\right)\Bigr)S
&&\bigl(\because\ \blkref{difference_of_trace_bases_via_zero_mode_energy}\bigr)\\
&= \bigl(4\cosh K_2\,\exp(-K_2^*)\,S\bigr)\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= q\,s
&&\bigl(\because\ q, s\ \text{as set}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 3 (matching the two traces)."]),
      displayMath(
        String.raw`\begin{aligned}
(q\,s)_{\mathbb{C}}
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}} A - \prod_{j=1}^{M_{\mathrm{col}}} B\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 2, from the right-hand side to the left-hand side}\bigr)\\
&= \bigl(A^{M_{\mathrm{col}}} - B^{M_{\mathrm{col}}}\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{trace_of_epsilon_V_minus}\ \text{: the notation}\ x^{n} = \textstyle\prod_{j=1}^{n}x\ \text{from the right-hand side to the left-hand side, applied at 2 places simultaneously}\bigr)\\
&= \bigl(\left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} - \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}\bigr)_{\mathbb{C}}
&&\bigl(\because\ A, B\ \text{as set}\bigr)\\
&= \mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&&\bigl(\because\ \blkref{trace_of_epsilon_V_minus}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \hat\eta_{(1,\dots,1)}\,\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \blkref{trace_of_epsilon_V_minus_via_hat_eigenvalues}\bigr)\\
&= \hat{h}_{\mathbb{C}}\,\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \hat{h}\ \text{as chosen}\bigr)\\
&= \bigl(\hat{h}\,\hat\varkappa\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \hat{h},\ b \to \hat\varkappa)\bigr)\\
&= \Bigl(\hat{h}\,\Bigl(\hat\varkappa^{\circ}\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{hat_varkappa_factorizes_through_zero_mode}\ \text{(1)}\bigr)\\
&= \Bigl(\hat{h}\,\bigl(\hat\varkappa^{\circ}\cdot 2s\bigr)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ s\ \text{as set}\bigr)\\
&= \bigl(\bigl(2\hat{h}\,\hat\varkappa^{\circ}\bigr)s\bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Applying ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to qs,\ b \to (2\hat{h}\hat\varkappa^{\circ})s`),
        ") to the two ends of this chain gives ",
        math(String.raw`q\,s = (2\hat{h}\hat\varkappa^{\circ})s`),
        ". By ",
        math(String.raw`s \neq 0`),
        " of Step 1, ",
        math(String.raw`s`),
        " has the multiplicative inverse ",
        math(String.raw`s^{-1}`),
        " in ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("set_and_algebra_notation"),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= q\cdot 1
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{(}\blkref{set_and_algebra_notation}\text{), from the right-hand side to the left-hand side}\bigr)\\
&= q\left(s\,s^{-1}\right)
&&\bigl(\because\ s\ \text{: multiplicative inverse}\ s\,s^{-1} = 1\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= (q\,s)\,s^{-1}
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= \bigl((2\hat{h}\hat\varkappa^{\circ})s\bigr)s^{-1}
&&\bigl(\because\ \text{the preceding}\ q\,s = (2\hat{h}\hat\varkappa^{\circ})s\bigr)\\
&= (2\hat{h}\hat\varkappa^{\circ})\left(s\,s^{-1}\right)
&&\bigl(\because\ \mathbb{R}\ \text{: associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= (2\hat{h}\hat\varkappa^{\circ})\cdot 1
&&\bigl(\because\ s\ \text{: multiplicative inverse}\ s\,s^{-1} = 1\bigr)\\
&= 2\hat{h}\hat\varkappa^{\circ}
&&\bigl(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{(}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 4 ((1)). Assume ",
        math(String.raw`\hat{h} = -1`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= 2\hat{h}\hat\varkappa^{\circ}
&&\bigl(\because\ \text{Step 3}\bigr)\\
&= 2(-1)\hat\varkappa^{\circ}
&&\bigl(\because\ \text{assumption}\ \hat{h} = -1\bigr)\\
&= (-1)\bigl(2\hat\varkappa^{\circ}\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{: commutativity and associativity of multiplication (}\blkref{set_and_algebra_notation}\text{)}\bigr)\\
&= -\bigl(2\hat\varkappa^{\circ}\bigr)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to 2\hat\varkappa^{\circ})\bigr)\\
&< 0
&&\bigl(\because\ \blkref{real_negation_of_positive_is_negative}\ (a \to 2\hat\varkappa^{\circ})\ \text{applied to}\ 2\hat\varkappa^{\circ} > 0\ \text{below}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
&0 < 2
&&\bigl(\because\ \blkref{real_zero_less_than_two}\bigr)\\
&2\hat\varkappa^{\circ} > 0
&&\bigl(\because\ 0 < 2\ \text{and}\ \hat\varkappa^{\circ} > 0\ \text{, with the fact that in the ordered field}\ \mathbb{R}\ \text{a product of positive numbers is positive (}\blkref{set_and_algebra_notation}\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "hold. This contradicts the statement “",
        math(String.raw`q < 0`),
        " does not hold”, obtained by applying ",
        ref("real_less_than_is_asymmetric"),
        " (",
        math(String.raw`a \to 0,\ b \to q`),
        ") to ",
        math(String.raw`q > 0`),
        ". Since ",
        math(String.raw`\hat{h} \in \{1,-1\}`),
        ", we get ",
        math(String.raw`\hat{h} = 1`),
        ", and ",
        math(String.raw`\hat\eta_{(1,\dots,1)} = \hat{h}_{\mathbb{C}} = 1_{\mathbb{C}}`),
        ".",
      ]),
      paragraph(["Step 5 ((2))."]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_\epsilon
&= \hat\eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}-|\epsilon|}
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(3)}\bigr)\\
&= 1_{\mathbb{C}}\,(-1)^{M_{\mathrm{col}}-|\epsilon|}
&&\bigl(\because\ \text{(1)}\bigr)\\
&= (-1)^{M_{\mathrm{col}}-|\epsilon|}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 6 ((3)). By ",
        ref("hat_Q_image_sector_by_eta"),
        " (1), ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)} \iff \hat\eta_\epsilon = -1`),
        ", and by (2) the right-hand side is equivalent to ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|} = -1`),
        ". The same holds for ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " by ",
        ref("hat_Q_image_sector_by_eta"),
        " (2) and (2) above.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の max_eigenvector_in_even_sector (1)(2) に当たる主張を、(−) の側で e(0) ≠ 0 のもとで置いた。(+) の側は tr(εV^{(+)}) > 0 と ϰ > 0 を比べて符号を決めたが、(−) の側は両辺が同じ因子 sinh(e(0)/2) を持ち、その符号が e(0) の符号で変わる。そこで e(0) の符号で場合を分けず、直接計算の側を q·sinh(e(0)/2)（q > 0、difference_of_real_powers_factors_through_difference と difference_of_trace_bases_via_zero_mode_energy）、固有値の側を (2ĥϰ̂°)·sinh(e(0)/2)（ϰ̂° > 0、hat_varkappa_factorizes_through_zero_mode）と書き、sinh(e(0)/2) ≠ 0 で割って q = 2ĥϰ̂° から ĥ = 1 を出した。e(0) = 0 では両辺が 0 になって ĥ は決まらない。その場合は selection_rule_of_V_minus_at_critical_point で扱う。数値検証: sagemath/check/selection_rule_of_V_minus_off_critical_point/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_complex_one_ne_negative_complex_one",
    kind: "claim",
    title: { tex: String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}` },
    labels: ["complex_one_ne_negative_complex_one"],
    lean: ["Ising2D.complex_one_ne_negative_complex_one"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`1_{\mathbb{C}} \in \mathbb{C}`),
        " be the shorthand ",
        math(String.raw`r_{\mathbb{C}}`),
        " from ",
        ref("inclusion_rr_to_cc"),
        " with ",
        math(String.raw`r = 1 \in \mathbb{R}`),
        ", and let ",
        math(String.raw`-1_{\mathbb{C}}`),
        " be the additive inverse of ",
        math(String.raw`1_{\mathbb{C}}`),
        " (",
        ref("complex_numbers_form_a_field"),
        "). Then ",
        math(String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Let ",
        math(String.raw`0_{\mathbb{C}}, 2_{\mathbb{C}} \in \mathbb{C}`),
        " be the shorthand ",
        math(String.raw`r_{\mathbb{C}}`),
        " from ",
        ref("inclusion_rr_to_cc"),
        " with ",
        math(String.raw`r = 0, 2 \in \mathbb{R}`),
        ". Assume ",
        math(String.raw`1_{\mathbb{C}} = -1_{\mathbb{C}}`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2_{\mathbb{C}}
&= 1_{\mathbb{C}} + 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{one_plus_one_is_two_in_cc}\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \left(-1_{\mathbb{C}}\right) + 1_{\mathbb{C}}
&&\bigl(\because\ \text{assumption}\ 1_{\mathbb{C}} = -1_{\mathbb{C}}\ \text{applied to the first term}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 1_{\mathbb{C}})\bigr)
\end{aligned}`,
      ),
      paragraph([
        "By ",
        ref("inclusion_rr_to_cc_is_injective"),
        " (",
        math(String.raw`a \to 2,\ b \to 0`),
        "), ",
        math(String.raw`2 = 0`),
        ", which contradicts ",
        ref("real_two_is_nonzero"),
        ". Hence ",
        math(String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: selection_rule_of_V_minus_at_critical_point (3) と max_odd_sector_eigenvalue_of_V_minus (2) Step 2 に同じ形で書いていた 1_ℂ ≠ −1_ℂ の鎖を、一つの主張にして二か所から引く形にした。数値検証: sagemath/check/complex_one_ne_negative_complex_one/。",
        "2026-12-10（書式の直し）: 主張に現れない 0_ℂ・2_ℂ の置き方を、主張文から証明の冒頭へ移した。主張と証明の筋は変えていない。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_selection_rule_of_V_minus_at_critical_point",
    kind: "claim",
    title: { tex: String.raw`e(0) = 0 \text{: the selection rule on the } (-) \text{ side}` },
    labels: ["selection_rule_of_V_minus_at_critical_point"],
    lean: ["Ising2D.HatFermiSetup.selection_rule_of_V_minus_at_critical_point", "Ising2D.HatFermiSetup.hatIdxOfFin_last_eq_zeroIdx", "Ising2D.HatFermiSetup.hatIdxOfFin_castSucc_ne_zeroIdx", "Ising2D.HatFermiSetup.explicit_sum_insert_zeroIdx_eq", "Ising2D.HatFermiSetup.minusLambda_insert_zeroIdx_eq", "Ising2D.HatFermiSetup.eta_insert_zeroIdx", "Ising2D.HatFermiSetup.xor_image_subset_odd_insert_zeroIdx", "Ising2D.HatFermiSetup.exists_odd_image_with_same_minusLambda"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and suppose that ",
        math(String.raw`e(0)`),
        " of ",
        ref("def_zero_mode_energy"),
        " satisfies ",
        math(String.raw`e(0) = 0`),
        ". Let ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " satisfy ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        ", and set ",
        math(String.raw`\epsilon^\sharp := \epsilon[M_{\mathrm{col}}\to1]`),
        " (the notation of ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (2): the element obtained from ",
        math(String.raw`\epsilon`),
        " by replacing only its ",
        math(String.raw`M_{\mathrm{col}}`),
        "-th component with ",
        math(String.raw`1`),
        "). Then for ",
        math(String.raw`\hat{Q}_\epsilon`),
        " of ",
        ref("hat_joint_eigenspace_decomposition"),
        ", ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " of ",
        ref("eigenvalues_of_V_minus"),
        ", and ",
        math(String.raw`\hat\eta_\epsilon`),
        " of ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " the following hold.",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \hat\Lambda_{\epsilon^\sharp} = \hat\Lambda_\epsilon`)],
        [math(String.raw`\text{(2)}\quad \hat\eta_{\epsilon^\sharp} = -\hat\eta_\epsilon`)],
        [
          math(String.raw`\text{(3)}\quad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
          " or ",
          math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon^\sharp} \subseteq \mathcal{F}^{(-)}`),
          " holds, but not both (",
          math(String.raw`\mathcal{F}^{(-)}`),
          " of ",
          ref("def_odd_eigenvectors_of_epsilon"),
          ").",
        ],
        [
          math(String.raw`\text{(4)}`),
          " For every ",
          math(String.raw`\epsilon' \in \{0,1\}^{\hat{\mathcal{M}}}`),
          ", there exists ",
          math(String.raw`\epsilon''`),
          " which either differs from ",
          math(String.raw`\epsilon'`),
          " only in the ",
          math(String.raw`M_{\mathrm{col}}`),
          "-th component or is ",
          math(String.raw`\epsilon'`),
          " itself, and which satisfies ",
          math(String.raw`\hat\Lambda_{\epsilon''} = \hat\Lambda_{\epsilon'}`),
          " and ",
          math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon''} \subseteq \mathcal{F}^{(-)}`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(1). For ",
        math(String.raw`\delta \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " set ",
        math(String.raw`g(\delta) := \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\delta_\mu - \tfrac{1}{2}\right) \in \mathbb{R}`),
        " (",
        ref("def_finite_sum_of_real_numbers"),
        ", ",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "); then by ",
        ref("eigenvalues_of_V_minus"),
        ", ",
        math(String.raw`\hat\Lambda_\delta = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(g(\delta))`),
        ". By ",
        ref("def_hat_epsilon"),
        ", ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        ", and by the assumption, ",
        math(String.raw`e(0) = 0`),
        "; hence ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = 0`),
        ". With ",
        math(String.raw`\epsilon^\sharp`),
        " as set, ",
        math(String.raw`\epsilon^\sharp_\mu = \epsilon_\mu`),
        " for ",
        math(String.raw`\mu \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        ", and ",
        math(String.raw`\epsilon^\sharp_{M_{\mathrm{col}}} = 1`),
        ". Set ",
        math(String.raw`R := \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right)`),
        " (",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
g(\epsilon^\sharp)
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon^\sharp_\mu - \tfrac{1}{2}\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^\sharp_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: the inductive step}\ (m \to M_{\mathrm{col}}-1)\bigr)\\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^\sharp_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ \mu < M_{\mathrm{col}}\ \text{implies}\ \epsilon^\sharp_\mu = \epsilon_\mu\ \text{, applied to each term simultaneously}\bigr)\\
&= R + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^\sharp_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ R\ \text{as set}\bigr)\\
&= R + \hat\varepsilon_{M_{\mathrm{col}}}\left(1 - \tfrac{1}{2}\right)
&&\bigl(\because\ \epsilon^\sharp_{M_{\mathrm{col}}} = 1\bigr)\\
&= R + 0\cdot\left(1 - \tfrac{1}{2}\right)
&&\bigl(\because\ \hat\varepsilon_{M_{\mathrm{col}}} = 0\bigr)\\
&= R + 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 1 - \tfrac{1}{2})\bigr)\\
&= R + 0\cdot\left(0 - \tfrac{1}{2}\right)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0 - \tfrac{1}{2})\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= R + \hat\varepsilon_{M_{\mathrm{col}}}\left(0 - \tfrac{1}{2}\right)
&&\bigl(\because\ \hat\varepsilon_{M_{\mathrm{col}}} = 0\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= R + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ \text{assumption}\ \epsilon_{M_{\mathrm{col}}} = 0\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ R\ \text{as set}\bigr)\\
&= g(\epsilon)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: the inductive step}\ (m \to M_{\mathrm{col}}-1)\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\hat\Lambda_{\epsilon^\sharp}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(g(\epsilon^\sharp))
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{:}\ \hat\Lambda_\delta\ \text{and}\ g\ \text{as set}\ (\delta \to \epsilon^\sharp)\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(g(\epsilon))
&&\bigl(\because\ \text{the preceding chain}\bigr)\\
&= \hat\Lambda_\epsilon
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{:}\ \hat\Lambda_\delta\ \text{and}\ g\ \text{as set}\ (\delta \to \epsilon)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(2). Apply ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (2) with ",
        math(String.raw`\mu \to M_{\mathrm{col}}`),
        " and the assumption ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        ".",
      ]),
      paragraph([
        "(3). We distinguish cases by ",
        math(String.raw`\hat\eta_\epsilon \in \{+1,-1\}`),
        ". If ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        ", then by ",
        ref("hat_Q_image_sector_by_eta"),
        " (1), ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_{\epsilon^\sharp}
&= -\hat\eta_\epsilon
&&\bigl(\because\ \text{(2)}\bigr)\\
&= -\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ \hat\eta_\epsilon = -1_{\mathbb{C}}\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{double_negation_in_cc}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`\hat\eta_{\epsilon^\sharp} = 1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        " (",
        ref("complex_one_ne_negative_complex_one"),
        "), by ",
        ref("hat_Q_image_sector_by_eta"),
        " (1), ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon^\sharp} \subseteq \mathcal{F}^{(-)}`),
        " does not hold. If ",
        math(String.raw`\hat\eta_\epsilon = +1`),
        ", then since ",
        math(String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        " of ",
        ref("complex_one_ne_negative_complex_one"),
        " we have ",
        math(String.raw`\hat\eta_\epsilon \neq -1`),
        ", so by ",
        ref("hat_Q_image_sector_by_eta"),
        " (1), ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        " does not hold.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_{\epsilon^\sharp}
&= -\hat\eta_\epsilon
&&\bigl(\because\ \text{(2)}\bigr)\\
&= -1_{\mathbb{C}}
&&\bigl(\because\ \hat\eta_\epsilon = 1_{\mathbb{C}}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "so by ",
        ref("hat_Q_image_sector_by_eta"),
        " (1), ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon^\sharp} \subseteq \mathcal{F}^{(-)}`),
        ".",
      ]),
      paragraph([
        "(4). If ",
        math(String.raw`\epsilon'_{M_{\mathrm{col}}} = 0`),
        ", apply (3) with ",
        math(String.raw`\epsilon \to \epsilon'`),
        " and take as ",
        math(String.raw`\epsilon''`),
        " the one of the two that lies in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        ". If ",
        math(String.raw`\epsilon'_{M_{\mathrm{col}}} = 1`),
        ", let ",
        math(String.raw`\epsilon`),
        " be the element obtained from ",
        math(String.raw`\epsilon'`),
        " by replacing only its ",
        math(String.raw`M_{\mathrm{col}}`),
        "-th component with ",
        math(String.raw`0`),
        "; then ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        " and ",
        math(String.raw`\epsilon^\sharp = \epsilon'`),
        ", so likewise take as ",
        math(String.raw`\epsilon''`),
        " the one of the two that lies in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " by (3). In both cases, (1) gives ",
        math(String.raw`\hat\Lambda_{\epsilon''} = \hat\Lambda_{\epsilon'}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 臨界点 e(0) = 0 では tr(εV^{(−)}) = 0 = η̂_{(1,…,1)}·0 となり、トレースからは η̂_{(1,…,1)} が決まらない（selection_rule_of_V_minus_off_critical_point の Step 3 で s = 0 になる）。代わりに、零モードの成分だけが違う二つの ϵ の固有値が等しく（ε̂_{M_col} = e(0) = 0 なので零モードの項が消える）、ε の符号が逆である（epsilon_eigenvalue_on_hat_Q (2)）ことから、そのちょうど一方が F^{(−)} に入ることを示した。こうして、η̂_{(1,…,1)} を決めなくても、V^{(−)} のどの固有値 Λ̂_ϵ も F^{(−)} の固有ベクトルで実現される。数値検証: sagemath/check/selection_rule_of_V_minus_at_critical_point/。",
        "2026-12-10（レビューの直し）: 1_ℂ ≠ −1_ℂ を「実部の 1 ≠ −1 による」の一言で済ませていたのを、1_ℂ = −1_ℂ なら 2_ℂ = 1_ℂ + 1_ℂ = (−1_ℂ) + 1_ℂ = 0_ℂ（one_plus_one_is_two_in_cc・negation_plus_self_is_zero_in_cc）となり、inclusion_rr_to_cc_is_injective で 2 = 0 となって real_two_is_nonzero に反する、という鎖に替えた。主張は変えていない。",
        "2026-12-10（レビューの直し）: 1_ℂ ≠ −1_ℂ の鎖を独立の主張 complex_one_ne_negative_complex_one に移し、ここではそれを引く形にした。主張は変えていない。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_remark_max_odd_sector_eigenvalue_overview",
    kind: "remark",
    title: { tex: String.raw`\mathcal{F}^{(-)} \text{: outline of determining the largest eigenvalue that has an eigenvector in it}` },
    labels: [],
    statement: [
      paragraph([
        "The selection rules (",
        ref("selection_rule_of_V_minus_off_critical_point"),
        ", ",
        ref("selection_rule_of_V_minus_at_critical_point"),
        ") have determined for which ",
        math(String.raw`\epsilon`),
        " the image ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " lies in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        ". From here we write the set ",
        math(String.raw`\mathcal{E}^{(-)}`),
        " of the eigenvalues of ",
        math(String.raw`V^{(-)}`),
        " that have an eigenvector in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " in terms of ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " (",
        ref("odd_sector_eigenvalues_of_V_minus"),
        "), show that the largest of them is ",
        math(String.raw`\hat\Lambda_{\epsilon^{\circ}}`),
        " for ",
        math(String.raw`\epsilon^{\circ} = (1,\dots,1,0)`),
        " (only the zero-mode component is ",
        math(String.raw`0`),
        ") (",
        ref("max_odd_sector_eigenvalue_of_V_minus"),
        "), and write its value as ",
        math(String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_Lambda_delta_M"),
        " (",
        ref("value_of_max_odd_sector_eigenvalue_of_V_minus"),
        ").",
      ]),
      paragraph([
        "The largest eigenvalue on the (+) side (",
        ref("max_eigenvalue_of_V_plus_simple"),
        ") was ",
        math(String.raw`\check\Lambda_{(1,\dots,1)}`),
        ", with all components set to ",
        math(String.raw`1`),
        ", because ",
        math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
        " for all ",
        math(String.raw`\mu`),
        ". On the (−) side, the zero-mode value ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        " can also be negative, and moreover only the ",
        math(String.raw`\epsilon`),
        " lying in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " are compared. For ",
        math(String.raw`e(0) \neq 0`),
        ", only those ",
        math(String.raw`\epsilon`),
        " in which the number of ",
        math(String.raw`\epsilon_\mu = 0`),
        " is odd lie there, and ",
        math(String.raw`(1,\dots,1)`),
        " does not. Since every ",
        math(String.raw`\gamma(\theta_\mu)`),
        " other than the zero mode is larger than ",
        math(String.raw`|e(0)|`),
        " (",
        ref("gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy"),
        "), if exactly one component is set to ",
        math(String.raw`0`),
        ", setting the zero-mode component to ",
        math(String.raw`0`),
        " gives the largest value.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: V^{(−)} の F^{(−)} の側の最大固有値（SML (3.42)）を求める一連のブロックの道筋として置いた。数値検証は個々のブロックに付ける。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy",
    kind: "claim",
    title: { tex: String.raw`\gamma(\theta_\mu) > |e(0)| \geq e(0)\ (\mu \in \hat{\mathcal{M}}^{\circ})` },
    labels: ["gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy"],
    lean: ["Ising2D.gammaFn_thetaInteger_gt_abs_zeroModeEnergy", "Ising2D.cos_thetaInteger_lt_one", "Ising2D.cosh_abs_zeroModeEnergy_lt_cosh_gammaFn_thetaInteger"],
    statement: [
      paragraph([
        "Under the notation of ",
        ref("def_transfer_matrix_symbols"),
        ", let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " (",
        ref("def_hat_index_set"),
        "), which excludes the zero mode, the value of ",
        math(String.raw`\gamma`),
        " of ",
        ref("def_gamma_theta"),
        " at ",
        math(String.raw`\theta_\mu`),
        " (",
        ref("def_theta_integer_momentum"),
        ") and ",
        math(String.raw`e(0) \in \mathbb{R}`),
        " of ",
        ref("def_zero_mode_energy"),
        " satisfy",
      ]),
      displayMath(String.raw`\gamma(\theta_\mu) > |e(0)| \geq e(0)`),
      paragraph([
        "(",
        math(String.raw`|\cdot|`),
        " is the real absolute value of ",
        ref("def_real_absolute_value"),
        "). The proof takes as a premise the following property of ",
        math(String.raw`\cos`),
        " on all real numbers: “for ",
        math(String.raw`t \in \mathbb{R}`),
        ", ",
        math(String.raw`\cos t \leq 1`),
        ", and ",
        math(String.raw`\cos t = 1`),
        " holds only when ",
        math(String.raw`t = 2\pi k_{\mathbb{R}}`),
        " for some ",
        math(String.raw`k \in \mathbb{Z}`),
        "” (",
        math(String.raw`k_{\mathbb{R}}`),
        " is the notation for the inclusion in ",
        ref("def_theta_integer_momentum"),
        "; as stated in the preamble of ",
        ref("euler_formula_cos_sin"),
        ", the extension to all real numbers is not yet developed in this paper).",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. By ",
        ref("def_second_dual_coupling_constant"),
        " and ",
        math(String.raw`K_2 > 0`),
        ", ",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        ". By ",
        ref("indexed_hyperbolic_abbreviations_positive"),
        " (",
        math(String.raw`i \to 1`),
        ", ",
        math(String.raw`i \to 2`),
        "), ",
        math(String.raw`s_1 > 0`),
        " and ",
        math(String.raw`s_2^* > 0`),
        " (",
        math(String.raw`c_1, s_1, c_2^*, s_2^* \in \mathbb{R}`),
        " are the shorthand from ",
        ref("def_indexed_hyperbolic_abbreviations"),
        "), and since in ",
        math(String.raw`\mathbb{R}`),
        " a product of positive numbers is positive (",
        math(String.raw`\mathbb{R}`),
        " is an ordered field, ",
        ref("set_and_algebra_notation"),
        "), ",
        math(String.raw`s_1s_2^* > 0`),
        ". By ",
        ref("gamma1_lower_bound_all_theta"),
        " (",
        math(String.raw`\theta \to 0`),
        ", ",
        math(String.raw`\theta \to \theta_\mu`),
        "), ",
        math(String.raw`\gamma_1(0) \geq 1`),
        " and ",
        math(String.raw`\gamma_1(\theta_\mu) \geq 1`),
        ", so ",
        ref("arccosh_properties"),
        " (2) can be used with ",
        math(String.raw`y \to \gamma_1(0)`),
        " and with ",
        math(String.raw`y \to \gamma_1(\theta_\mu)`),
        ".",
      ]),
      paragraph([
        "Step 1 (",
        math(String.raw`\cos\theta_\mu < 1`),
        "). By the premise, ",
        math(String.raw`\cos\theta_\mu \leq 1`),
        ". Assume ",
        math(String.raw`\cos\theta_\mu = 1`),
        ". Then by the premise there exists ",
        math(String.raw`k \in \mathbb{Z}`),
        " satisfying ",
        math(String.raw`\theta_\mu = 2\pi k_{\mathbb{R}}`),
        ", and we obtain",
      ]),
      displayMath(String.raw`\begin{aligned}
&\frac{2\pi\,\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}} = 2\pi\,k_{\mathbb R}
&&\bigl(\because\ \blkref{def_theta_integer_momentum}\ \text{and}\ \theta_\mu = 2\pi k_{\mathbb R}\bigr)\\
\Longrightarrow\ &\frac{\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}} = k_{\mathbb R}
&&\bigl(\because\ \text{multiply both sides by}\ (2\pi)^{-1}\ \text{; }2\pi > 0\ \text{by}\ \blkref{pi_is_positive}\ \text{and}\ \blkref{real_zero_less_than_two}\bigr)\\
\Longrightarrow\ &\mu_{\mathbb R} = k_{\mathbb R}\,(M_{\mathrm{col}})_{\mathbb R}
&&\bigl(\because\ \text{multiply both sides by}\ (M_{\mathrm{col}})_{\mathbb R} \neq 0_{\mathbb R}\ \text{(the preamble of }\blkref{def_theta_tilde}\ \text{)}\bigr)\\
\Longrightarrow\ &\mu_{\mathbb R} = (k\,M_{\mathrm{col}})_{\mathbb R}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_product}\bigr)
\end{aligned}`),
      paragraph([
        "Since ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ} = \{1,\dots,M_{\mathrm{col}}-1\}`),
        " (",
        ref("def_hat_index_set"),
        "), ",
        math(String.raw`1 \leq \mu \leq M_{\mathrm{col}} - 1`),
        ". If ",
        math(String.raw`k \leq 0`),
        ", then ",
        math(String.raw`kM_{\mathrm{col}} \leq 0`),
        " because ",
        math(String.raw`M_{\mathrm{col}} > 0`),
        ", so",
      ]),
      displayMath(String.raw`\begin{aligned}
1_{\mathbb R} &\leq \mu_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_positive_is_at_least_one}\ (n \to \mu)\bigr)\\
&= (k\,M_{\mathrm{col}})_{\mathbb R} &&\bigl(\because\ \text{the formula above}\bigr)\\
&\leq 0_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_nonpositive_is_nonpositive}\ (n \to kM_{\mathrm{col}})\bigr)
\end{aligned}`),
      paragraph([
        "which contradicts ",
        math(String.raw`0_{\mathbb R} < 1_{\mathbb R}`),
        ". If ",
        math(String.raw`k \geq 1`),
        ", then from ",
        math(String.raw`0 \leq M_{\mathrm{col}} \leq kM_{\mathrm{col}}`),
        " and ",
        math(String.raw`0 \leq \mu \leq M_{\mathrm{col}} - 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
(M_{\mathrm{col}})_{\mathbb R} &\leq (k\,M_{\mathrm{col}})_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives}\ (a \to M_{\mathrm{col}},\ b \to kM_{\mathrm{col}})\bigr)\\
&= \mu_{\mathbb R} &&\bigl(\because\ \text{the formula above}\bigr)\\
&\leq (M_{\mathrm{col}} - 1)_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives}\ (a \to \mu,\ b \to M_{\mathrm{col}} - 1)\bigr)\\
&= (M_{\mathrm{col}})_{\mathbb R} - (1_{\mathbb Z})_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_difference}\bigr)\\
&= (M_{\mathrm{col}})_{\mathbb R} - 1_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\bigr)
\end{aligned}`),
      paragraph([
        "and subtracting ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}`),
        " from both sides gives ",
        math(String.raw`0_{\mathbb R} \leq -1_{\mathbb R}`),
        ", which contradicts ",
        math(String.raw`0_{\mathbb R} < 1_{\mathbb R}`),
        ". Hence ",
        math(String.raw`\cos\theta_\mu \neq 1`),
        ", and together with ",
        math(String.raw`\cos\theta_\mu \leq 1`),
        " we get ",
        math(String.raw`\cos\theta_\mu < 1`),
        ".",
      ]),
      paragraph([
        "Step 2 (",
        math(String.raw`\cosh|e(0)| < \cosh\gamma(\theta_\mu)`),
        ").",
      ]),
      displayMath(String.raw`\begin{aligned}
\cos\theta_\mu < 1
&\Longrightarrow s_1s_2^*\cos\theta_\mu < s_1s_2^*\cdot 1
&&\bigl(\because\ \text{multiply both sides by}\ s_1s_2^* > 0\ \text{from the Preparation; }\mathbb{R}\ \text{is an ordered field,}\ \blkref{set_and_algebra_notation}\bigr)\\
&\Longrightarrow -\left(s_1s_2^*\cdot 1\right) < -\left(s_1s_2^*\cos\theta_\mu\right)
&&\bigl(\because\ \text{multiply both sides by}\ -1 < 0\ \text{; the direction of the inequality reverses}\bigr)\\
&\Longrightarrow c_1c_2^* - s_1s_2^*\cdot 1 < c_1c_2^* - s_1s_2^*\cos\theta_\mu
&&\bigl(\because\ \text{add}\ c_1c_2^*\ \text{to both sides; }\blkref{def_real_difference}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh|e(0)|
&= \cosh\gamma(0)
&&\bigl(\because\ \blkref{gamma_at_zero_is_abs_zero_mode_energy}\ \text{:}\ \gamma(0) = |e(0)|\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \cosh\left(\mathrm{arccosh}\left(\gamma_1(0)\right)\right)
&&\bigl(\because\ \blkref{def_gamma_theta}\ (\theta \to 0)\bigr)\\
&= \gamma_1(0)
&&\bigl(\because\ \blkref{arccosh_properties}\ (2)\ (y \to \gamma_1(0))\bigr)\\
&= c_1c_2^* - s_1s_2^*\cos 0
&&\bigl(\because\ \blkref{def_gamma1_gamma2_of_theta}\ (\theta \to 0)\bigr)\\
&= c_1c_2^* - s_1s_2^*\cdot 1
&&\bigl(\because\ \blkref{cosine_zero}\bigr)\\
&< c_1c_2^* - s_1s_2^*\cos\theta_\mu
&&\bigl(\because\ \text{the chain of implications above}\bigr)\\
&= \gamma_1(\theta_\mu)
&&\bigl(\because\ \blkref{def_gamma1_gamma2_of_theta}\ (\theta \to \theta_\mu)\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \cosh\left(\mathrm{arccosh}\left(\gamma_1(\theta_\mu)\right)\right)
&&\bigl(\because\ \blkref{arccosh_properties}\ (2)\ (y \to \gamma_1(\theta_\mu))\ \text{from the right-hand side to the left-hand side}\bigr)\\
&= \cosh\gamma(\theta_\mu)
&&\bigl(\because\ \blkref{def_gamma_theta}\ (\theta \to \theta_\mu)\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`),
      paragraph([
        "Step 3 (",
        math(String.raw`\gamma(\theta_\mu) > |e(0)| \geq e(0)`),
        "). By ",
        ref("def_gamma_theta"),
        ", ",
        math(String.raw`\gamma(\theta_\mu) \in \mathbb{R}_{\geq 0}`),
        ", and by ",
        ref("def_real_absolute_value"),
        ", ",
        math(String.raw`|e(0)| \in \mathbb{R}_{\geq 0}`),
        ". Assume ",
        math(String.raw`\gamma(\theta_\mu) \leq |e(0)|`),
        ". Then by ",
        ref("cosh_monotone_on_nonnegative"),
        " (",
        math(String.raw`u \to \gamma(\theta_\mu),\ t \to |e(0)|`),
        "), ",
        math(String.raw`\cosh\gamma(\theta_\mu) \leq \cosh|e(0)|`),
        ", and together with ",
        math(String.raw`\cosh|e(0)| < \cosh\gamma(\theta_\mu)`),
        " of Step 2, transitivity in the ordered field ",
        math(String.raw`\mathbb{R}`),
        " (",
        ref("set_and_algebra_notation"),
        ") gives ",
        math(String.raw`\cosh|e(0)| < \cosh|e(0)|`),
        ", a contradiction. By trichotomy, ",
        math(String.raw`\gamma(\theta_\mu) > |e(0)|`),
        ". By ",
        ref("real_number_is_at_most_its_absolute_value"),
        " (",
        math(String.raw`q \to e(0)`),
        "), ",
        math(String.raw`|e(0)| \geq e(0)`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: F^{(−)} の側の最大固有値（max_odd_sector_eigenvalue_of_V_minus）で、零モード以外の成分を 0 にすると零モードの成分を 0 にするより固有値が小さくなることを示すために置いた。γ_1(θ) − γ_1(0) = s_1s_2^*(1 − cos θ) と cosh γ(0) = γ_1(0)、cosh の [0,∞) 上の単調性（cosh_monotone_on_nonnegative）による。等号が外れるのは cos θ_μ < 1 のためで、零モード θ_{M_col} = 2π では γ(θ_{M_col}) = |e(0)|（gamma_at_zero_mode）になる。数値検証: sagemath/check/gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_each_hat_Lambda_is_eigenvalue_of_V_minus",
    kind: "claim",
    title: { tex: String.raw`\hat\Lambda_\epsilon \text{ is, with an eigenvector in } \mathrm{im}\,\hat{Q}_\epsilon \text{, an eigenvalue of } V^{(-)} \text{}` },
    labels: ["each_hat_Lambda_is_eigenvalue_of_V_minus"],
    lean: ["Ising2D.HatFermiSetup.each_hat_Lambda_is_eigenvalue_of_V_minus", "Ising2D.HatFermiSetup.VMinus_mulVec_of_Qproj_mulVec_eq_self"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ". For ",
        math(String.raw`\hat{Q}_\epsilon`),
        " of ",
        ref("hat_joint_eigenspace_decomposition"),
        ", ",
        math(String.raw`V^{(-)}`),
        " of ",
        ref("def_V_minus"),
        ", and ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        " of ",
        ref("eigenvalues_of_V_minus"),
        ",",
      ]),
      displayMath(String.raw`q \neq O, \qquad \hat{Q}_\epsilon q = q, \qquad V^{(-)}q = (\hat\Lambda_\epsilon)_{\mathbb{C}}\,q`),
      paragraph([
        "hold for some ",
        math(String.raw`q \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " (",
        math(String.raw`O`),
        " is the zero vector of ",
        ref("def_zero_matrix"),
        "). In particular, ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " is an eigenvalue of ",
        math(String.raw`V^{(-)}`),
        " (",
        ref("def_eigenvalue"),
        "), and ",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " is an eigenvector for it (",
        ref("def_eigenvector"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "By ",
        ref("hat_Q_has_nonzero_fixed_column"),
        ", we can take ",
        math(String.raw`q \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " satisfying ",
        math(String.raw`q \neq O`),
        " and ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        " (since ",
        math(String.raw`q = \hat{Q}_\epsilon q`),
        ", ",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}q
&= V^{(-)}\left(\hat{Q}_\epsilon q\right)
   &&(\because\ \hat{Q}_\epsilon q = q\ \text{from the right-hand side to the left-hand side}) \\
&= \left(V^{(-)}\hat{Q}_\epsilon\right)q
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \left((\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon\right)q
   &&(\because\ \blkref{eigenvalues_of_V_minus}\ \text{:}\ V^{(-)}\hat{Q}_\epsilon = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon) \\
&= (\hat\Lambda_\epsilon)_{\mathbb{C}}\left(\hat{Q}_\epsilon q\right)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ A \to \hat{Q}_\epsilon,\ B \to q)) \\
&= (\hat\Lambda_\epsilon)_{\mathbb{C}}\,q
   &&(\because\ \hat{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`q`),
        " satisfies the conditions ",
        math(String.raw`q \neq O`),
        " and ",
        math(String.raw`V^{(-)}q = (\hat\Lambda_\epsilon)_{\mathbb{C}}q`),
        " of ",
        ref("def_eigenvector"),
        ", and by ",
        ref("def_eigenvalue"),
        ", ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " is an eigenvalue of ",
        math(String.raw`V^{(-)}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: eigenvalues_of_V_minus は V^{(−)}Q̂_ϵ = Λ̂_ϵQ̂_ϵ と「固有値はどれもある Λ̂_ϵ」を述べるが、逆に各 Λ̂_ϵ が固有値であること（im Q̂_ϵ に零でない元があること）を述べていない（本文3e のレビューで残した直し）。F^{(−)} の側の固有値の集合（odd_sector_eigenvalues_of_V_minus）に要る範囲で、(−) の側の主張として足した。固有値の重複を込めて 2^{M_col} 個であることは、ここでは述べていない。数値検証: sagemath/check/each_hat_Lambda_is_eigenvalue_of_V_minus/。",
        "2026-12-10（レビューの直し）: q を、dim im Q̂_ϵ = 1（次元の一般論）から取った im Q̂_ϵ の零でない元に冪等性を当てる形から、hat_Q_has_nonzero_fixed_column（tr Q̂_ϵ = 1 ≠ 0 から Q̂_ϵ の零でない列を取り、Q̂_ϵq = q）を引く形に替えた。冪等性の鎖は補題の中へ移った。主張は変えていない。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_definition_odd_sector_eigenvalues_of_V_minus",
    kind: "definition",
    title: { tex: String.raw`\mathcal{F}^{(-)} \text{: the set of eigenvalues of } V^{(-)} \text{ with an eigenvector in it, } \mathcal{E}^{(-)}` },
    labels: ["def_odd_sector_eigenvalues_of_V_minus"],
    lean: ["Ising2D.oddSectorEigenvaluesOfVMinus", "Ising2D.oddSectorEigenvalue_isEigenvalue_of_VMinus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and use ",
        math(String.raw`V^{(-)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_V_minus"),
        " and ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " of ",
        ref("def_odd_eigenvectors_of_epsilon"),
        ". Define",
      ]),
      displayMath(
        String.raw`\mathcal{E}^{(-)} := \left\{\, \lambda \in \mathbb{C} \ \middle|\ \exists\, x \in \mathcal{F}^{(-)}:\ x \neq O\ \text{and}\ V^{(-)}x = \lambda x \,\right\} \subseteq \mathbb{C}`,
      ),
      paragraph([
        "and call it the set of eigenvalues of ",
        math(String.raw`V^{(-)}`),
        " with an eigenvector in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " (",
        math(String.raw`O`),
        " is the zero vector of ",
        ref("def_zero_matrix"),
        ", and ",
        math(String.raw`\lambda x`),
        " is the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        ").",
      ]),
    ],
    proof: [],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: 転送行列 W は F^{(−)} の上で V^{(−)} と一致する（symmetrized_transfer_matrix_on_minus_sector）ので、W の (−) の側で使う V^{(−)} の固有値はこの集合の元だけである。最大元とその値は max_odd_sector_eigenvalue_of_V_minus と value_of_max_odd_sector_eigenvalue_of_V_minus で示す。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_odd_sector_eigenvalues_of_V_minus",
    kind: "claim",
    title: { tex: String.raw`\mathcal{E}^{(-)} = \left\{(\hat\Lambda_\epsilon)_{\mathbb{C}} \mid \hat\eta_\epsilon = -1\right\}` },
    labels: ["odd_sector_eigenvalues_of_V_minus"],
    lean: ["Ising2D.HatFermiSetup.odd_sector_eigenvalues_of_V_minus", "Ising2D.complex_eq_of_smul_vec_eq_of_ne_zero", "Ising2D.HatFermiSetup.hatLambda_mem_oddSectorEigenvalues_of_eta_eq_neg_one", "Ising2D.HatFermiSetup.hatLambda_smul_Qproj_mulVec_of_eigen", "Ising2D.HatFermiSetup.exists_Qproj_mulVec_ne_zero", "Ising2D.HatFermiSetup.eta_eq_neg_one_of_Qproj_mulVec_of_odd", "Ising2D.HatFermiSetup.exists_hatLambda_eq_of_mem_oddSectorEigenvalues"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\mathcal{E}^{(-)}`),
        " of ",
        ref("def_odd_sector_eigenvalues_of_V_minus"),
        ", ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " of ",
        ref("eigenvalues_of_V_minus"),
        ", ",
        math(String.raw`\hat\eta_\epsilon`),
        " of ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " and ",
        math(String.raw`|\epsilon|`),
        ", and ",
        math(String.raw`e(0)`),
        " of ",
        ref("def_zero_mode_energy"),
        ", the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \mathcal{E}^{(-)} = \left\{\, (\hat\Lambda_\epsilon)_{\mathbb{C}} \ \middle|\ \epsilon \in \{0,1\}^{\hat{\mathcal{M}}},\ \hat\eta_\epsilon = -1 \,\right\}`),
        ],
        [
          math(String.raw`\text{(2)}\quad e(0) \neq 0 \ \Longrightarrow\ \mathcal{E}^{(-)} = \left\{\, (\hat\Lambda_\epsilon)_{\mathbb{C}} \ \middle|\ \epsilon \in \{0,1\}^{\hat{\mathcal{M}}},\ (-1)^{M_{\mathrm{col}}-|\epsilon|} = -1 \,\right\}`),
        ],
        [
          math(String.raw`\text{(3)}\quad e(0) = 0 \ \Longrightarrow\ \mathcal{E}^{(-)} = \left\{\, (\hat\Lambda_\epsilon)_{\mathbb{C}} \ \middle|\ \epsilon \in \{0,1\}^{\hat{\mathcal{M}}} \,\right\}`),
        ],
      ]),
      paragraph([
        "The power in (2) is, as in ",
        ref("selection_rule_of_V_minus_off_critical_point"),
        ", the power in ",
        math(String.raw`\mathbb{C}`),
        " of ",
        ref("def_power_of_complex_number"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. We show that if ",
        math(String.raw`y \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " with ",
        math(String.raw`y \neq O`),
        " and ",
        math(String.raw`a, b \in \mathbb{C}`),
        " satisfy ",
        math(String.raw`ay = by`),
        ", then ",
        math(String.raw`a = b`),
        ". By ",
        ref("def_zero_matrix"),
        ", since ",
        math(String.raw`y \neq O`),
        ", there is ",
        math(String.raw`i \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " with ",
        math(String.raw`y_i \neq 0_{\mathbb{C}}`),
        ". By ",
        ref("complex_numbers_form_a_field"),
        ", ",
        math(String.raw`y_i`),
        " has the multiplicative inverse ",
        math(String.raw`y_i^{-1}`),
        ". By ",
        ref("def_matrix_scalar_multiple"),
        ", the ",
        math(String.raw`i`),
        "-th entries of ",
        math(String.raw`ay`),
        " and ",
        math(String.raw`by`),
        " are ",
        math(String.raw`ay_i`),
        " and ",
        math(String.raw`by_i`),
        ", so ",
        math(String.raw`ay_i = by_i`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a
&= a\,1_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field}\ \text{from the right-hand side to the left-hand side}) \\
&= a\left(y_iy_i^{-1}\right)
   &&(\because\ y_i\ \text{: multiplicative inverse}\ y_iy_i^{-1} = 1_{\mathbb{C}}\ \text{from the right-hand side to the left-hand side}) \\
&= \left(ay_i\right)y_i^{-1}
   &&(\because\ \mathbb{C}\ \text{: associativity of multiplication. }\blkref{complex_numbers_form_a_field}) \\
&= \left(by_i\right)y_i^{-1}
   &&(\because\ ay_i = by_i) \\
&= b\left(y_iy_i^{-1}\right)
   &&(\because\ \mathbb{C}\ \text{: associativity of multiplication. }\blkref{complex_numbers_form_a_field}) \\
&= b\,1_{\mathbb{C}}
   &&(\because\ y_i\ \text{: multiplicative inverse}\ y_iy_i^{-1} = 1_{\mathbb{C}}) \\
&= b
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "(1), the inclusion ",
        math(String.raw`\supseteq`),
        ". Let ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        ". By ",
        ref("each_hat_Lambda_is_eigenvalue_of_V_minus"),
        ", there is ",
        math(String.raw`q`),
        " satisfying ",
        math(String.raw`q \neq O`),
        ", ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        ", and ",
        math(String.raw`V^{(-)}q = (\hat\Lambda_\epsilon)_{\mathbb{C}}q`),
        ". Then ",
        math(String.raw`q = \hat{Q}_\epsilon q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        ", and by ",
        ref("hat_Q_image_sector_by_eta"),
        " (1) and ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        ", ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        ", so ",
        math(String.raw`q \in \mathcal{F}^{(-)}`),
        ". By ",
        ref("def_odd_sector_eigenvalues_of_V_minus"),
        " (",
        math(String.raw`x \to q`),
        "), ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}} \in \mathcal{E}^{(-)}`),
        ".",
      ]),
      paragraph([
        "(1), the inclusion ",
        math(String.raw`\subseteq`),
        ". Let ",
        math(String.raw`\lambda \in \mathcal{E}^{(-)}`),
        ", and by ",
        ref("def_odd_sector_eigenvalues_of_V_minus"),
        " take ",
        math(String.raw`x`),
        " satisfying ",
        math(String.raw`x \in \mathcal{F}^{(-)}`),
        ", ",
        math(String.raw`x \neq O`),
        ", and ",
        math(String.raw`V^{(-)}x = \lambda x`),
        ". Step 1 (",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}}(\hat{Q}_\epsilon x) = \lambda(\hat{Q}_\epsilon x)`),
        " for each ",
        math(String.raw`\epsilon`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\hat\Lambda_\epsilon)_{\mathbb{C}}\left(\hat{Q}_\epsilon x\right)
&= \left((\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon\right)x
   &&\left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ A \to \hat{Q}_\epsilon,\ B \to x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\hat{Q}_\epsilon V^{(-)}\right)x
   &&\left(\because\ \blkref{eigenvalues_of_V_minus}\ \text{:}\ \hat{Q}_\epsilon V^{(-)} = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon\ \text{from the right-hand side to the left-hand side}\right) \\
&= \hat{Q}_\epsilon\left(V^{(-)}x\right)
   &&\left(\because\ \blkref{mat_mult_associative}\right) \\
&= \hat{Q}_\epsilon\left(\lambda x\right)
   &&(\because\ V^{(-)}x = \lambda x) \\
&= \lambda\left(\hat{Q}_\epsilon x\right)
   &&\left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to \lambda,\ A \to \hat{Q}_\epsilon,\ B \to x)\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (there exists ",
        math(String.raw`\epsilon_0`),
        " with ",
        math(String.raw`\hat{Q}_{\epsilon_0}x \neq O`),
        "). Assume ",
        math(String.raw`\hat{Q}_\epsilon x = O`),
        " for all ",
        math(String.raw`\epsilon`),
        ". Sums indexed by ",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " are those of ",
        ref("def_sum_over_binary_words"),
        " (",
        math(String.raw`m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x &= Ix
   &&\left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to x)\ \text{from the right-hand side to the left-hand side}\right) \\
&= \left(\sum_{\epsilon}\hat{Q}_\epsilon\right)x
   &&\left(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(2) from the right-hand side to the left-hand side}\right) \\
&= \sum_{\epsilon}\hat{Q}_\epsilon x
   &&\left(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ r \to M_{\mathrm{col}},\ X_\epsilon \to \hat{Q}_\epsilon,\ C \to x)\right) \\
&= \hat{Q}_{(1,\dots,1)}x
   &&\left(\because\ \blkref{sum_over_binary_words_with_one_nonzero_term}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}},\ \epsilon' \to (1,\dots,1),\ B_\epsilon \to \hat{Q}_\epsilon x)\text{; the premise is the assumption}\ \hat{Q}_\epsilon x = O\right) \\
&= O
   &&(\because\ \text{the assumption}\ \hat{Q}_\epsilon x = O\ (\epsilon \to (1,\dots,1)))
\end{aligned}`,
      ),
      paragraph([
        "which contradicts ",
        math(String.raw`x \neq O`),
        ". Hence there exists ",
        math(String.raw`\epsilon_0`),
        " with ",
        math(String.raw`\hat{Q}_{\epsilon_0}x \neq O`),
        ". Set ",
        math(String.raw`y := \hat{Q}_{\epsilon_0}x`),
        ".",
      ]),
      paragraph([
        "Step 3 (",
        math(String.raw`\lambda = (\hat\Lambda_{\epsilon_0})_{\mathbb{C}}`),
        "). By Step 1 (",
        math(String.raw`\epsilon \to \epsilon_0`),
        "), ",
        math(String.raw`(\hat\Lambda_{\epsilon_0})_{\mathbb{C}}y = \lambda y`),
        ", and since ",
        math(String.raw`y \neq O`),
        ", the Preparation (",
        math(String.raw`a \to (\hat\Lambda_{\epsilon_0})_{\mathbb{C}},\ b \to \lambda`),
        ") gives ",
        math(String.raw`(\hat\Lambda_{\epsilon_0})_{\mathbb{C}} = \lambda`),
        ".",
      ]),
      paragraph([
        "Step 4 (",
        math(String.raw`\hat\eta_{\epsilon_0} = -1`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\hat{Q}_{\epsilon_0}x\right)
   &&(\because\ y\ \text{as set}) \\
&= \left(\varepsilon\hat{Q}_{\epsilon_0}\right)x
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\hat{Q}_{\epsilon_0}\varepsilon\right)x
   &&(\because\ \blkref{epsilon_anticommutes_with_hat_Z_Y}\ \text{(4):}\ \varepsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon\varepsilon\ (\epsilon \to \epsilon_0)) \\
&= \hat{Q}_{\epsilon_0}\left(\varepsilon x\right)
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \hat{Q}_{\epsilon_0}\left(-x\right)
   &&(\because\ x \in \mathcal{F}^{(-)}\ \text{and}\ \blkref{def_odd_eigenvectors_of_epsilon}) \\
&= \hat{Q}_{\epsilon_0}\left((-1_{\mathbb{C}})x\right)
   &&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\ (A \to x)) \\
&= (-1_{\mathbb{C}})\left(\hat{Q}_{\epsilon_0}x\right)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to -1_{\mathbb{C}},\ A \to \hat{Q}_{\epsilon_0},\ B \to x)) \\
&= (-1_{\mathbb{C}})\,y
   &&(\because\ y\ \text{as set})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\hat{Q}_{\epsilon_0}x\right)
   &&(\because\ y\ \text{as set}) \\
&= \left(\varepsilon\hat{Q}_{\epsilon_0}\right)x
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\hat\eta_{\epsilon_0}\hat{Q}_{\epsilon_0}\right)x
   &&(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(1)}\ (\epsilon \to \epsilon_0)) \\
&= \hat\eta_{\epsilon_0}\left(\hat{Q}_{\epsilon_0}x\right)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \hat\eta_{\epsilon_0},\ A \to \hat{Q}_{\epsilon_0},\ B \to x)) \\
&= \hat\eta_{\epsilon_0}\,y
   &&(\because\ y\ \text{as set})
\end{aligned}`,
      ),
      paragraph([
        "From the two chains, ",
        math(String.raw`\hat\eta_{\epsilon_0}y = (-1_{\mathbb{C}})y`),
        ", and since ",
        math(String.raw`y \neq O`),
        ", the Preparation (",
        math(String.raw`a \to \hat\eta_{\epsilon_0},\ b \to -1_{\mathbb{C}}`),
        ") gives ",
        math(String.raw`\hat\eta_{\epsilon_0} = -1`),
        ". Together with Step 3, ",
        math(String.raw`\lambda = (\hat\Lambda_{\epsilon_0})_{\mathbb{C}}`),
        " and ",
        math(String.raw`\hat\eta_{\epsilon_0} = -1`),
        ", so ",
        math(String.raw`\lambda`),
        " is an element of the set on the right-hand side of (1).",
      ]),
      paragraph([
        "(2). Since ",
        math(String.raw`e(0) \neq 0`),
        ", by ",
        ref("selection_rule_of_V_minus_off_critical_point"),
        " (2) we have ",
        math(String.raw`\hat\eta_\epsilon = (-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        " for all ",
        math(String.raw`\epsilon`),
        ", and the condition ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " is the same as ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|} = -1`),
        ". We substitute this into the condition on the right-hand side of (1).",
      ]),
      paragraph([
        "(3). The inclusion ",
        math(String.raw`\subseteq`),
        " follows from (1). The inclusion ",
        math(String.raw`\supseteq`),
        ": take an arbitrary ",
        math(String.raw`\epsilon' \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ". Since ",
        math(String.raw`e(0) = 0`),
        ", by ",
        ref("selection_rule_of_V_minus_at_critical_point"),
        " (4) there exists ",
        math(String.raw`\epsilon''`),
        " satisfying ",
        math(String.raw`\hat\Lambda_{\epsilon''} = \hat\Lambda_{\epsilon'}`),
        " and ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon''} \subseteq \mathcal{F}^{(-)}`),
        ". By ",
        ref("hat_Q_image_sector_by_eta"),
        " (1), ",
        math(String.raw`\hat\eta_{\epsilon''} = -1`),
        ", so by (1), ",
        math(String.raw`(\hat\Lambda_{\epsilon'})_{\mathbb{C}} = (\hat\Lambda_{\epsilon''})_{\mathbb{C}} \in \mathcal{E}^{(-)}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: F^{(−)} に固有ベクトルを持つ V^{(−)} の固有値を、選択則の符号 η̂_ϵ で決めた。⊇ は each_hat_Lambda_is_eigenvalue_of_V_minus の固有ベクトルが hat_Q_image_sector_by_eta で F^{(−)} に入ることから、⊆ は固有ベクトル x の成分 Q̂_ϵx の零でないものを取り、その ϵ の Λ̂_ϵ と η̂_ϵ を ε と Q̂_ϵ の可換性から決める。e(0) ≠ 0 では ε_μ = 0 の個数が奇数の ϵ の値だけが現れ、臨界点 e(0) = 0 では全ての Λ̂_ϵ が現れる。数値検証: sagemath/check/odd_sector_eigenvalues_of_V_minus/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_theorem_max_odd_sector_eigenvalue_of_V_minus",
    kind: "theorem",
    title: { tex: String.raw`\mathcal{E}^{(-)} \text{: its largest element is } (\hat\Lambda_{(1,\dots,1,0)})_{\mathbb{C}}` },
    labels: ["max_odd_sector_eigenvalue_of_V_minus"],
    lean: ["Ising2D.HatFermiSetup.max_odd_sector_eigenvalue_of_V_minus", "Ising2D.hatIdxOfFin_castSucc_val_eq", "Ising2D.hatIdxOfFin_last_val_eq", "Ising2D.nonzeroIndex_hatIdxOfFin_castSucc", "Ising2D.hatEpsilon_hatIdxOfFin_castSucc", "Ising2D.hatEpsilon_hatIdxOfFin_last", "Ising2D.hatIdxOfFin_castSucc_mem_hatOddSectorMaxWord", "Ising2D.hatIdxOfFin_last_notMem_hatOddSectorMaxWord", "Ising2D.hatOddSectorMaxWord_eq_image", "Ising2D.card_hatOddSectorMaxWord", "Ising2D.HatFermiSetup.hatGval_eq_sum_fin", "Ising2D.HatFermiSetup.minusLambda_eq_prefactor_mul_exp_gval", "Ising2D.HatFermiSetup.prefactor_minus_pos", "Ising2D.one_sub_bit_nonneg", "Ising2D.HatFermiSetup.sum_gamma_one_sub_bit_ge_term", "Ising2D.HatFermiSetup.sum_gamma_one_sub_bit_nonneg", "Ising2D.HatFermiSetup.gval_hatOddSectorMaxWord_sub_gval", "Ising2D.HatFermiSetup.gval_le_gval_hatOddSectorMaxWord_of_eta_eq_neg_one", "Ising2D.HatFermiSetup.minusLambda_le_minusLambda_hatOddSectorMaxWord", "Ising2D.HatFermiSetup.neg_one_pow_sub_card_hatOddSectorMaxWord", "Ising2D.HatFermiSetup.hatLambda_hatOddSectorMaxWord_mem_oddSectorEigenvalues", "Ising2D.HatFermiSetup.max_odd_sector_eigenvalue_of_V_minus_is_max"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". Define ",
        math(String.raw`\epsilon^{\circ} \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " by ",
        math(String.raw`\epsilon^{\circ}_\mu := 1\ (\mu \in \hat{\mathcal{M}}^{\circ})`),
        " and ",
        math(String.raw`\epsilon^{\circ}_{M_{\mathrm{col}}} := 0`),
        " (",
        math(String.raw`\epsilon^{\circ} = (1,\dots,1,0)`),
        "; ",
        math(String.raw`\hat{\mathcal{M}}^{\circ}`),
        " is that of ",
        ref("def_hat_index_set"),
        "). For ",
        math(String.raw`\mathcal{E}^{(-)}`),
        " of ",
        ref("def_odd_sector_eigenvalues_of_V_minus"),
        ", ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " of ",
        ref("eigenvalues_of_V_minus"),
        ", and ",
        math(String.raw`\hat\eta_\epsilon`),
        " of ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " the following hold.",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad (\hat\Lambda_{\epsilon^{\circ}})_{\mathbb{C}} \in \mathcal{E}^{(-)}`)],
        [
          math(String.raw`\text{(2)}\quad \lambda \in \mathcal{E}^{(-)} \ \Longrightarrow\ \exists\,\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}:\ \hat\eta_\epsilon = -1,\ \lambda = (\hat\Lambda_\epsilon)_{\mathbb{C}},\ \hat\Lambda_\epsilon \leq \hat\Lambda_{\epsilon^{\circ}}`),
        ],
      ]),
      paragraph([
        "That is, every element of ",
        math(String.raw`\mathcal{E}^{(-)}`),
        " is the image of a real number under ",
        ref("inclusion_rr_to_cc"),
        ", and the largest of those real numbers is ",
        math(String.raw`\hat\Lambda_{\epsilon^{\circ}}`),
        ". This holds for all ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", including the critical point ",
        math(String.raw`e(0) = 0`),
        " (",
        ref("def_zero_mode_energy"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`P := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}`),
        ". By ",
        math(String.raw`s_2 = \sinh 2K_2`),
        " of ",
        ref("def_indexed_hyperbolic_abbreviations"),
        " (",
        math(String.raw`i \to 2`),
        ") and ",
        ref("def_second_transfer_matrix_prefactor"),
        ", ",
        math(String.raw`P \in \mathbb{R}_{>0}`),
        ". By ",
        math(String.raw`\hat{g}(\delta) = \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\delta_\mu - \tfrac12\right)`),
        " of ",
        ref("eigenvalues_of_hat_Vprime"),
        " and the definition of ",
        math(String.raw`\hat\Lambda_\delta`),
        " in ",
        ref("eigenvalues_of_V_minus"),
        ", ",
        math(String.raw`\hat\Lambda_\delta = P\exp(\hat{g}(\delta))`),
        " for all ",
        math(String.raw`\delta \in \{0,1\}^{\hat{\mathcal{M}}}`),
        ". Since exactly ",
        math(String.raw`M_{\mathrm{col}}-1`),
        " of the components of ",
        math(String.raw`\epsilon^{\circ}`),
        " are ",
        math(String.raw`1`),
        ", ",
        math(String.raw`|\epsilon^{\circ}| = M_{\mathrm{col}}-1`),
        ".",
      ]),
      paragraph([
        "(1). The case ",
        math(String.raw`e(0) \neq 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-1)^{M_{\mathrm{col}}-|\epsilon^{\circ}|}
&= (-1)^{1}
   &&(\because\ |\epsilon^{\circ}| = M_{\mathrm{col}}-1) \\
&= (-1)^{0}\,(-1)
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{: the inductive step}) \\
&= 1_{\mathbb{C}}\,(-1)
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{:}\ z^0 := 1_{\mathbb{C}}) \\
&= -1
   &&(\because\ 1_{\mathbb{C}}\ \text{is the multiplicative identity. }\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "so by ",
        ref("odd_sector_eigenvalues_of_V_minus"),
        " (2), ",
        math(String.raw`(\hat\Lambda_{\epsilon^{\circ}})_{\mathbb{C}} \in \mathcal{E}^{(-)}`),
        ". In the case ",
        math(String.raw`e(0) = 0`),
        ", by ",
        ref("odd_sector_eigenvalues_of_V_minus"),
        " (3), ",
        math(String.raw`(\hat\Lambda_{\epsilon^{\circ}})_{\mathbb{C}} \in \mathcal{E}^{(-)}`),
        ".",
      ]),
      paragraph([
        "(2). Let ",
        math(String.raw`\lambda \in \mathcal{E}^{(-)}`),
        ". By ",
        ref("odd_sector_eigenvalues_of_V_minus"),
        " (1), there is ",
        math(String.raw`\epsilon`),
        " satisfying ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " and ",
        math(String.raw`\lambda = (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        ". We show ",
        math(String.raw`\hat\Lambda_\epsilon \leq \hat\Lambda_{\epsilon^{\circ}}`),
        " for this ",
        math(String.raw`\epsilon`),
        ". For ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " set ",
        math(String.raw`a_\mu := \gamma(\theta_\mu)\left(1 - \epsilon_\mu\right) \in \mathbb{R}`),
        ". By ",
        ref("gamma_theta_integer_momentum_positive"),
        ", ",
        math(String.raw`\gamma(\theta_\mu) > 0`),
        ", and since ",
        math(String.raw`\epsilon_\mu \in \{0,1\}`),
        ", ",
        math(String.raw`1 - \epsilon_\mu \in \{0,1\}`),
        "; hence ",
        math(String.raw`a_\mu \geq 0`),
        ". Set ",
        math(String.raw`S^{\circ} := \sum_{\mu=1}^{M_{\mathrm{col}}-1} a_\mu \in \mathbb{R}`),
        " (",
        ref("def_finite_sum_of_real_numbers"),
        ", ",
        math(String.raw`m \to M_{\mathrm{col}}-1 \geq 1`),
        "). By ",
        ref("finite_sum_of_nonnegative_reals_is_at_least_each_term"),
        " (",
        math(String.raw`m \to M_{\mathrm{col}}-1`),
        "), ",
        math(String.raw`S^{\circ} \geq a_k`),
        " for all ",
        math(String.raw`k \in \hat{\mathcal{M}}^{\circ}`),
        ", and in particular ",
        math(String.raw`S^{\circ} \geq a_1 \geq 0`),
        ".",
      ]),
      paragraph([
        "Step 1 (",
        math(String.raw`\hat{g}(\epsilon^{\circ}) - \hat{g}(\epsilon) = S^{\circ} - e(0)\,\epsilon_{M_{\mathrm{col}}}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{g}(\epsilon^{\circ}) - \hat{g}(\epsilon)
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \tfrac12\right) - \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)
   &&(\because\ \blkref{eigenvalues_of_hat_Vprime}\ \text{: the definition of}\ \hat{g}\ \text{, applied at 2 places simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\Bigl(\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \tfrac12\right) - \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
   &&\bigl(\because\ \blkref{finite_sum_of_real_differences}\ (m \to M_{\mathrm{col}})\ \text{from the right-hand side to the left-hand side}\bigr) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\Bigl(\left(\epsilon^{\circ}_\mu - \tfrac12\right) - \left(\epsilon_\mu - \tfrac12\right)\Bigr)
   &&(\because\ \mathbb{R}\ \text{: distributivity, applied to each term simultaneously. }\blkref{set_and_algebra_notation}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \epsilon_\mu\right)
   &&(\because\ \mathbb{R}\ \text{:}\ (p - \tfrac12) - (r - \tfrac12) = p - r\ \text{applied to each term simultaneously. }\blkref{set_and_algebra_notation}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \epsilon_\mu\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^{\circ}_{M_{\mathrm{col}}} - \epsilon_{M_{\mathrm{col}}}\right)
   &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: the inductive step}\ (m \to M_{\mathrm{col}}-1)\bigr) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\left(\epsilon^{\circ}_\mu - \epsilon_\mu\right) + e(0)\left(\epsilon^{\circ}_{M_{\mathrm{col}}} - \epsilon_{M_{\mathrm{col}}}\right)
   &&(\because\ \blkref{def_hat_epsilon}\ \text{applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\left(1 - \epsilon_\mu\right) + e(0)\left(0 - \epsilon_{M_{\mathrm{col}}}\right)
   &&(\because\ \epsilon^{\circ}\ \text{: definition, applied to each term simultaneously}) \\
&= S^{\circ} + e(0)\left(0 - \epsilon_{M_{\mathrm{col}}}\right)
   &&(\because\ a_\mu,\ S^{\circ}\ \text{as set}) \\
&= S^{\circ} + \left(-\left(e(0)\,\epsilon_{M_{\mathrm{col}}}\right)\right)
   &&(\because\ \mathbb{R}\ \text{:}\ e(0)(0 - p) = -(e(0)p)\ (p \to \epsilon_{M_{\mathrm{col}}})\text{. }\blkref{set_and_algebra_notation}) \\
&= S^{\circ} - e(0)\,\epsilon_{M_{\mathrm{col}}}
   &&(\because\ \blkref{def_real_difference}\ (y \to S^{\circ},\ z \to e(0)\epsilon_{M_{\mathrm{col}}})\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "Step 2 (",
        math(String.raw`\hat{g}(\epsilon) \leq \hat{g}(\epsilon^{\circ})`),
        "). Set ",
        math(String.raw`D := \hat{g}(\epsilon^{\circ}) - \hat{g}(\epsilon)`),
        "; we show ",
        math(String.raw`D \geq 0`),
        " by distinguishing three cases. The case ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
D
&= S^{\circ} - e(0)\,\epsilon_{M_{\mathrm{col}}}
   &&(\because\ \text{Step 1}) \\
&= S^{\circ} - e(0)\cdot 0
   &&(\because\ \epsilon_{M_{\mathrm{col}}} = 0) \\
&= S^{\circ} - 0
   &&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to e(0))\bigr) \\
&= S^{\circ}
   &&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to S^{\circ})\bigr) \\
&\geq 0
   &&(\because\ \text{the Preparation's}\ S^{\circ} \geq 0)
\end{aligned}`,
      ),
      paragraph([
        "The case ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 1`),
        " and ",
        math(String.raw`e(0) \leq 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
D
&= S^{\circ} - e(0)\,\epsilon_{M_{\mathrm{col}}}
   &&(\because\ \text{Step 1}) \\
&= S^{\circ} - e(0)\cdot 1
   &&(\because\ \epsilon_{M_{\mathrm{col}}} = 1) \\
&= S^{\circ} - e(0)
   &&(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{; }\blkref{set_and_algebra_notation}) \\
&\geq 0 - e(0)
   &&(\because\ \text{the Preparation's}\ S^{\circ} \geq 0\ \text{with}\ e(0)\ \text{subtracted from both sides}) \\
&= 0 + (-e(0))
   &&(\because\ \blkref{def_real_difference}\ (y \to 0,\ z \to e(0))) \\
&= -e(0)
   &&(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{; }\blkref{set_and_algebra_notation}) \\
&\geq 0
   &&(\because\ e(0) \leq 0\ \text{with both sides multiplied by}\ -1 < 0\ \text{; the direction of the inequality reverses})
\end{aligned}`,
      ),
      paragraph([
        "The case ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 1`),
        " and ",
        math(String.raw`e(0) > 0`),
        ". Since ",
        math(String.raw`e(0) \neq 0`),
        ", by ",
        ref("selection_rule_of_V_minus_off_critical_point"),
        " (1), ",
        math(String.raw`\hat\eta_{(1,\dots,1)} = +1`),
        ". By ",
        ref("complex_one_ne_negative_complex_one"),
        ", ",
        math(String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        ". From ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " and ",
        math(String.raw`\hat\eta_{(1,\dots,1)} = +1 \neq -1`),
        ", ",
        math(String.raw`\epsilon \neq (1,\dots,1)`),
        ", so there is ",
        math(String.raw`\mu_0 \in \hat{\mathcal{M}}`),
        " with ",
        math(String.raw`\epsilon_{\mu_0} = 0`),
        ", and since ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 1`),
        ", ",
        math(String.raw`\mu_0 \neq M_{\mathrm{col}}`),
        ", that is, ",
        math(String.raw`\mu_0 \in \hat{\mathcal{M}}^{\circ}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
D
&= S^{\circ} - e(0)\,\epsilon_{M_{\mathrm{col}}}
   &&(\because\ \text{Step 1}) \\
&= S^{\circ} - e(0)\cdot 1
   &&(\because\ \epsilon_{M_{\mathrm{col}}} = 1) \\
&= S^{\circ} - e(0)
   &&(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{; }\blkref{set_and_algebra_notation}) \\
&\geq a_{\mu_0} - e(0)
   &&(\because\ \text{the Preparation's}\ S^{\circ} \geq a_{\mu_0}\ \text{with}\ e(0)\ \text{subtracted from both sides}) \\
&= \gamma(\theta_{\mu_0})\left(1 - \epsilon_{\mu_0}\right) - e(0)
   &&(\because\ a_{\mu_0}\ \text{as set}) \\
&= \gamma(\theta_{\mu_0})\left(1 - 0\right) - e(0)
   &&(\because\ \epsilon_{\mu_0} = 0) \\
&= \gamma(\theta_{\mu_0})\cdot 1 - e(0)
   &&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 1)\bigr) \\
&= \gamma(\theta_{\mu_0}) - e(0)
   &&(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{; }\blkref{set_and_algebra_notation}) \\
&> |e(0)| - e(0)
   &&\bigl(\because\ \blkref{gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy}\ (\mu \to \mu_0)\ \text{with}\ e(0)\ \text{subtracted from both sides}\bigr) \\
&= e(0) - e(0)
   &&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{: the case}\ q \geq 0\ \text{}\ (q \to e(0))\bigr) \\
&= e(0) + (-e(0))
   &&(\because\ \blkref{def_real_difference}\ (y \to e(0),\ z \to e(0))) \\
&= 0
   &&(\because\ \mathbb{R}\ \text{: additive inverse. }\blkref{set_and_algebra_notation})
\end{aligned}`,
      ),
      paragraph([
        "In every case ",
        math(String.raw`D \geq 0`),
        ", so ",
        math(String.raw`\hat{g}(\epsilon) \leq \hat{g}(\epsilon^{\circ})`),
        " (add ",
        math(String.raw`\hat{g}(\epsilon)`),
        " to both sides).",
      ]),
      paragraph([
        "Step 3 (",
        math(String.raw`\hat\Lambda_\epsilon \leq \hat\Lambda_{\epsilon^{\circ}}`),
        "). If ",
        math(String.raw`\hat{g}(\epsilon) < \hat{g}(\epsilon^{\circ})`),
        ", then by ",
        ref("real_exp_strictly_increasing"),
        " (",
        math(String.raw`x \to \hat{g}(\epsilon),\ y \to \hat{g}(\epsilon^{\circ})`),
        "), ",
        math(String.raw`\exp(\hat{g}(\epsilon)) < \exp(\hat{g}(\epsilon^{\circ}))`),
        "; if ",
        math(String.raw`\hat{g}(\epsilon) = \hat{g}(\epsilon^{\circ})`),
        ", then ",
        math(String.raw`\exp(\hat{g}(\epsilon)) = \exp(\hat{g}(\epsilon^{\circ}))`),
        "; hence ",
        math(String.raw`\exp(\hat{g}(\epsilon)) \leq \exp(\hat{g}(\epsilon^{\circ}))`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\Lambda_\epsilon
&= P\exp(\hat{g}(\epsilon))
   &&(\because\ \text{the Preparation's}\ \hat\Lambda_\delta = P\exp(\hat{g}(\delta))\ (\delta \to \epsilon)) \\
&\leq P\exp(\hat{g}(\epsilon^{\circ}))
   &&(\because\ \exp(\hat{g}(\epsilon)) \leq \exp(\hat{g}(\epsilon^{\circ}))\ \text{with both sides multiplied by}\ P > 0\ \text{}) \\
&= \hat\Lambda_{\epsilon^{\circ}}
   &&(\because\ \text{the Preparation's}\ \hat\Lambda_\delta = P\exp(\hat{g}(\delta))\ (\delta \to \epsilon^{\circ})\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: (+) の側の max_eigenvalue_of_V_plus_simple (1)(2) に当たる主張を、(−) の側で F^{(−)} に固有ベクトルを持つ固有値に限って置いた。比べる ϵ は odd_sector_eigenvalues_of_V_minus の η̂_ϵ = −1 のものだけで、ĝ(ϵ°) − ĝ(ϵ) = S° − e(0)ϵ_M を ϵ_M と e(0) の符号で三つに分けた。ϵ_M = 0 なら零モードの項が消え、ϵ_M = 1 かつ e(0) ≤ 0（臨界点を含む）なら −e(0) ≥ 0 で足り、ϵ_M = 1 かつ e(0) > 0 では選択則で ϵ ≠ (1,…,1) なので零モード以外のどこかが 0 で、そこで γ(θ_{μ_0}) > |e(0)| = e(0) を使う。最大元が単純かどうかはここでは述べていない。数値検証: sagemath/check/max_odd_sector_eigenvalue_of_V_minus/。",
        "2026-12-10（レビューの直し）: 1_ℂ ≠ −1_ℂ を「実部の 1 ≠ −1 による」の一言で済ませていたのを、1_ℂ = −1_ℂ なら 2_ℂ = 1_ℂ + 1_ℂ = (−1_ℂ) + 1_ℂ = 0_ℂ（one_plus_one_is_two_in_cc・negation_plus_self_is_zero_in_cc）となり、inclusion_rr_to_cc_is_injective で 2 = 0 となって real_two_is_nonzero に反する、という鎖に替えた。主張は変えていない。",
        "2026-12-10（レビューの直し）: 1_ℂ ≠ −1_ℂ の鎖を独立の主張 complex_one_ne_negative_complex_one に移し、ここではそれを引く形にした。主張は変えていない。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_claim_Lambda_zero_via_integer_momentum_energies",
    kind: "claim",
    title: { tex: String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}} \text{ in terms of the integer-momentum values } \gamma(\theta_\mu) \text{ and } |e(0)| \text{}` },
    labels: ["Lambda_zero_via_integer_momentum_energies"],
    lean: ["Ising2D.Lambda_zero_via_integer_momentum_energies", "Ising2D.tagPoint_zero_eq_thetaInteger"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For the value ",
        math(String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}} \in \mathbb{R}`),
        " of ",
        math(String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_Lambda_delta_M"),
        " at ",
        math(String.raw`\delta = 0`),
        ", ",
        math(String.raw`e(0)`),
        " of ",
        ref("def_zero_mode_energy"),
        ", and ",
        math(String.raw`|e(0)|`),
        " of ",
        ref("def_real_absolute_value"),
        ",",
      ]),
      displayMath(
        String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) + |e(0)|\Bigr)\right)`,
      ),
      paragraph([
        "holds. Here ",
        math(String.raw`\theta_\mu`),
        " is the integer momentum of ",
        ref("def_theta_integer_momentum"),
        ", ",
        math(String.raw`\gamma`),
        " is that of ",
        ref("def_gamma_theta"),
        ", and the term of the zero mode ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " enters as ",
        math(String.raw`\gamma(\theta_{M_{\mathrm{col}}}) = |e(0)|`),
        " (",
        ref("gamma_at_zero_mode"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Since ",
        math(String.raw`0 \in [0,1)`),
        ", ",
        ref("def_Theta_delta_M"),
        " and ",
        ref("def_Lambda_delta_M"),
        " can be used with ",
        math(String.raw`\delta \to 0`),
        ". Set ",
        math(String.raw`P := (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`S^{\circ} := \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) \in \mathbb{R}`),
        " (",
        ref("def_finite_sum_of_real_numbers"),
        ", ",
        math(String.raw`m \to M_{\mathrm{col}}-1 \geq 1`),
        ").",
      ]),
      paragraph([
        "Step 1 (",
        math(String.raw`\theta^{(0)}_{M_{\mathrm{col}},\mu} = \theta_\mu`),
        " for ",
        math(String.raw`\mu \in \{1,\dots,M_{\mathrm{col}}\}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\theta^{(0)}_{M_{\mathrm{col}},\mu}
&= \frac{2\pi\left(\mu_{\mathbb R} - 0\right)}{(M_{\mathrm{col}})_{\mathbb R}}
   &&\bigl(\because\ \blkref{def_Theta_delta_M}\ (\delta \to 0)\bigr) \\
&= \frac{2\pi\,\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
   &&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to \mu_{\mathbb R})\bigr) \\
&= \theta_\mu
   &&\bigl(\because\ \blkref{def_theta_integer_momentum}\ \text{from the right-hand side to the left-hand side}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 2 (the equality of the claim)."]),
      displayMath(
        String.raw`\begin{aligned}
\Lambda^{(0)}_{M_{\mathrm{col}}}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(0)}_{M_{\mathrm{col}},\mu}\bigr)\right)
   &&\bigl(\because\ \blkref{def_Lambda_delta_M}\ (\delta \to 0)\bigr) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\theta_\mu)\right)
   &&(\because\ \text{Step 1 applied to each term simultaneously}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) + \gamma(\theta_{M_{\mathrm{col}}})\Bigr)\right)
   &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: the inductive step}\ (m \to M_{\mathrm{col}}-1)\bigr) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) + |e(0)|\Bigr)\right)
   &&(\because\ \blkref{gamma_at_zero_mode})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: value_of_max_odd_sector_eigenvalue_of_V_minus の (1) を独立のブロックに切り出した（主張と証明の数学は変えていない）。def_Lambda_delta_M の δ = 0 の和を、零モードを除く整数運動量の γ(θ_μ) と、零モードの γ(θ_{M_col}) = |e(0)|（gamma_at_zero_mode）に分けた。数値検証: sagemath/check/Lambda_zero_via_integer_momentum_energies/。",
      ],
    },
  },
  {
    id: "minus_sector_selection_rule_theorem_value_of_max_odd_sector_eigenvalue_of_V_minus",
    kind: "theorem",
    standing: "mainTheorem",
    title: { tex: String.raw`\hat\Lambda_{(1,\dots,1,0)} = \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)` },
    labels: ["value_of_max_odd_sector_eigenvalue_of_V_minus"],
    lean: ["Ising2D.HatFermiSetup.value_of_max_odd_sector_eigenvalue_of_V_minus", "Ising2D.sum_gamma_castSucc_eq_sum_Icc", "Ising2D.HatFermiSetup.minusLambda_hatOddSectorMaxWord_eq_prefactor_mul_exp_gval", "Ising2D.HatFermiSetup.gval_hatOddSectorMaxWord_eq", "Ising2D.HatFermiSetup.hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp", "Ising2D.HatFermiSetup.zeroModeEnergy_add_abs_eq_zero_of_nonpos", "Ising2D.HatFermiSetup.hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_of_nonpos", "Ising2D.HatFermiSetup.hatLambda_hatOddSectorMaxWord_eq_LambdaM_zero_mul_exp_neg_of_nonneg"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ", and let ",
        math(String.raw`\epsilon^{\circ} = (1,\dots,1,0)`),
        " be that of ",
        ref("max_odd_sector_eigenvalue_of_V_minus"),
        ". For the value ",
        math(String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}} \in \mathbb{R}`),
        " of ",
        math(String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_Lambda_delta_M"),
        " at ",
        math(String.raw`\delta = 0`),
        " (written in ",
        ref("Lambda_zero_via_integer_momentum_energies"),
        " in terms of the integer-momentum values ",
        math(String.raw`\gamma(\theta_\mu)`),
        " and ",
        math(String.raw`|e(0)|`),
        "), ",
        math(String.raw`\hat\Lambda_{\epsilon^{\circ}}`),
        " of ",
        ref("eigenvalues_of_V_minus"),
        ", ",
        math(String.raw`e(0)`),
        " of ",
        ref("def_zero_mode_energy"),
        ", and ",
        math(String.raw`|e(0)|`),
        " of ",
        ref("def_real_absolute_value"),
        ", the following hold.",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \hat\Lambda_{\epsilon^{\circ}} = \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)`),
        ],
        [
          math(String.raw`\text{(2)}\quad e(0) \leq 0 \ \Longrightarrow\ \hat\Lambda_{\epsilon^{\circ}} = \Lambda^{(0)}_{M_{\mathrm{col}}},
\qquad e(0) \geq 0 \ \Longrightarrow\ \hat\Lambda_{\epsilon^{\circ}} = \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\bigl(-e(0)\bigr)`),
        ],
      ]),
      paragraph([
        "By ",
        ref("max_odd_sector_eigenvalue_of_V_minus"),
        ", the value in (1) is the largest of the eigenvalues of ",
        math(String.raw`V^{(-)}`),
        " that have an eigenvector in ",
        math(String.raw`\mathcal{F}^{(-)}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`P := (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`S^{\circ} := \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) \in \mathbb{R}`),
        " (",
        ref("def_finite_sum_of_real_numbers"),
        ", ",
        math(String.raw`m \to M_{\mathrm{col}}-1 \geq 1`),
        "). As in the Preparation of the proof of ",
        ref("max_odd_sector_eigenvalue_of_V_minus"),
        ", by ",
        math(String.raw`\hat{g}`),
        " of ",
        ref("eigenvalues_of_hat_Vprime"),
        " and the definition in ",
        ref("eigenvalues_of_V_minus"),
        ", ",
        math(String.raw`\hat\Lambda_{\epsilon^{\circ}} = P\exp(\hat{g}(\epsilon^{\circ}))`),
        ".",
      ]),
      paragraph([
        "Step 1 (",
        math(String.raw`\hat{g}(\epsilon^{\circ}) = \tfrac12S^{\circ} - \tfrac12e(0)`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{g}(\epsilon^{\circ})
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \tfrac12\right)
   &&(\because\ \blkref{eigenvalues_of_hat_Vprime}\ \text{: the definition of}\ \hat{g}\ \text{}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \tfrac12\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^{\circ}_{M_{\mathrm{col}}} - \tfrac12\right)
   &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{: the inductive step}\ (m \to M_{\mathrm{col}}-1)\bigr) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\left(\epsilon^{\circ}_\mu - \tfrac12\right) + e(0)\left(\epsilon^{\circ}_{M_{\mathrm{col}}} - \tfrac12\right)
   &&(\because\ \blkref{def_hat_epsilon}\ \text{applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\left(1 - \tfrac12\right) + e(0)\left(0 - \tfrac12\right)
   &&(\because\ \epsilon^{\circ}\ \text{: definition, applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\cdot\tfrac12 + e(0)\left(0 - \tfrac12\right)
   &&(\because\ \blkref{real_one_minus_half_is_half}\ \text{applied to each term simultaneously}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\tfrac12\,\gamma(\theta_\mu) + e(0)\left(0 - \tfrac12\right)
   &&(\because\ \mathbb{R}\ \text{: commutativity of multiplication, applied to each term simultaneously. }\blkref{set_and_algebra_notation}) \\
&= \tfrac12\sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) + e(0)\left(0 - \tfrac12\right)
   &&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to M_{\mathrm{col}}-1,\ c \to \tfrac12)\bigr) \\
&= \tfrac12S^{\circ} + e(0)\left(0 - \tfrac12\right)
   &&(\because\ S^{\circ}\ \text{as set}) \\
&= \tfrac12S^{\circ} + e(0)\left(0 + \left(-\tfrac12\right)\right)
   &&(\because\ \blkref{def_real_difference}\ (y \to 0,\ z \to \tfrac12)) \\
&= \tfrac12S^{\circ} + e(0)\left(-\tfrac12\right)
   &&(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{; }\blkref{set_and_algebra_notation}) \\
&= \tfrac12S^{\circ} + \left(-\left(e(0)\cdot\tfrac12\right)\right)
   &&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to e(0),\ t \to \tfrac12)\bigr) \\
&= \tfrac12S^{\circ} + \left(-\left(\tfrac12e(0)\right)\right)
   &&(\because\ \mathbb{R}\ \text{: commutativity of multiplication. }\blkref{set_and_algebra_notation}) \\
&= \tfrac12S^{\circ} - \tfrac12e(0)
   &&(\because\ \blkref{def_real_difference}\ (y \to \tfrac12S^{\circ},\ z \to \tfrac12e(0))\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph(["(1)."]),
      displayMath(
        String.raw`\begin{aligned}
\hat\Lambda_{\epsilon^{\circ}}
&= P\exp(\hat{g}(\epsilon^{\circ}))
   &&(\because\ \text{Preparation}) \\
&= P\exp\!\left(\tfrac12S^{\circ} - \tfrac12e(0)\right)
   &&(\because\ \text{Step 1}) \\
&= P\exp\!\left(\tfrac12\left(S^{\circ} + |e(0)|\right) + \left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)\right)
   &&(\because\ \mathbb{R}\ \text{: distributivity, associativity and commutativity of addition, and}\ \tfrac12|e(0)| + \bigl(-\tfrac12|e(0)|\bigr) = 0\text{. }\blkref{set_and_algebra_notation}) \\
&= P\left(\exp\!\left(\tfrac12\left(S^{\circ} + |e(0)|\right)\right)\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)\right)
   &&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R})\ \text{from the right-hand side to the left-hand side}\bigr) \\
&= \left(P\exp\!\left(\tfrac12\left(S^{\circ} + |e(0)|\right)\right)\right)\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ \mathbb{R}\ \text{: associativity of multiplication. }\blkref{set_and_algebra_notation}) \\
&= \left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\tfrac12\left(S^{\circ} + |e(0)|\right)\right)\right)\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ P\ \text{as set}) \\
&= \left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) + |e(0)|\Bigr)\right)\right)\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ S^{\circ}\ \text{as set}) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ \blkref{Lambda_zero_via_integer_momentum_energies}\ \text{from the right-hand side to the left-hand side})
\end{aligned}`,
      ),
      paragraph([
        "(2). When ",
        math(String.raw`e(0) \leq 0`),
        ", we first show ",
        math(String.raw`e(0) + |e(0)| = 0`),
        ". If ",
        math(String.raw`e(0) < 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
e(0) + |e(0)|
&= e(0) + \bigl(-e(0)\bigr)
   &&\bigl(\because\ \blkref{def_real_absolute_value}\ (q < 0)\ (q \to e(0))\bigr) \\
&= 0
   &&(\because\ \mathbb{R}\ \text{: additive inverse. }\blkref{set_and_algebra_notation})
\end{aligned}`,
      ),
      paragraph([
        "and if ",
        math(String.raw`e(0) = 0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
e(0) + |e(0)|
&= e(0) + e(0)
   &&\bigl(\because\ \blkref{def_real_absolute_value}\ (q \geq 0)\ (q \to e(0))\bigr) \\
&= 0 + 0
   &&(\because\ e(0) = 0) \\
&= 0
   &&(\because\ 0\ \text{is the additive identity of}\ \mathbb{R}\ \text{; }\blkref{set_and_algebra_notation})
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\hat\Lambda_{\epsilon^{\circ}}
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ \text{(1)}) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\left(\tfrac12\cdot 0\right)\right)
   &&(\because\ e(0) + |e(0)| = 0) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp(-0)
   &&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to \tfrac12)\bigr) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp(0)
   &&(\because\ \blkref{real_negation_of_zero_is_zero}) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\cdot 1
   &&\bigl(\because\ \blkref{scalar_exp_zero}\ (K \to \mathbb{R})\bigr) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}
   &&(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{; }\blkref{set_and_algebra_notation})
\end{aligned}`,
      ),
      paragraph([
        "The case ",
        math(String.raw`e(0) \geq 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\Lambda_{\epsilon^{\circ}}
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ \text{(1)}) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\tfrac12\bigl(e(0) + e(0)\bigr)\right)
   &&\bigl(\because\ \blkref{def_real_absolute_value}\ (q \geq 0)\ (q \to e(0))\bigr) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\tfrac12\bigl(2\cdot e(0)\bigr)\right)
   &&\bigl(\because\ \blkref{real_sum_of_two_equal_terms_is_twice}\ (a \to e(0))\bigr) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\left(\left(\tfrac12\cdot 2\right)e(0)\right)\right)
   &&(\because\ \mathbb{R}\ \text{: associativity of multiplication. }\blkref{set_and_algebra_notation}) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\left(\left(2\cdot\tfrac12\right)e(0)\right)\right)
   &&(\because\ \mathbb{R}\ \text{: commutativity of multiplication. }\blkref{set_and_algebra_notation}) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\bigl(-\left(1\cdot e(0)\right)\bigr)
   &&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to 1)\bigr) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\bigl(-e(0)\bigr)
   &&(\because\ 1\ \text{is the multiplicative identity of}\ \mathbb{R}\ \text{; }\blkref{set_and_algebra_notation})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-10: F^{(−)} に固有ベクトルを持つ V^{(−)} の固有値の最大（max_odd_sector_eigenvalue_of_V_minus の Λ̂_{(1,…,1,0)}）の値を、(+) の側の max_eigenvalue_of_V_plus_simple (1) の Λ^{(1/2)}_{M_col} と対になる def_Lambda_delta_M の Λ^{(0)}_{M_col} で書いた。SML (3.42) に当たる。零モードの γ(θ_{M_col}) = |e(0)|（gamma_at_zero_mode）を Λ^{(0)} に入れたので、符号つきの e(0) との差が係数 exp(−(e(0) + |e(0)|)/2) に出る。e(0) ≤ 0（K_1 ≥ K_2^*。低温側と臨界点）では Λ^{(0)}_{M_col}、e(0) ≥ 0（K_1 ≤ K_2^*。高温側と臨界点）では Λ^{(0)}_{M_col}e^{−e(0)} で、臨界点では両者が一致する。c_−(M_col) を Rayleigh 商の上限（参照用ノート minus_sector_not_adopted.ts の 𝓡_− の上限）として定めたときにそれがこの値に等しいことは、ここでは示していない。数値検証: sagemath/check/value_of_max_odd_sector_eigenvalue_of_V_minus/。",
        "2026-12-10: Λ^{(0)}_{M_col} を整数運動量の γ(θ_μ) と |e(0)| で書く (1) を Lambda_zero_via_integer_momentum_energies に切り出し、元の (2)(3) を (1)(2) とした（主張と証明の数学は変えていない）。",
      ],
    },
  },
]);
