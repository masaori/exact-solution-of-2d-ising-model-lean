import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * 部「固有値問題」の章「ε の固有値 −1 の側の選択則」。章の中の依存順に並べる。
 * tr(εV^{(−)}) を、(+) の側の trace_of_epsilon_V_plus と同じ 1 次元開鎖のスピン和で求める。
 * それを固有値の側から計算した tr(εV^{(−)}) と突き合わせ、同時固有空間 im Q̂_ϵ が F^{(−)} に入る条件を決める。
 */

export default defineBlocks([
  {
    id: "heading_chapter_minus_sector_selection_rule",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`\varepsilon\text{ の固有値 }-1\text{ の側の選択則}` },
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
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)} = Y_1Z_2 + Y_2Z_3 + \cdots + Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}} + Y_{M_{\mathrm{col}}}Z_1`),
        "、",
        ref("def_D0_open_chain_operator"),
        " の開鎖項 ",
        math(String.raw`D_0`),
        "、",
        ref("def_G_boundary_operator"),
        " の周期境界項 ",
        math(String.raw`G`),
        "、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " について",
      ]),
      displayMath(String.raw`i\,H_1^{(-)} = D_0 - \varepsilon G`),
      paragraph([
        "が成り立つ。差は ",
        ref("def_matrix_difference"),
        "、",
        math(String.raw`\varepsilon G`),
        " は ",
        ref("mat_mult"),
        " の積による。",
      ]),
    ],
    proof: [
      paragraph([
        "以下 ",
        math(String.raw`M := M_{\mathrm{col}}`),
        "、",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書き、",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z`),
        " は ",
        ref("pauli_matrix_products"),
        " の Pauli 行列、",
        math(String.raw`\boxtimes`),
        " は ",
        ref("def_kronecker"),
        " のクロネッカー積とする。",
        math(String.raw`\overbrace{A\boxtimes\cdots\boxtimes A}^{k}`),
        " は ",
        math(String.raw`A`),
        " を ",
        math(String.raw`k`),
        " 個並べたもので、",
        math(String.raw`k = 0`),
        " のときは何も並べない。",
      ]),
      paragraph([
        "準備 1（内部の辺の因子のクロネッカー積表示）。まず ",
        math(String.raw`m \in \{1,\dots,M\}`),
        " とし、",
        math(String.raw`j \in \{1,\dots,m\}`),
        " について",
      ]),
      displayMath(
        String.raw`a_j^{(z)}:=\begin{cases}x & (j<m)\\ z & (j=m)\end{cases}
\qquad
a_j^{(y)}:=\begin{cases}x & (j<m)\\ y & (j=m)\end{cases}`,
      ),
      paragraph([
        "と置く（",
        math(String.raw`a_j^{(z)},a_j^{(y)}\in\{x,y,z\}`),
        "）。",
        ref("def_jordan_wigner_Z_matrices"),
        "・",
        ref("def_jordan_wigner_Y_matrices"),
        " の因子 ",
        math(String.raw`F_j^{(z)},F_j^{(y)}`),
        "（それぞれの定義で ",
        math(String.raw`m`),
        " をここの ",
        math(String.raw`m`),
        " として置いた記号）について、",
        math(String.raw`j<m`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
F_j^{(z)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{の}\ F_j^{(z)}\ (j<m))\\
&= \sigma_j^{a_j^{(z)}}
&&(\because\ a_j^{(z)}\ \text{の定義}\ (j<m)\ \text{を右辺から左辺へ})
\end{aligned}
\qquad
\begin{aligned}
F_j^{(y)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{の}\ F_j^{(y)}\ (j<m))\\
&= \sigma_j^{a_j^{(y)}}
&&(\because\ a_j^{(y)}\ \text{の定義}\ (j<m)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([math(String.raw`j=m`), " のとき"]),
      displayMath(String.raw`\begin{aligned}
F_m^{(z)}
&= \sigma_m^z
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{の}\ F_m^{(z)})\\
&= \sigma_m^{a_m^{(z)}}
&&(\because\ a_m^{(z)}\ \text{の定義を右辺から左辺へ})
\end{aligned}
\qquad
\begin{aligned}
F_m^{(y)}
&= \sigma_m^y
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{の}\ F_m^{(y)})\\
&= \sigma_m^{a_m^{(y)}}
&&(\because\ a_m^{(y)}\ \text{の定義を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "である。これらを (k) と呼ぶ。このとき（",
        math(String.raw`m = 1`),
        " のとき ",
        math(String.raw`\sigma^x`),
        " の因子は無く、",
        math(String.raw`m = M`),
        " のとき ",
        math(String.raw`I`),
        " の因子は無い）",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_m
&= \prod_{j=1}^{m}F_j^{(z)}
&&(\because\ \blkref{def_jordan_wigner_Z_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(z)}}
&&(\because\ \text{(k) を}\ m\ \text{個の因子へ})\\
&= \sigma^{a_1^{(z)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(z)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(z)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ a_j^{(z)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \prod_{j=1}^{m}F_j^{(y)}
&&(\because\ \blkref{def_jordan_wigner_Y_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(y)}}
&&(\because\ \text{(k) を}\ m\ \text{個の因子へ})\\
&= \sigma^{a_1^{(y)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(y)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(y)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ a_j^{(y)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`m \in \{1,\dots,M\}`),
        " は任意に取ったので、この 2 つの表示（以下、準備 1 の ",
        math(String.raw`Z_m`),
        "・",
        math(String.raw`Y_m`),
        " の表示）は全ての ",
        math(String.raw`m \in \{1,\dots,M\}`),
        " で成り立つ。以下、準備 1 の残りと準備 3 では ",
        math(String.raw`m \in \{1,\dots,M-1\}`),
        " とする。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_m
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}
&&(\because\ \text{準備 1 の}\ Y_m\ \text{の表示}\ (m \leq M-1\ \text{なので当てはまる}))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
Z_{m+1}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because\ \text{準備 1 の}\ Z_m\ \text{の表示}\ (m \to m+1\text{。}m+1 \leq M))
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma_m^z\sigma_{m+1}^z
&= \left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}\right)
   \left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{def_site_pauli_matrices}\ \text{を 2 箇所へ同時適用}) \\
&= \overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{m-1}\boxtimes(\sigma^zI)\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-m-1}
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes(I\sigma^z)\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を}\ AI\ \text{の形の因子へ同時適用}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "準備 2（境界の因子のクロネッカー積表示）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_{M}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-1}\boxtimes\sigma^y
&&(\because\ \text{準備 1 の}\ Y_m\ \text{の表示}\ (m \to M)\text{。}M-M = 0\ \text{なので}\ I\ \text{の因子は無い})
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
&&(\because \blkref{def_site_pauli_matrices}\ \text{を 2 箇所へ同時適用}) \\
&= (I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-2}\boxtimes(\sigma^zI)
&&(\because \blkref{kronecker_product_rule}\ (1)\text{。}M \geq 2\ \text{より第}\ 1\ \text{因子と第}\ M\ \text{因子は異なる}) \\
&= (I\sigma^z)\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を}\ AI\ \text{の形の因子へ同時適用}) \\
&= \sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "準備 3（内部の辺）。",
        math(String.raw`m \in \{1,\dots,M-1\}`),
        " とする。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
i\,(Y_mZ_{m+1})
&= i\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}\right)Z_{m+1}\right)
&&(\because \text{準備 1 の } Y_m \text{ の行}) \\
&= i\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m}\right)
   \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m}\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)\right)
&&(\because \text{準備 1 の } Z_{m+1} \text{ の行}) \\
&= i\left(\overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-m-1}\right)
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M-m-1}\right)
&&(\because \blkref{pauli_matrix_products}\ \text{の}\ \sigma^x\sigma^x = I\ \text{を}\ m-1\ \text{箇所へ同時適用}) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^y\sigma^x)\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{を}\ IA\ \text{の形の因子へ同時適用}) \\
&= i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\bigl((-i)\,\sigma^z\bigr)\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{pauli_y_times_pauli_x}) \\
&= i\left((-i)\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{の}\ r=1\ \text{の式}\ (j \to m)) \\
&= \bigl(i\cdot(-i)\bigr)\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}\right)
&&(\because \mathbb{C}\ \text{で}\ i\cdot(-i)=1_{\mathbb{C}}\text{。}\blkref{definition_of_cc}\ \text{の積}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^z\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-m-1}
&&(\because \blkref{scalar_multiple_by_one}) \\
&= \sigma_m^z\sigma_{m+1}^z
&&(\because \text{準備 1 の}\ \sigma_m^z\sigma_{m+1}^z\ \text{の鎖を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph(["準備 4（境界の辺）。"]),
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
&&(\because \text{準備 2 の } Y_M \text{ の行}) \\
&= (-i)\left(\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-1}\boxtimes\sigma^y\right)
   \left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-1}\right)\right)
&&(\because \text{準備 2 の } Z_1 \text{ の鎖}) \\
&= (-i)\left((\sigma^x\sigma^z)\boxtimes\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{M-2}\boxtimes(\sigma^yI)\right)
&&(\because \blkref{kronecker_product_rule}\ (1)) \\
&= (-i)\left((\sigma^x\sigma^z)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を}\ AI\ \text{の形の因子へ同時適用}) \\
&= (-i)\left(\bigl((-i)\,\sigma^y\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)
&&(\because \blkref{pauli_x_times_pauli_z}) \\
&= (-i)\left((-i)\left(\sigma^y\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\sigma^y\right)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{の}\ r=1\ \text{の式}\ (j \to 1)) \\
&= (-i)\left(\sigma^y\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\bigl((-i)\,\sigma^y\bigr)\right)
&&(\because \blkref{kronecker_multilinear}\ \text{の}\ r=1\ \text{の式}\ (j \to M)\ \text{を右辺から左辺へ}) \\
&= \bigl((-i)\,\sigma^y\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes\bigl((-i)\,\sigma^y\bigr)
&&(\because \blkref{kronecker_multilinear}\ \text{の}\ r=1\ \text{の式}\ (j \to 1)\ \text{を右辺から左辺へ}) \\
&= (\sigma^x\sigma^z)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M-2}\boxtimes(\sigma^x\sigma^z)
&&(\because \blkref{pauli_x_times_pauli_z}\ \text{を 2 箇所へ右辺から左辺へ同時適用}) \\
&= (\sigma^x\sigma^z)\boxtimes\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{M-2}\boxtimes(\sigma^x\sigma^z)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を右辺から左辺へ同時適用}) \\
&= \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M}\right)
   \left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z\right)
&&(\because \blkref{kronecker_product_rule}\ (1)\ \text{を右辺から左辺へ}) \\
&= \varepsilon\left(\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M-2}\boxtimes\sigma^z\right)
&&(\because \text{準備 2 の}\ \varepsilon\ \text{の式を右辺から左辺へ}) \\
&= \varepsilon\left(\sigma_{M}^z\sigma_1^z\right)
&&(\because \text{準備 2 の}\ \sigma_M^z\sigma_1^z\ \text{の鎖を右辺から左辺へ}) \\
&= \varepsilon\,G
&&(\because \blkref{def_G_boundary_operator})
\end{aligned}`,
      ),
      paragraph(["主張の左辺から計算する。"]),
      displayMath(
        String.raw`\begin{aligned}
i\,H_1^{(-)}
&= i\left(\left(\sum_{m=1}^{M-1}Y_mZ_{m+1}\right) + Y_{M}Z_1\right)
&&(\because \blkref{def_H1_minus}) \\
&= i\left(\sum_{m=1}^{M-1}Y_mZ_{m+1}\right) + i\,(Y_{M}Z_1)
&&(\because \blkref{scalar_multiple_distributes_over_matrix_sum}) \\
&= \sum_{m=1}^{M-1}\bigl(i\,(Y_mZ_{m+1})\bigr) + i\,(Y_{M}Z_1)
&&(\because \blkref{finite_sum_of_scalar_multiples}\ \text{を右辺から左辺へ}) \\
&= \sum_{m=1}^{M-1}\sigma_m^z\sigma_{m+1}^z + i\,(Y_{M}Z_1)
&&(\because \text{準備 3 を各項へ同時適用}) \\
&= D_0 + i\,(Y_{M}Z_1)
&&(\because \blkref{def_D0_open_chain_operator}) \\
&= D_0 + \Bigl(-\Bigl(-\bigl(i\,(Y_{M}Z_1)\bigr)\Bigr)\Bigr)
&&(\because \blkref{matrix_double_negation}\ \text{を右辺から左辺へ}) \\
&= D_0 + \bigl(-(\varepsilon G)\bigr)
&&(\because \text{準備 4}) \\
&= D_0 - \varepsilon G
&&(\because \blkref{matrix_difference_is_sum_with_negation}\ \text{を右辺から左辺へ})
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
    title: { tex: String.raw`\left(V_1^{(-)}\right)^{1/2} \text{ の平方根性}` },
    labels: ["V1_minus_square_root_property"],
    lean: ["Ising2D.V1_minus_square_root_property"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}`),
        " と ",
        ref("def_V1_minus"),
        " の ",
        math(String.raw`V_1^{(-)}`),
        " について、",
      ]),
      displayMath(String.raw`\left(\left(V_1^{(-)}\right)^{1/2}\right)^2=V_1^{(-)}`),
      paragraph([
        "が成り立つ。ここで ",
        math(String.raw`A\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " に対して ",
        math(String.raw`A^2:=AA`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`\kappa := (K_1)_{\mathbb{C}} \in \mathbb{C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        " の略記）、",
        math(String.raw`c := \tfrac{i}{2}\kappa = \bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa \in \mathbb{C}`),
        "（",
        math(String.raw`\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1}`),
        " は ",
        ref("def_complex_quotient"),
        " の商（",
        math(String.raw`z\to i,\ w\to2_{\mathbb{C}}`),
        "）。",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        " は ",
        ref("def_V1_minus_square_root"),
        " の読みに書いてある）、",
        math(String.raw`X := cH_1^{(-)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " とおく（",
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\tfrac{i}{2}K_1H_1^{(-)}`),
        " の読み方）。",
        math(String.raw`X`),
        " は自分自身と可換である。",
      ]),
      displayMath(String.raw`XX=XX\qquad\left(\because\ \text{等号の反射律}\right)`),
      paragraph([
        math(String.raw`c`),
        " を二つ足すと ",
        math(String.raw`i\kappa`),
        " になる（以下の結合律・可換律・分配律・単位元は ",
        ref("complex_numbers_form_a_field"),
        " の ",
        math(String.raw`\mathbb{C}`),
        " の体の公理、逆元は ",
        ref("multiplicative_group_of_cc"),
        " の逆元である）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c+c
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa+\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\kappa 
&&\left(\because\ c\ \text{の定義を 2 箇所へ}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(\kappa+\kappa)
&&\left(\because\ \text{分配律}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa 1_{\mathbb{C}}+\kappa 1_{\mathbb{C}}\bigr)
&&\left(\because\ 1_{\mathbb{C}}\ \text{は積の単位元。2 箇所へ}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa (1_{\mathbb{C}}+1_{\mathbb{C}})\bigr)
&&\left(\because\ \text{分配律}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(\kappa 2_{\mathbb{C}}\bigr)
&&\left(\because\ \blkref{one_plus_one_is_two_in_cc}\ \text{（}2_{\mathbb{C}}\ \text{は}\ \blkref{def_V1_plus_square_root}\ \text{の}\ (2_{\mathbb{R}})_{\mathbb{C}}\text{）}\right)\\
&=\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)\bigl(2_{\mathbb{C}}\kappa\bigr)
&&\left(\because\ \text{積の可換律}\right)\\
&=i\bigl(2_{\mathbb{C}}^{-1}\bigl(2_{\mathbb{C}}\kappa\bigr)\bigr)
&&\left(\because\ \text{積の結合律}\right)\\
&=i\bigl(\bigl(2_{\mathbb{C}}^{-1}2_{\mathbb{C}}\bigr)\kappa\bigr)
&&\left(\because\ \text{積の結合律}\right)\\
&=i\bigl(1_{\mathbb{C}}\kappa\bigr)
&&\left(\because\ 2_{\mathbb{C}}^{-1}\ \text{は}\ 2_{\mathbb{C}}\in\mathbb{C}^{\times}\ \text{の逆元。}\blkref{multiplicative_group_of_cc}\right)\\
&=i\kappa
&&\left(\because\ 1_{\mathbb{C}}\ \text{は積の単位元}\right).
\end{aligned}`,
      ),
      paragraph([
        "主張について。",
        math(String.raw`c_1 := c`),
        "、",
        math(String.raw`c_2 := c`),
        " とおく。",
        ref("def_V1_minus"),
        " の右辺の ",
        math(String.raw`iK_1H_1^{(-)}`),
        " は ",
        math(String.raw`(i\kappa)H_1^{(-)}`),
        " と読む。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\left(V_1^{(-)}\right)^{1/2}\right)^2
&=\left(V_1^{(-)}\right)^{1/2}\left(V_1^{(-)}\right)^{1/2}
&&\left(\because\ A^2:=AA\right)\\
&=\exp\!\left(X\right)\exp\!\left(X\right)
&&\left(\because\ \blkref{def_V1_minus_square_root}\ \text{と}\ X\ \text{の定義を 2 箇所へ}\right)\\
&=\exp\!\left(X+X\right)
&&\left(\because\ \blkref{theorem_exp_product}\ (n\to 2^{M_{\mathrm{col}}},\ K\to\mathbb{C},\ A,B\to X)\ \text{と準備の}\ XX=XX\right)\\
&=\exp\!\left(cH_1^{(-)}+cH_1^{(-)}\right)
&&\left(\because\ X\ \text{の定義を 2 箇所へ}\right)\\
&=\exp\!\left(\sum_{j=1}^{2}\left(c_jH_1^{(-)}\right)\right)
&&\left(\because\ c_1=c_2=c\ \text{と}\ \blkref{def_finite_sum_of_matrices}\ (r\to 1,\ X_j\to c_jH_1^{(-)})\ \text{の}\ r=1\ \text{と}\ r+1=2\ \text{の段}\right)\\
&=\exp\!\left(\left(\sum_{j=1}^{2}c_j\right)H_1^{(-)}\right)
&&\left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n\to 2^{M_{\mathrm{col}}},\ r\to 2,\ A\to H_1^{(-)})\right)\\
&=\exp\!\left((c+c)H_1^{(-)}\right)
&&\left(\because\ \blkref{def_finite_sum_of_complex_numbers}\ (m\to 1,\ z_j\to c_j)\ \text{の}\ m=1\ \text{と}\ m+1=2\ \text{の段と}\ c_1=c_2=c\right)\\
&=\exp\!\left((i\kappa)H_1^{(-)}\right)
&&\left(\because\ \text{準備の}\ c+c=i\kappa\right)\\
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_V_minus"),
        " の ",
        math(String.raw`V^{(-)} = \left(V_1^{(-)}\right)^{1/2}V_2\left(V_1^{(-)}\right)^{1/2}`),
        " について",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\varepsilon\,V^{(-)}\right)
= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}}
- \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}`,
      ),
      paragraph([
        "が成り立つ。ここで左辺は ",
        math(String.raw`\mathbb{C}`),
        " の元、右辺は ",
        math(String.raw`\mathbb{R}`),
        " の元であり、等号は左辺が右辺の像 ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）に等しいことを表す。右辺の差は ",
        ref("def_real_difference"),
        "、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の実数の exp、",
        math(String.raw`\cosh, \sinh`),
        " は ",
        ref("def_cosh_sinh"),
        "、",
        math(String.raw`x^{n}`),
        " は ",
        ref("def_finite_product_of_real_numbers"),
        " の ",
        math(String.raw`\prod_{j=1}^{n}x`),
        " である。",
      ]),
      paragraph([
        "**この計算には、",
        math(String.raw`Y_m, Z_m`),
        " の Fourier 変換も波数も現れない。** 転送行列を配置の基底（",
        ref("def_config_basis_iso"),
        "）で見て、1 次元開鎖のスピン和（",
        ref("open_chain_partition_sum"),
        "、",
        ref("open_chain_endpoint_product_sum"),
        "）を実行するだけである。",
      ]),
    ],
    proof: [
      paragraph([
        "行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " は ",
        ref("def_power_of_integer"),
        " の整数の冪 ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " で、",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " である。以下でトレースの定義と性質を行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " に当てるとき、行列の大きさが 1 以上という前提をこれで満たす。",
      ]),
      paragraph([
        "準備。記号を置く。",
        math(String.raw`\kappa := (K_1)_{\mathbb{C}} \in \mathbb{C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）、",
        math(String.raw`B := \left(V_1^{(-)}\right)^{1/2}`),
        "（",
        ref("def_V1_minus_square_root"),
        "）、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " とし、",
        ref("def_D0_open_chain_operator"),
        " の ",
        math(String.raw`D_0`),
        " と ",
        ref("def_G_boundary_operator"),
        " の ",
        math(String.raw`G`),
        " を用いる。",
        math(String.raw`\Xi := -(\varepsilon G) \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        ref("def_matrix_negation"),
        "）とおく。",
        math(String.raw`s \in \mathfrak{M}`),
        " に対し ",
        math(String.raw`-s \in \mathfrak{M}`),
        " を ",
        math(String.raw`(-s)(m) := -s(m)`),
        " で定める。",
        ref("row_configuration_numbering_bijective"),
        " より ",
        math(String.raw`\mathrm{ord} : \mathfrak{M} \to \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " は全単射なので、",
        math(String.raw`a : \mathfrak{M} \to \mathbb{C}`),
        " について ",
        math(String.raw`\sum_{s\in\mathfrak{M}} a(s) := \sum_{k=1}^{2^{M_{\mathrm{col}}}} a\bigl(\mathrm{ord}^{-1}(k)\bigr)`),
        "（",
        ref("def_finite_sum_of_complex_numbers"),
        "）と定め、",
        math(String.raw`a : \mathfrak{M} \to \mathbb{R}`),
        " についても同じ式で ",
        ref("def_finite_sum_of_real_numbers"),
        " の和を定める（",
        ref("open_chain_partition_sum"),
        "・",
        ref("open_chain_endpoint_product_sum"),
        " の左辺の和もこの和である）。",
        ref("def_V1_minus"),
        " の右辺の ",
        math(String.raw`iK_1H_1^{(-)}`),
        " は ",
        math(String.raw`(i\kappa)H_1^{(-)}`),
        " と読む。",
      ]),
      paragraph(["(P1) exp の中身の分解。"]),
      displayMath(
        String.raw`\begin{aligned}
(i\kappa)H_1^{(-)}
&= (\kappa i)H_1^{(-)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}) \\
&= \kappa\bigl(iH_1^{(-)}\bigr)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \kappa\bigl(D_0 - \varepsilon G\bigr)
&&(\because \blkref{H1_minus_in_sigma_z_form}) \\
&= \kappa D_0 - \kappa(\varepsilon G)
&&(\because \blkref{scalar_multiple_distributes_over_matrix_difference}) \\
&= \kappa D_0 + \bigl(-\bigl(\kappa(\varepsilon G)\bigr)\bigr)
&&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \kappa D_0 + \kappa\bigl(-(\varepsilon G)\bigr)
&&(\because \blkref{scalar_multiple_of_negated_matrix}\ \text{を}\ a = \kappa,\ A = \varepsilon G \text{ に右辺から左辺へ}) \\
&= \kappa D_0 + \kappa \Xi
&&(\because \text{準備の}\ \Xi \text{ の定義})
\end{aligned}`,
      ),
      paragraph(["(P2) 二つの可換性。"]),
      displayMath(
        String.raw`\begin{aligned}
D_0(\varepsilon G)
&= (D_0\varepsilon)G
&&(\because \blkref{mat_mult_associative}) \\
&= (\varepsilon D_0)G
&&(\because \blkref{epsilon_D0_G_pairwise_commute}\ \text{の}\ \varepsilon D_0 = D_0\varepsilon) \\
&= \varepsilon(D_0G)
&&(\because \blkref{mat_mult_associative}) \\
&= \varepsilon(GD_0)
&&(\because \blkref{epsilon_D0_G_pairwise_commute}\ \text{の}\ D_0G = GD_0) \\
&= (\varepsilon G)D_0
&&(\because \blkref{mat_mult_associative}) \\[4pt]
D_0\Xi
&= D_0\bigl(-(\varepsilon G)\bigr)
&&(\because \text{準備の}\ \Xi \text{ の定義}) \\
&= -\bigl(D_0(\varepsilon G)\bigr)
&&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= -\bigl((\varepsilon G)D_0\bigr)
&&(\because \text{直前の}\ D_0(\varepsilon G) = (\varepsilon G)D_0) \\
&= \bigl(-(\varepsilon G)\bigr)D_0
&&(\because \blkref{negation_factors_out_of_left_factor}) \\
&= \Xi D_0
&&(\because \text{準備の}\ \Xi \text{ の定義})
\end{aligned}`,
      ),
      paragraph([
        "これに ",
        ref("commuting_with_scalar_multiple"),
        " を ",
        math(String.raw`(G, X, c) = (D_0, \Xi, \kappa)`),
        " で当てて ",
        math(String.raw`D_0(\kappa \Xi) = (\kappa \Xi)D_0`),
        "、さらに ",
        math(String.raw`(G, X, c) = (\kappa \Xi, D_0, \kappa)`),
        " で当てて ",
        math(String.raw`(\kappa \Xi)(\kappa D_0) = (\kappa D_0)(\kappa \Xi)`),
        " を得る。また ",
        ref("epsilon_D0_G_pairwise_commute"),
        " の ",
        math(String.raw`\varepsilon D_0 = D_0\varepsilon`),
        " に ",
        ref("commuting_with_scalar_multiple"),
        " を ",
        math(String.raw`(G, X, c) = (\varepsilon, D_0, \kappa)`),
        " で当てて ",
        math(String.raw`\varepsilon(\kappa D_0) = (\kappa D_0)\varepsilon`),
        " を得る。",
      ]),
      paragraph([
        "(P3) ",
        math(String.raw`\Xi`),
        " の冪。まず ",
        math(String.raw`\Xi\Xi = I`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Xi\Xi
&= \bigl(-(\varepsilon G)\bigr)\bigl(-(\varepsilon G)\bigr)
&&(\because \text{準備の}\ \Xi \text{ の定義}) \\
&= -\Bigl((\varepsilon G)\bigl(-(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{negation_factors_out_of_left_factor}) \\
&= -\Bigl(-\bigl((\varepsilon G)(\varepsilon G)\bigr)\Bigr)
&&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= (\varepsilon G)(\varepsilon G)
&&(\because \blkref{matrix_double_negation}) \\
&= (\varepsilon G)^2
&&(\because \blkref{epsilon_G_is_involution}\ \text{の}\ X^2 := XX) \\
&= I
&&(\because \blkref{epsilon_G_is_involution})
\end{aligned}`,
      ),
      paragraph([
        ref("def_exp"),
        " の冪 ",
        math(String.raw`A^0 := I`),
        "、",
        math(String.raw`A^{n+1} := A^nA`),
        " について、",
        math(String.raw`j \in \mathbb{Z}_{\geq 0}`),
        " に関する帰納法で ",
        math(String.raw`\Xi^{2j} = I`),
        " かつ ",
        math(String.raw`\Xi^{2j+1} = \Xi`),
        " を示す。",
        math(String.raw`j = 0`),
        " では ",
        math(String.raw`\Xi^{0} = I`),
        "（冪の定義）であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Xi^{2j+1}
&= \Xi^{2j}\Xi
&&(\because \text{冪の定義}) \\
&= I\Xi
&&(\because \text{帰納法の仮定}\ \Xi^{2j} = I) \\
&= \Xi
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\[4pt]
\Xi^{2j+2}
&= \Xi^{2j+1}\Xi
&&(\because \text{冪の定義}) \\
&= \Xi\Xi
&&(\because \text{直前の}\ \Xi^{2j+1} = \Xi) \\
&= I
&&(\because \text{上の}\ \Xi\Xi = I \text{ の鎖})
\end{aligned}`,
      ),
      paragraph([
        "(P4) スカラー倍の冪。",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " に関する帰納法で ",
        math(String.raw`(\kappa \Xi)^{n} = \kappa^{n}\Xi^{n}`),
        "（",
        math(String.raw`\kappa^n`),
        " は ",
        ref("def_power_of_complex_number"),
        "）を示す。",
        math(String.raw`n = 0`),
        " では両辺とも ",
        math(String.raw`I`),
        " である（",
        math(String.raw`\kappa^0 = 1_{\mathbb{C}}`),
        "、",
        ref("scalar_multiple_by_one"),
        "）。帰納の段は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\kappa \Xi)^{n+1}
&= (\kappa \Xi)^{n}(\kappa \Xi)
&&(\because \text{冪の定義}) \\
&= \bigl(\kappa^{n}\Xi^{n}\bigr)(\kappa \Xi)
&&(\because \text{帰納法の仮定}) \\
&= \kappa^{n}\bigl(\Xi^{n}(\kappa \Xi)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \kappa^{n}\bigl(\kappa(\Xi^{n}\Xi)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\kappa^{n}\kappa)(\Xi^{n}\Xi)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \kappa^{n+1}\Xi^{n+1}
&&(\because \blkref{def_power_of_complex_number}\ \text{と冪の定義})
\end{aligned}`,
      ),
      paragraph([
        "(P5) 基底ベクトルの成分。",
        math(String.raw`s, s' \in \mathfrak{M}`),
        " について、",
        math(String.raw`\delta_{s=s'} \in \{0_{\mathbb{C}},1_{\mathbb{C}}\}`),
        " を ",
        math(String.raw`s = s'`),
        " のとき ",
        math(String.raw`1_{\mathbb{C}}`),
        "、そうでないとき ",
        math(String.raw`0_{\mathbb{C}}`),
        " とすると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&= \bigl(f_{\iota(s)}\bigr)_{\nu(\iota(s'))}
&&(\because \blkref{config_numbering_equals_kronecker_numbering}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}}\bigl(e_{\iota(s)_m}\bigr)_{\iota(s')_m}
&&(\because \blkref{def_end_iso}\ \text{の}\ f_I \text{ と } \blkref{def_kronecker}\ \text{(1) の成分の式}) \\
&= \delta_{s=s'}
&&(\because \text{下の場合分け})
\end{aligned}`,
      ),
      paragraph([
        "最後の行の場合分け: ",
        math(String.raw`s = s'`),
        " なら全ての因子が ",
        math(String.raw`(e_i)_i = 1_{\mathbb{C}}`),
        "（",
        math(String.raw`e_1 = (1,0),\ e_2 = (0,1)`),
        "）なので、積は ",
        ref("finite_product_of_complex_ones"),
        " より ",
        math(String.raw`1_{\mathbb{C}}`),
        "。",
        math(String.raw`s \neq s'`),
        " なら ",
        ref("def_config_basis_iso"),
        " の ",
        math(String.raw`\iota`),
        " は単射（",
        math(String.raw`i_m`),
        " から ",
        math(String.raw`s(m)`),
        " が読み戻せる）なので、ある ",
        math(String.raw`m`),
        " で ",
        math(String.raw`\iota(s)_m \neq \iota(s')_m`),
        " となり、その因子は ",
        math(String.raw`0_{\mathbb{C}}`),
        "。積は ",
        ref("finite_product_with_zero_factor_is_zero"),
        " より ",
        math(String.raw`0_{\mathbb{C}}`),
        "。",
      ]),
      paragraph([
        "列の読み取り: ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について、",
        ref("row_configuration_numbering_bijective"),
        " より ",
        math(String.raw`l \neq \mathrm{ord}(s)`),
        " の番号は ",
        math(String.raw`t \neq s`),
        " なる ",
        math(String.raw`l = \mathrm{ord}(t)`),
        " と書けるので、上の式から ",
        math(String.raw`(f_{\iota(s)})_l = 0_{\mathbb{C}}`),
        "、",
        ref("complex_times_zero_is_zero"),
        " より ",
        math(String.raw`X_{\mathrm{ord}(s'),l}(f_{\iota(s)})_l = 0_{\mathbb{C}}`),
        " である。ゆえに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(Xf_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&= \sum_{l=1}^{2^{M_{\mathrm{col}}}} X_{\mathrm{ord}(s'),l}\bigl(f_{\iota(s)}\bigr)_{l}
&&(\because \blkref{mat_mult}) \\
&= X_{\mathrm{ord}(s'),\mathrm{ord}(s)}\bigl(f_{\iota(s)}\bigr)_{\mathrm{ord}(s)}
&&(\because \blkref{finite_sum_with_single_nonzero_term}) \\
&= X_{\mathrm{ord}(s'),\mathrm{ord}(s)}\,1_{\mathbb{C}}
&&(\because \text{(P5) の}\ s' = s) \\
&= X_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`,
      ),
      paragraph([
        "(P6) ",
        math(String.raw`\varepsilon`),
        " と ",
        math(String.raw`V_1^{(-)}`),
        " の可換性。",
        ref("epsilon_commutes_with_H1_minus"),
        " の ",
        math(String.raw`\varepsilon H_1^{(-)} = H_1^{(-)}\varepsilon`),
        " に ",
        ref("commuting_with_scalar_multiple"),
        " を ",
        math(String.raw`(G, X, c) = (\varepsilon, H_1^{(-)}, i\kappa)`),
        " で当てて ",
        math(String.raw`\varepsilon\bigl((i\kappa)H_1^{(-)}\bigr) = \bigl((i\kappa)H_1^{(-)}\bigr)\varepsilon`),
        " を得る。よって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon V_1^{(-)}
&= \varepsilon\exp\!\left((i\kappa)H_1^{(-)}\right)
&&(\because \blkref{def_V1_minus}) \\
&= \exp\!\left((i\kappa)H_1^{(-)}\right)\varepsilon
&&(\because \blkref{commuting_matrix_commutes_with_exp}\ \text{を}\ A = \varepsilon,\ B = (i\kappa)H_1^{(-)} \text{ に}) \\
&= V_1^{(-)}\varepsilon
&&(\because \blkref{def_V1_minus})
\end{aligned}`,
      ),
      paragraph([
        "Step 1（",
        math(String.raw`\varepsilon`),
        " を ",
        math(String.raw`V_1^{(-)}V_2`),
        " の前へ移す）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \mathrm{tr}\!\left(\varepsilon\,B\,V_2\,B\right)
&&(\because \blkref{def_V_minus}) \\
&= \mathrm{tr}\!\left(B\,\varepsilon\,V_2\,B\right)
&&(\because \blkref{epsilon_commutes_with_V1_minus_square_root}\ \text{の}\ \varepsilon B = B\varepsilon) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_2\,B\,B\right)
&&(\because \blkref{trace_basic_properties}\ \text{(2) を}\ A = B,\ B' = \varepsilon V_2B \text{ に}) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_2\,V_1^{(-)}\right)
&&\left(\because \blkref{V1_minus_square_root_property}\ \text{の}\ BB = V_1^{(-)}\right) \\
&= \mathrm{tr}\!\left(V_1^{(-)}\,\varepsilon\,V_2\right)
&&(\because \blkref{trace_basic_properties}\ \text{(2) を}\ A = \varepsilon V_2,\ B' = V_1^{(-)} \text{ に}) \\
&= \mathrm{tr}\!\left(\varepsilon\,V_1^{(-)}\,V_2\right)
&&(\because \text{(P6) の}\ V_1^{(-)}\varepsilon=\varepsilon V_1^{(-)})
\end{aligned}`,
      ),
      paragraph([
        "（積の括弧は ",
        ref("mat_mult_associative"),
        " により省いている。）",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`\varepsilon V_1^{(-)}`),
        " を対角行列と ",
        math(String.raw`\varepsilon`),
        "・",
        math(String.raw`G`),
        " で書く）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V_1^{(-)}
&= \exp\!\left((i\kappa)H_1^{(-)}\right)
&&(\because \blkref{def_V1_minus}) \\
&= \exp\!\left(\kappa D_0 + \kappa \Xi\right)
&&(\because \text{(P1)}) \\
&= \exp\!\left(\kappa D_0\right)\exp\!\left(\kappa \Xi\right)
&&(\because \blkref{theorem_exp_product}\ \text{を}\ A = \kappa D_0,\ B = \kappa \Xi \text{ に。可換性は (P2)})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`T_n := (\kappa \Xi)^{n}`),
        "（",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        "）は、(P4)・(P3) より ",
        math(String.raw`n`),
        " が偶数のとき ",
        math(String.raw`\kappa^{n}I`),
        "、奇数のとき ",
        math(String.raw`\kappa^{n}\Xi = (1_{\mathbb{C}}\kappa^{n})\Xi`),
        "（",
        ref("complex_numbers_form_a_field"),
        " の積の単位元）である。ゆえに ",
        ref("exponential_series_of_even_odd_power_terms"),
        " の仮定を ",
        math(String.raw`d = 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`x = K_1`),
        "、",
        math(String.raw`A = I`),
        "、",
        math(String.raw`B = \Xi`),
        "、",
        math(String.raw`c = 1_{\mathbb{C}}`),
        " で満たし、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp\!\left(\kappa \Xi\right)
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}(\kappa \Xi)^{n}
&&(\because \blkref{def_exp}\ \text{(1)}) \\
&= (\cosh K_1)_{\mathbb{C}}\,I + \bigl(1_{\mathbb{C}}(\sinh K_1)_{\mathbb{C}}\bigr)\Xi
&&(\because \blkref{exponential_series_of_even_odd_power_terms}) \\
&= (\cosh K_1)_{\mathbb{C}}\,I + (\sinh K_1)_{\mathbb{C}}\,\Xi
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`,
      ),
      paragraph([
        "である。また ",
        math(String.raw`\varepsilon \Xi = -G`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon \Xi
&= \varepsilon\bigl(-(\varepsilon G)\bigr)
&&(\because \text{準備の}\ \Xi \text{ の定義}) \\
&= -\bigl(\varepsilon(\varepsilon G)\bigr)
&&(\because \blkref{negation_factors_out_of_right_factor}) \\
&= -\bigl((\varepsilon\varepsilon)G\bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= -(IG)
&&(\because \blkref{epsilon_square_and_eigenvalues}\ \text{の}\ \varepsilon^2 = I) \\
&= -G
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph(["したがって"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon V_1^{(-)}
&= \varepsilon\Bigl(\exp(\kappa D_0)\exp(\kappa \Xi)\Bigr)
&&(\because \text{この Step の最初の鎖}) \\
&= \bigl(\varepsilon\exp(\kappa D_0)\bigr)\exp(\kappa \Xi)
&&(\because \blkref{mat_mult_associative}) \\
&= \bigl(\exp(\kappa D_0)\varepsilon\bigr)\exp(\kappa \Xi)
&&(\because \blkref{commuting_matrix_commutes_with_exp}\ \text{を}\ A = \varepsilon,\ B = \kappa D_0 \text{ に。可換性は (P2)}) \\
&= \exp(\kappa D_0)\bigl(\varepsilon\exp(\kappa \Xi)\bigr)
&&(\because \blkref{mat_mult_associative}) \\
&= \exp(\kappa D_0)\Bigl(\varepsilon\bigl((\cosh K_1)_{\mathbb{C}}I + (\sinh K_1)_{\mathbb{C}}\,\Xi\bigr)\Bigr)
&&(\because \text{直前の}\ \exp(\kappa \Xi) \text{ の鎖}) \\
&= \exp(\kappa D_0)\Bigl(\varepsilon\bigl((\cosh K_1)_{\mathbb{C}}I\bigr) + \varepsilon\bigl((\sinh K_1)_{\mathbb{C}}\,\Xi\bigr)\Bigr)
&&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}(\varepsilon I) + (\sinh K_1)_{\mathbb{C}}(\varepsilon \Xi)\Bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}(\varepsilon \Xi)\Bigr)
&&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (\sinh K_1)_{\mathbb{C}}(-G)\Bigr)
&&(\because \text{上の}\ \varepsilon \Xi = -G \text{ の鎖}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-\bigl((\sinh K_1)_{\mathbb{C}}\,G\bigr)\bigr)\Bigr)
&&(\because \blkref{scalar_multiple_of_negated_matrix}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + (-1_{\mathbb{C}})\bigl((\sinh K_1)_{\mathbb{C}}\,G\bigr)\Bigr)
&&(\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl((-1_{\mathbb{C}})(\sinh K_1)_{\mathbb{C}}\bigr)G\Bigr)
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= \exp(\kappa D_0)\Bigl((\cosh K_1)_{\mathbb{C}}\,\varepsilon + \bigl(-(\sinh K_1)_{\mathbb{C}}\bigr)G\Bigr)
&&(\because \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "Step 3（成分の読み取り）。",
        math(String.raw`s, s' \in \mathfrak{M}`),
        " とする。",
      ]),
      paragraph([
        "(a) ",
        math(String.raw`D_0`),
        " と ",
        math(String.raw`G`),
        " の成分は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(D_0)_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&= \bigl(D_0f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(P5) の列の読み取り}) \\
&= \Bigl(\bigl(E(s)\bigr)_{\mathbb{C}}f_{\iota(s)}\Bigr)_{\mathrm{ord}(s')}
&&(\because \blkref{D0_G_diagonal_action}\ \text{と}\ \blkref{def_open_chain_spin_energy}) \\
&= \bigl(E(s)\bigr)_{\mathbb{C}}\bigl(f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \bigl(E(s)\bigr)_{\mathbb{C}}\,\delta_{s=s'}
&&(\because \text{(P5)})
\end{aligned}`,
      ),
      paragraph([
        "であり、同じ 4 行で ",
        math(String.raw`G_{\mathrm{ord}(s'),\mathrm{ord}(s)} = \bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}\,\delta_{s=s'}`),
        "（",
        ref("D0_G_diagonal_action"),
        " の ",
        math(String.raw`G`),
        " の式）である。",
        ref("row_configuration_numbering_bijective"),
        " より全ての番号は ",
        math(String.raw`\mathrm{ord}(s)`),
        " の形なので、",
        math(String.raw`D_0`),
        " も ",
        math(String.raw`G`),
        " も対角行列（",
        ref("def_diagonal_matrix"),
        "）であり、",
        math(String.raw`\kappa D_0`),
        " も対角行列で（",
        ref("def_matrix_scalar_multiple"),
        "・",
        ref("complex_times_zero_is_zero"),
        "）、その対角成分は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\kappa D_0)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \kappa\,\bigl(E(s)\bigr)_{\mathbb{C}}
&&(\because \blkref{def_matrix_scalar_multiple}\ \text{と (a)}) \\
&= \bigl(K_1E(s)\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product})
\end{aligned}`,
      ),
      paragraph([
        "である。ゆえに ",
        ref("exp_of_diagonal_matrix"),
        " より ",
        math(String.raw`\exp(\kappa D_0)`),
        " は対角行列で、",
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
        "。理由：",
        ref("def_end_iso"),
        " の基底は ",
        math(String.raw`f_I = e_{i_1}\boxtimes\cdots\boxtimes e_{i_{M_{\mathrm{col}}}}`),
        " で、",
        ref("kronecker_product_rule"),
        " より ",
        math(String.raw`\sigma_m^x`),
        " は第 ",
        math(String.raw`m`),
        " 因子にだけ ",
        math(String.raw`\sigma^x`),
        " を作用させる。",
        math(String.raw`\sigma^xe_1 = e_2`),
        "、",
        math(String.raw`\sigma^xe_2 = e_1`),
        " なので ",
        math(String.raw`\sigma_m^xf_I`),
        " は第 ",
        math(String.raw`m`),
        " 成分だけを入れ替える。",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        "（",
        ref("def_global_spin_flip_matrix"),
        "）はすべての成分を入れ替えるので、",
        ref("def_config_basis_iso"),
        " の ",
        math(String.raw`\iota`),
        "（",
        math(String.raw`+1\mapsto1`),
        "、",
        math(String.raw`-1\mapsto2`),
        "）のもとで ",
        math(String.raw`\varepsilon f_{\iota(s)} = f_{\iota(-s)}`),
        " である。これと (P5) より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon_{\mathrm{ord}(s'),\mathrm{ord}(s)}
&= \bigl(\varepsilon f_{\iota(s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(P5) の列の読み取り}) \\
&= \bigl(f_{\iota(-s)}\bigr)_{\mathrm{ord}(s')}
&&(\because \text{(b)}) \\
&= \delta_{-s=s'}
&&(\because \text{(P5)})
\end{aligned}`,
      ),
      paragraph([
        "(c) ",
        ref("def_transfer_matrix"),
        " より ",
        math(String.raw`(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s')} = \Bigl(\exp\!\Bigl(K_2\sum_{m=1}^{M_{\mathrm{col}}}s(m)s'(m)\Bigr)\Bigr)_{\mathbb{C}}`),
        "（右辺の内側は ",
        ref("def_scalar_exp"),
        " の実数の exp）。",
        math(String.raw`s(m)s(m) = 1`),
        "、",
        math(String.raw`(-s(m))s(m) = -1`),
        " を ",
        math(String.raw`m = 1,\dots,M_{\mathrm{col}}`),
        " について足すと ",
        math(String.raw`(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)} = \bigl(\exp(K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}`),
        "、",
        math(String.raw`(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)} = \bigl(\exp(-K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        "Step 4（対角成分）。",
        math(String.raw`s \in \mathfrak{M}`),
        " とする。",
        ref("mat_mult"),
        " の和 ",
        math(String.raw`\sum_{k=1}^{2^{M_{\mathrm{col}}}}`),
        " で、(a) の対角性・(b) の ",
        math(String.raw`\varepsilon_{\mathrm{ord}(s),k}`),
        " が ",
        math(String.raw`k \neq \mathrm{ord}(-s)`),
        " で ",
        math(String.raw`0_{\mathbb{C}}`),
        " であることから、",
        math(String.raw`0_{\mathbb{C}}`),
        " を掛けた項は ",
        ref("complex_zero_times_is_zero"),
        " で ",
        math(String.raw`0_{\mathbb{C}}`),
        " になり、",
        ref("finite_sum_with_single_nonzero_term"),
        " により一つの項だけが残る。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,(\varepsilon V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{mat_mult}\ \text{と (a) の}\ \exp(\kappa D_0) \text{ の対角性、} \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(\varepsilon_{\mathrm{ord}(s),\mathrm{ord}(-s)}(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}\bigr)
&&(\because \blkref{mat_mult}\ \text{と (b)、} \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(1_{\mathbb{C}}(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}\bigr)
&&(\because \text{(b) の}\ \delta_{-(-s)=s} = 1_{\mathbb{C}}\ \text{（準備の}\ -s\ \text{の定義により}\ (-(-s))(m) = -(-s(m)) = s(m)\text{）}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の単位元}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\,(V_2)_{\mathrm{ord}(-s),\mathrm{ord}(s)}
&&(\because \text{(a)}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\,\bigl(\exp(-K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}
&&(\because \text{(c)}) \\
&= \Bigl(\exp(-K_2M_{\mathrm{col}})\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{の積の可換律})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\exp(\kappa D_0)(GV_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,(GV_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{mat_mult}\ \text{と (a) の}\ \exp(\kappa D_0) \text{ の対角性、} \blkref{finite_sum_with_single_nonzero_term}) \\
&= \bigl(\exp(\kappa D_0)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}\,\bigl(G_{\mathrm{ord}(s),\mathrm{ord}(s)}(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}\bigr)
&&(\because \blkref{mat_mult}\ \text{と (a) の}\ G \text{ の対角性、} \blkref{finite_sum_with_single_nonzero_term}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\Bigl(\bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}(V_2)_{\mathrm{ord}(s),\mathrm{ord}(s)}\Bigr)
&&(\because \text{(a)}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\Bigl(\bigl(s(M_{\mathrm{col}})s(1)\bigr)_{\mathbb{C}}\bigl(\exp(K_2M_{\mathrm{col}})\bigr)_{\mathbb{C}}\Bigr)
&&(\because \text{(c)}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}\Bigl(s(M_{\mathrm{col}})s(1)\exp(K_2M_{\mathrm{col}})\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \Bigl(\exp\bigl(K_1E(s)\bigr)\,s(M_{\mathrm{col}})s(1)\exp(K_2M_{\mathrm{col}})\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \Bigl(\exp(K_2M_{\mathrm{col}})\bigl(s(M_{\mathrm{col}})s(1)\exp(K_1E(s))\bigr)\Bigr)_{\mathbb{C}}
&&(\because \mathbb{R}\ \text{の積の可換律・結合律})
\end{aligned}`,
      ),
      paragraph([
        "Step 5（トレースの計算）。",
        math(String.raw`S_{\cosh} := \sum_{s\in\mathfrak{M}}\exp\bigl(K_1E(s)\bigr) \in \mathbb{R}`),
        "、",
        math(String.raw`S_{\sinh} := \sum_{s\in\mathfrak{M}}s(M_{\mathrm{col}})s(1)\exp\bigl(K_1E(s)\bigr) \in \mathbb{R}`),
        " とおく。",
        ref("def_trace"),
        " と準備の和の定め方より ",
        math(String.raw`\mathrm{tr}(X) = \sum_{s\in\mathfrak{M}}X_{\mathrm{ord}(s),\mathrm{ord}(s)}`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\exp(\kappa D_0)(\varepsilon V_2)\right)
&= \sum_{s\in\mathfrak{M}}\bigl(\exp(\kappa D_0)(\varepsilon V_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{def_trace}\ \text{と準備の和の定め方}) \\
&= \sum_{s\in\mathfrak{M}}\Bigl(\exp(-K_2M_{\mathrm{col}})\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \text{Step 4}) \\
&= \Bigl(\sum_{s\in\mathfrak{M}}\exp(-K_2M_{\mathrm{col}})\exp\bigl(K_1E(s)\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \bigl(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}\bigr)_{\mathbb{C}}
&&(\because \blkref{finite_sum_of_real_scalar_multiples}) \\[4pt]
\mathrm{tr}\!\left(\exp(\kappa D_0)(GV_2)\right)
&= \sum_{s\in\mathfrak{M}}\bigl(\exp(\kappa D_0)(GV_2)\bigr)_{\mathrm{ord}(s),\mathrm{ord}(s)}
&&(\because \blkref{def_trace}\ \text{と準備の和の定め方}) \\
&= \sum_{s\in\mathfrak{M}}\Bigl(\exp(K_2M_{\mathrm{col}})\bigl(s(M_{\mathrm{col}})s(1)\exp(K_1E(s))\bigr)\Bigr)_{\mathbb{C}}
&&(\because \text{Step 4}) \\
&= \Bigl(\sum_{s\in\mathfrak{M}}\exp(K_2M_{\mathrm{col}})\bigl(s(M_{\mathrm{col}})s(1)\exp(K_1E(s))\bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \bigl(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}\bigr)_{\mathbb{C}}
&&(\because \blkref{finite_sum_of_real_scalar_multiples})
\end{aligned}`,
      ),
      paragraph(["これらを使って"]),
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
&&(\because \text{直前の二つの鎖}) \\
&= (\cosh K_1)_{\mathbb{C}}\bigl(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}\bigr)_{\mathbb{C}} + \Bigl(-\Bigl((\sinh K_1)_{\mathbb{C}}\bigl(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}\bigr)_{\mathbb{C}}\Bigr)\Bigr)
&&(\because \blkref{negation_times_complex_is_negation_of_product_in_cc}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh})\bigr)_{\mathbb{C}} + \Bigl(-\bigl(\sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}\Bigr)
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh})\bigr)_{\mathbb{C}} - \bigl(\sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}
&&(\because \blkref{def_complex_difference}\ \text{を右辺から左辺へ}) \\
&= \bigl(\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}) - \sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh})\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_difference})
\end{aligned}`,
      ),
      paragraph([
        "であり、括弧の中の実数は、",
        math(String.raw`x^{n} := \prod_{j=1}^{n}x`),
        "（",
        ref("def_finite_product_of_real_numbers"),
        "。",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        "）と ",
        math(String.raw`\sum_{j=1}^{M_{\mathrm{col}}}(\mp K_2) = \mp K_2M_{\mathrm{col}}`),
        " を使って",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\cosh K_1\,(\exp(-K_2M_{\mathrm{col}})\,S_{\cosh}) - \sinh K_1\,(\exp(K_2M_{\mathrm{col}})\,S_{\sinh}) \\
&= \cosh K_1\,\Bigl(\exp(-K_2M_{\mathrm{col}})\cdot 2\left(2\cosh K_1\right)^{M_{\mathrm{col}}-1}\Bigr)
 - \sinh K_1\,\Bigl(\exp(K_2M_{\mathrm{col}})\cdot 2\left(2\sinh K_1\right)^{M_{\mathrm{col}}-1}\Bigr)
&&(\because \blkref{open_chain_partition_sum}\ \text{と}\ \blkref{open_chain_endpoint_product_sum}\ \text{を}\ K = K_1 \text{ に}) \\
&= \exp(-K_2M_{\mathrm{col}})\Bigl(\left(2\cosh K_1\right)^{M_{\mathrm{col}}-1}\left(2\cosh K_1\right)\Bigr)
 - \exp(K_2M_{\mathrm{col}})\Bigl(\left(2\sinh K_1\right)^{M_{\mathrm{col}}-1}\left(2\sinh K_1\right)\Bigr)
&&(\because \mathbb{R}\ \text{の積の可換律・結合律}) \\
&= \exp(-K_2M_{\mathrm{col}})\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 - \exp(K_2M_{\mathrm{col}})\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \blkref{def_finite_product_of_real_numbers}\ \text{の帰納的定義}) \\
&= \exp\Bigl(\sum_{j=1}^{M_{\mathrm{col}}}(-K_2)\Bigr)\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 - \exp\Bigl(\sum_{j=1}^{M_{\mathrm{col}}}K_2\Bigr)\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \mathbb{R}\ \text{の有限和: 同じ実数}\ \mp K_2 \text{ を}\ M_{\mathrm{col}} \text{ 個足すと}\ \mp K_2M_{\mathrm{col}}) \\
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(-K_2)\Bigr)\left(2\cosh K_1\right)^{M_{\mathrm{col}}}
 - \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(K_2)\Bigr)\left(2\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \blkref{real_exp_of_finite_sum}) \\
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(-K_2)\Bigr)\Bigl(\prod_{j=1}^{M_{\mathrm{col}}}2\cosh K_1\Bigr)
 - \Bigl(\prod_{j=1}^{M_{\mathrm{col}}}\exp(K_2)\Bigr)\Bigl(\prod_{j=1}^{M_{\mathrm{col}}}2\sinh K_1\Bigr)
&&(\because \text{冪の定義}\ x^{n} := \textstyle\prod_{j=1}^{n}x) \\
&= \prod_{j=1}^{M_{\mathrm{col}}}\bigl(\exp(-K_2)\cdot 2\cosh K_1\bigr)
 - \prod_{j=1}^{M_{\mathrm{col}}}\bigl(\exp(K_2)\cdot 2\sinh K_1\bigr)
&&(\because \blkref{finite_product_of_real_products}) \\
&= \left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} - \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}
&&(\because \mathbb{R}\ \text{の積の可換律・結合律と冪の定義})
\end{aligned}`,
      ),
      paragraph([
        "に等しい。ゆえに主張の等号が成り立つ。",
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
    title: { tex: String.raw`\hat{Q}_\epsilon \text{ の像がどちらのセクターに入るかを決める道筋}` },
    labels: [],
    statement: [
      paragraph([
        ref("eigenvalues_of_V_minus"),
        " で ",
        math(String.raw`V^{(-)}`),
        " の固有値 ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " と同時固有空間 ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " が出そろった。転送行列の (−) の側で使うのは ",
        ref("def_odd_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入る固有ベクトルだけなので、どの ",
        math(String.raw`\epsilon`),
        " の ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " が ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入るかを決める。手順は (+) の側（",
        ref("epsilon_eigenvalue_on_check_Q"),
        "、",
        ref("trace_of_epsilon_V_plus_via_check_eigenvalues"),
        "、",
        ref("max_eigenvector_in_even_sector"),
        "）と同じで、",
        math(String.raw`\varepsilon`),
        " が ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " に符号 ",
        math(String.raw`\hat\eta_\epsilon`),
        " で作用することを示し、",
        math(String.raw`\mathrm{tr}(\varepsilon V^{(-)})`),
        " を固有値の側から計算した値と、",
        ref("trace_of_epsilon_V_minus"),
        " で配置の基底から直接計算した値を比べて、全体の符号 ",
        math(String.raw`\hat\eta_{(1,\dots,1)}`),
        " を決める。",
      ]),
      paragraph([
        "(+) の側と違うのは、零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " の ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        "（",
        ref("def_hat_epsilon"),
        "）が正にも負にも零にもなることである。固有値の側のトレースは因子 ",
        math(String.raw`2\sinh(e(0)/2)`),
        " を持ち、直接計算した側も同じ因子を持つ。",
        math(String.raw`e(0) \neq 0`),
        " ならこの因子で割って ",
        math(String.raw`\hat\eta_{(1,\dots,1)} = +1`),
        " が決まる（",
        ref("selection_rule_of_V_minus_off_critical_point"),
        "）。臨界点 ",
        math(String.raw`e(0) = 0`),
        " では両辺とも ",
        math(String.raw`0`),
        " でトレースからは符号が決まらないが、零モードの成分だけが違う二つの ",
        math(String.raw`\epsilon`),
        " が同じ固有値を持ち、そのちょうど一方が ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入る（",
        ref("selection_rule_of_V_minus_at_critical_point"),
        "）。",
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
    title: { tex: String.raw`\varepsilon \text{ は } \hat{Z}, \hat{Y}, \hat\psi \text{ と反可換}` },
    labels: ["epsilon_anticommutes_with_hat_Z_Y"],
    lean: ["Ising2D.epsilon_anticommutes_with_hat_Z_Y", "Ising2D.epsilon_anticomm_hat_phase_sum", "Ising2D.epsilon_anticomm_integerHatZ_succ", "Ising2D.epsilon_anticomm_integerHatY_succ", "Ising2D.epsilon_anticomm_integerHatZ", "Ising2D.epsilon_anticomm_integerHatY", "Ising2D.epsilon_anticomm_hat_two_term", "Ising2D.epsilon_anticomm_hatPsiDag", "Ising2D.epsilon_anticomm_hatPsi", "Ising2D.HatFermiSetup.epsilon_anticomm_cre", "Ising2D.HatFermiSetup.epsilon_anticomm_ann", "Ising2D.HatFermiSetup.commute_epsilon_nOp", "Ising2D.HatFermiSetup.epsilon_mul_one_eq_one_mul_epsilon", "Ising2D.HatFermiSetup.commute_epsilon_coefFactor", "Ising2D.HatFermiSetup.commute_epsilon_Qproj_succ", "Ising2D.HatFermiSetup.commute_epsilon_Qproj"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）とする。",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        " について次が成り立つ。",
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
        "（",
        math(String.raw`\hat{n}_\mu`),
        " は ",
        ref("def_hat_number_operator"),
        "、",
        math(String.raw`\hat{Q}_\epsilon`),
        " は ",
        ref("hat_joint_eigenspace_decomposition"),
        "。）",
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        ref("epsilon_anticommutes_with_jordan_wigner_Z"),
        " と ",
        ref("epsilon_anticommutes_with_jordan_wigner_Y"),
        " を ",
        math(String.raw`m \to j`),
        " で引いたものである（",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2} \subset \mathbb{Z}_{\geq 1}`),
        "。主張 (1)(2)(3) の右辺の ",
        math(String.raw`-Z_j\,\varepsilon`),
        " などは ",
        math(String.raw`-\bigl(Z_j\,\varepsilon\bigr)`),
        " の意味である）。",
      ]),
      paragraph([
        "(2) ",
        math(String.raw`(\hat{W}_\mu, W)`),
        " を ",
        math(String.raw`(\hat{Z}_\mu, Z)`),
        " と ",
        math(String.raw`(\hat{Y}_\mu, Y)`),
        " のどちらかとし、",
        math(String.raw`\hat{Z}_\mu`),
        " の場合は ",
        ref("def_integer_momentum_hatZ"),
        "、",
        math(String.raw`\hat{Y}_\mu`),
        " の場合は ",
        ref("def_integer_momentum_hatY"),
        " を「",
        math(String.raw`\hat{W}_\mu`),
        " の定義」と呼ぶ。",
        math(String.raw`j \in \{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        " について ",
        math(String.raw`c_j := \exp(-i(j_{\mathbb R}\theta_\mu)_{\mathbb C}) \in \mathbb{C}`),
        " と書く（",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}`),
        "、",
        math(String.raw`j_{\mathbb Z}`),
        "、",
        math(String.raw`j_{\mathbb R}`),
        " は ",
        math(String.raw`\hat{W}_\mu`),
        " の定義の記号）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\hat{W}_\mu
&= \varepsilon\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\bigl(c_j W_{j_{\mathbb Z}}\bigr)
&&\bigl(\because\ \hat{W}_\mu\text{ の定義}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(\varepsilon\bigl(c_j W_{j_{\mathbb Z}}\bigr)\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (C \to \varepsilon)\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(c_j\bigl(\varepsilon\,W_{j_{\mathbb Z}}\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{を各項へ同時適用}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(c_j\Bigl(-\bigl(W_{j_{\mathbb Z}}\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \text{(1) を }j \to j_{\mathbb Z}\text{ で各項へ同時適用}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(-\Bigl(c_j\bigl(W_{j_{\mathbb Z}}\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_of_negated_matrix}\ \text{を各項へ同時適用}\bigr)\\
&= \sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(-\Bigl(\bigl(c_j W_{j_{\mathbb Z}}\bigr)\varepsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{を各項へ同時適用}\bigr)\\
&= -\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\Bigl(\bigl(c_j W_{j_{\mathbb Z}}\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_negated_matrices}\bigr)\\
&= -\Biggl(\biggl(\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}\bigl(c_j W_{j_{\mathbb Z}}\bigr)\biggr)\varepsilon\Biggr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (C \to \varepsilon)\bigr)\\
&= -\bigl(\hat{W}_\mu\,\varepsilon\bigr)
&&\bigl(\because\ \hat{W}_\mu\text{ の定義}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(3) ",
        ref("def_hat_P"),
        " の ",
        math(String.raw`\hat{P}_\mu \in \mathrm{Mat}(2,\mathbb{C})`),
        " の成分を ",
        math(String.raw`(\hat{P}_\mu)_{kl} \in \mathbb{C}`),
        " と書くと、",
        ref("def_hat_fermi"),
        " の行ベクトルと ",
        math(String.raw`2\times 2`),
        " 行列の積の展開から ",
        math(String.raw`\hat\psi_\mu^\dagger = (\hat{P}_\mu)_{11}\hat{Z}_\mu + (\hat{P}_\mu)_{21}\hat{Y}_\mu`),
        "、",
        math(String.raw`\hat\psi_\mu = (\hat{P}_\mu)_{12}\hat{Z}_\mu + (\hat{P}_\mu)_{22}\hat{Y}_\mu`),
        " である。",
        math(String.raw`(\Psi, p, q)`),
        " をその二つの組 ",
        math(String.raw`\bigl(\hat\psi_\mu^\dagger,\ (\hat{P}_\mu)_{11},\ (\hat{P}_\mu)_{21}\bigr)`),
        " と ",
        math(String.raw`\bigl(\hat\psi_\mu,\ (\hat{P}_\mu)_{12},\ (\hat{P}_\mu)_{22}\bigr)`),
        " のどちらかとする（",
        math(String.raw`p, q \in \mathbb{C}`),
        "、",
        math(String.raw`\Psi = p\hat{Z}_\mu + q\hat{Y}_\mu`),
        "。零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " も同じ形で、場合に分けない）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\Psi
&= \varepsilon\bigl(p\hat{Z}_\mu + q\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)\\
&= \varepsilon\bigl(p\hat{Z}_\mu\bigr) + \varepsilon\bigl(q\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\bigr)\\
&= p\bigl(\varepsilon\,\hat{Z}_\mu\bigr) + q\bigl(\varepsilon\,\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{を 2 項へ同時適用}\bigr)\\
&= p\Bigl(-\bigl(\hat{Z}_\mu\,\varepsilon\bigr)\Bigr) + q\Bigl(-\bigl(\hat{Y}_\mu\,\varepsilon\bigr)\Bigr)
&&\bigl(\because\ \text{(2) を 2 項へ同時適用}\bigr)\\
&= \Bigl(-\Bigl(p\bigl(\hat{Z}_\mu\,\varepsilon\bigr)\Bigr)\Bigr) + \Bigl(-\Bigl(q\bigl(\hat{Y}_\mu\,\varepsilon\bigr)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_of_negated_matrix}\ \text{を 2 項へ同時適用}\bigr)\\
&= \Bigl(-\Bigl(\bigl(p\hat{Z}_\mu\bigr)\varepsilon\Bigr)\Bigr) + \Bigl(-\Bigl(\bigl(q\hat{Y}_\mu\bigr)\varepsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{を 2 項へ同時適用}\bigr)\\
&= -\Bigl(\bigl(p\hat{Z}_\mu\bigr)\varepsilon + \bigl(q\hat{Y}_\mu\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{negation_distributes_over_matrix_sum}\ \text{を右辺から左辺へ}\bigr)\\
&= -\Bigl(\bigl(p\hat{Z}_\mu + q\hat{Y}_\mu\bigr)\varepsilon\Bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= -\bigl(\Psi\,\varepsilon\bigr)
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(4) ",
        ref("def_hat_index_set"),
        " の共役添字の閉性より ",
        math(String.raw`\bar\mu \in \hat{\mathcal{M}}`),
        " なので、(3) は ",
        math(String.raw`\varepsilon\,\hat\psi_\mu^\dagger = -\bigl(\hat\psi_\mu^\dagger\,\varepsilon\bigr)`),
        " と ",
        math(String.raw`\varepsilon\,\hat\psi_{\bar\mu} = -\bigl(\hat\psi_{\bar\mu}\,\varepsilon\bigr)`),
        " を与える。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\hat{n}_\mu
&= \varepsilon\bigl(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}\bigr)
&&\bigl(\because\ \blkref{def_hat_number_operator}\bigr)\\
&= \bigl(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}\bigr)\varepsilon
&&\bigl(\because\ \blkref{product_of_anticommuting_matrices_commutes}\ (G \to \varepsilon,\ X \to \hat\psi_\mu^\dagger,\ Y \to \hat\psi_{\bar\mu})\text{。仮定は上の (3) の 2 式}\bigr)\\
&= \hat{n}_\mu\,\varepsilon
&&\bigl(\because\ \blkref{def_hat_number_operator}\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とし、",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " について ",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        " の定義の因子を ",
        math(String.raw`A_\nu := \epsilon_\nu\,\hat{n}_\nu + (1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)`),
        " と書く（",
        math(String.raw`\epsilon_\nu`),
        "・",
        math(String.raw`1-\epsilon_\nu`),
        " はその定義のスカラー）。まず ",
        math(String.raw`\varepsilon`),
        " は ",
        math(String.raw`I`),
        " と可換である。",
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
        "これと上の ",
        math(String.raw`\varepsilon\,\hat{n}_\nu = \hat{n}_\nu\,\varepsilon`),
        "（",
        math(String.raw`\mu \to \nu`),
        "）から、次の 3 式が成り立つ。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\left(I - \hat{n}_\nu\right) &= \left(I - \hat{n}_\nu\right)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_difference}\ (G \to \varepsilon,\ X \to I,\ W \to \hat{n}_\nu)\text{。仮定は }\varepsilon I = I\varepsilon\text{ と }\varepsilon\hat{n}_\nu = \hat{n}_\nu\varepsilon\bigr)\\
\varepsilon\bigl(\epsilon_\nu\,\hat{n}_\nu\bigr) &= \bigl(\epsilon_\nu\,\hat{n}_\nu\bigr)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ c \to \epsilon_\nu,\ X \to \hat{n}_\nu)\text{。仮定は }\varepsilon\hat{n}_\nu = \hat{n}_\nu\varepsilon\bigr)\\
\varepsilon\Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr) &= \Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ c \to 1-\epsilon_\nu,\ X \to I - \hat{n}_\nu)\text{。仮定は 1 行目}\bigr)
\end{aligned}`,
      ),
      paragraph(["したがって"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,A_\nu
&= \varepsilon\Bigl(\epsilon_\nu\,\hat{n}_\nu + (1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)
&&\bigl(\because\ A_\nu\text{ の置き方}\bigr)\\
&= \varepsilon\bigl(\epsilon_\nu\,\hat{n}_\nu\bigr) + \varepsilon\Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\bigr)\\
&= \bigl(\epsilon_\nu\,\hat{n}_\nu\bigr)\varepsilon + \Bigl((1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \text{上の 3 式の 2 行目と 3 行目を 2 項へ同時適用}\bigr)\\
&= \Bigl(\epsilon_\nu\,\hat{n}_\nu + (1-\epsilon_\nu)\left(I - \hat{n}_\nu\right)\Bigr)\varepsilon
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= A_\nu\,\varepsilon
&&\bigl(\because\ A_\nu\text{ の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "がすべての ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " で成り立ち、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\,\hat{Q}_\epsilon
&= \varepsilon\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\text{ の }\hat{Q}_\epsilon\text{ の定義と }A_\nu\text{ の置き方}\bigr)\\
&= \Bigl(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu\Bigr)\varepsilon
&&\bigl(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to \varepsilon,\ A_j \to A_\nu)\bigr)\\
&= \hat{Q}_\epsilon\,\varepsilon
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\text{ の }\hat{Q}_\epsilon\text{ の定義と }A_\nu\text{ の置き方}\bigr)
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
    title: { tex: String.raw`QQ = Q,\ \mathrm{tr}(Q) = 1_{\mathbb{C}} \text{ なら } Q \text{ の列に } Qq = q \text{ を満たす零でない } q \text{ がある}` },
    labels: ["idempotent_with_trace_one_has_nonzero_fixed_column"],
    lean: ["Ising2D.idempotent_with_trace_one_has_nonzero_fixed_column", "Ising2D.tensorPow_trace_eq_zero_of_columns_eq_zero", "Ising2D.tensorPow_exists_column_ne_zero_of_trace_eq_one", "Ising2D.tensorPow_mulVec_column_of_mul_self"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`N := 2^{M_{\mathrm{col}}}`),
        " とし、",
        math(String.raw`Q \in \mathrm{Mat}(N,\mathbb{C})`),
        " が ",
        math(String.raw`QQ = Q`),
        " と ",
        math(String.raw`\mathrm{tr}\left(Q\right) = 1_{\mathbb{C}}`),
        "（",
        ref("def_trace"),
        "）を満たすとする。数ベクトルは ",
        ref("mat_mult"),
        " の ",
        math(String.raw`N`),
        " 行 1 列の行列、",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零ベクトルとし、",
        math(String.raw`k \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`Q`),
        " の第 ",
        math(String.raw`k`),
        " 列 ",
        math(String.raw`q_k \in \mathbb{C}^{N}`),
        " を ",
        math(String.raw`(q_k)_{i1} := Q_{ik}`),
        "（",
        math(String.raw`i \in \{1,\dots,N\}`),
        "）と定める。このとき",
      ]),
      displayMath(String.raw`q_k \neq O, \qquad Qq_k = q_k`),
      paragraph([
        "を満たす ",
        math(String.raw`k \in \{1,\dots,N\}`),
        " がある。",
      ]),
    ],
    proof: [
      paragraph([
        "行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " は ",
        ref("def_power_of_integer"),
        " の整数の冪 ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " で、",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " である。以下でトレースの定義と性質を行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " に当てるとき、行列の大きさが 1 以上という前提をこれで満たす。",
      ]),
      paragraph([
        "両辺の各成分が等しいので、",
        ref("mat_columnwise"),
        " の列に並べた行列について ",
        math(String.raw`Q = \left[\,q_1\ \cdots\ q_{N}\,\right]`),
        " である。全ての ",
        math(String.raw`k`),
        " で ",
        math(String.raw`q_k = O`),
        " と仮定すると、各 ",
        math(String.raw`i \in \{1,\dots,N\}`),
        " で",
      ]),
      displayMath(String.raw`\begin{aligned}
Q_{ii}
&= (q_i)_{i1}
&&(\because\ q_k\ \text{の定め方}\ (k \to i)) \\
&= 0_{\mathbb{C}}
&&(\because\ \text{仮定の}\ q_i = O\ \text{の第}\ (i,1)\ \text{成分。}\blkref{def_zero_matrix})
\end{aligned}`),
      paragraph(["なので"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\left(Q\right)
&= \sum_{i=1}^{N}Q_{ii}
&&(\because\ \blkref{def_trace}) \\
&= \sum_{i=1}^{N}0_{\mathbb{C}}
&&(\because\ Q_{ii} = 0_{\mathbb{C}}\ \text{を各項へ同時に}) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{finite_sum_of_complex_zeros})
\end{aligned}`),
      paragraph([
        "となり、仮定の ",
        math(String.raw`\mathrm{tr}\left(Q\right) = 1_{\mathbb{C}}`),
        " と ",
        math(String.raw`1_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        "（",
        ref("complex_numbers_form_a_field"),
        "）に反する。よって ",
        math(String.raw`q_k \neq O`),
        " を満たす ",
        math(String.raw`k`),
        " がある。その ",
        math(String.raw`k`),
        " について、各 ",
        math(String.raw`i \in \{1,\dots,N\}`),
        " で",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(Qq_k\right)_{i1}
&= \left(\left[\,Qq_1\ \cdots\ Qq_{N}\,\right]\right)_{ik}
&&(\because\ \text{列に並べた行列の成分の定め方}) \\
&= \left(Q\left[\,q_1\ \cdots\ q_{N}\,\right]\right)_{ik}
&&(\because\ \blkref{mat_columnwise}\ (A \to Q)\ \text{を右辺から左辺へ}) \\
&= \left(QQ\right)_{ik}
&&(\because\ Q = \left[\,q_1\ \cdots\ q_{N}\,\right]) \\
&= Q_{ik}
&&(\because\ \text{仮定の}\ QQ = Q) \\
&= \left(q_k\right)_{i1}
&&(\because\ q_k\ \text{の定め方})
\end{aligned}`),
      paragraph([
        "なので ",
        math(String.raw`Qq_k = q_k`),
        " である。",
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
    title: { tex: String.raw`\hat{Q}_\epsilon \text{ の列に } \hat{Q}_\epsilon q = q \text{ を満たす零でない } q \text{ がある}` },
    labels: ["hat_Q_has_nonzero_fixed_column"],
    lean: ["Ising2D.HatFermiSetup.hat_Q_has_nonzero_fixed_column"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とし、",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を取る。このとき",
      ]),
      displayMath(String.raw`q \neq O, \qquad \hat{Q}_\epsilon q = q`),
      paragraph([
        "を満たす ",
        math(String.raw`q \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " が ",
        math(String.raw`\hat{Q}_\epsilon`),
        " の列の中にある（",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零ベクトル。数ベクトルは ",
        ref("mat_mult"),
        " の ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列）。とくに ",
        math(String.raw`q = \hat{Q}_\epsilon q`),
        " なので ",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        ref("hat_joint_eigenspace_decomposition"),
        " (1) の ",
        math(String.raw`\hat{Q}_\epsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon`),
        " と同 (4) の ",
        math(String.raw`\mathrm{tr}\left(\hat{Q}_\epsilon\right) = 1_{\mathbb{C}}`),
        " は ",
        ref("idempotent_with_trace_one_has_nonzero_fixed_column"),
        " の仮定（",
        math(String.raw`Q \to \hat{Q}_\epsilon`),
        "）なので、",
        math(String.raw`\hat{Q}_\epsilon`),
        " の第 ",
        math(String.raw`k`),
        " 列 ",
        math(String.raw`q_k`),
        " で ",
        math(String.raw`q_k \neq O`),
        " と ",
        math(String.raw`\hat{Q}_\epsilon q_k = q_k`),
        " を満たすものがある。",
        math(String.raw`q := q_k`),
        " とおけばよい。",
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
\text{ と符号の反転則}` },
    labels: ["epsilon_eigenvalue_on_hat_Q"],
    lean: ["Ising2D.HatFermiSetup.epsilon_eigenvalue_on_hat_Q", "Ising2D.HatFermiSetup.exists_Qproj_spanning_vector", "Ising2D.HatFermiSetup.Qproj_mulVec_generator", "Ising2D.HatFermiSetup.Qproj_mulVec_epsilon_mulVec_generator", "Ising2D.HatFermiSetup.generator_eq_eta_mul_eta_smul", "Ising2D.HatFermiSetup.eta_mul_eta_sub_one_smul_generator", "Ising2D.HatFermiSetup.eta_mem_of_mul_self_sub_one", "Ising2D.HatFermiSetup.smul_generator_cancel", "Ising2D.HatFermiSetup.epsilon_mul_Qproj_mulVec", "Ising2D.HatFermiSetup.epsilon_mul_Qproj_eq_smul_of_mulVec", "Ising2D.HatFermiSetup.exists_eta_with_generator", "Ising2D.HatFermiSetup.exists_eta", "Ising2D.HatFermiSetup.eta_mem", "Ising2D.HatFermiSetup.epsilon_mul_Qproj", "Ising2D.HatFermiSetup.exists_generator_of_eta", "Ising2D.HatFermiSetup.smul_generator_eq_eta_smul", "Ising2D.HatFermiSetup.eta_unique", "Ising2D.HatFermiSetup.epsilon_mulVec_generator_eq_eta_smul", "Ising2D.HatFermiSetup.nOp_mul_Qproj_eq_epsC_smul", "Ising2D.HatFermiSetup.nOp_mulVec_generator_eq_zero", "Ising2D.HatFermiSetup.ann_mulVec_cre_mulVec_generator", "Ising2D.HatFermiSetup.cre_mulVec_generator_ne_zero", "Ising2D.HatFermiSetup.epsilon_mulVec_cre_mulVec_generator", "Ising2D.HatFermiSetup.nOp_mul_cre", "Ising2D.HatFermiSetup.coefFactor_insert_of_ne", "Ising2D.HatFermiSetup.coefFactor_eq_one_sub_nOp_of_notMem", "Ising2D.HatFermiSetup.coefFactor_insert_self", "Ising2D.HatFermiSetup.commute_coefFactor_of_commute", "Ising2D.HatFermiSetup.commute_nOp_nOp", "Ising2D.HatFermiSetup.nOp_mul_coefFactor", "Ising2D.HatFermiSetup.coefFactor_mul_coefFactor", "Ising2D.HatFermiSetup.cre_mul_coefFactor_of_ne", "Ising2D.HatFermiSetup.cre_mul_omittingCoefFactor", "Ising2D.HatFermiSetup.coefFactor_mulVec_generator_of_notMem", "Ising2D.HatFermiSetup.omittingCoefFactor_mulVec_generator", "Ising2D.HatFermiSetup.omittingCoefFactor_insert", "Ising2D.HatFermiSetup.Qproj_insert_mulVec_cre_mulVec_generator", "Ising2D.HatFermiSetup.Qproj_insert_mulVec_cre_mulVec_of_notMem", "Ising2D.HatFermiSetup.eta_insert_smul_cre_mulVec_generator", "Ising2D.HatFermiSetup.eta_insert", "Ising2D.HatFermiSetup.eta_eq_neg_eta_insert", "Ising2D.HatFermiSetup.eta_eq_eta_univ_mul_of_sub_card", "Ising2D.HatFermiSetup.eta_eq_eta_univ_mul", "Ising2D.HatFermiSetup.parityFactor_mul_Qproj", "Ising2D.HatFermiSetup.finProdLeft_mul_Qproj", "Ising2D.HatFermiSetup.parityScalarProd_eq_neg_one_pow", "Ising2D.HatFermiSetup.parityProd_mul_Qproj", "Ising2D.HatFermiSetup.neg_one_pow_mul_self", "Ising2D.HatFermiSetup.epsilon_mul_Qproj_eq_smul_parityProd_mul", "Ising2D.HatFermiSetup.epsilon_eq_parityProd_succ", "Ising2D.HatFermiSetup.epsilon_eq_parityProd"],
    statement: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " に対し ",
        math(String.raw`|\epsilon| := \#\{\mu \in \hat{\mathcal{M}} \mid \epsilon_\mu = 1\}`),
        " とおく。次が成り立つ。",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \exists!\,\hat\eta_\epsilon \in \{+1,-1\}:\quad
\varepsilon\,\hat{Q}_\epsilon = \hat\eta_\epsilon\,\hat{Q}_\epsilon`),
        ],
        [
          math(String.raw`\text{(2)}\quad \epsilon_\mu = 0 \ \Longrightarrow\
\hat\eta_{\epsilon[\mu\to1]} = -\hat\eta_\epsilon`),
          "。ここで ",
          math(String.raw`\epsilon[\mu\to1]`),
          " は ",
          math(String.raw`\epsilon`),
          " の第 ",
          math(String.raw`\mu`),
          " 成分だけを ",
          math(String.raw`1`),
          " に取り替えたもの。",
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
        "(1) ",
        ref("hat_joint_eigenspace_decomposition"),
        " (4) より ",
        math(String.raw`\dim_{\mathbb{C}}\mathrm{im}\,\hat{Q}_\epsilon = 1`),
        " なので、",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon = \mathbb{C}q`),
        " なる ",
        math(String.raw`q \neq 0`),
        " が取れる。",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " なので ",
        math(String.raw`q = \hat{Q}_\epsilon x`),
        " なる ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " が取れる。まず ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        " を確かめる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon q
&= \hat{Q}_\epsilon\left(\hat{Q}_\epsilon x\right)
   \quad (\because q = \hat{Q}_\epsilon x \text{ の置き方}) \\
&= \left(\hat{Q}_\epsilon\hat{Q}_\epsilon\right)x
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat{Q}_\epsilon x
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (1) の }
   \hat{Q}_\epsilon^2 = \hat{Q}_\epsilon) \\
&= q
   \quad (\because q = \hat{Q}_\epsilon x \text{ の置き方})
\end{aligned}`,
      ),
      paragraph([
        "次に ",
        ref("epsilon_anticommutes_with_hat_Z_Y"),
        " (4) より ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon\varepsilon`),
        " だから",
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
   \quad (\because \text{上で示した } \hat{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`\varepsilon q \in \mathrm{im}\,\hat{Q}_\epsilon = \mathbb{C}q`),
        " であり、",
        math(String.raw`\varepsilon q = \hat\eta q`),
        " なる ",
        math(String.raw`\hat\eta \in \mathbb{C}`),
        " が一意に定まる（",
        math(String.raw`q \neq 0`),
        "）。次の式変形で ",
        math(String.raw`\hat\eta^2 = 1`),
        " を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= Iq
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \left(\varepsilon\varepsilon\right)q
   \quad (\because \blkref{epsilon_square_and_eigenvalues}\text{ の }\varepsilon^2=I) \\
&= \varepsilon\left(\varepsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(\hat\eta q\right)
   \quad (\because \varepsilon q=\hat\eta q\text{ の置き方}) \\
&= \hat\eta\left(\varepsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \hat\eta\left(\hat\eta q\right)
   \quad (\because \varepsilon q=\hat\eta q\text{ の置き方}) \\
&= \left(\hat\eta\hat\eta\right)q
   \quad (\because \blkref{scalar_multiple_is_associative})
\end{aligned}`,
      ),
      paragraph([
        "上の式変形の両端から ",
        math(String.raw`q = (\hat\eta\hat\eta)q`),
        " である。これを使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\hat\eta\hat\eta-1\right)q
&= (\hat\eta\hat\eta)q - 1q
   \quad (\because \blkref{difference_of_scalar_multiples_of_one_matrix}) \\
&= q - 1q
   \quad (\because \text{上の式変形の } q = (\hat\eta\hat\eta)q) \\
&= q - q
   \quad (\because \blkref{scalar_multiple_by_one}) \\
&= O
   \quad (\because \blkref{matrix_difference_zero_iff_equal})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`q \neq 0`),
        " なので ",
        math(String.raw`q_k \neq 0`),
        " となる ",
        math(String.raw`k \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " が取れ、上の式の第 ",
        math(String.raw`k`),
        " 成分は ",
        ref("def_matrix_scalar_multiple"),
        " より ",
        math(String.raw`(\hat\eta\hat\eta-1)\,q_k = 0`),
        " である。",
        ref("complex_numbers_form_a_field"),
        " より ",
        math(String.raw`\mathbb{C}`),
        " は体なので ",
        math(String.raw`\hat\eta\hat\eta-1 = 0`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\hat\eta-1)(\hat\eta+1)
&= (\hat\eta-1)\hat\eta + (\hat\eta-1)\cdot 1
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の左からの分配律}) \\
&= (\hat\eta-1)\hat\eta + (\hat\eta-1)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の単位元}\ (z \cdot 1_{\mathbb{C}} = z,\ z \to \hat\eta-1)) \\
&= \left(\hat\eta + (-1)\right)\hat\eta + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{def_complex_difference}\ (z \to \hat\eta,\ w \to 1)\text{ を 2 か所へ同時適用}) \\
&= \left(\hat\eta\hat\eta + (-1)\hat\eta\right) + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の右からの分配律}\ ((b+c)a = ba+ca,\ a \to \hat\eta,\ b \to \hat\eta,\ c \to -1)) \\
&= \left(\hat\eta\hat\eta + \left(-(1\hat\eta)\right)\right) + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to 1,\ w \to \hat\eta)) \\
&= \left(\hat\eta\hat\eta + (-\hat\eta)\right) + \left(\hat\eta + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の単位元}\ (1_{\mathbb{C}} \cdot z = z,\ z \to \hat\eta)) \\
&= \hat\eta\hat\eta + \left((-\hat\eta) + \left(\hat\eta + (-1)\right)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の和の結合律}) \\
&= \hat\eta\hat\eta + \left(\left((-\hat\eta) + \hat\eta\right) + (-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の和の結合律を右辺から左辺へ}) \\
&= \hat\eta\hat\eta + \left(0_{\mathbb{C}} + (-1)\right)
   \quad (\because \blkref{negation_plus_self_is_zero_in_cc}\ (x \to \hat\eta)) \\
&= \hat\eta\hat\eta + (-1)
   \quad (\because \blkref{complex_zero_plus_is_original}\ (z \to -1)) \\
&= \hat\eta\hat\eta - 1
   \quad (\because \blkref{def_complex_difference}\ (z \to \hat\eta\hat\eta,\ w \to 1)\text{ を右辺から左辺へ}) \\
&= 0
   \quad (\because \text{上で示した } \hat\eta\hat\eta-1=0)
\end{aligned}`,
      ),
      paragraph([
        "より、体 ",
        math(String.raw`\mathbb{C}`),
        " では ",
        math(String.raw`\hat\eta-1=0`),
        " または ",
        math(String.raw`\hat\eta+1=0`),
        "、すなわち ",
        math(String.raw`\hat\eta \in \{+1,-1\}`),
        " である。",
      ]),
      paragraph([
        "次に行列の等式を示す。",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " とする。",
        math(String.raw`\hat{Q}_\epsilon x \in \mathrm{im}\,\hat{Q}_\epsilon = \mathbb{C}q`),
        " なので ",
        math(String.raw`\hat{Q}_\epsilon x = cq`),
        " なる ",
        math(String.raw`c \in \mathbb{C}`),
        " が取れ、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\varepsilon\hat{Q}_\epsilon\right)x
&= \varepsilon\left(\hat{Q}_\epsilon x\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(cq\right)
   \quad (\because \hat{Q}_\epsilon x = cq\text{ の置き方}) \\
&= c\left(\varepsilon q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= c\left(\hat\eta q\right)
   \quad (\because \varepsilon q=\hat\eta q\text{ の置き方}) \\
&= (c\hat\eta)q
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= (\hat\eta c)q
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= \hat\eta\left(cq\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \hat\eta\left(\hat{Q}_\epsilon x\right)
   \quad (\because \hat{Q}_\epsilon x = cq\text{ の置き方}) \\
&= \left(\hat\eta\hat{Q}_\epsilon\right)x
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`N := 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`e_k`),
        " を ",
        math(String.raw`I`),
        " の第 ",
        math(String.raw`k`),
        " 列（",
        ref("def_identity_matrix"),
        "）とすると ",
        math(String.raw`I = \left[\,e_1\ \cdots\ e_N\,\right]`),
        " であり、上の等式を ",
        math(String.raw`x \to e_1,\dots,e_N`),
        " に使うと",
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
   \quad (\because \text{上の等式を } N \text{ 箇所へ同時適用}) \\
&= \left(\hat\eta\hat{Q}_\epsilon\right)\left[\,e_1\ \cdots\ e_N\,\right]
   \quad (\because \blkref{mat_columnwise}) \\
&= \left(\hat\eta\hat{Q}_\epsilon\right)I
   \quad (\because I = \left[\,e_1\ \cdots\ e_N\,\right]) \\
&= \hat\eta\hat{Q}_\epsilon
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "一意性を示す。",
        math(String.raw`\hat\eta' \in \{+1,-1\}`),
        " が ",
        math(String.raw`\varepsilon\hat{Q}_\epsilon = \hat\eta'\hat{Q}_\epsilon`),
        " を満たすとすると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta' q
&= \hat\eta'\left(\hat{Q}_\epsilon q\right)
   \quad (\because \text{上で示した } \hat{Q}_\epsilon q = q) \\
&= \left(\hat\eta'\hat{Q}_\epsilon\right)q
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)q
   \quad (\because \hat\eta'\text{ の仮定}) \\
&= \varepsilon\left(\hat{Q}_\epsilon q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon q
   \quad (\because \text{上で示した } \hat{Q}_\epsilon q = q) \\
&= \hat\eta q
   \quad (\because \varepsilon q=\hat\eta q\text{ の置き方})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`q \neq 0`),
        " だから ",
        math(String.raw`\varepsilon q = \hat\eta q`),
        " なる ",
        math(String.raw`\hat\eta`),
        " の一意性より ",
        math(String.raw`\hat\eta' = \hat\eta`),
        "。この ",
        math(String.raw`\hat\eta`),
        " を ",
        math(String.raw`\hat\eta_\epsilon`),
        " と書く。",
      ]),
      paragraph([
        "(2) ",
        math(String.raw`\epsilon_\mu = 0`),
        " とし、",
        ref("hat_Q_has_nonzero_fixed_column"),
        " より ",
        math(String.raw`q \neq 0`),
        " と ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        " を満たす ",
        math(String.raw`q \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " を取る。(1) より",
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
        "である。**以下で使うのは ",
        math(String.raw`q \neq 0`),
        " と ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        " だけであり、",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " や ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon[\mu\to1]}`),
        " が 1 次元であることは使わない**（1 次元性が要るのは (1) の ",
        math(String.raw`\hat\eta_\epsilon`),
        " の存在を出すところだけである）。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\hat\psi_\mu^\dagger q \neq 0`),
        "）。",
        math(String.raw`\epsilon_\mu = 0`),
        " なので",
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
        "である。これと ",
        ref("hat_number_operator_idempotent"),
        " (2) の ",
        math(String.raw`\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger = I - \hat{n}_\mu`),
        " を使うと",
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
   \quad (\because \text{上の } \hat n_\mu q=0) \\
&= q
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "である。仮に ",
        math(String.raw`\hat\psi_\mu^\dagger q = 0`),
        " とすると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= \hat\psi_{\bar\mu}\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{上の式変形}) \\
&= \hat\psi_{\bar\mu}\,0
   \quad (\because \text{仮定 } \hat\psi_\mu^\dagger q = 0) \\
&= 0
   \quad (\because \blkref{zero_matrix_is_right_zero_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "となって ",
        math(String.raw`q \neq 0`),
        " に反する。よって ",
        math(String.raw`\hat\psi_\mu^\dagger q \neq 0`),
        "。",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right) = \hat\psi_\mu^\dagger q`),
        "、",
        math(String.raw`\epsilon' := \epsilon[\mu\to1]`),
        "）。まず ",
        math(String.raw`\hat{n}_\mu\hat\psi_\mu^\dagger = \hat\psi_\mu^\dagger`),
        " を示す。",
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
   \quad (\because \blkref{hat_number_operator_idempotent}\text{ (1) の }
   \left(\hat\psi_\mu^\dagger\right)^2 = O) \\
&= \hat\psi_\mu^\dagger - O
   \quad (\because \blkref{zero_matrix_is_left_zero_of_mat_mult}) \\
&= \hat\psi_\mu^\dagger
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\delta \in \{\epsilon, \epsilon'\}`),
        " と ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " について ",
        math(String.raw`A_\nu^{\delta} := \delta_\nu\,\hat{n}_\nu + (1-\delta_\nu)\left(I - \hat{n}_\nu\right)`),
        " とおく。",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\delta`),
        " の定義により ",
        math(String.raw`\hat{Q}_\delta = \prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\delta}`),
        " である。",
        math(String.raw`\nu \neq \mu`),
        " では ",
        math(String.raw`\epsilon'_\nu = \epsilon_\nu`),
        " なので ",
        math(String.raw`A_\nu^{\epsilon'} = A_\nu^{\epsilon}`),
        " であり、以下これを ",
        math(String.raw`A_\nu`),
        " と書く。",
        math(String.raw`\mu`),
        " 番目の因子は、",
        math(String.raw`\epsilon_\mu = 0`),
        " から",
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
  \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の単位元}) \\
&= O + 1_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= O + \left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{scalar_multiple_by_one}) \\
&= I - \hat{n}_\mu
  \quad (\because \blkref{zero_matrix_plus_matrix})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`\epsilon'_\mu = 1`),
        " から",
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
  \quad (\because \blkref{complex_numbers_form_a_field}\text{ の乗法の単位元}) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + 0_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の逆元}) \\
&= \hat{n}_\mu + 0_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad (\because \blkref{scalar_multiple_by_one}) \\
&= \hat{n}_\mu + O
  \quad (\because \blkref{zero_scalar_multiple_is_zero_matrix}) \\
&= \hat{n}_\mu
  \quad (\because \blkref{matrix_plus_zero_matrix})
\end{aligned}`,
      ),
      paragraph([
        "である。次に可換性を示す。",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        "、",
        math(String.raw`\delta \in \{\epsilon,\epsilon'\}`),
        " が ",
        math(String.raw`X\hat{n}_\nu = \hat{n}_\nu X`),
        " を満たすとする。",
        math(String.raw`XI = X = IX`),
        "（",
        ref("identity_matrix_is_right_unit_of_mat_mult"),
        "・",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        "）と ",
        ref("commuting_with_difference"),
        " より ",
        math(String.raw`X\left(I-\hat{n}_\nu\right) = \left(I-\hat{n}_\nu\right)X`),
        "、",
        ref("commuting_with_scalar_multiple"),
        " より ",
        math(String.raw`X\left(\delta_\nu\hat{n}_\nu\right) = \left(\delta_\nu\hat{n}_\nu\right)X`),
        " と ",
        math(String.raw`X\left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right) = \left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)X`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
XA_\nu^{\delta}
&= X\left(\delta_\nu\hat{n}_\nu + (1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)
   \quad (\because A_\nu^{\delta}\text{ の置き方}) \\
&= X\left(\delta_\nu\hat{n}_\nu\right) + X\left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \left(\delta_\nu\hat{n}_\nu\right)X + \left((1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)X
   \quad (\because \text{上の 2 式}) \\
&= \left(\delta_\nu\hat{n}_\nu + (1-\delta_\nu)\left(I-\hat{n}_\nu\right)\right)X
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= A_\nu^{\delta}X
   \quad (\because A_\nu^{\delta}\text{ の置き方})
\end{aligned}`,
      ),
      paragraph([
        "である。これを ",
        math(String.raw`X \to \hat{n}_\kappa`),
        "（",
        math(String.raw`\kappa \in \hat{\mathcal{M}}`),
        "。",
        ref("hat_number_operators_commute"),
        " (2)。",
        math(String.raw`\kappa = \nu`),
        " では両辺が同じ積 ",
        math(String.raw`\hat{n}_\nu\hat{n}_\nu`),
        " である）に使うと ",
        math(String.raw`\hat{n}_\kappa A_\nu^{\delta} = A_\nu^{\delta}\hat{n}_\kappa`),
        "、さらに ",
        math(String.raw`X \to A_\kappa^{\delta}`),
        " に使うと ",
        math(String.raw`A_\kappa^{\delta}A_\nu^{\delta} = A_\nu^{\delta}A_\kappa^{\delta}`),
        " である（因子の可換性）。また ",
        math(String.raw`\nu \neq \mu`),
        " では ",
        ref("hat_number_operators_commute"),
        " (1) より ",
        math(String.raw`\hat\psi_\mu^\dagger\hat{n}_\nu = \hat{n}_\nu\hat\psi_\mu^\dagger`),
        " なので ",
        math(String.raw`X \to \hat\psi_\mu^\dagger`),
        " に使うと ",
        math(String.raw`\hat\psi_\mu^\dagger A_\nu = A_\nu\hat\psi_\mu^\dagger`),
        " である。",
        math(String.raw`\Pi' := \prod_{\nu=1,\ \nu\neq\mu}^{M_{\mathrm{col}}}A_\nu`),
        "（",
        ref("def_finite_product_of_matrices_omitting_one_index"),
        "（",
        math(String.raw`r \to M_{\mathrm{col}},\ \nu \to \mu`),
        "）。",
        math(String.raw`\Pi' = \prod_{j=1}^{M_{\mathrm{col}}-1}A_{s(j)}`),
        " で ",
        math(String.raw`s(j) \neq \mu`),
        "）とおくと、",
        ref("matrix_commuting_with_each_factor_commutes_with_finite_product"),
        " より ",
        math(String.raw`\hat\psi_\mu^\dagger\Pi' = \Pi'\hat\psi_\mu^\dagger`),
        " である。以上を使って次の 3 式を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_\mu^{\epsilon}q
&= \left(I - \hat{n}_\mu\right)q
   \quad (\because \text{上の } A_\mu^{\epsilon} = I - \hat{n}_\mu) \\
&= Iq - \hat{n}_\mu q
   \quad (\because \blkref{matrix_difference_mul_vector}) \\
&= q - \hat{n}_\mu q
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= q - 0
   \quad (\because \text{Step 1 の } \hat{n}_\mu q = 0) \\
&= q
   \quad (\because \blkref{matrix_minus_zero_matrix})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\Pi' q
&= \Pi'\left(A_\mu^{\epsilon}q\right)
   \quad (\because \text{上の } A_\mu^{\epsilon}q = q) \\
&= \left(\Pi' A_\mu^{\epsilon}\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\epsilon}\right)q
   \quad (\because \blkref{moving_one_factor_of_finite_product_to_the_end}\text{ と因子の可換性}) \\
&= \hat{Q}_\epsilon q
   \quad (\because \hat{Q}_\epsilon\text{ の定義}) \\
&= q
   \quad (\because \hat{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)
&= \left(\prod_{\nu=1}^{M_{\mathrm{col}}}A_\nu^{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \hat{Q}_{\epsilon'}\text{ の定義}) \\
&= \left(\Pi' A_\mu^{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \blkref{moving_one_factor_of_finite_product_to_the_end}\text{ と因子の可換性、} \nu\neq\mu\text{ で } A_\nu^{\epsilon'} = A_\nu) \\
&= \left(\Pi'\hat{n}_\mu\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{上の } A_\mu^{\epsilon'} = \hat{n}_\mu) \\
&= \Pi'\left(\hat{n}_\mu\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \Pi'\left(\left(\hat{n}_\mu\hat\psi_\mu^\dagger\right)q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \Pi'\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{Step 2 冒頭の } \hat{n}_\mu\hat\psi_\mu^\dagger
   = \hat\psi_\mu^\dagger) \\
&= \left(\Pi'\hat\psi_\mu^\dagger\right)q
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(\hat\psi_\mu^\dagger\Pi'\right)q
   \quad (\because \text{上の } \hat\psi_\mu^\dagger\Pi' = \Pi'\hat\psi_\mu^\dagger) \\
&= \hat\psi_\mu^\dagger\left(\Pi' q\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \hat\psi_\mu^\dagger q
   \quad (\because \text{上の } \Pi' q = q)
\end{aligned}`,
      ),
      paragraph([
        "Step 3（符号）。",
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
   \quad (\because \text{(2) の冒頭の } \varepsilon q = \hat\eta_\epsilon q) \\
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
        "一方 (1) を ",
        math(String.raw`\epsilon'`),
        " に使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)
&= \hat\eta_{\epsilon'}\left(\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \text{Step 2 の } \hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right) = \hat\psi_\mu^\dagger q) \\
&= \left(\hat\eta_{\epsilon'}\hat{Q}_{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(\varepsilon\hat{Q}_{\epsilon'}\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{(1) の } \varepsilon\hat{Q}_{\epsilon'} = \hat\eta_{\epsilon'}\hat{Q}_{\epsilon'}) \\
&= \varepsilon\left(\hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right)\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \varepsilon\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{Step 2 の } \hat{Q}_{\epsilon'}\left(\hat\psi_\mu^\dagger q\right) = \hat\psi_\mu^\dagger q) \\
&= \left(-\hat\eta_\epsilon\right)\left(\hat\psi_\mu^\dagger q\right)
   \quad (\because \text{上の式変形})
\end{aligned}`,
      ),
      paragraph([
        "である。Step 1 より ",
        math(String.raw`\hat\psi_\mu^\dagger q \neq 0`),
        " なので、(1) の ",
        math(String.raw`\hat\eta\hat\eta-1 = 0`),
        " の段と同じく 0 でない成分を比べて ",
        math(String.raw`\hat\eta_{\epsilon'} = -\hat\eta_\epsilon`),
        "。",
      ]),
      paragraph([
        "(3) ",
        math(String.raw`k := M_{\mathrm{col}} - |\epsilon| \in \{0,1,\dots,M_{\mathrm{col}}\}`),
        " についての帰納法で示す。",
        math(String.raw`k = 0`),
        " なら全ての ",
        math(String.raw`\mu`),
        " で ",
        math(String.raw`\epsilon_\mu = 1`),
        "、すなわち ",
        math(String.raw`\epsilon = (1,\dots,1)`),
        " であり、",
        math(String.raw`\hat\eta_\epsilon = \hat\eta_{(1,\dots,1)} = \hat\eta_{(1,\dots,1)}(-1)^{0}`),
        " である。",
        math(String.raw`k \geq 1`),
        " とし、",
        math(String.raw`M_{\mathrm{col}} - |\epsilon| = k - 1`),
        " の全ての ",
        math(String.raw`\epsilon`),
        " で (3) が成り立つとする。",
        math(String.raw`k \geq 1`),
        " より ",
        math(String.raw`\epsilon_\mu = 0`),
        " なる ",
        math(String.raw`\mu`),
        " が取れ、",
        math(String.raw`\epsilon' := \epsilon[\mu\to1]`),
        " は ",
        math(String.raw`|\epsilon'| = |\epsilon| + 1`),
        "、すなわち ",
        math(String.raw`M_{\mathrm{col}} - |\epsilon'| = k - 1`),
        " を満たす。(2) の ",
        math(String.raw`\hat\eta_{\epsilon'} = -\hat\eta_\epsilon`),
        " の両辺に ",
        math(String.raw`-1`),
        " を掛けると ",
        math(String.raw`\hat\eta_\epsilon = -\hat\eta_{\epsilon'}`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_\epsilon
&= -\hat\eta_{\epsilon'}
   \quad (\because \text{(2)}) \\
&= -\left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon'|}\right)
   \quad (\because \text{帰納法の仮定}) \\
&= -\left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)
   \quad (\because |\epsilon'| = |\epsilon|+1) \\
&= (-1)\left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|-1}\right)(-1)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= \hat\eta_{(1,\dots,1)}\left((-1)^{M_{\mathrm{col}}-|\epsilon|-1}(-1)\right)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の結合律}) \\
&= \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}-|\epsilon|}
   \quad (\because \blkref{def_power_of_complex_number}\text{ の } z^{m+1} = z^m z)
\end{aligned}`,
      ),
      paragraph([
        "で、",
        math(String.raw`k`),
        " で (3) が成り立つ。",
      ]),
      paragraph([
        "(4) まず各 ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " について",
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
        "である。",
        math(String.raw`P_k := \prod_{\mu=1}^{k}\left(I - 2\hat{n}_\mu\right)`),
        "、",
        math(String.raw`p_k := \prod_{\mu=1}^{k}\left(1 - 2\epsilon_\mu\right) \in \mathbb{C}`),
        "（",
        ref("def_finite_product_of_matrices"),
        "・",
        ref("def_finite_product_of_complex_numbers"),
        "、",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        "）とおき、",
        math(String.raw`P_k\hat{Q}_\epsilon = p_k\hat{Q}_\epsilon`),
        " を ",
        math(String.raw`k`),
        " についての帰納法で示す。",
        math(String.raw`k = 1`),
        " は上の式（",
        math(String.raw`\mu \to 1`),
        "）である。",
        math(String.raw`k < M_{\mathrm{col}}`),
        " で成り立つとすると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P_{k+1}\hat{Q}_\epsilon
&= \left(P_k\left(I - 2\hat{n}_{k+1}\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{def_finite_product_of_matrices}) \\
&= P_k\left(\left(I - 2\hat{n}_{k+1}\right)\hat{Q}_\epsilon\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= P_k\left(\left(1 - 2\epsilon_{k+1}\right)\hat{Q}_\epsilon\right)
   \quad (\because \text{上の式 } (\mu \to k+1)) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(P_k\hat{Q}_\epsilon\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(1 - 2\epsilon_{k+1}\right)\left(p_k\hat{Q}_\epsilon\right)
   \quad (\because \text{帰納法の仮定}) \\
&= \left(\left(1 - 2\epsilon_{k+1}\right)p_k\right)\hat{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \left(p_k\left(1 - 2\epsilon_{k+1}\right)\right)\hat{Q}_\epsilon
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= p_{k+1}\hat{Q}_\epsilon
   \quad (\because \blkref{def_finite_product_of_complex_numbers})
\end{aligned}`,
      ),
      paragraph([
        "で、",
        math(String.raw`k+1`),
        " でも成り立つ。",
        math(String.raw`1 - 2\epsilon_\mu`),
        " は ",
        math(String.raw`\epsilon_\mu = 1`),
        " なら ",
        math(String.raw`-1`),
        "、",
        math(String.raw`\epsilon_\mu = 0`),
        " なら ",
        math(String.raw`+1`),
        " なので、",
        math(String.raw`p_{M_{\mathrm{col}}}`),
        " は ",
        math(String.raw`-1`),
        " を ",
        math(String.raw`|\epsilon|`),
        " 個、",
        math(String.raw`+1`),
        " を残りの個数だけ掛けたものであり ",
        math(String.raw`p_{M_{\mathrm{col}}} = (-1)^{|\epsilon|}`),
        " である。以下 ",
        math(String.raw`P := P_{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`c := \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}} \in \{+1,-1\}`),
        " とおく。(1)(3) より",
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
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の結合律}) \\
&= \left(\hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}(-1)^{|\epsilon|}\right)\hat{Q}_\epsilon
   \quad (\because \text{非負の指数の指数法則 } z^{a}z^{b} = z^{a+b}\text{（}\blkref{def_power_of_complex_number}\text{ から } b \text{ の帰納法）}) \\
&= c\left((-1)^{|\epsilon|}\hat{Q}_\epsilon\right)
   \quad (\because c\text{ の置き方と }\blkref{scalar_multiple_is_associative}) \\
&= c\left(P\hat{Q}_\epsilon\right)
   \quad (\because \text{上の } P\hat{Q}_\epsilon = p_{M_{\mathrm{col}}}\hat{Q}_\epsilon = (-1)^{|\epsilon|}\hat{Q}_\epsilon)
\end{aligned}`,
      ),
      paragraph([
        "である。和 ",
        math(String.raw`\sum_\epsilon`),
        " は ",
        ref("def_sum_over_binary_words"),
        " による。",
        ref("hat_joint_eigenspace_decomposition"),
        " (2) の ",
        math(String.raw`\sum_\epsilon\hat{Q}_\epsilon = I`),
        " を使うと",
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
   \quad (\because \text{上の式を } 2^{M_{\mathrm{col}}} \text{ 箇所へ同時適用}) \\
&= \sum_{\epsilon}\left(cP\right)\hat{Q}_\epsilon
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \left(cP\right)\sum_{\epsilon}\hat{Q}_\epsilon
   \quad (\because \blkref{sum_over_binary_words_distributes_in_right_factor}) \\
&= \left(cP\right)I
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (2)}) \\
&= cP
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \hat\eta_{(1,\dots,1)}(-1)^{M_{\mathrm{col}}}\prod_{\mu=1}^{M_{\mathrm{col}}}\left(I - 2\hat{n}_\mu\right)
   \quad (\because c,\ P\text{ の置き方})
\end{aligned}`,
      ),
      paragraph([
        "で (4) を得る。",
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
    title: { tex: String.raw`\mathrm{im}\,\hat{Q}_\epsilon \text{ のセクターは } \hat\eta_\epsilon \text{ で決まる}` },
    labels: ["hat_Q_image_sector_by_eta"],
    lean: ["Ising2D.HatFermiSetup.hat_Q_image_sector_by_eta", "Ising2D.two_ne_zero_complex_of_real", "Ising2D.eq_zero_of_mem_even_of_mem_odd", "Ising2D.HatFermiSetup.Qproj_mulVec_of_mem_image", "Ising2D.HatFermiSetup.epsilon_mulVec_of_mem_image", "Ising2D.HatFermiSetup.one_le", "Ising2D.HatFermiSetup.image_subset_odd_of_eta_eq_neg_one", "Ising2D.HatFermiSetup.image_subset_even_of_eta_eq_one", "Ising2D.HatFermiSetup.eta_eq_neg_one_of_image_subset_odd", "Ising2D.HatFermiSetup.eta_eq_one_of_image_subset_even"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とする。",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        "、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1) の ",
        math(String.raw`\hat\eta_\epsilon \in \{+1,-1\}`),
        "、",
        ref("def_even_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(+)}`),
        "、",
        ref("def_odd_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " について次が成り立つ。",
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
        "準備。",
        math(String.raw`\sigma \in \{1,-1\} \subset \mathbb{R}`),
        " について、",
        math(String.raw`\hat\eta_\epsilon = \sigma_{\mathbb{C}}`),
        " なら ",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " は ",
        math(String.raw`\varepsilon y = \sigma_{\mathbb{C}}y`),
        " を満たすことを示す。",
        math(String.raw`y = \hat{Q}_\epsilon x`),
        " なる ",
        math(String.raw`x \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " を取る（数ベクトルは ",
        ref("mat_mult"),
        " の ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon y
&= \hat{Q}_\epsilon\left(\hat{Q}_\epsilon x\right)
&&(\because\ y = \hat{Q}_\epsilon x \text{ の取り方}) \\
&= \left(\hat{Q}_\epsilon\hat{Q}_\epsilon\right)x
&&(\because\ \blkref{mat_mult_associative}) \\
&= \hat{Q}_\epsilon x
&&(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(1) の}\ \hat{Q}_\epsilon^2 = \hat{Q}_\epsilon) \\
&= y
&&(\because\ y = \hat{Q}_\epsilon x \text{ の取り方})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\hat{Q}_\epsilon y\right)
&&(\because\ \text{直前の鎖の } \hat{Q}_\epsilon y = y) \\
&= \left(\varepsilon\hat{Q}_\epsilon\right)y
&&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\hat\eta_\epsilon\hat{Q}_\epsilon\right)y
&&(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(1)}) \\
&= \hat\eta_\epsilon\left(\hat{Q}_\epsilon y\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \hat\eta_\epsilon,\ A \to \hat{Q}_\epsilon,\ B \to y)) \\
&= \hat\eta_\epsilon y
&&(\because\ \text{直前の鎖の } \hat{Q}_\epsilon y = y) \\
&= \sigma_{\mathbb{C}}y
&&(\because\ \hat\eta_\epsilon = \sigma_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph([
        "(1) の ",
        math(String.raw`\Leftarrow`),
        "。",
        math(String.raw`\hat\eta_\epsilon = -1_{\mathbb{C}}`),
        " とし、",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " を取る。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= (-1_{\mathbb{C}})\,y
&&(\because\ \text{準備}\ (\sigma \to -1)) \\
&= -y
&&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\ (A \to y)\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        ref("def_odd_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`y \in \mathcal{F}^{(-)}`),
        " である。",
        math(String.raw`y`),
        " は任意なので ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        " である。",
      ]),
      paragraph([
        "(2) の ",
        math(String.raw`\Leftarrow`),
        "。",
        math(String.raw`\hat\eta_\epsilon = 1_{\mathbb{C}}`),
        " とし、",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " を取る。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= 1_{\mathbb{C}}\,y
&&(\because\ \text{準備}\ (\sigma \to 1)) \\
&= y
&&(\because\ \blkref{scalar_multiple_by_one}\ (A \to y))
\end{aligned}`,
      ),
      paragraph([
        ref("def_even_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`y \in \mathcal{F}^{(+)}`),
        " である。",
        math(String.raw`y`),
        " は任意なので ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}`),
        " である。",
      ]),
      paragraph([
        "(1)(2) の ",
        math(String.raw`\Rightarrow`),
        "。まず ",
        math(String.raw`\mathcal{F}^{(+)} \cap \mathcal{F}^{(-)}`),
        " の元 ",
        math(String.raw`y`),
        " は零ベクトルであることを示す。",
        math(String.raw`2_{\mathbb{C}} := 1_{\mathbb{C}} + 1_{\mathbb{C}}`),
        " とおく。",
        math(String.raw`y`),
        " の各成分を ",
        math(String.raw`y_i \in \mathbb{C}`),
        "（",
        math(String.raw`i \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        "）と書く。",
        ref("def_even_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`\varepsilon y = y`),
        "、",
        ref("def_odd_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`\varepsilon y = -y`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
y_i
&= (\varepsilon y)_i
&&(\because\ \varepsilon y = y\ \text{を右辺から左辺へ}) \\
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
&&(\because\ 2_{\mathbb{C}}\ \text{の置き方}) \\
&= (1 + 1)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to 1,\ b \to 1)) \\
&= (2)_{\mathbb{C}}
&&(\because\ \blkref{def_real_two}\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`(2)_{\mathbb{C}} = 0_{\mathbb{C}} = (0)_{\mathbb{C}}`),
        " と仮定すると、",
        ref("inclusion_rr_to_cc_is_injective"),
        " より ",
        math(String.raw`2 = 0`),
        " となり、",
        ref("real_two_is_nonzero"),
        " に反する。よって ",
        math(String.raw`2_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        " であり、",
        ref("complex_numbers_form_a_field"),
        " より ",
        math(String.raw`2_{\mathbb{C}}`),
        " は乗法の逆元 ",
        math(String.raw`2_{\mathbb{C}}^{-1}`),
        " を持つ。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
y_i
&= 1_{\mathbb{C}}\,y_i
&&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\ \text{を右辺から左辺へ}) \\
&= \left(2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}}\right)y_i
&&(\because\ 2_{\mathbb{C}}\ \text{の乗法の逆元。}\blkref{complex_numbers_form_a_field}\ \text{を右辺から左辺へ}) \\
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,y_i\right)
&&(\because\ \mathbb{C}\ \text{の乗法の結合律。}\blkref{complex_numbers_form_a_field}) \\
&= 2_{\mathbb{C}}^{-1}\left(\left(1_{\mathbb{C}} + 1_{\mathbb{C}}\right)y_i\right)
&&(\because\ 2_{\mathbb{C}}\ \text{の置き方}) \\
&= 2_{\mathbb{C}}^{-1}\left(1_{\mathbb{C}}\,y_i + 1_{\mathbb{C}}\,y_i\right)
&&(\because\ \mathbb{C}\ \text{の分配律。}\blkref{complex_numbers_form_a_field}) \\
&= 2_{\mathbb{C}}^{-1}\left(y_i + y_i\right)
&&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\ \text{を 2 か所へ同時に}) \\
&= 2_{\mathbb{C}}^{-1}\left((-y_i) + y_i\right)
&&(\because\ \text{直前の鎖の}\ y_i = -y_i\ \text{を第 1 項へ}) \\
&= 2_{\mathbb{C}}^{-1}\,0_{\mathbb{C}}
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to y_i)) \\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_times_zero_is_zero}\ (z \to 2_{\mathbb{C}}^{-1}))
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`y`),
        " は零ベクトルである。",
      ]),
      paragraph([
        "次に、",
        ref("hat_Q_has_nonzero_fixed_column"),
        " より、零ベクトルでなく ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        " を満たす ",
        math(String.raw`q`),
        " が取れ、",
        math(String.raw`q = \hat{Q}_\epsilon q`),
        " なので ",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " である。(1) の ",
        math(String.raw`\Rightarrow`),
        "：",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        " とし、",
        math(String.raw`\hat\eta_\epsilon = +1`),
        " と仮定する。(2) の ",
        math(String.raw`\Leftarrow`),
        " より ",
        math(String.raw`q \in \mathcal{F}^{(+)}`),
        "、仮定より ",
        math(String.raw`q \in \mathcal{F}^{(-)}`),
        " なので、上で示したことから ",
        math(String.raw`q`),
        " は零ベクトルになり、",
        math(String.raw`q`),
        " の取り方に反する。",
        math(String.raw`\hat\eta_\epsilon \in \{+1,-1\}`),
        " なので ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " である。(2) の ",
        math(String.raw`\Rightarrow`),
        " も同じで、",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(+)}`),
        " のもとで ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " と仮定すると、(1) の ",
        math(String.raw`\Leftarrow`),
        " より ",
        math(String.raw`q \in \mathcal{F}^{(-)}`),
        " となって ",
        math(String.raw`q`),
        " が零ベクトルになり、矛盾する。",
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
\text{ を } \hat\eta_{(1,\dots,1)} \text{ で表す}`,
    },
    labels: ["trace_of_epsilon_V_minus_via_hat_eigenvalues"],
    lean: ["Ising2D.HatFermiSetup.trace_of_epsilon_V_minus_via_hat_eigenvalues", "Ising2D.HatFermiSetup.hatTraceFactor_def", "Ising2D.HatFermiSetup.hatTraceFactor", "Ising2D.HatFermiSetup.hatH_mem", "Ising2D.HatFermiSetup.hatH_ofReal", "Ising2D.HatFermiSetup.trace_epsilon_mul_VMinus_step1", "Ising2D.HatFermiSetup.binWordSum_Qproj", "Ising2D.HatFermiSetup.eta_mul_minusLambda_eq_hatT_mul_hatH", "Ising2D.HatFermiSetup.hatT_eq_prod_hatW_mul", "Ising2D.HatFermiSetup.minusLambda_finsetOfBinWord", "Ising2D.HatFermiSetup.sum_hatT_eq_hatTraceFactor", "Ising2D.HatFermiSetup.trace_epsilon_mul_VMinus_step5_rows_one_to_six", "Ising2D.HatFermiSetup.trace_epsilon_mul_VMinus_step5", "Ising2D.HatFermiSetup.card_finsetOfBinWord", "Ising2D.hatU_prod_eq_neg_one_pow", "Ising2D.hatU_prod_univ_eq_neg_one_pow"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (1) の ",
        math(String.raw`\hat\eta_{(1,\dots,1)} \in \{+1,-1\}`),
        "（",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`1_{\mathbb{C}}`),
        " と ",
        math(String.raw`-1_{\mathbb{C}}`),
        "）、",
        ref("def_second_transfer_matrix_prefactor"),
        " の ",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        "、",
        ref("def_hat_epsilon"),
        " の ",
        math(String.raw`\hat\varepsilon_\mu \in \mathbb{R}`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "）について",
      ]),
      displayMath(
        String.raw`\hat\varkappa := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right) \in \mathbb{R}`,
      ),
      paragraph([
        "とおく。積は ",
        ref("def_finite_product_of_real_numbers"),
        "（",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "）の実数の有限積、",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の包含である。このとき",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\varepsilon\,V^{(-)}\right)
= \hat\eta_{(1,\dots,1)}\,\hat\varkappa_{\mathbb{C}}`,
      ),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        "行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " は ",
        ref("def_power_of_integer"),
        " の整数の冪 ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " で、",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " である。以下でトレースの定義と性質を行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " に当てるとき、行列の大きさが 1 以上という前提をこれで満たす。",
      ]),
      paragraph([
        "準備。",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        " の上の行列の和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        "）、複素数の和は ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        "、実数の和は ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        "（どちらも ",
        math(String.raw`r \to M_{\mathrm{col}}`),
        "）による（",
        ref("def_hat_index_set"),
        " により ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "）。",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        " による行列のスカラー倍 ",
        math(String.raw`\hat\Lambda_\epsilon\hat{Q}_\epsilon`),
        " は、",
        ref("inclusion_rr_to_cc"),
        " の像による ",
        math(String.raw`\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat{Q}_\epsilon`),
        "（",
        ref("def_matrix_scalar_multiple"),
        "）と読む。",
        math(String.raw`\pm 1_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r \to \pm 1`),
        " である。",
        math(String.raw`\hat\eta_{(1,\dots,1)} \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " なので、",
        math(String.raw`\hat{h} \in \{1,-1\} \subset \mathbb{R}`),
        " を ",
        math(String.raw`\hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}`),
        " となるように取る。",
        math(String.raw`e \in \{0,1\}`),
        " について ",
        math(String.raw`\hat{u}^{(1)} := 1,\ \hat{u}^{(0)} := -1 \in \mathbb{R}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " と ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " について ",
        math(String.raw`|\epsilon|_k := \#\{\mu \in \{1,\dots,k\} \mid \epsilon_\mu = 1\}`),
        " とおく。",
        math(String.raw`|\epsilon|_{M_{\mathrm{col}}} = |\epsilon|`),
        "、",
        math(String.raw`|\epsilon|_1 = \epsilon_1`),
        "、",
        math(String.raw`|\epsilon|_{k+1} = |\epsilon|_k + \epsilon_{k+1}`),
        "、",
        math(String.raw`0 \le |\epsilon|_k \le k`),
        " である（数え上げの定義）。",
      ]),
      paragraph([
        "Step 1（トレースの分解）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \mathrm{tr}\!\left(\left(\varepsilon V^{(-)}\right)I\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \varepsilon V^{(-)})\ \text{を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\left(\varepsilon V^{(-)}\right)\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(2) を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\left(\varepsilon V^{(-)}\right)\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to \varepsilon V^{(-)},\ X_\epsilon \to \hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\varepsilon V^{(-)}\right)\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_sum_over_binary_words}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ B_\epsilon \to (\varepsilon V^{(-)})\hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\varepsilon\left(V^{(-)}\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{mat_mult_associative}\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\varepsilon\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ V^{(-)}\hat{Q}_\epsilon = \hat\Lambda_\epsilon\hat{Q}_\epsilon\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\left(\varepsilon\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ A \to \varepsilon,\ B \to \hat{Q}_\epsilon)\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\left(\hat\eta_\epsilon\hat{Q}_\epsilon\right)\right)
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(1) の}\ \varepsilon\hat{Q}_\epsilon = \hat\eta_\epsilon\hat{Q}_\epsilon\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon\right)\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ b \to \hat\eta_\epsilon,\ A \to \hat{Q}_\epsilon)\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon\right)\mathrm{tr}\!\left(\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_scalar_multiple}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat\eta_\epsilon,\ A \to \hat{Q}_\epsilon)\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon\right)1_{\mathbb{C}}
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(4) の}\ \mathrm{tr}(\hat{Q}_\epsilon) = 1\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}\hat\eta_\epsilon
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat\eta_\epsilon\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律を各項へ同時に}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 2（符号の冪を実数の積の包含で表す）。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " を固定し、",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " について ",
        math(String.raw`\Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}} = \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}`),
        "（冪は ",
        ref("def_power_of_complex_number"),
        "）を ",
        math(String.raw`k`),
        " についての帰納法で示す。",
        math(String.raw`k = 1`),
        " で ",
        math(String.raw`\epsilon_1 = 1`),
        " なら ",
        math(String.raw`|\epsilon|_1 = 1`),
        " であり",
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
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{0}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^0 := 1_{\mathbb{C}}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1-|\epsilon|_1}
&&\bigl(\because\ |\epsilon|_1 = 1\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon_1 = 0`),
        " なら ",
        math(String.raw`|\epsilon|_1 = 0`),
        " であり",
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
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\bigr)\\
&= 1_{\mathbb{C}}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{0}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^0 := 1_{\mathbb{C}}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1} := z^m z\ (m \to 0)\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{1-|\epsilon|_1}
&&\bigl(\because\ |\epsilon|_1 = 0\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`k < M_{\mathrm{col}}`),
        " で成り立つとする。",
        math(String.raw`\epsilon_{k+1} = 1`),
        " なら ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k`),
        " であり",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{k+1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \Bigl(\Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat{u}^{(\epsilon_{k+1})}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(1)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_{k+1} = 1\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}(1)_{\mathbb{C}}
&&\bigl(\because\ \hat{u}^{(1)} := 1\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}1_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k+1)-|\epsilon|_{k+1}}
&&\bigl(\because\ (k+1) - |\epsilon|_{k+1} = k - |\epsilon|_k\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon_{k+1} = 0`),
        " なら ",
        math(String.raw`(k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1`),
        " であり",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\prod_{\mu=1}^{k+1}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}
&= \Bigl(\Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat{u}^{(\epsilon_{k+1})}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{k}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(\epsilon_{k+1})}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(\hat{u}^{(0)}\right)_{\mathbb{C}}
&&\bigl(\because\ \epsilon_{k+1} = 0\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}(-1)_{\mathbb{C}}
&&\bigl(\because\ \hat{u}^{(0)} := -1\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{k-|\epsilon|_k}\left(-1_{\mathbb{C}}\right)
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k-|\epsilon|_k)+1}
&&\bigl(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1} := z^m z\ (m \to k - |\epsilon|_k)\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right)^{(k+1)-|\epsilon|_{k+1}}
&&\bigl(\because\ (k+1) - |\epsilon|_{k+1} = (k - |\epsilon|_k) + 1\bigr)
\end{aligned}`,
      ),
      paragraph([
        "で、",
        math(String.raw`k+1`),
        " でも成り立つ。",
        math(String.raw`k = M_{\mathrm{col}}`),
        " と ",
        math(String.raw`|\epsilon|_{M_{\mathrm{col}}} = |\epsilon|`),
        " より ",
        math(String.raw`\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}} = \left(-1_{\mathbb{C}}\right)^{M_{\mathrm{col}}-|\epsilon|}`),
        " である。",
      ]),
      paragraph([
        "Step 3（各項を実数の包含で表す）。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " について ",
        math(String.raw`\hat{t}_\epsilon := \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon \in \mathbb{R}`),
        " とおく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_\epsilon\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&= \left(\hat\eta_{(1,\dots,1)}\left(-1_{\mathbb{C}}\right)^{M_{\mathrm{col}}-|\epsilon|}\right)\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(3)}\bigr)\\
&= \Bigl(\hat\eta_{(1,\dots,1)}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\Bigr)\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 2 の}\ k = M_{\mathrm{col}}\ \text{の式を右辺から左辺へ}\bigr)\\
&= \Bigl(\hat{h}_{\mathbb{C}}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\Bigr)\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \hat{h}\ \text{の取り方}\ \hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}\ \text{を右辺から左辺へ}\bigr)\\
&= \Bigl(\hat{h}\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)_{\mathbb{C}}\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \bigl(a \to \hat{h},\ b \to \textstyle\prod_{\mu}\hat{u}^{(\epsilon_\mu)}\bigr)\bigr)\\
&= \Bigl(\Bigl(\hat{h}\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ \bigl(a \to \hat{h}\textstyle\prod_{\mu}\hat{u}^{(\epsilon_\mu)},\ b \to \hat\Lambda_\epsilon\bigr)\bigr)\\
&= \Bigl(\Bigl(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon\Bigr)\hat{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{で}\ (ab)c = (bc)a\ \text{（乗法の交換律と結合律）}\bigr)\\
&= \left(\hat{t}_\epsilon\hat{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \hat{t}_\epsilon\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 4（実数の和を積へ分解する）。",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " と ",
        math(String.raw`e \in \{0,1\}`),
        " について ",
        math(String.raw`\hat{w}_\mu^{(e)} := \hat{u}^{(e)}\exp\!\left(\hat\varepsilon_\mu\left(e - \tfrac12\right)\right) \in \mathbb{R}`),
        " とおく。",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の実数の exp で、",
        math(String.raw`\mathbb{R}`),
        " を使うのはその値が部分和の極限だからである（指数評価による脱出）。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{t}_\epsilon
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\hat\Lambda_\epsilon
&&\bigl(\because\ \hat{t}_\epsilon\ \text{の置き方}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)
   \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ \hat\Lambda_\epsilon\ \text{の定義}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)
   \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&\bigl(\because\ \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \hat\varepsilon_\mu(\epsilon_\mu - \tfrac12))\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   \Bigl(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\hat{u}^{(\epsilon_\mu)}\Bigr)\prod_{\mu=1}^{M_{\mathrm{col}}}\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{で}\ a(bc) = b(ac)\ \text{（乗法の交換律と結合律）}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
   \prod_{\mu=1}^{M_{\mathrm{col}}}\left(\hat{u}^{(\epsilon_\mu)}\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{finite_product_of_real_products}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \hat{u}^{(\epsilon_\mu)},\ y_j \to \exp(\hat\varepsilon_\mu(\epsilon_\mu - \tfrac12)))\ \text{を右辺から左辺へ}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}
&&\bigl(\because\ \hat{w}_\mu^{(e)}\ \text{の置き方}\ (e \to \epsilon_\mu)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "これを和の各項へ入れる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{t}_\epsilon
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \text{直前の鎖を各項へ同時に}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\prod_{\mu=1}^{M_{\mathrm{col}}} \hat{w}_\mu^{(\epsilon_\mu)}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ \bigl(r \to M_{\mathrm{col}},\ x_\epsilon \to \textstyle\prod_{\mu} \hat{w}_\mu^{(\epsilon_\mu)},\ c \to (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)\ \text{を右辺から左辺へ}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\hat{w}_\mu^{(1)} + \hat{w}_\mu^{(0)}\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}},\ j \to \mu,\ a_j^{(e)} \to \hat{w}_\mu^{(e)})\ \text{を右辺から左辺へ}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\hat{u}^{(1)}\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + \hat{u}^{(0)}\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \hat{w}_\mu^{(e)}\ \text{の置き方}\ (e \to 1,\ e \to 0)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(1\cdot\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \hat{u}^{(1)} := 1,\ \hat{u}^{(0)} := -1\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + (-1)\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の単位元}\ 1\cdot x = x\ (x \to \exp(\hat\varepsilon_\mu(1 - \tfrac12)))\ \text{（}\blkref{set_and_algebra_notation}\text{）を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) + \left(-\exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to \exp(\hat\varepsilon_\mu(0 - \tfrac12)))\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right) - \exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to \exp(\hat\varepsilon_\mu(1 - \tfrac12)),\ z \to \exp(\hat\varepsilon_\mu(0 - \tfrac12)))\ \text{を右辺から左辺へ、各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right) - \exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_one_minus_half_is_half}\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right) - \exp\!\left(\hat\varepsilon_\mu\left(-\tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \mathbb{R}\ \text{で}\ 0 - a = -a\ (a \to \tfrac12)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right) - \exp\!\left(-\left(\hat\varepsilon_\mu\cdot\tfrac12\right)\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to \hat\varepsilon_\mu,\ t \to \tfrac12)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}\left(\exp\!\left(\frac{\hat\varepsilon_\mu}{2}\right) - \exp\!\left(-\frac{\hat\varepsilon_\mu}{2}\right)\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to \hat\varepsilon_\mu)\ \text{を各因子の 2 箇所へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}2\cdot\frac{\exp\!\left(\frac{\hat\varepsilon_\mu}{2}\right) - \exp\!\left(-\frac{\hat\varepsilon_\mu}{2}\right)}{2}\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \bigl(b \to \exp\!\left(\tfrac{\hat\varepsilon_\mu}{2}\right) - \exp\!\left(-\tfrac{\hat\varepsilon_\mu}{2}\right)\bigr)\ \text{を右辺から左辺へ、各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ \text{の}\ \sinh\ (x \to \tfrac{\hat\varepsilon_\mu}{2})\ \text{を各因子へ同時に、右辺から左辺へ}\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律}\bigr)\\
&= \hat\varkappa
&&\bigl(\because\ \hat\varkappa\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 5（主張の等式）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat\eta_\epsilon\left(\hat\Lambda_\epsilon\right)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 1 の鎖}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \left(\hat{t}_\epsilon\hat{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 3 の鎖を各項へ同時に}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat{t}_\epsilon\hat{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \hat{t}_\epsilon\hat{h})\bigr)\\
&= \Bigl(\Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat{t}_\epsilon\Bigr)\hat{h}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_sum_over_binary_words_distributes_in_left_factor}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \hat{t}_\epsilon,\ c \to \hat{h})\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\hat\varkappa\hat{h}\right)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 4 の鎖}\bigr)\\
&= \left(\hat{h}\hat\varkappa\right)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律}\bigr)\\
&= \hat{h}_{\mathbb{C}}\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \hat{h},\ b \to \hat\varkappa)\ \text{を右辺から左辺へ}\bigr)\\
&= \hat\eta_{(1,\dots,1)}\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \hat{h}\ \text{の取り方}\ \hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}\bigr)
\end{aligned}`,
      ),
      paragraph(["で主張を得る。"]),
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
    title: { tex: String.raw`\hat\varkappa \text{ から零モードの因子 } 2\sinh(e(0)/2) \text{ を分ける}` },
    labels: ["hat_varkappa_factorizes_through_zero_mode"],
    lean: ["Ising2D.HatFermiSetup.hat_varkappa_factorizes_through_zero_mode", "Ising2D.HatFermiSetup.hatTraceFactorNonzero", "Ising2D.HatFermiSetup.hatIdxOfFin_castSucc_val", "Ising2D.HatFermiSetup.nonzeroIndex_of_castSucc", "Ising2D.HatFermiSetup.hatIdxOfFin_last_val", "Ising2D.HatFermiSetup.hatTraceFactor_eq_mul_zero_mode_step1", "Ising2D.HatFermiSetup.gammaFn_thetaInteger_half_pos", "Ising2D.HatFermiSetup.sinh_gammaFn_thetaInteger_half_pos", "Ising2D.HatFermiSetup.two_sinh_gammaFn_thetaInteger_half_pos", "Ising2D.HatFermiSetup.prod_two_sinh_gammaFn_thetaInteger_half_pos", "Ising2D.HatFermiSetup.hatTraceFactorNonzero_pos_step2"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("trace_of_epsilon_V_minus_via_hat_eigenvalues"),
        " の ",
        math(String.raw`\hat\varkappa \in \mathbb{R}`),
        " を用いる。",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma`),
        " の ",
        math(String.raw`\theta_\mu`),
        "（",
        ref("def_theta_integer_momentum"),
        "）での値と ",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " について",
      ]),
      displayMath(
        String.raw`\hat\varkappa^{\circ} := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right) \in \mathbb{R}`,
      ),
      paragraph([
        "とおく（積は ",
        ref("def_finite_product_of_real_numbers"),
        "（",
        math(String.raw`m \to M_{\mathrm{col}}-1`),
        "）。",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        " なので ",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        " である）。このとき次が成り立つ。",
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
        "(1)。",
        math(String.raw`P := (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}`),
        " とおく。",
        ref("def_hat_epsilon"),
        " より、",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ} = \{1,\dots,M_{\mathrm{col}}-1\}`),
        " では ",
        math(String.raw`\hat\varepsilon_\mu = \gamma(\theta_\mu)`),
        "、",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " では ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\varkappa
&= P\prod_{\mu=1}^{M_{\mathrm{col}}}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)
&&\bigl(\because\ \hat\varkappa\ \text{の置き方（}\blkref{trace_of_epsilon_V_minus_via_hat_eigenvalues}\text{）と}\ P\ \text{の置き方}\bigr)\\
&= P\left(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{\hat\varepsilon_{M_{\mathrm{col}}}}{2}\right)\right)
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{の帰納の段}\ (m \to M_{\mathrm{col}}-1)\bigr)\\
&= P\left(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{\hat\varepsilon_{M_{\mathrm{col}}}}{2}\right)\right)
&&\bigl(\because\ \blkref{def_hat_epsilon}\ \text{の}\ \mu \in \hat{\mathcal{M}}^{\circ}\ \text{の場合を各因子へ同時に}\bigr)\\
&= P\left(\Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)\right)
&&\bigl(\because\ \blkref{def_hat_epsilon}\ \text{の}\ \mu = M_{\mathrm{col}}\ \text{の場合}\bigr)\\
&= \Bigl(P\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)\Bigr)\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \hat\varkappa^{\circ}\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \hat\varkappa^{\circ}\ \text{と}\ P\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(2) の不等号。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " について ",
        ref("gamma_theta_integer_momentum_positive"),
        " より ",
        math(String.raw`\gamma(\theta_\mu) > 0`),
        " である。",
        math(String.raw`2`),
        " は ",
        ref("def_real_two"),
        " の ",
        math(String.raw`2 = 1 + 1 \in \mathbb{R}`),
        " であり、",
        ref("real_two_is_nonzero"),
        " より ",
        math(String.raw`2 \neq 0`),
        " なので、",
        ref("def_real_quotient"),
        " の乗法の逆元 ",
        math(String.raw`2^{-1} \in \mathbb{R}`),
        "（",
        math(String.raw`z \to 2`),
        "）がある。",
        ref("real_inverse_of_positive_is_positive"),
        "（",
        math(String.raw`a \to 2`),
        "）に ",
        ref("real_zero_less_than_two"),
        " の ",
        math(String.raw`0 < 2`),
        " を当てて ",
        math(String.raw`0 < 2^{-1}`),
        " である。次の 5 つの鎖を得る。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{\gamma(\theta_\mu)}{2}
&= \gamma(\theta_\mu)\cdot 2^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to \gamma(\theta_\mu),\ z \to 2)\bigr)\\
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{で正の数どうしの積は正（}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\text{）に、}\gamma(\theta_\mu) > 0\ \text{と}\ 0 < 2^{-1}\ \text{を当てる}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(3) の}\ \sinh x > 0\ (x \to \tfrac{\gamma(\theta_\mu)}{2})\ \text{に上の鎖を当てる}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{で正の数どうしの積は正（}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\text{）に、}\blkref{real_zero_less_than_two}\ \text{の}\ 0 < 2\ \text{と直前の鎖を当てる}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&> 0
&&\bigl(\because\ \blkref{finite_product_of_positive_reals_is_positive}\ \bigl(m \to M_{\mathrm{col}}-1,\ j \to \mu,\ r_\mu \to 2\sinh(\tfrac{\gamma(\theta_\mu)}{2})\bigr)\ \text{に、直前の各}\ \mu\ \text{の鎖}\ r_\mu > 0\ \text{を当てる}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\hat\varkappa^{\circ}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\prod_{\mu=1}^{M_{\mathrm{col}}-1}2\sinh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&&\bigl(\because\ \hat\varkappa^{\circ}\ \text{の置き方}\bigr)\\
&> 0
&&\bigl(\because\ \mathbb{R}\ \text{で正の数どうしの積は正（}\mathbb{R}\ \text{は順序体 }\blkref{set_and_algebra_notation}\text{）に、}\blkref{def_second_transfer_matrix_prefactor}\ \text{の}\ (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}\ \text{と直前の鎖を当てる}\bigr)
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
    title: { tex: String.raw`2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1 \text{ を } \sinh(e(0)/2) \text{ で表す}` },
    labels: ["difference_of_trace_bases_via_zero_mode_energy"],
    lean: ["Ising2D.difference_of_trace_bases_via_zero_mode_energy"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_second_dual_coupling_constant"),
        " の ",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        " と ",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0) = 2(K_2^* - K_1) \in \mathbb{R}`),
        " を用いる。",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の実数の exp、",
        math(String.raw`\cosh, \sinh`),
        " は ",
        ref("def_cosh_sinh"),
        " である。このとき",
      ]),
      displayMath(
        String.raw`2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1
= 4\cosh K_2\,\exp(-K_2^*)\,\sinh\!\left(\frac{e(0)}{2}\right)`,
      ),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`c := \cosh K_2,\ s := \sinh K_2,\ t := \tanh K_2,\ p := \exp(K_1),\ n := \exp(-K_1) \in \mathbb{R}`),
        " とおく（",
        math(String.raw`\tanh`),
        " は ",
        ref("def_positive_coupling_tanh"),
        "）。",
        ref("def_positive_coupling_tanh"),
        " より ",
        math(String.raw`0 < t < 1`),
        " なので ",
        math(String.raw`t \in \mathbb{R}_{>0}`),
        "、",
        ref("cosh_sinh_basic_properties"),
        " (1)（",
        math(String.raw`x \to K_2`),
        "）より ",
        math(String.raw`c > 0`),
        "、特に ",
        math(String.raw`c \neq 0`),
        " である。",
      ]),
      paragraph(["Step 1（", math(String.raw`\exp(-2K_2^*) = t`), "）。"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-2K_2^*)
&= \exp\!\left((-2)\left(-\tfrac{1}{2}\log(\tanh K_2)\right)\right)
&&\bigl(\because\ \blkref{def_second_dual_coupling_constant}\ \text{の}\ K_2^* = -\tfrac{1}{2}\log(\tanh K_2)\bigr)\\
&= \exp\!\left((-2)\left(-\tfrac{1}{2}\log t\right)\right)
&&\bigl(\because\ t\ \text{の置き方}\bigr)\\
&= \exp\!\left(\left((-2)\left(-\tfrac{1}{2}\right)\right)\log t\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \exp\!\left(\left(2\cdot\tfrac{1}{2}\right)\log t\right)
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (a \to 2,\ b \to \tfrac{1}{2})\bigr)\\
&= \exp(1\cdot\log t)
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to 1)\bigr)\\
&= \exp(\log t)
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= t
&&\bigl(\because\ \blkref{def_real_logarithm_positive}\ \text{の}\ \exp(\log y) = y\ (y \to t)\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 2（", math(String.raw`ct = s`), "）。"]),
      displayMath(
        String.raw`\begin{aligned}
ct
&= c\cdot\frac{s}{c}
&&\bigl(\because\ \blkref{def_positive_coupling_tanh}\ \text{の}\ \tanh K_2 = \tfrac{\sinh K_2}{\cosh K_2}\bigr)\\
&= c\left(s\,c^{-1}\right)
&&\bigl(\because\ \blkref{def_real_quotient}\ (y \to s,\ z \to c)\bigr)\\
&= s\left(c\,c^{-1}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= s\cdot 1
&&\bigl(\because\ c \neq 0\ \text{の乗法の逆元}\ c\,c^{-1} = 1\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= s
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 3（",
        math(String.raw`x \in \mathbb{R}`),
        " について ",
        math(String.raw`\tfrac{2x}{2} = x`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\frac{2x}{2}
&= (2x)\cdot\tfrac{1}{2}
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to 2x)\ \text{を右辺から左辺へ}\bigr)\\
&= x\left(2\cdot\tfrac{1}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= x\cdot 1
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to 1)\bigr)\\
&= x
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 4（主張の等式）。"]),
      displayMath(
        String.raw`\begin{aligned}
&2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1\\
&= 2(c - s)\cosh K_1 - 2\exp(K_2)\sinh K_1
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(1) の}\ \cosh x - \sinh x = \exp(-x)\ (x \to K_2)\ \text{を右辺から左辺へ}\bigr)\\
&= 2(c - s)\cosh K_1 - 2(c + s)\sinh K_1
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ \text{(1) の}\ \cosh x + \sinh x = \exp(x)\ (x \to K_2)\ \text{を右辺から左辺へ}\bigr)\\
&= 2(c - s)\,\frac{\exp(K_1) + \exp(-K_1)}{2} - 2(c + s)\,\frac{\exp(K_1) - \exp(-K_1)}{2}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ (x \to K_1)\ \text{を 2 か所へ同時に}\bigr)\\
&= 2(c - s)\,\frac{p + n}{2} - 2(c + s)\,\frac{p - n}{2}
&&\bigl(\because\ p, n\ \text{の置き方}\bigr)\\
&= (c - s)\left(2\cdot\frac{p + n}{2}\right) - (c + s)\left(2\cdot\frac{p - n}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）を両項へ同時に}\bigr)\\
&= (c - s)(p + n) - (c + s)(p - n)
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to p + n,\ b \to p - n)\ \text{を両項へ同時に}\bigr)\\
&= (cp + cn - sp - sn) - (cp - cn + sp - sn)
&&\bigl(\because\ \mathbb{R}\ \text{の分配律（}\blkref{set_and_algebra_notation}\text{）を両項へ同時に}\bigr)\\
&= (cn + cn) - (sp + sp)
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律・結合律と}\ x + (-x) = 0\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 2cn - 2sp
&&\bigl(\because\ \blkref{real_sum_of_two_equal_terms_is_twice}\ (a \to cn,\ a \to sp)\ \text{を両項へ同時に}\bigr)\\
&= 2cn - 2(ct)p
&&\bigl(\because\ \text{Step 2 の}\ ct = s\ \text{を右辺から左辺へ}\bigr)\\
&= 2c\,n - 2c\,(tp)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 2c\,(n - tp)
&&\bigl(\because\ \mathbb{R}\ \text{の分配律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 2c\left(n - \exp(-2K_2^*)\,p\right)
&&\bigl(\because\ \text{Step 1 の}\ \exp(-2K_2^*) = t\ \text{を右辺から左辺へ}\bigr)\\
&= 2c\left(\exp(-K_1) - \exp(-2K_2^*)\exp(K_1)\right)
&&\bigl(\because\ p, n\ \text{の置き方}\bigr)\\
&= 2c\left(\exp(-K_1) - \exp(-2K_2^* + K_1)\right)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R},\ x \to -2K_2^*,\ y \to K_1)\bigr)\\
&= 2c\left(\exp\!\left(-K_2^* + (K_2^* - K_1)\right) - \exp\!\left(-K_2^* + \left(-(K_2^* - K_1)\right)\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律・結合律と}\ x + (-x) = 0\ \text{（}\blkref{set_and_algebra_notation}\text{）を二つの指数へ}\bigr)\\
&= 2c\left(\exp(-K_2^*)\exp(K_2^* - K_1) - \exp(-K_2^*)\exp(-(K_2^* - K_1))\right)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R})\ \text{を右辺から左辺へ、2 つの項へ同時に}\bigr)\\
&= 2c\exp(-K_2^*)\left(\exp(K_2^* - K_1) - \exp(-(K_2^* - K_1))\right)
&&\bigl(\because\ \mathbb{R}\ \text{の分配律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 2c\exp(-K_2^*)\left(2\cdot\frac{\exp(K_2^* - K_1) - \exp(-(K_2^* - K_1))}{2}\right)
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to \exp(K_2^* - K_1) - \exp(-(K_2^* - K_1)))\ \text{を右辺から左辺へ}\bigr)\\
&= 2c\exp(-K_2^*)\left(2\sinh\!\left(K_2^* - K_1\right)\right)
&&\bigl(\because\ \blkref{def_cosh_sinh}\ (x \to K_2^* - K_1)\ \text{を右辺から左辺へ}\bigr)\\
&= 4c\exp(-K_2^*)\sinh\!\left(K_2^* - K_1\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律と}\ 2\cdot 2 = 4\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= 4c\exp(-K_2^*)\sinh\!\left(\frac{2(K_2^* - K_1)}{2}\right)
&&\bigl(\because\ \text{Step 3}\ (x \to K_2^* - K_1)\ \text{を右辺から左辺へ}\bigr)\\
&= 4c\exp(-K_2^*)\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \blkref{def_zero_mode_energy}\ \text{の}\ e(0) = 2(K_2^* - K_1)\ \text{を右辺から左辺へ}\bigr)\\
&= 4\cosh K_2\,\exp(-K_2^*)\,\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ c\ \text{の置き方}\bigr)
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
    title: { tex: String.raw`a^m - b^m = (a - b)S \text{ で } S > 0` },
    labels: ["difference_of_real_powers_factors_through_difference"],
    lean: ["Ising2D.difference_of_real_powers_factors_through_difference"],
    statement: [
      paragraph([
        math(String.raw`a, b \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`m \in \mathbb{Z}_{\geq 1}`),
        " とする。",
        math(String.raw`\prod_{j=1}^{m} a`),
        " は ",
        ref("def_finite_product_of_real_numbers"),
        "（",
        math(String.raw`r_j \to a`),
        "）の有限積、差は ",
        ref("def_real_difference"),
        " の差である。このとき",
      ]),
      displayMath(
        String.raw`\prod_{j=1}^{m} a - \prod_{j=1}^{m} b = (a - b)\,S`,
      ),
      paragraph([
        "を満たす ",
        math(String.raw`S \in \mathbb{R}_{>0}`),
        " が存在する。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`m`),
        " についての帰納法による。",
        math(String.raw`m = 1`),
        " のとき、",
        math(String.raw`S := 1 \in \mathbb{R}`),
        " とおく。",
        math(String.raw`\mathbb{R}`),
        " は順序体（",
        ref("set_and_algebra_notation"),
        "）なので ",
        math(String.raw`S = 1 > 0`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{1} a - \prod_{j=1}^{1} b
&= a - b
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{の帰納の始まりを 2 か所へ同時に}\bigr)\\
&= (a - b)\cdot 1
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&= (a - b)\,S
&&\bigl(\because\ S\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`m`),
        " で ",
        math(String.raw`S_m \in \mathbb{R}_{>0}`),
        " が ",
        math(String.raw`\prod_{j=1}^{m} a - \prod_{j=1}^{m} b = (a - b)S_m`),
        " を満たすとし、",
        math(String.raw`A := \prod_{j=1}^{m} a`),
        "、",
        math(String.raw`B := \prod_{j=1}^{m} b`),
        "、",
        math(String.raw`S_{m+1} := a S_m + B \in \mathbb{R}`),
        " とおく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{m+1} a - \prod_{j=1}^{m+1} b
&= \Bigl(\prod_{j=1}^{m} a\Bigr)a - \Bigl(\prod_{j=1}^{m} b\Bigr)b
&&\bigl(\because\ \blkref{def_finite_product_of_real_numbers}\ \text{の帰納の段を 2 か所へ同時に}\bigr)\\
&= A\,a - B\,b
&&\bigl(\because\ A, B\ \text{の置き方}\bigr)\\
&= (aA - aB) + (aB - bB)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律と}\ aB + (-(aB)) = 0\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= a(A - B) + (a - b)B
&&\bigl(\because\ \mathbb{R}\ \text{の分配律（}\blkref{set_and_algebra_notation}\text{）を両項へ同時に}\bigr)\\
&= a\bigl((a - b)S_m\bigr) + (a - b)B
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= (a - b)(a S_m) + (a - b)B
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= (a - b)\left(a S_m + B\right)
&&\bigl(\because\ \mathbb{R}\ \text{の分配律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= (a - b)\,S_{m+1}
&&\bigl(\because\ S_{m+1}\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
&a S_m > 0
&&\bigl(\because\ a > 0\ \text{と}\ S_m > 0\ \text{に、順序体}\ \mathbb{R}\ \text{で正の数どうしの積は正であること（}\blkref{set_and_algebra_notation}\text{）を当てる}\bigr)\\
&B > 0
&&\bigl(\because\ \blkref{finite_product_of_positive_reals_is_positive}\ (r_j \to b)\ \text{に}\ b > 0\ \text{を当てる}\bigr)\\
&S_{m+1} = a S_m + B > 0
&&\bigl(\because\ \text{上の 2 行に、順序体}\ \mathbb{R}\ \text{で正の数どうしの和は正であること（}\blkref{set_and_algebra_notation}\text{）を当てる}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`S_{m+1} \in \mathbb{R}_{>0}`),
        " が ",
        math(String.raw`m+1`),
        " の場合の主張を満たす。",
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
    title: { tex: String.raw`e(0) \neq 0 \text{ での } (-) \text{ の側の選択則}` },
    labels: ["selection_rule_of_V_minus_off_critical_point"],
    lean: ["Ising2D.HatFermiSetup.selection_rule_of_V_minus_off_critical_point", "Ising2D.zeroModeEnergy_half_ne_zero", "Ising2D.sinh_zeroModeEnergy_half_ne_zero", "Ising2D.traceBaseCosh_pos", "Ising2D.traceBaseSinh_pos", "Ising2D.traceDifferenceFactor_pos", "Ising2D.trace_bases_power_difference_eq_mul_sinh", "Ising2D.HatFermiSetup.traceDifferenceFactor_mul_sinh_ofReal_eq", "Ising2D.HatFermiSetup.traceDifferenceFactor_eq_two_hatH_mul", "Ising2D.HatFermiSetup.eta_univ_eq_one_of_zeroModeEnergy_ne_zero", "Ising2D.HatFermiSetup.eta_eq_neg_one_pow_of_eta_univ", "Ising2D.HatFermiSetup.image_sector_iff_neg_one_pow_of_eta_univ"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " が ",
        math(String.raw`e(0) \neq 0`),
        " を満たすとする。",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        "、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " の ",
        math(String.raw`\hat\eta_\epsilon`),
        " と ",
        math(String.raw`|\epsilon|`),
        " について次が成り立つ。",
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
          "（",
          ref("def_odd_eigenvectors_of_epsilon"),
          " の ",
          math(String.raw`\mathcal{F}^{(-)}`),
          "、",
          ref("def_even_eigenvectors_of_epsilon"),
          " の ",
          math(String.raw`\mathcal{F}^{(+)}`),
          "）。",
        ],
      ]),
      paragraph([
        "冪 ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        " は ",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (3) と同じく ",
        ref("def_power_of_complex_number"),
        " の ",
        math(String.raw`\mathbb{C}`),
        " の冪（",
        math(String.raw`0 \leq |\epsilon| \leq M_{\mathrm{col}}`),
        " なので指数は ",
        math(String.raw`\mathbb{Z}_{\geq 0}`),
        " の元）である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`A := 2\exp(-K_2)\cosh K_1,\ B := 2\exp(K_2)\sinh K_1 \in \mathbb{R}`),
        " とおく。",
        ref("real_exp_positive"),
        " より ",
        math(String.raw`\exp(-K_2) > 0`),
        "、",
        math(String.raw`\exp(K_2) > 0`),
        "、",
        ref("cosh_sinh_basic_properties"),
        " (1)（",
        math(String.raw`x \to K_1`),
        "）より ",
        math(String.raw`\cosh K_1 > 0`),
        "、同 (3)（",
        math(String.raw`x \to K_1`),
        "）に ",
        math(String.raw`K_1 > 0`),
        " を当てて ",
        math(String.raw`\sinh K_1 > 0`),
        "、",
        ref("real_zero_less_than_two"),
        " より ",
        math(String.raw`2 > 0`),
        " である。",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正（",
        math(String.raw`\mathbb{R}`),
        " は順序体 ",
        ref("set_and_algebra_notation"),
        "）なので ",
        math(String.raw`A > 0`),
        "、",
        math(String.raw`B > 0`),
        " である。",
        ref("difference_of_real_powers_factors_through_difference"),
        "（",
        math(String.raw`a \to A,\ b \to B,\ m \to M_{\mathrm{col}}`),
        "）より ",
        math(String.raw`\prod_{j=1}^{M_{\mathrm{col}}} A - \prod_{j=1}^{M_{\mathrm{col}}} B = (A - B)S`),
        " を満たす ",
        math(String.raw`S \in \mathbb{R}_{>0}`),
        " を取る。",
        math(String.raw`s := \sinh(e(0)/2) \in \mathbb{R}`),
        "、",
        math(String.raw`q := 4\cosh K_2\,\exp(-K_2^*)\,S \in \mathbb{R}`),
        " とおく。",
        math(String.raw`4 = 2\cdot 2 > 0`),
        "、",
        math(String.raw`\cosh K_2 > 0`),
        "（",
        ref("cosh_sinh_basic_properties"),
        " (1)）、",
        math(String.raw`\exp(-K_2^*) > 0`),
        "（",
        ref("real_exp_positive"),
        "）、",
        math(String.raw`S > 0`),
        " なので、同じく正の数どうしの積は正であることから ",
        math(String.raw`q > 0`),
        " である。",
        ref("hat_varkappa_factorizes_through_zero_mode"),
        " の ",
        math(String.raw`\hat\varkappa^{\circ} > 0`),
        " を用いる。",
        math(String.raw`\hat\eta_{(1,\dots,1)} \in \{1_{\mathbb{C}}, -1_{\mathbb{C}}\}`),
        " なので、",
        math(String.raw`\hat{h} \in \{1,-1\} \subset \mathbb{R}`),
        " を ",
        math(String.raw`\hat{h}_{\mathbb{C}} = \hat\eta_{(1,\dots,1)}`),
        " となるように取る。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`s \neq 0`),
        "）。",
        math(String.raw`e(0)/2 = 0`),
        " と仮定すると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
e(0)
&= 2\cdot\frac{e(0)}{2}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to e(0))\ \text{を右辺から左辺へ}\bigr)\\
&= 2\cdot 0
&&\bigl(\because\ \text{仮定}\ e(0)/2 = 0\bigr)\\
&= 0
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x \to 2)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となって ",
        math(String.raw`e(0) \neq 0`),
        " に反するので ",
        math(String.raw`e(0)/2 \neq 0`),
        " である。順序体 ",
        math(String.raw`\mathbb{R}`),
        "（",
        ref("set_and_algebra_notation"),
        "）の三分律より ",
        math(String.raw`e(0)/2 > 0`),
        " か ",
        math(String.raw`e(0)/2 < 0`),
        " である。前者なら ",
        ref("sinh_strictly_increasing"),
        "（",
        math(String.raw`x \to 0,\ y \to e(0)/2`),
        "）と ",
        ref("sinh_zero"),
        " より ",
        math(String.raw`0 = \sinh 0 < s`),
        "、後者なら ",
        ref("sinh_strictly_increasing"),
        "（",
        math(String.raw`x \to e(0)/2,\ y \to 0`),
        "）と ",
        ref("sinh_zero"),
        " より ",
        math(String.raw`s < \sinh 0 = 0`),
        " である。どちらでも ",
        math(String.raw`s \neq 0`),
        " である。",
      ]),
      paragraph(["Step 2（直接計算の側を ", math(String.raw`qs`), " で表す）。"]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{M_{\mathrm{col}}} A - \prod_{j=1}^{M_{\mathrm{col}}} B
&= (A - B)\,S
&&\bigl(\because\ S\ \text{の取り方}\bigr)\\
&= \bigl(2\exp(-K_2)\cosh K_1 - 2\exp(K_2)\sinh K_1\bigr)S
&&\bigl(\because\ A, B\ \text{の置き方}\bigr)\\
&= \Bigl(4\cosh K_2\,\exp(-K_2^*)\,\sinh\!\left(\frac{e(0)}{2}\right)\Bigr)S
&&\bigl(\because\ \blkref{difference_of_trace_bases_via_zero_mode_energy}\bigr)\\
&= \bigl(4\cosh K_2\,\exp(-K_2^*)\,S\bigr)\sinh\!\left(\frac{e(0)}{2}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= q\,s
&&\bigl(\because\ q, s\ \text{の置き方}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 3（二つのトレースを突き合わせる）。"]),
      displayMath(
        String.raw`\begin{aligned}
(q\,s)_{\mathbb{C}}
&= \Bigl(\prod_{j=1}^{M_{\mathrm{col}}} A - \prod_{j=1}^{M_{\mathrm{col}}} B\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 2 を右辺から左辺へ}\bigr)\\
&= \bigl(A^{M_{\mathrm{col}}} - B^{M_{\mathrm{col}}}\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{trace_of_epsilon_V_minus}\ \text{の記法}\ x^{n} = \textstyle\prod_{j=1}^{n}x\ \text{を右辺から左辺へ、2 か所へ同時に}\bigr)\\
&= \bigl(\left(2\exp(-K_2)\cosh K_1\right)^{M_{\mathrm{col}}} - \left(2\exp(K_2)\sinh K_1\right)^{M_{\mathrm{col}}}\bigr)_{\mathbb{C}}
&&\bigl(\because\ A, B\ \text{の置き方}\bigr)\\
&= \mathrm{tr}\!\left(\varepsilon V^{(-)}\right)
&&\bigl(\because\ \blkref{trace_of_epsilon_V_minus}\ \text{を右辺から左辺へ}\bigr)\\
&= \hat\eta_{(1,\dots,1)}\,\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \blkref{trace_of_epsilon_V_minus_via_hat_eigenvalues}\bigr)\\
&= \hat{h}_{\mathbb{C}}\,\hat\varkappa_{\mathbb{C}}
&&\bigl(\because\ \hat{h}\ \text{の取り方}\bigr)\\
&= \bigl(\hat{h}\,\hat\varkappa\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \hat{h},\ b \to \hat\varkappa)\bigr)\\
&= \Bigl(\hat{h}\,\Bigl(\hat\varkappa^{\circ}\cdot 2\sinh\!\left(\frac{e(0)}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{hat_varkappa_factorizes_through_zero_mode}\ \text{(1)}\bigr)\\
&= \Bigl(\hat{h}\,\bigl(\hat\varkappa^{\circ}\cdot 2s\bigr)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ s\ \text{の置き方}\bigr)\\
&= \bigl(\bigl(2\hat{h}\,\hat\varkappa^{\circ}\bigr)s\bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "この鎖の両端に ",
        ref("inclusion_rr_to_cc_is_injective"),
        "（",
        math(String.raw`a \to qs,\ b \to (2\hat{h}\hat\varkappa^{\circ})s`),
        "）を当てて ",
        math(String.raw`q\,s = (2\hat{h}\hat\varkappa^{\circ})s`),
        " である。Step 1 の ",
        math(String.raw`s \neq 0`),
        " より、",
        math(String.raw`s`),
        " は ",
        math(String.raw`\mathbb{R}`),
        " の乗法の逆元 ",
        math(String.raw`s^{-1}`),
        " を持つ（",
        ref("set_and_algebra_notation"),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= q\cdot 1
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&= q\left(s\,s^{-1}\right)
&&\bigl(\because\ s\ \text{の乗法の逆元}\ s\,s^{-1} = 1\ \text{を右辺から左辺へ}\bigr)\\
&= (q\,s)\,s^{-1}
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \bigl((2\hat{h}\hat\varkappa^{\circ})s\bigr)s^{-1}
&&\bigl(\because\ \text{直前の}\ q\,s = (2\hat{h}\hat\varkappa^{\circ})s\bigr)\\
&= (2\hat{h}\hat\varkappa^{\circ})\left(s\,s^{-1}\right)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= (2\hat{h}\hat\varkappa^{\circ})\cdot 1
&&\bigl(\because\ s\ \text{の乗法の逆元}\ s\,s^{-1} = 1\bigr)\\
&= 2\hat{h}\hat\varkappa^{\circ}
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元（}\blkref{set_and_algebra_notation}\text{）}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 4（(1)）。",
        math(String.raw`\hat{h} = -1`),
        " と仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
q
&= 2\hat{h}\hat\varkappa^{\circ}
&&\bigl(\because\ \text{Step 3}\bigr)\\
&= 2(-1)\hat\varkappa^{\circ}
&&\bigl(\because\ \text{仮定}\ \hat{h} = -1\bigr)\\
&= (-1)\bigl(2\hat\varkappa^{\circ}\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{の乗法の交換律・結合律（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= -\bigl(2\hat\varkappa^{\circ}\bigr)
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to 2\hat\varkappa^{\circ})\bigr)\\
&< 0
&&\bigl(\because\ \blkref{real_negation_of_positive_is_negative}\ (a \to 2\hat\varkappa^{\circ})\ \text{に、下の}\ 2\hat\varkappa^{\circ} > 0\ \text{を当てる}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
&0 < 2
&&\bigl(\because\ \blkref{real_zero_less_than_two}\bigr)\\
&2\hat\varkappa^{\circ} > 0
&&\bigl(\because\ 0 < 2\ \text{と}\ \hat\varkappa^{\circ} > 0\ \text{に、順序体}\ \mathbb{R}\ \text{で正の数どうしの積は正であること（}\blkref{set_and_algebra_notation}\text{）を当てる}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となる。これは ",
        math(String.raw`q > 0`),
        " に ",
        ref("real_less_than_is_asymmetric"),
        "（",
        math(String.raw`a \to 0,\ b \to q`),
        "）を当てた「",
        math(String.raw`q < 0`),
        " は成り立たない」に反する。",
        math(String.raw`\hat{h} \in \{1,-1\}`),
        " なので ",
        math(String.raw`\hat{h} = 1`),
        " であり、",
        math(String.raw`\hat\eta_{(1,\dots,1)} = \hat{h}_{\mathbb{C}} = 1_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph(["Step 5（(2)）。"]),
      displayMath(
        String.raw`\begin{aligned}
\hat\eta_\epsilon
&= \hat\eta_{(1,\dots,1)}\,(-1)^{M_{\mathrm{col}}-|\epsilon|}
&&\bigl(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(3)}\bigr)\\
&= 1_{\mathbb{C}}\,(-1)^{M_{\mathrm{col}}-|\epsilon|}
&&\bigl(\because\ \text{(1)}\bigr)\\
&= (-1)^{M_{\mathrm{col}}-|\epsilon|}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 6（(3)）。",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)} \iff \hat\eta_\epsilon = -1`),
        " であり、(2) より右辺は ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|} = -1`),
        " と同値である。",
        math(String.raw`\mathcal{F}^{(+)}`),
        " についても ",
        ref("hat_Q_image_sector_by_eta"),
        " (2) と (2) から同じである。",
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
        math(String.raw`1_{\mathbb{C}} \in \mathbb{C}`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r = 1 \in \mathbb{R}`),
        " とし、",
        math(String.raw`-1_{\mathbb{C}}`),
        " を ",
        math(String.raw`1_{\mathbb{C}}`),
        " の加法の逆元（",
        ref("complex_numbers_form_a_field"),
        "）とする。このとき ",
        math(String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`0_{\mathbb{C}}, 2_{\mathbb{C}} \in \mathbb{C}`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`r_{\mathbb{C}}`),
        " の ",
        math(String.raw`r = 0, 2 \in \mathbb{R}`),
        " とする。",
        math(String.raw`1_{\mathbb{C}} = -1_{\mathbb{C}}`),
        " と仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2_{\mathbb{C}}
&= 1_{\mathbb{C}} + 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{one_plus_one_is_two_in_cc}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-1_{\mathbb{C}}\right) + 1_{\mathbb{C}}
&&\bigl(\because\ \text{仮定}\ 1_{\mathbb{C}} = -1_{\mathbb{C}}\ \text{を第 1 項へ}\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 1_{\mathbb{C}})\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となる。",
        ref("inclusion_rr_to_cc_is_injective"),
        "（",
        math(String.raw`a \to 2,\ b \to 0`),
        "）より ",
        math(String.raw`2 = 0`),
        " となり、",
        ref("real_two_is_nonzero"),
        " に反する。よって ",
        math(String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        " である。",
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
    title: { tex: String.raw`e(0) = 0 \text{ での } (-) \text{ の側の選択則}` },
    labels: ["selection_rule_of_V_minus_at_critical_point"],
    lean: ["Ising2D.HatFermiSetup.selection_rule_of_V_minus_at_critical_point", "Ising2D.HatFermiSetup.hatIdxOfFin_last_eq_zeroIdx", "Ising2D.HatFermiSetup.hatIdxOfFin_castSucc_ne_zeroIdx", "Ising2D.HatFermiSetup.explicit_sum_insert_zeroIdx_eq", "Ising2D.HatFermiSetup.minusLambda_insert_zeroIdx_eq", "Ising2D.HatFermiSetup.eta_insert_zeroIdx", "Ising2D.HatFermiSetup.xor_image_subset_odd_insert_zeroIdx", "Ising2D.HatFermiSetup.exists_odd_image_with_same_minusLambda"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " が ",
        math(String.raw`e(0) = 0`),
        " を満たすとする。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " が ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        " を満たすとし、",
        math(String.raw`\epsilon^\sharp := \epsilon[M_{\mathrm{col}}\to1]`),
        "（",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (2) の記号。",
        math(String.raw`\epsilon`),
        " の第 ",
        math(String.raw`M_{\mathrm{col}}`),
        " 成分だけを ",
        math(String.raw`1`),
        " に取り替えたもの）とおく。",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        "、",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon`),
        "、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " の ",
        math(String.raw`\hat\eta_\epsilon`),
        " について次が成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \hat\Lambda_{\epsilon^\sharp} = \hat\Lambda_\epsilon`)],
        [math(String.raw`\text{(2)}\quad \hat\eta_{\epsilon^\sharp} = -\hat\eta_\epsilon`)],
        [
          math(String.raw`\text{(3)}\quad \mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
          " と ",
          math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon^\sharp} \subseteq \mathcal{F}^{(-)}`),
          " のちょうど一方が成り立つ（",
          ref("def_odd_eigenvectors_of_epsilon"),
          " の ",
          math(String.raw`\mathcal{F}^{(-)}`),
          "）。",
        ],
        [
          math(String.raw`\text{(4)}`),
          " どの ",
          math(String.raw`\epsilon' \in \{0,1\}^{\hat{\mathcal{M}}}`),
          " についても、",
          math(String.raw`\epsilon'`),
          " と第 ",
          math(String.raw`M_{\mathrm{col}}`),
          " 成分だけが違うか ",
          math(String.raw`\epsilon'`),
          " 自身である ",
          math(String.raw`\epsilon''`),
          " で、",
          math(String.raw`\hat\Lambda_{\epsilon''} = \hat\Lambda_{\epsilon'}`),
          " かつ ",
          math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon''} \subseteq \mathcal{F}^{(-)}`),
          " を満たすものがある。",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(1)。",
        math(String.raw`\delta \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " について ",
        math(String.raw`g(\delta) := \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\delta_\mu - \tfrac{1}{2}\right) \in \mathbb{R}`),
        "（",
        ref("def_finite_sum_of_real_numbers"),
        "、",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "）とおくと、",
        ref("eigenvalues_of_V_minus"),
        " より ",
        math(String.raw`\hat\Lambda_\delta = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(g(\delta))`),
        " である。",
        ref("def_hat_epsilon"),
        " より ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        "、仮定より ",
        math(String.raw`e(0) = 0`),
        " なので ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = 0`),
        " である。",
        math(String.raw`\epsilon^\sharp`),
        " の置き方より ",
        math(String.raw`\mu \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        " で ",
        math(String.raw`\epsilon^\sharp_\mu = \epsilon_\mu`),
        "、",
        math(String.raw`\epsilon^\sharp_{M_{\mathrm{col}}} = 1`),
        " である。",
        math(String.raw`R := \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right)`),
        "（",
        math(String.raw`M_{\mathrm{col}}-1 \geq 1`),
        "）とおく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
g(\epsilon^\sharp)
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon^\sharp_\mu - \tfrac{1}{2}\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^\sharp_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{の帰納の段}\ (m \to M_{\mathrm{col}}-1)\bigr)\\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^\sharp_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ \mu < M_{\mathrm{col}}\ \text{で}\ \epsilon^\sharp_\mu = \epsilon_\mu\ \text{を各項へ同時に}\bigr)\\
&= R + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^\sharp_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ R\ \text{の置き方}\bigr)\\
&= R + \hat\varepsilon_{M_{\mathrm{col}}}\left(1 - \tfrac{1}{2}\right)
&&\bigl(\because\ \epsilon^\sharp_{M_{\mathrm{col}}} = 1\bigr)\\
&= R + 0\cdot\left(1 - \tfrac{1}{2}\right)
&&\bigl(\because\ \hat\varepsilon_{M_{\mathrm{col}}} = 0\bigr)\\
&= R + 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 1 - \tfrac{1}{2})\bigr)\\
&= R + 0\cdot\left(0 - \tfrac{1}{2}\right)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0 - \tfrac{1}{2})\ \text{を右辺から左辺へ}\bigr)\\
&= R + \hat\varepsilon_{M_{\mathrm{col}}}\left(0 - \tfrac{1}{2}\right)
&&\bigl(\because\ \hat\varepsilon_{M_{\mathrm{col}}} = 0\ \text{を右辺から左辺へ}\bigr)\\
&= R + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ \text{仮定}\ \epsilon_{M_{\mathrm{col}}} = 0\ \text{を右辺から左辺へ}\bigr)\\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon_{M_{\mathrm{col}}} - \tfrac{1}{2}\right)
&&\bigl(\because\ R\ \text{の置き方}\bigr)\\
&= g(\epsilon)
&&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{の帰納の段}\ (m \to M_{\mathrm{col}}-1)\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\hat\Lambda_{\epsilon^\sharp}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(g(\epsilon^\sharp))
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ \hat\Lambda_\delta\ \text{と}\ g\ \text{の置き方}\ (\delta \to \epsilon^\sharp)\bigr)\\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp(g(\epsilon))
&&\bigl(\because\ \text{直前の鎖}\bigr)\\
&= \hat\Lambda_\epsilon
&&\bigl(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ \hat\Lambda_\delta\ \text{と}\ g\ \text{の置き方}\ (\delta \to \epsilon)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "(2)。",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " (2) に ",
        math(String.raw`\mu \to M_{\mathrm{col}}`),
        " と仮定 ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        " を当てる。",
      ]),
      paragraph([
        "(3)。",
        math(String.raw`\hat\eta_\epsilon \in \{+1,-1\}`),
        " で場合を分ける。",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " なら、",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        " である。",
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
        math(String.raw`\hat\eta_{\epsilon^\sharp} = 1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        "（",
        ref("complex_one_ne_negative_complex_one"),
        "）なので、",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon^\sharp} \subseteq \mathcal{F}^{(-)}`),
        " は成り立たない。",
        math(String.raw`\hat\eta_\epsilon = +1`),
        " なら、",
        ref("complex_one_ne_negative_complex_one"),
        " の ",
        math(String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        " より ",
        math(String.raw`\hat\eta_\epsilon \neq -1`),
        " なので ",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        " は成り立たない。",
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
        "なので ",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon^\sharp} \subseteq \mathcal{F}^{(-)}`),
        " である。",
      ]),
      paragraph([
        "(4)。",
        math(String.raw`\epsilon'_{M_{\mathrm{col}}} = 0`),
        " なら ",
        math(String.raw`\epsilon \to \epsilon'`),
        " として (3) で ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入るほうを ",
        math(String.raw`\epsilon''`),
        " に取る。",
        math(String.raw`\epsilon'_{M_{\mathrm{col}}} = 1`),
        " なら、",
        math(String.raw`\epsilon'`),
        " の第 ",
        math(String.raw`M_{\mathrm{col}}`),
        " 成分だけを ",
        math(String.raw`0`),
        " に取り替えたものを ",
        math(String.raw`\epsilon`),
        " とすると ",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        "、",
        math(String.raw`\epsilon^\sharp = \epsilon'`),
        " なので、同じく (3) で ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入るほうを ",
        math(String.raw`\epsilon''`),
        " に取る。どちらの場合も (1) より ",
        math(String.raw`\hat\Lambda_{\epsilon''} = \hat\Lambda_{\epsilon'}`),
        " である。",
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
    title: { tex: String.raw`\mathcal{F}^{(-)} \text{ に固有ベクトルを持つ最大の固有値を求める道筋}` },
    labels: [],
    statement: [
      paragraph([
        "選択則（",
        ref("selection_rule_of_V_minus_off_critical_point"),
        "、",
        ref("selection_rule_of_V_minus_at_critical_point"),
        "）で、どの ",
        math(String.raw`\epsilon`),
        " の ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " が ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入るかが決まった。ここから、",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に固有ベクトルを持つ ",
        math(String.raw`V^{(-)}`),
        " の固有値の集合 ",
        math(String.raw`\mathcal{E}^{(-)}`),
        " を ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " で書き（",
        ref("odd_sector_eigenvalues_of_V_minus"),
        "）、その中で最大のものが ",
        math(String.raw`\epsilon^{\circ} = (1,\dots,1,0)`),
        "（零モードの成分だけが ",
        math(String.raw`0`),
        "）の ",
        math(String.raw`\hat\Lambda_{\epsilon^{\circ}}`),
        " であることを示し（",
        ref("max_odd_sector_eigenvalue_of_V_minus"),
        "）、その値を ",
        ref("def_Lambda_delta_M"),
        " の ",
        math(String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}}`),
        " で書く（",
        ref("value_of_max_odd_sector_eigenvalue_of_V_minus"),
        "）。",
      ]),
      paragraph([
        "(+) の側の最大固有値（",
        ref("max_eigenvalue_of_V_plus_simple"),
        "）は、全ての ",
        math(String.raw`\mu`),
        " で ",
        math(String.raw`\gamma(\tilde\theta_\mu) > 0`),
        " なので、全ての成分を ",
        math(String.raw`1`),
        " にした ",
        math(String.raw`\check\Lambda_{(1,\dots,1)}`),
        " であった。(−) の側では、零モードの ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        " が負にもなり、しかも比べるのは ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に入る ",
        math(String.raw`\epsilon`),
        " だけである。",
        math(String.raw`e(0) \neq 0`),
        " では ",
        math(String.raw`\epsilon_\mu = 0`),
        " の個数が奇数の ",
        math(String.raw`\epsilon`),
        " だけが入り、",
        math(String.raw`(1,\dots,1)`),
        " は入らない。零モード以外の ",
        math(String.raw`\gamma(\theta_\mu)`),
        " はどれも ",
        math(String.raw`|e(0)|`),
        " より大きい（",
        ref("gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy"),
        "）ので、成分を一つだけ ",
        math(String.raw`0`),
        " にするなら零モードの成分を ",
        math(String.raw`0`),
        " にするのが最も大きい。",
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
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。零モードを除く ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        "（",
        ref("def_hat_index_set"),
        "）について、",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma`),
        " の ",
        math(String.raw`\theta_\mu`),
        "（",
        ref("def_theta_integer_momentum"),
        "）での値と、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0) \in \mathbb{R}`),
        " は",
      ]),
      displayMath(String.raw`\gamma(\theta_\mu) > |e(0)| \geq e(0)`),
      paragraph([
        "を満たす（",
        math(String.raw`|\cdot|`),
        " は ",
        ref("def_real_absolute_value"),
        " の実数の絶対値）。証明は全実数上の ",
        math(String.raw`\cos`),
        " の性質「",
        math(String.raw`t \in \mathbb{R}`),
        " について ",
        math(String.raw`\cos t \leq 1`),
        " であり、",
        math(String.raw`\cos t = 1`),
        " となるのは、ある ",
        math(String.raw`k \in \mathbb{Z}`),
        " で ",
        math(String.raw`t = 2\pi k_{\mathbb{R}}`),
        " のときに限る」を前提とする（",
        math(String.raw`k_{\mathbb{R}}`),
        " は ",
        ref("def_theta_integer_momentum"),
        " の包含の記号。",
        ref("euler_formula_cos_sin"),
        " の前置きのとおり全実数への拡張は未整備）。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        ref("def_second_dual_coupling_constant"),
        " と ",
        math(String.raw`K_2 > 0`),
        " より ",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        " である。",
        ref("indexed_hyperbolic_abbreviations_positive"),
        "（",
        math(String.raw`i \to 1`),
        "、",
        math(String.raw`i \to 2`),
        "）より ",
        math(String.raw`s_1 > 0`),
        "、",
        math(String.raw`s_2^* > 0`),
        " であり（",
        math(String.raw`c_1, s_1, c_2^*, s_2^* \in \mathbb{R}`),
        " は ",
        ref("def_indexed_hyperbolic_abbreviations"),
        " の略記）、",
        math(String.raw`\mathbb{R}`),
        " で正の数どうしの積は正（",
        math(String.raw`\mathbb{R}`),
        " は順序体 ",
        ref("set_and_algebra_notation"),
        "）なので ",
        math(String.raw`s_1s_2^* > 0`),
        " である。",
        ref("gamma1_lower_bound_all_theta"),
        "（",
        math(String.raw`\theta \to 0`),
        "、",
        math(String.raw`\theta \to \theta_\mu`),
        "）より ",
        math(String.raw`\gamma_1(0) \geq 1`),
        "、",
        math(String.raw`\gamma_1(\theta_\mu) \geq 1`),
        " なので、",
        ref("arccosh_properties"),
        " (2) を ",
        math(String.raw`y \to \gamma_1(0)`),
        " と ",
        math(String.raw`y \to \gamma_1(\theta_\mu)`),
        " で使える。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\cos\theta_\mu < 1`),
        "）。前提より ",
        math(String.raw`\cos\theta_\mu \leq 1`),
        " である。",
        math(String.raw`\cos\theta_\mu = 1`),
        " と仮定すると、前提より ",
        math(String.raw`\theta_\mu = 2\pi k_{\mathbb{R}}`),
        " を満たす ",
        math(String.raw`k \in \mathbb{Z}`),
        " があり、",
      ]),
      displayMath(String.raw`\begin{aligned}
&\frac{2\pi\,\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}} = 2\pi\,k_{\mathbb R}
&&\bigl(\because\ \blkref{def_theta_integer_momentum}\ \text{と}\ \theta_\mu = 2\pi k_{\mathbb R}\bigr)\\
\Longrightarrow\ &\frac{\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}} = k_{\mathbb R}
&&\bigl(\because\ \text{両辺に}\ (2\pi)^{-1}\ \text{を掛ける。}2\pi > 0\ \text{は}\ \blkref{pi_is_positive}\ \text{と}\ \blkref{real_zero_less_than_two}\bigr)\\
\Longrightarrow\ &\mu_{\mathbb R} = k_{\mathbb R}\,(M_{\mathrm{col}})_{\mathbb R}
&&\bigl(\because\ \text{両辺に}\ (M_{\mathrm{col}})_{\mathbb R} \neq 0_{\mathbb R}\ \text{（}\blkref{def_theta_tilde}\ \text{の前置き）を掛ける}\bigr)\\
\Longrightarrow\ &\mu_{\mathbb R} = (k\,M_{\mathrm{col}})_{\mathbb R}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_product}\bigr)
\end{aligned}`),
      paragraph([
        "となる。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ} = \{1,\dots,M_{\mathrm{col}}-1\}`),
        "（",
        ref("def_hat_index_set"),
        "）なので ",
        math(String.raw`1 \leq \mu \leq M_{\mathrm{col}} - 1`),
        " である。",
        math(String.raw`k \leq 0`),
        " なら、",
        math(String.raw`M_{\mathrm{col}} > 0`),
        " より ",
        math(String.raw`kM_{\mathrm{col}} \leq 0`),
        " なので",
      ]),
      displayMath(String.raw`\begin{aligned}
1_{\mathbb R} &\leq \mu_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_positive_is_at_least_one}\ (n \to \mu)\bigr)\\
&= (k\,M_{\mathrm{col}})_{\mathbb R} &&\bigl(\because\ \text{上の式}\bigr)\\
&\leq 0_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_nonpositive_is_nonpositive}\ (n \to kM_{\mathrm{col}})\bigr)
\end{aligned}`),
      paragraph([
        "となり、",
        math(String.raw`0_{\mathbb R} < 1_{\mathbb R}`),
        " に反する。",
        math(String.raw`k \geq 1`),
        " なら、",
        math(String.raw`0 \leq M_{\mathrm{col}} \leq kM_{\mathrm{col}}`),
        " と ",
        math(String.raw`0 \leq \mu \leq M_{\mathrm{col}} - 1`),
        " より",
      ]),
      displayMath(String.raw`\begin{aligned}
(M_{\mathrm{col}})_{\mathbb R} &\leq (k\,M_{\mathrm{col}})_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives}\ (a \to M_{\mathrm{col}},\ b \to kM_{\mathrm{col}})\bigr)\\
&= \mu_{\mathbb R} &&\bigl(\because\ \text{上の式}\bigr)\\
&\leq (M_{\mathrm{col}} - 1)_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives}\ (a \to \mu,\ b \to M_{\mathrm{col}} - 1)\bigr)\\
&= (M_{\mathrm{col}})_{\mathbb R} - (1_{\mathbb Z})_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_difference}\bigr)\\
&= (M_{\mathrm{col}})_{\mathbb R} - 1_{\mathbb R} &&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\bigr)
\end{aligned}`),
      paragraph([
        "となり、両辺から ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}`),
        " を引くと ",
        math(String.raw`0_{\mathbb R} \leq -1_{\mathbb R}`),
        " となって ",
        math(String.raw`0_{\mathbb R} < 1_{\mathbb R}`),
        " に反する。よって ",
        math(String.raw`\cos\theta_\mu \neq 1`),
        " であり、",
        math(String.raw`\cos\theta_\mu \leq 1`),
        " と合わせて ",
        math(String.raw`\cos\theta_\mu < 1`),
        " である。",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`\cosh|e(0)| < \cosh\gamma(\theta_\mu)`),
        "）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\cos\theta_\mu < 1
&\Longrightarrow s_1s_2^*\cos\theta_\mu < s_1s_2^*\cdot 1
&&\bigl(\because\ \text{両辺に準備の}\ s_1s_2^* > 0\ \text{を掛ける。}\mathbb{R}\ \text{は順序体}\ \blkref{set_and_algebra_notation}\bigr)\\
&\Longrightarrow -\left(s_1s_2^*\cdot 1\right) < -\left(s_1s_2^*\cos\theta_\mu\right)
&&\bigl(\because\ \text{両辺に}\ -1 < 0\ \text{を掛ける。向きが変わる}\bigr)\\
&\Longrightarrow c_1c_2^* - s_1s_2^*\cdot 1 < c_1c_2^* - s_1s_2^*\cos\theta_\mu
&&\bigl(\because\ \text{両辺に}\ c_1c_2^*\ \text{を加える。}\blkref{def_real_difference}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh|e(0)|
&= \cosh\gamma(0)
&&\bigl(\because\ \blkref{gamma_at_zero_is_abs_zero_mode_energy}\ \text{の}\ \gamma(0) = |e(0)|\ \text{を右辺から左辺へ}\bigr)\\
&= \cosh\left(\mathrm{arccosh}\left(\gamma_1(0)\right)\right)
&&\bigl(\because\ \blkref{def_gamma_theta}\ (\theta \to 0)\bigr)\\
&= \gamma_1(0)
&&\bigl(\because\ \blkref{arccosh_properties}\ (2)\ (y \to \gamma_1(0))\bigr)\\
&= c_1c_2^* - s_1s_2^*\cos 0
&&\bigl(\because\ \blkref{def_gamma1_gamma2_of_theta}\ (\theta \to 0)\bigr)\\
&= c_1c_2^* - s_1s_2^*\cdot 1
&&\bigl(\because\ \blkref{cosine_zero}\bigr)\\
&< c_1c_2^* - s_1s_2^*\cos\theta_\mu
&&\bigl(\because\ \text{上の含意の鎖}\bigr)\\
&= \gamma_1(\theta_\mu)
&&\bigl(\because\ \blkref{def_gamma1_gamma2_of_theta}\ (\theta \to \theta_\mu)\ \text{を右辺から左辺へ}\bigr)\\
&= \cosh\left(\mathrm{arccosh}\left(\gamma_1(\theta_\mu)\right)\right)
&&\bigl(\because\ \blkref{arccosh_properties}\ (2)\ (y \to \gamma_1(\theta_\mu))\ \text{を右辺から左辺へ}\bigr)\\
&= \cosh\gamma(\theta_\mu)
&&\bigl(\because\ \blkref{def_gamma_theta}\ (\theta \to \theta_\mu)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "Step 3（",
        math(String.raw`\gamma(\theta_\mu) > |e(0)| \geq e(0)`),
        "）。",
        ref("def_gamma_theta"),
        " より ",
        math(String.raw`\gamma(\theta_\mu) \in \mathbb{R}_{\geq 0}`),
        "、",
        ref("def_real_absolute_value"),
        " より ",
        math(String.raw`|e(0)| \in \mathbb{R}_{\geq 0}`),
        " である。",
        math(String.raw`\gamma(\theta_\mu) \leq |e(0)|`),
        " と仮定すると、",
        ref("cosh_monotone_on_nonnegative"),
        "（",
        math(String.raw`u \to \gamma(\theta_\mu),\ t \to |e(0)|`),
        "）より ",
        math(String.raw`\cosh\gamma(\theta_\mu) \leq \cosh|e(0)|`),
        " であり、Step 2 の ",
        math(String.raw`\cosh|e(0)| < \cosh\gamma(\theta_\mu)`),
        " と合わせて、順序体 ",
        math(String.raw`\mathbb{R}`),
        "（",
        ref("set_and_algebra_notation"),
        "）の推移律から ",
        math(String.raw`\cosh|e(0)| < \cosh|e(0)|`),
        " となり、矛盾する。三分律より ",
        math(String.raw`\gamma(\theta_\mu) > |e(0)|`),
        " である。",
        ref("real_number_is_at_most_its_absolute_value"),
        "（",
        math(String.raw`q \to e(0)`),
        "）より ",
        math(String.raw`|e(0)| \geq e(0)`),
        " である。",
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
    title: { tex: String.raw`\hat\Lambda_\epsilon \text{ は } \mathrm{im}\,\hat{Q}_\epsilon \text{ に固有ベクトルを持つ } V^{(-)} \text{ の固有値}` },
    labels: ["each_hat_Lambda_is_eigenvalue_of_V_minus"],
    lean: ["Ising2D.HatFermiSetup.each_hat_Lambda_is_eigenvalue_of_V_minus", "Ising2D.HatFermiSetup.VMinus_mulVec_of_Qproj_mulVec_eq_self"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とする。",
        ref("hat_joint_eigenspace_decomposition"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        "、",
        ref("def_V_minus"),
        " の ",
        math(String.raw`V^{(-)}`),
        "、",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        " について、",
      ]),
      displayMath(String.raw`q \neq O, \qquad \hat{Q}_\epsilon q = q, \qquad V^{(-)}q = (\hat\Lambda_\epsilon)_{\mathbb{C}}\,q`),
      paragraph([
        "を満たす ",
        math(String.raw`q \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " がある（",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零ベクトル）。とくに ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " は ",
        math(String.raw`V^{(-)}`),
        " の固有値（",
        ref("def_eigenvalue"),
        "）であり、",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " はそれに属する固有ベクトル（",
        ref("def_eigenvector"),
        "）である。",
      ]),
    ],
    proof: [
      paragraph([
        ref("hat_Q_has_nonzero_fixed_column"),
        " より、",
        math(String.raw`q \neq O`),
        " と ",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        " を満たす ",
        math(String.raw`q \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " が取れる（",
        math(String.raw`q = \hat{Q}_\epsilon q`),
        " なので ",
        math(String.raw`q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}q
&= V^{(-)}\left(\hat{Q}_\epsilon q\right)
   &&(\because\ \hat{Q}_\epsilon q = q\ \text{を右辺から左辺へ}) \\
&= \left(V^{(-)}\hat{Q}_\epsilon\right)q
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \left((\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon\right)q
   &&(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ V^{(-)}\hat{Q}_\epsilon = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon) \\
&= (\hat\Lambda_\epsilon)_{\mathbb{C}}\left(\hat{Q}_\epsilon q\right)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ A \to \hat{Q}_\epsilon,\ B \to q)) \\
&= (\hat\Lambda_\epsilon)_{\mathbb{C}}\,q
   &&(\because\ \hat{Q}_\epsilon q = q)
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`q`),
        " は ",
        ref("def_eigenvector"),
        " の条件 ",
        math(String.raw`q \neq O`),
        "、",
        math(String.raw`V^{(-)}q = (\hat\Lambda_\epsilon)_{\mathbb{C}}q`),
        " を満たし、",
        ref("def_eigenvalue"),
        " より ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " は ",
        math(String.raw`V^{(-)}`),
        " の固有値である。",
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
    title: { tex: String.raw`\mathcal{F}^{(-)} \text{ に固有ベクトルを持つ } V^{(-)} \text{ の固有値の集合 } \mathcal{E}^{(-)}` },
    labels: ["def_odd_sector_eigenvalues_of_V_minus"],
    lean: ["Ising2D.oddSectorEigenvaluesOfVMinus", "Ising2D.oddSectorEigenvalue_isEigenvalue_of_VMinus"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_V_minus"),
        " の ",
        math(String.raw`V^{(-)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        ref("def_odd_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " を用いる。",
      ]),
      displayMath(
        String.raw`\mathcal{E}^{(-)} := \left\{\, \lambda \in \mathbb{C} \ \middle|\ \exists\, x \in \mathcal{F}^{(-)}:\ x \neq O\ \text{かつ}\ V^{(-)}x = \lambda x \,\right\} \subseteq \mathbb{C}`,
      ),
      paragraph([
        "と定め、",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に固有ベクトルを持つ ",
        math(String.raw`V^{(-)}`),
        " の固有値の集合と呼ぶ（",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零ベクトル、",
        math(String.raw`\lambda x`),
        " は ",
        ref("def_matrix_scalar_multiple"),
        " のスカラー倍）。",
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_odd_sector_eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\mathcal{E}^{(-)}`),
        "、",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon`),
        "、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " の ",
        math(String.raw`\hat\eta_\epsilon`),
        " と ",
        math(String.raw`|\epsilon|`),
        "、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " について次が成り立つ。",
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
        "(2) の冪は ",
        ref("selection_rule_of_V_minus_off_critical_point"),
        " と同じく ",
        ref("def_power_of_complex_number"),
        " の ",
        math(String.raw`\mathbb{C}`),
        " の冪である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`y \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        "、",
        math(String.raw`y \neq O`),
        "、",
        math(String.raw`a, b \in \mathbb{C}`),
        " が ",
        math(String.raw`ay = by`),
        " を満たすなら ",
        math(String.raw`a = b`),
        " であることを示す。",
        ref("def_zero_matrix"),
        " より、",
        math(String.raw`y \neq O`),
        " なので ",
        math(String.raw`y_i \neq 0_{\mathbb{C}}`),
        " を満たす ",
        math(String.raw`i \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " がある。",
        ref("complex_numbers_form_a_field"),
        " より ",
        math(String.raw`y_i`),
        " は乗法の逆元 ",
        math(String.raw`y_i^{-1}`),
        " を持つ。",
        ref("def_matrix_scalar_multiple"),
        " より ",
        math(String.raw`ay`),
        " と ",
        math(String.raw`by`),
        " の第 ",
        math(String.raw`i`),
        " 成分は ",
        math(String.raw`ay_i`),
        " と ",
        math(String.raw`by_i`),
        " なので、",
        math(String.raw`ay_i = by_i`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a
&= a\,1_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\ \text{を右辺から左辺へ}) \\
&= a\left(y_iy_i^{-1}\right)
   &&(\because\ y_i\ \text{の乗法の逆元}\ y_iy_i^{-1} = 1_{\mathbb{C}}\ \text{を右辺から左辺へ}) \\
&= \left(ay_i\right)y_i^{-1}
   &&(\because\ \mathbb{C}\ \text{の乗法の結合律。}\blkref{complex_numbers_form_a_field}) \\
&= \left(by_i\right)y_i^{-1}
   &&(\because\ ay_i = by_i) \\
&= b\left(y_iy_i^{-1}\right)
   &&(\because\ \mathbb{C}\ \text{の乗法の結合律。}\blkref{complex_numbers_form_a_field}) \\
&= b\,1_{\mathbb{C}}
   &&(\because\ y_i\ \text{の乗法の逆元}\ y_iy_i^{-1} = 1_{\mathbb{C}}) \\
&= b
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "(1) の ",
        math(String.raw`\supseteq`),
        "。",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " とする。",
        ref("each_hat_Lambda_is_eigenvalue_of_V_minus"),
        " より、",
        math(String.raw`q \neq O`),
        "、",
        math(String.raw`\hat{Q}_\epsilon q = q`),
        "、",
        math(String.raw`V^{(-)}q = (\hat\Lambda_\epsilon)_{\mathbb{C}}q`),
        " を満たす ",
        math(String.raw`q`),
        " がある。",
        math(String.raw`q = \hat{Q}_\epsilon q \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " であり、",
        ref("hat_Q_image_sector_by_eta"),
        " (1) と ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " より ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon \subseteq \mathcal{F}^{(-)}`),
        " なので ",
        math(String.raw`q \in \mathcal{F}^{(-)}`),
        " である。",
        ref("def_odd_sector_eigenvalues_of_V_minus"),
        "（",
        math(String.raw`x \to q`),
        "）より ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}} \in \mathcal{E}^{(-)}`),
        " である。",
      ]),
      paragraph([
        "(1) の ",
        math(String.raw`\subseteq`),
        "。",
        math(String.raw`\lambda \in \mathcal{E}^{(-)}`),
        " とし、",
        ref("def_odd_sector_eigenvalues_of_V_minus"),
        " より ",
        math(String.raw`x \in \mathcal{F}^{(-)}`),
        "、",
        math(String.raw`x \neq O`),
        "、",
        math(String.raw`V^{(-)}x = \lambda x`),
        " を満たす ",
        math(String.raw`x`),
        " を取る。Step 1（各 ",
        math(String.raw`\epsilon`),
        " で ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}}(\hat{Q}_\epsilon x) = \lambda(\hat{Q}_\epsilon x)`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\hat\Lambda_\epsilon)_{\mathbb{C}}\left(\hat{Q}_\epsilon x\right)
&= \left((\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon\right)x
   &&\left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ A \to \hat{Q}_\epsilon,\ B \to x)\ \text{を右辺から左辺へ}\right) \\
&= \left(\hat{Q}_\epsilon V^{(-)}\right)x
   &&\left(\because\ \blkref{eigenvalues_of_V_minus}\ \text{の}\ \hat{Q}_\epsilon V^{(-)} = (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon\ \text{を右辺から左辺へ}\right) \\
&= \hat{Q}_\epsilon\left(V^{(-)}x\right)
   &&\left(\because\ \blkref{mat_mult_associative}\right) \\
&= \hat{Q}_\epsilon\left(\lambda x\right)
   &&(\because\ V^{(-)}x = \lambda x) \\
&= \lambda\left(\hat{Q}_\epsilon x\right)
   &&\left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to \lambda,\ A \to \hat{Q}_\epsilon,\ B \to x)\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 2（",
        math(String.raw`\hat{Q}_{\epsilon_0}x \neq O`),
        " を満たす ",
        math(String.raw`\epsilon_0`),
        " がある）。全ての ",
        math(String.raw`\epsilon`),
        " で ",
        math(String.raw`\hat{Q}_\epsilon x = O`),
        " と仮定する。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " で添字付けた和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}}`),
        "）による。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x &= Ix
   &&\left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to x)\ \text{を右辺から左辺へ}\right) \\
&= \left(\sum_{\epsilon}\hat{Q}_\epsilon\right)x
   &&\left(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(2) を右辺から左辺へ}\right) \\
&= \sum_{\epsilon}\hat{Q}_\epsilon x
   &&\left(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ r \to M_{\mathrm{col}},\ X_\epsilon \to \hat{Q}_\epsilon,\ C \to x)\right) \\
&= \hat{Q}_{(1,\dots,1)}x
   &&\left(\because\ \blkref{sum_over_binary_words_with_one_nonzero_term}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}},\ \epsilon' \to (1,\dots,1),\ B_\epsilon \to \hat{Q}_\epsilon x)\text{。前提は仮定の}\ \hat{Q}_\epsilon x = O\right) \\
&= O
   &&(\because\ \text{仮定の}\ \hat{Q}_\epsilon x = O\ (\epsilon \to (1,\dots,1)))
\end{aligned}`,
      ),
      paragraph([
        "となり、",
        math(String.raw`x \neq O`),
        " に反する。よって ",
        math(String.raw`\hat{Q}_{\epsilon_0}x \neq O`),
        " を満たす ",
        math(String.raw`\epsilon_0`),
        " がある。",
        math(String.raw`y := \hat{Q}_{\epsilon_0}x`),
        " とおく。",
      ]),
      paragraph([
        "Step 3（",
        math(String.raw`\lambda = (\hat\Lambda_{\epsilon_0})_{\mathbb{C}}`),
        "）。Step 1（",
        math(String.raw`\epsilon \to \epsilon_0`),
        "）より ",
        math(String.raw`(\hat\Lambda_{\epsilon_0})_{\mathbb{C}}y = \lambda y`),
        " であり、",
        math(String.raw`y \neq O`),
        " なので、準備（",
        math(String.raw`a \to (\hat\Lambda_{\epsilon_0})_{\mathbb{C}},\ b \to \lambda`),
        "）より ",
        math(String.raw`(\hat\Lambda_{\epsilon_0})_{\mathbb{C}} = \lambda`),
        " である。",
      ]),
      paragraph([
        "Step 4（",
        math(String.raw`\hat\eta_{\epsilon_0} = -1`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\hat{Q}_{\epsilon_0}x\right)
   &&(\because\ y\ \text{の置き方}) \\
&= \left(\varepsilon\hat{Q}_{\epsilon_0}\right)x
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\hat{Q}_{\epsilon_0}\varepsilon\right)x
   &&(\because\ \blkref{epsilon_anticommutes_with_hat_Z_Y}\ \text{(4) の}\ \varepsilon\hat{Q}_\epsilon = \hat{Q}_\epsilon\varepsilon\ (\epsilon \to \epsilon_0)) \\
&= \hat{Q}_{\epsilon_0}\left(\varepsilon x\right)
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \hat{Q}_{\epsilon_0}\left(-x\right)
   &&(\because\ x \in \mathcal{F}^{(-)}\ \text{と}\ \blkref{def_odd_eigenvectors_of_epsilon}) \\
&= \hat{Q}_{\epsilon_0}\left((-1_{\mathbb{C}})x\right)
   &&(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\ (A \to x)) \\
&= (-1_{\mathbb{C}})\left(\hat{Q}_{\epsilon_0}x\right)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to -1_{\mathbb{C}},\ A \to \hat{Q}_{\epsilon_0},\ B \to x)) \\
&= (-1_{\mathbb{C}})\,y
   &&(\because\ y\ \text{の置き方})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(\hat{Q}_{\epsilon_0}x\right)
   &&(\because\ y\ \text{の置き方}) \\
&= \left(\varepsilon\hat{Q}_{\epsilon_0}\right)x
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \left(\hat\eta_{\epsilon_0}\hat{Q}_{\epsilon_0}\right)x
   &&(\because\ \blkref{epsilon_eigenvalue_on_hat_Q}\ \text{(1)}\ (\epsilon \to \epsilon_0)) \\
&= \hat\eta_{\epsilon_0}\left(\hat{Q}_{\epsilon_0}x\right)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to \hat\eta_{\epsilon_0},\ A \to \hat{Q}_{\epsilon_0},\ B \to x)) \\
&= \hat\eta_{\epsilon_0}\,y
   &&(\because\ y\ \text{の置き方})
\end{aligned}`,
      ),
      paragraph([
        "二つの鎖より ",
        math(String.raw`\hat\eta_{\epsilon_0}y = (-1_{\mathbb{C}})y`),
        " であり、",
        math(String.raw`y \neq O`),
        " なので、準備（",
        math(String.raw`a \to \hat\eta_{\epsilon_0},\ b \to -1_{\mathbb{C}}`),
        "）より ",
        math(String.raw`\hat\eta_{\epsilon_0} = -1`),
        " である。Step 3 と合わせて、",
        math(String.raw`\lambda = (\hat\Lambda_{\epsilon_0})_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`\hat\eta_{\epsilon_0} = -1`),
        " なので、",
        math(String.raw`\lambda`),
        " は (1) の右辺の集合の元である。",
      ]),
      paragraph([
        "(2)。",
        math(String.raw`e(0) \neq 0`),
        " なので、",
        ref("selection_rule_of_V_minus_off_critical_point"),
        " (2) より全ての ",
        math(String.raw`\epsilon`),
        " で ",
        math(String.raw`\hat\eta_\epsilon = (-1)^{M_{\mathrm{col}}-|\epsilon|}`),
        " であり、条件 ",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " は ",
        math(String.raw`(-1)^{M_{\mathrm{col}}-|\epsilon|} = -1`),
        " と同じである。これを (1) の右辺の条件に入れる。",
      ]),
      paragraph([
        "(3)。",
        math(String.raw`\subseteq`),
        " は (1) から従う。",
        math(String.raw`\supseteq`),
        "。",
        math(String.raw`\epsilon' \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " を任意に取る。",
        math(String.raw`e(0) = 0`),
        " なので、",
        ref("selection_rule_of_V_minus_at_critical_point"),
        " (4) より、",
        math(String.raw`\hat\Lambda_{\epsilon''} = \hat\Lambda_{\epsilon'}`),
        " かつ ",
        math(String.raw`\mathrm{im}\,\hat{Q}_{\epsilon''} \subseteq \mathcal{F}^{(-)}`),
        " を満たす ",
        math(String.raw`\epsilon''`),
        " がある。",
        ref("hat_Q_image_sector_by_eta"),
        " (1) より ",
        math(String.raw`\hat\eta_{\epsilon''} = -1`),
        " なので、(1) より ",
        math(String.raw`(\hat\Lambda_{\epsilon'})_{\mathbb{C}} = (\hat\Lambda_{\epsilon''})_{\mathbb{C}} \in \mathcal{E}^{(-)}`),
        " である。",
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
    title: { tex: String.raw`\mathcal{E}^{(-)} \text{ の最大元は } (\hat\Lambda_{(1,\dots,1,0)})_{\mathbb{C}}` },
    labels: ["max_odd_sector_eigenvalue_of_V_minus"],
    lean: ["Ising2D.HatFermiSetup.max_odd_sector_eigenvalue_of_V_minus", "Ising2D.hatIdxOfFin_castSucc_val_eq", "Ising2D.hatIdxOfFin_last_val_eq", "Ising2D.nonzeroIndex_hatIdxOfFin_castSucc", "Ising2D.hatEpsilon_hatIdxOfFin_castSucc", "Ising2D.hatEpsilon_hatIdxOfFin_last", "Ising2D.hatIdxOfFin_castSucc_mem_hatOddSectorMaxWord", "Ising2D.hatIdxOfFin_last_notMem_hatOddSectorMaxWord", "Ising2D.hatOddSectorMaxWord_eq_image", "Ising2D.card_hatOddSectorMaxWord", "Ising2D.HatFermiSetup.hatGval_eq_sum_fin", "Ising2D.HatFermiSetup.minusLambda_eq_prefactor_mul_exp_gval", "Ising2D.HatFermiSetup.prefactor_minus_pos", "Ising2D.one_sub_bit_nonneg", "Ising2D.HatFermiSetup.sum_gamma_one_sub_bit_ge_term", "Ising2D.HatFermiSetup.sum_gamma_one_sub_bit_nonneg", "Ising2D.HatFermiSetup.gval_hatOddSectorMaxWord_sub_gval", "Ising2D.HatFermiSetup.gval_le_gval_hatOddSectorMaxWord_of_eta_eq_neg_one", "Ising2D.HatFermiSetup.minusLambda_le_minusLambda_hatOddSectorMaxWord", "Ising2D.HatFermiSetup.neg_one_pow_sub_card_hatOddSectorMaxWord", "Ising2D.HatFermiSetup.hatLambda_hatOddSectorMaxWord_mem_oddSectorEigenvalues", "Ising2D.HatFermiSetup.max_odd_sector_eigenvalue_of_V_minus_is_max"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        math(String.raw`\epsilon^{\circ} \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " を ",
        math(String.raw`\epsilon^{\circ}_\mu := 1\ (\mu \in \hat{\mathcal{M}}^{\circ})`),
        "、",
        math(String.raw`\epsilon^{\circ}_{M_{\mathrm{col}}} := 0`),
        " で定める（",
        math(String.raw`\epsilon^{\circ} = (1,\dots,1,0)`),
        "。",
        math(String.raw`\hat{\mathcal{M}}^{\circ}`),
        " は ",
        ref("def_hat_index_set"),
        "）。",
        ref("def_odd_sector_eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\mathcal{E}^{(-)}`),
        "、",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon`),
        "、",
        ref("epsilon_eigenvalue_on_hat_Q"),
        " の ",
        math(String.raw`\hat\eta_\epsilon`),
        " について次が成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad (\hat\Lambda_{\epsilon^{\circ}})_{\mathbb{C}} \in \mathcal{E}^{(-)}`)],
        [
          math(String.raw`\text{(2)}\quad \lambda \in \mathcal{E}^{(-)} \ \Longrightarrow\ \exists\,\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}:\ \hat\eta_\epsilon = -1,\ \lambda = (\hat\Lambda_\epsilon)_{\mathbb{C}},\ \hat\Lambda_\epsilon \leq \hat\Lambda_{\epsilon^{\circ}}`),
        ],
      ]),
      paragraph([
        "すなわち、",
        math(String.raw`\mathcal{E}^{(-)}`),
        " の元はどれも実数の ",
        ref("inclusion_rr_to_cc"),
        " による像であり、その実数の中で最大のものは ",
        math(String.raw`\hat\Lambda_{\epsilon^{\circ}}`),
        " である。これは臨界点 ",
        math(String.raw`e(0) = 0`),
        "（",
        ref("def_zero_mode_energy"),
        "）を含む全ての ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " で成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`P := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}`),
        " とおく。",
        ref("def_indexed_hyperbolic_abbreviations"),
        "（",
        math(String.raw`i \to 2`),
        "）の ",
        math(String.raw`s_2 = \sinh 2K_2`),
        " と ",
        ref("def_second_transfer_matrix_prefactor"),
        " より ",
        math(String.raw`P \in \mathbb{R}_{>0}`),
        " である。",
        ref("eigenvalues_of_hat_Vprime"),
        " の ",
        math(String.raw`\hat{g}(\delta) = \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\delta_\mu - \tfrac12\right)`),
        " と ",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_\delta`),
        " の定義より、全ての ",
        math(String.raw`\delta \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " で ",
        math(String.raw`\hat\Lambda_\delta = P\exp(\hat{g}(\delta))`),
        " である。",
        math(String.raw`\epsilon^{\circ}`),
        " の成分のうち ",
        math(String.raw`1`),
        " は ",
        math(String.raw`M_{\mathrm{col}}-1`),
        " 個なので ",
        math(String.raw`|\epsilon^{\circ}| = M_{\mathrm{col}}-1`),
        " である。",
      ]),
      paragraph([
        "(1)。",
        math(String.raw`e(0) \neq 0`),
        " の場合。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-1)^{M_{\mathrm{col}}-|\epsilon^{\circ}|}
&= (-1)^{1}
   &&(\because\ |\epsilon^{\circ}| = M_{\mathrm{col}}-1) \\
&= (-1)^{0}\,(-1)
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{の帰納の段}) \\
&= 1_{\mathbb{C}}\,(-1)
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^0 := 1_{\mathbb{C}}) \\
&= -1
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "なので、",
        ref("odd_sector_eigenvalues_of_V_minus"),
        " (2) より ",
        math(String.raw`(\hat\Lambda_{\epsilon^{\circ}})_{\mathbb{C}} \in \mathcal{E}^{(-)}`),
        " である。",
        math(String.raw`e(0) = 0`),
        " の場合は、",
        ref("odd_sector_eigenvalues_of_V_minus"),
        " (3) より ",
        math(String.raw`(\hat\Lambda_{\epsilon^{\circ}})_{\mathbb{C}} \in \mathcal{E}^{(-)}`),
        " である。",
      ]),
      paragraph([
        "(2)。",
        math(String.raw`\lambda \in \mathcal{E}^{(-)}`),
        " とする。",
        ref("odd_sector_eigenvalues_of_V_minus"),
        " (1) より、",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " かつ ",
        math(String.raw`\lambda = (\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " を満たす ",
        math(String.raw`\epsilon`),
        " がある。この ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`\hat\Lambda_\epsilon \leq \hat\Lambda_{\epsilon^{\circ}}`),
        " を示す。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " について ",
        math(String.raw`a_\mu := \gamma(\theta_\mu)\left(1 - \epsilon_\mu\right) \in \mathbb{R}`),
        " とおく。",
        ref("gamma_theta_integer_momentum_positive"),
        " より ",
        math(String.raw`\gamma(\theta_\mu) > 0`),
        "、",
        math(String.raw`\epsilon_\mu \in \{0,1\}`),
        " より ",
        math(String.raw`1 - \epsilon_\mu \in \{0,1\}`),
        " なので、",
        math(String.raw`a_\mu \geq 0`),
        " である。",
        math(String.raw`S^{\circ} := \sum_{\mu=1}^{M_{\mathrm{col}}-1} a_\mu \in \mathbb{R}`),
        "（",
        ref("def_finite_sum_of_real_numbers"),
        "、",
        math(String.raw`m \to M_{\mathrm{col}}-1 \geq 1`),
        "）とおく。",
        ref("finite_sum_of_nonnegative_reals_is_at_least_each_term"),
        "（",
        math(String.raw`m \to M_{\mathrm{col}}-1`),
        "）より、全ての ",
        math(String.raw`k \in \hat{\mathcal{M}}^{\circ}`),
        " で ",
        math(String.raw`S^{\circ} \geq a_k`),
        " であり、とくに ",
        math(String.raw`S^{\circ} \geq a_1 \geq 0`),
        " である。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\hat{g}(\epsilon^{\circ}) - \hat{g}(\epsilon) = S^{\circ} - e(0)\,\epsilon_{M_{\mathrm{col}}}`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{g}(\epsilon^{\circ}) - \hat{g}(\epsilon)
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \tfrac12\right) - \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)
   &&(\because\ \blkref{eigenvalues_of_hat_Vprime}\ \text{の}\ \hat{g}\ \text{の定義を 2 か所へ同時適用}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\Bigl(\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \tfrac12\right) - \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\Bigr)
   &&\bigl(\because\ \blkref{finite_sum_of_real_differences}\ (m \to M_{\mathrm{col}})\ \text{を右辺から左辺へ}\bigr) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\Bigl(\left(\epsilon^{\circ}_\mu - \tfrac12\right) - \left(\epsilon_\mu - \tfrac12\right)\Bigr)
   &&(\because\ \mathbb{R}\ \text{の分配律を各項へ同時適用。}\blkref{set_and_algebra_notation}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \epsilon_\mu\right)
   &&(\because\ \mathbb{R}\ \text{で}\ (p - \tfrac12) - (r - \tfrac12) = p - r\ \text{を各項へ同時適用。}\blkref{set_and_algebra_notation}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \epsilon_\mu\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^{\circ}_{M_{\mathrm{col}}} - \epsilon_{M_{\mathrm{col}}}\right)
   &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{の帰納の段}\ (m \to M_{\mathrm{col}}-1)\bigr) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\left(\epsilon^{\circ}_\mu - \epsilon_\mu\right) + e(0)\left(\epsilon^{\circ}_{M_{\mathrm{col}}} - \epsilon_{M_{\mathrm{col}}}\right)
   &&(\because\ \blkref{def_hat_epsilon}\ \text{を各項へ同時適用}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\left(1 - \epsilon_\mu\right) + e(0)\left(0 - \epsilon_{M_{\mathrm{col}}}\right)
   &&(\because\ \epsilon^{\circ}\ \text{の定義を各項へ同時適用}) \\
&= S^{\circ} + e(0)\left(0 - \epsilon_{M_{\mathrm{col}}}\right)
   &&(\because\ a_\mu,\ S^{\circ}\ \text{の置き方}) \\
&= S^{\circ} + \left(-\left(e(0)\,\epsilon_{M_{\mathrm{col}}}\right)\right)
   &&(\because\ \mathbb{R}\ \text{で}\ e(0)(0 - p) = -(e(0)p)\ (p \to \epsilon_{M_{\mathrm{col}}})\text{。}\blkref{set_and_algebra_notation}) \\
&= S^{\circ} - e(0)\,\epsilon_{M_{\mathrm{col}}}
   &&(\because\ \blkref{def_real_difference}\ (y \to S^{\circ},\ z \to e(0)\epsilon_{M_{\mathrm{col}}})\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "Step 2（",
        math(String.raw`\hat{g}(\epsilon) \leq \hat{g}(\epsilon^{\circ})`),
        "）。",
        math(String.raw`D := \hat{g}(\epsilon^{\circ}) - \hat{g}(\epsilon)`),
        " とおき、",
        math(String.raw`D \geq 0`),
        " を三つの場合に分けて示す。",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 0`),
        " の場合。",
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
   &&(\because\ \text{準備の}\ S^{\circ} \geq 0)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 1`),
        " かつ ",
        math(String.raw`e(0) \leq 0`),
        " の場合。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
D
&= S^{\circ} - e(0)\,\epsilon_{M_{\mathrm{col}}}
   &&(\because\ \text{Step 1}) \\
&= S^{\circ} - e(0)\cdot 1
   &&(\because\ \epsilon_{M_{\mathrm{col}}} = 1) \\
&= S^{\circ} - e(0)
   &&(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元。}\blkref{set_and_algebra_notation}) \\
&\geq 0 - e(0)
   &&(\because\ \text{準備の}\ S^{\circ} \geq 0\ \text{の両辺から}\ e(0)\ \text{を引く}) \\
&= 0 + (-e(0))
   &&(\because\ \blkref{def_real_difference}\ (y \to 0,\ z \to e(0))) \\
&= -e(0)
   &&(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元。}\blkref{set_and_algebra_notation}) \\
&\geq 0
   &&(\because\ e(0) \leq 0\ \text{の両辺に}\ -1 < 0\ \text{を掛ける。向きが変わる})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 1`),
        " かつ ",
        math(String.raw`e(0) > 0`),
        " の場合。",
        math(String.raw`e(0) \neq 0`),
        " なので、",
        ref("selection_rule_of_V_minus_off_critical_point"),
        " (1) より ",
        math(String.raw`\hat\eta_{(1,\dots,1)} = +1`),
        " である。",
        ref("complex_one_ne_negative_complex_one"),
        " より ",
        math(String.raw`1_{\mathbb{C}} \neq -1_{\mathbb{C}}`),
        " である。",
        math(String.raw`\hat\eta_\epsilon = -1`),
        " と ",
        math(String.raw`\hat\eta_{(1,\dots,1)} = +1 \neq -1`),
        " より ",
        math(String.raw`\epsilon \neq (1,\dots,1)`),
        " なので、",
        math(String.raw`\epsilon_{\mu_0} = 0`),
        " を満たす ",
        math(String.raw`\mu_0 \in \hat{\mathcal{M}}`),
        " があり、",
        math(String.raw`\epsilon_{M_{\mathrm{col}}} = 1`),
        " より ",
        math(String.raw`\mu_0 \neq M_{\mathrm{col}}`),
        "、すなわち ",
        math(String.raw`\mu_0 \in \hat{\mathcal{M}}^{\circ}`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
D
&= S^{\circ} - e(0)\,\epsilon_{M_{\mathrm{col}}}
   &&(\because\ \text{Step 1}) \\
&= S^{\circ} - e(0)\cdot 1
   &&(\because\ \epsilon_{M_{\mathrm{col}}} = 1) \\
&= S^{\circ} - e(0)
   &&(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元。}\blkref{set_and_algebra_notation}) \\
&\geq a_{\mu_0} - e(0)
   &&(\because\ \text{準備の}\ S^{\circ} \geq a_{\mu_0}\ \text{の両辺から}\ e(0)\ \text{を引く}) \\
&= \gamma(\theta_{\mu_0})\left(1 - \epsilon_{\mu_0}\right) - e(0)
   &&(\because\ a_{\mu_0}\ \text{の置き方}) \\
&= \gamma(\theta_{\mu_0})\left(1 - 0\right) - e(0)
   &&(\because\ \epsilon_{\mu_0} = 0) \\
&= \gamma(\theta_{\mu_0})\cdot 1 - e(0)
   &&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 1)\bigr) \\
&= \gamma(\theta_{\mu_0}) - e(0)
   &&(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元。}\blkref{set_and_algebra_notation}) \\
&> |e(0)| - e(0)
   &&\bigl(\because\ \blkref{gamma_theta_integer_momentum_exceeds_abs_zero_mode_energy}\ (\mu \to \mu_0)\ \text{の両辺から}\ e(0)\ \text{を引く}\bigr) \\
&= e(0) - e(0)
   &&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{の}\ q \geq 0\ \text{の場合}\ (q \to e(0))\bigr) \\
&= e(0) + (-e(0))
   &&(\because\ \blkref{def_real_difference}\ (y \to e(0),\ z \to e(0))) \\
&= 0
   &&(\because\ \mathbb{R}\ \text{の加法の逆元。}\blkref{set_and_algebra_notation})
\end{aligned}`,
      ),
      paragraph([
        "どの場合も ",
        math(String.raw`D \geq 0`),
        " なので ",
        math(String.raw`\hat{g}(\epsilon) \leq \hat{g}(\epsilon^{\circ})`),
        " である（両辺に ",
        math(String.raw`\hat{g}(\epsilon)`),
        " を加える）。",
      ]),
      paragraph([
        "Step 3（",
        math(String.raw`\hat\Lambda_\epsilon \leq \hat\Lambda_{\epsilon^{\circ}}`),
        "）。",
        math(String.raw`\hat{g}(\epsilon) < \hat{g}(\epsilon^{\circ})`),
        " なら ",
        ref("real_exp_strictly_increasing"),
        "（",
        math(String.raw`x \to \hat{g}(\epsilon),\ y \to \hat{g}(\epsilon^{\circ})`),
        "）より ",
        math(String.raw`\exp(\hat{g}(\epsilon)) < \exp(\hat{g}(\epsilon^{\circ}))`),
        "、",
        math(String.raw`\hat{g}(\epsilon) = \hat{g}(\epsilon^{\circ})`),
        " なら ",
        math(String.raw`\exp(\hat{g}(\epsilon)) = \exp(\hat{g}(\epsilon^{\circ}))`),
        " なので、",
        math(String.raw`\exp(\hat{g}(\epsilon)) \leq \exp(\hat{g}(\epsilon^{\circ}))`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\Lambda_\epsilon
&= P\exp(\hat{g}(\epsilon))
   &&(\because\ \text{準備の}\ \hat\Lambda_\delta = P\exp(\hat{g}(\delta))\ (\delta \to \epsilon)) \\
&\leq P\exp(\hat{g}(\epsilon^{\circ}))
   &&(\because\ \exp(\hat{g}(\epsilon)) \leq \exp(\hat{g}(\epsilon^{\circ}))\ \text{の両辺に}\ P > 0\ \text{を掛ける}) \\
&= \hat\Lambda_{\epsilon^{\circ}}
   &&(\because\ \text{準備の}\ \hat\Lambda_\delta = P\exp(\hat{g}(\delta))\ (\delta \to \epsilon^{\circ})\ \text{を右辺から左辺へ})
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
    title: { tex: String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}} \text{ を整数運動量の } \gamma(\theta_\mu) \text{ と } |e(0)| \text{ で書く}` },
    labels: ["Lambda_zero_via_integer_momentum_energies"],
    lean: ["Ising2D.Lambda_zero_via_integer_momentum_energies", "Ising2D.tagPoint_zero_eq_thetaInteger"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_Lambda_delta_M"),
        " の ",
        math(String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}}`),
        " の ",
        math(String.raw`\delta = 0`),
        " の値 ",
        math(String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}} \in \mathbb{R}`),
        "、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " と ",
        ref("def_real_absolute_value"),
        " の ",
        math(String.raw`|e(0)|`),
        " について",
      ]),
      displayMath(
        String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) + |e(0)|\Bigr)\right)`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`\theta_\mu`),
        " は ",
        ref("def_theta_integer_momentum"),
        " の整数運動量、",
        math(String.raw`\gamma`),
        " は ",
        ref("def_gamma_theta"),
        " で、零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " の項は ",
        math(String.raw`\gamma(\theta_{M_{\mathrm{col}}}) = |e(0)|`),
        "（",
        ref("gamma_at_zero_mode"),
        "）として入っている。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`0 \in [0,1)`),
        " なので ",
        ref("def_Theta_delta_M"),
        "・",
        ref("def_Lambda_delta_M"),
        " を ",
        math(String.raw`\delta \to 0`),
        " で使える。",
        math(String.raw`P := (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`S^{\circ} := \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) \in \mathbb{R}`),
        "（",
        ref("def_finite_sum_of_real_numbers"),
        "、",
        math(String.raw`m \to M_{\mathrm{col}}-1 \geq 1`),
        "）とおく。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\theta^{(0)}_{M_{\mathrm{col}},\mu} = \theta_\mu`),
        "、",
        math(String.raw`\mu \in \{1,\dots,M_{\mathrm{col}}\}`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\theta^{(0)}_{M_{\mathrm{col}},\mu}
&= \frac{2\pi\left(\mu_{\mathbb R} - 0\right)}{(M_{\mathrm{col}})_{\mathbb R}}
   &&\bigl(\because\ \blkref{def_Theta_delta_M}\ (\delta \to 0)\bigr) \\
&= \frac{2\pi\,\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
   &&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to \mu_{\mathbb R})\bigr) \\
&= \theta_\mu
   &&\bigl(\because\ \blkref{def_theta_integer_momentum}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph(["Step 2（主張の等式）。"]),
      displayMath(
        String.raw`\begin{aligned}
\Lambda^{(0)}_{M_{\mathrm{col}}}
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma\bigl(\theta^{(0)}_{M_{\mathrm{col}},\mu}\bigr)\right)
   &&\bigl(\because\ \blkref{def_Lambda_delta_M}\ (\delta \to 0)\bigr) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\sum_{\mu=1}^{M_{\mathrm{col}}}\gamma(\theta_\mu)\right)
   &&(\because\ \text{Step 1 を各項へ同時に}) \\
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) + \gamma(\theta_{M_{\mathrm{col}}})\Bigr)\right)
   &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{の帰納の段}\ (m \to M_{\mathrm{col}}-1)\bigr) \\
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
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        math(String.raw`\epsilon^{\circ} = (1,\dots,1,0)`),
        " を ",
        ref("max_odd_sector_eigenvalue_of_V_minus"),
        " のものとする。",
        ref("def_Lambda_delta_M"),
        " の ",
        math(String.raw`\Lambda^{(\delta)}_{M_{\mathrm{col}}}`),
        " の ",
        math(String.raw`\delta = 0`),
        " の値 ",
        math(String.raw`\Lambda^{(0)}_{M_{\mathrm{col}}} \in \mathbb{R}`),
        "（",
        ref("Lambda_zero_via_integer_momentum_energies"),
        " で整数運動量の ",
        math(String.raw`\gamma(\theta_\mu)`),
        " と ",
        math(String.raw`|e(0)|`),
        " で書いたもの）、",
        ref("eigenvalues_of_V_minus"),
        " の ",
        math(String.raw`\hat\Lambda_{\epsilon^{\circ}}`),
        "、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " と ",
        ref("def_real_absolute_value"),
        " の ",
        math(String.raw`|e(0)|`),
        " について次が成り立つ。",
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
        ref("max_odd_sector_eigenvalue_of_V_minus"),
        " より、(1) の値が ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " に固有ベクトルを持つ ",
        math(String.raw`V^{(-)}`),
        " の固有値の最大である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`P := (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`S^{\circ} := \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) \in \mathbb{R}`),
        "（",
        ref("def_finite_sum_of_real_numbers"),
        "、",
        math(String.raw`m \to M_{\mathrm{col}}-1 \geq 1`),
        "）とおく。",
        ref("max_odd_sector_eigenvalue_of_V_minus"),
        " の証明の準備と同じく、",
        ref("eigenvalues_of_hat_Vprime"),
        " の ",
        math(String.raw`\hat{g}`),
        " と ",
        ref("eigenvalues_of_V_minus"),
        " の定義より ",
        math(String.raw`\hat\Lambda_{\epsilon^{\circ}} = P\exp(\hat{g}(\epsilon^{\circ}))`),
        " である。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\hat{g}(\epsilon^{\circ}) = \tfrac12S^{\circ} - \tfrac12e(0)`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{g}(\epsilon^{\circ})
&= \sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \tfrac12\right)
   &&(\because\ \blkref{eigenvalues_of_hat_Vprime}\ \text{の}\ \hat{g}\ \text{の定義}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\hat\varepsilon_\mu\left(\epsilon^{\circ}_\mu - \tfrac12\right) + \hat\varepsilon_{M_{\mathrm{col}}}\left(\epsilon^{\circ}_{M_{\mathrm{col}}} - \tfrac12\right)
   &&\bigl(\because\ \blkref{def_finite_sum_of_real_numbers}\ \text{の帰納の段}\ (m \to M_{\mathrm{col}}-1)\bigr) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\left(\epsilon^{\circ}_\mu - \tfrac12\right) + e(0)\left(\epsilon^{\circ}_{M_{\mathrm{col}}} - \tfrac12\right)
   &&(\because\ \blkref{def_hat_epsilon}\ \text{を各項へ同時に}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\left(1 - \tfrac12\right) + e(0)\left(0 - \tfrac12\right)
   &&(\because\ \epsilon^{\circ}\ \text{の定義を各項へ同時に}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu)\cdot\tfrac12 + e(0)\left(0 - \tfrac12\right)
   &&(\because\ \blkref{real_one_minus_half_is_half}\ \text{を各項へ同時に}) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}-1}\tfrac12\,\gamma(\theta_\mu) + e(0)\left(0 - \tfrac12\right)
   &&(\because\ \mathbb{R}\ \text{の乗法の交換律を各項へ同時に。}\blkref{set_and_algebra_notation}) \\
&= \tfrac12\sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) + e(0)\left(0 - \tfrac12\right)
   &&\bigl(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ (m \to M_{\mathrm{col}}-1,\ c \to \tfrac12)\bigr) \\
&= \tfrac12S^{\circ} + e(0)\left(0 - \tfrac12\right)
   &&(\because\ S^{\circ}\ \text{の置き方}) \\
&= \tfrac12S^{\circ} + e(0)\left(0 + \left(-\tfrac12\right)\right)
   &&(\because\ \blkref{def_real_difference}\ (y \to 0,\ z \to \tfrac12)) \\
&= \tfrac12S^{\circ} + e(0)\left(-\tfrac12\right)
   &&(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元。}\blkref{set_and_algebra_notation}) \\
&= \tfrac12S^{\circ} + \left(-\left(e(0)\cdot\tfrac12\right)\right)
   &&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to e(0),\ t \to \tfrac12)\bigr) \\
&= \tfrac12S^{\circ} + \left(-\left(\tfrac12e(0)\right)\right)
   &&(\because\ \mathbb{R}\ \text{の乗法の交換律。}\blkref{set_and_algebra_notation}) \\
&= \tfrac12S^{\circ} - \tfrac12e(0)
   &&(\because\ \blkref{def_real_difference}\ (y \to \tfrac12S^{\circ},\ z \to \tfrac12e(0))\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph(["(1)。"]),
      displayMath(
        String.raw`\begin{aligned}
\hat\Lambda_{\epsilon^{\circ}}
&= P\exp(\hat{g}(\epsilon^{\circ}))
   &&(\because\ \text{準備}) \\
&= P\exp\!\left(\tfrac12S^{\circ} - \tfrac12e(0)\right)
   &&(\because\ \text{Step 1}) \\
&= P\exp\!\left(\tfrac12\left(S^{\circ} + |e(0)|\right) + \left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)\right)
   &&(\because\ \mathbb{R}\ \text{の分配律・加法の結合律・交換律と}\ \tfrac12|e(0)| + \bigl(-\tfrac12|e(0)|\bigr) = 0\text{。}\blkref{set_and_algebra_notation}) \\
&= P\left(\exp\!\left(\tfrac12\left(S^{\circ} + |e(0)|\right)\right)\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)\right)
   &&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R})\ \text{を右辺から左辺へ}\bigr) \\
&= \left(P\exp\!\left(\tfrac12\left(S^{\circ} + |e(0)|\right)\right)\right)\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ \mathbb{R}\ \text{の乗法の結合律。}\blkref{set_and_algebra_notation}) \\
&= \left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\tfrac12\left(S^{\circ} + |e(0)|\right)\right)\right)\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ P\ \text{の置き方}) \\
&= \left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(\frac12\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}-1}\gamma(\theta_\mu) + |e(0)|\Bigr)\right)\right)\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ S^{\circ}\ \text{の置き方}) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\tfrac12\bigl(e(0) + |e(0)|\bigr)\right)
   &&(\because\ \blkref{Lambda_zero_via_integer_momentum_energies}\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "(2)。",
        math(String.raw`e(0) \leq 0`),
        " のとき、まず ",
        math(String.raw`e(0) + |e(0)| = 0`),
        " を示す。",
        math(String.raw`e(0) < 0`),
        " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
e(0) + |e(0)|
&= e(0) + \bigl(-e(0)\bigr)
   &&\bigl(\because\ \blkref{def_real_absolute_value}\ (q < 0)\ (q \to e(0))\bigr) \\
&= 0
   &&(\because\ \mathbb{R}\ \text{の加法の逆元。}\blkref{set_and_algebra_notation})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`e(0) = 0`),
        " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
e(0) + |e(0)|
&= e(0) + e(0)
   &&\bigl(\because\ \blkref{def_real_absolute_value}\ (q \geq 0)\ (q \to e(0))\bigr) \\
&= 0 + 0
   &&(\because\ e(0) = 0) \\
&= 0
   &&(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元。}\blkref{set_and_algebra_notation})
\end{aligned}`,
      ),
      paragraph(["である。よって"]),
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
   &&(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元。}\blkref{set_and_algebra_notation})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`e(0) \geq 0`),
        " のとき。",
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
   &&(\because\ \mathbb{R}\ \text{の乗法の結合律。}\blkref{set_and_algebra_notation}) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\!\left(-\left(\left(2\cdot\tfrac12\right)e(0)\right)\right)
   &&(\because\ \mathbb{R}\ \text{の乗法の交換律。}\blkref{set_and_algebra_notation}) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\bigl(-\left(1\cdot e(0)\right)\bigr)
   &&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ (b \to 1)\bigr) \\
&= \Lambda^{(0)}_{M_{\mathrm{col}}}\exp\bigl(-e(0)\bigr)
   &&(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元。}\blkref{set_and_algebra_notation})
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
