import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * The chapter "Projection onto the eigenspace of ε for the eigenvalue +1, and the Jordan–Wigner representation" of the part
 * "Partition function". It arranges the items that the chapter plan (`tools/chapter-plan.ts`) assigns to this chapter in dependency
 * order within the chapter. The last block of the chapter is the block that claims the goal formula of this chapter.
 */

export default defineBlocks([
  {
    id: "heading_chapter_projection_and_jordan_wigner",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`\varepsilon \text{: projection onto the eigenspace for the eigenvalue } +1 \text{, and the Jordan–Wigner representation}` },
    labels: [],
  },
  {
    id: "transfer_matrix_000c_definition_jordan_wigner_Z_matrices",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 4 },
    title: { tex: String.raw`\text{Jordan–Wigner family of matrices }Z_m` },
    labels: ["def_jordan_wigner_Z_matrices"],
    lean: ["Ising2D.Z", "Ising2D.Z_eq_finiteMatrixProduct"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ". We use the site-wise family of Pauli matrices defined in ",
        ref("def_site_pauli_matrices"),
        ". For each ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", we define the Jordan--Wigner matrix ",
        math(String.raw`Z_m`),
        " by",
      ]),
      displayMath(
        String.raw`Z_m:=\sigma_1^x\cdots\sigma_{m-1}^x\sigma_m^z\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "The right-hand side denotes the finite product of ",
        ref("def_finite_product_of_matrices"),
        " (",
        math(String.raw`n\to 2^{M_{\mathrm{col}}},\ r\to m,\ A_j\to F_j^{(z)}`),
        ") obtained by fixing ",
        math(String.raw`m`),
        " and setting ",
        math(String.raw`F_j^{(z)}:=\sigma_j^x\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})\ (j\in\{1,\dots,m-1\})`),
        " and ",
        math(String.raw`F_m^{(z)}:=\sigma_m^z\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", namely",
      ]),
      displayMath(String.raw`Z_m=\prod_{j=1}^{m}F_j^{(z)}`),
      paragraph([
        "That is, the factors are arranged in ascending order of the site number and multiplied from left to right. For ",
        math(String.raw`m=1`),
        ", this product is ",
        math(String.raw`\prod_{j=1}^{1}F_j^{(z)}=F_1^{(z)}`),
        " (the case ",
        math(String.raw`r=1`),
        " of ",
        ref("def_finite_product_of_matrices"),
        "), and since ",
        math(String.raw`F_1^{(z)}=\sigma_1^z`),
        " (the definition of ",
        math(String.raw`F_m^{(z)}`),
        " with ",
        math(String.raw`m=1`),
        "), we have ",
        math(String.raw`Z_1=\sigma_1^z`),
        ". At the periodic end, we also set ",
        math(String.raw`Z_{M_{\mathrm{col}}+1}:=Z_1`),
        ". In holonomic quantum fields, ",
        math(String.raw`Z_m`),
        " is written as ",
        math(String.raw`p_m`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧来の複合定義から、Jordan--Wigner 行列族 Z_m と周期端の規約だけを一つの定義として分離した。旧ラベルからの後続参照は、残した複合定義が本定義を明示参照することで意味を保つ。",
      ],
    },
  },
  {
    id: "transfer_matrix_000d_definition_jordan_wigner_Y_matrices",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 5 },
    title: { tex: String.raw`\text{Jordan–Wigner family of matrices }Y_m` },
    labels: ["def_jordan_wigner_Y_matrices"],
    lean: ["Ising2D.Y", "Ising2D.Y_eq_finiteMatrixProduct"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ". We use the site-wise family of Pauli matrices defined in ",
        ref("def_site_pauli_matrices"),
        ". For each ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", we define the Jordan--Wigner matrix ",
        math(String.raw`Y_m`),
        " by",
      ]),
      displayMath(
        String.raw`Y_m:=\sigma_1^x\cdots\sigma_{m-1}^x\sigma_m^y\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "The right-hand side denotes the finite product of ",
        ref("def_finite_product_of_matrices"),
        " (",
        math(String.raw`n\to 2^{M_{\mathrm{col}}},\ r\to m,\ A_j\to F_j^{(y)}`),
        ") obtained by fixing ",
        math(String.raw`m`),
        " and setting ",
        math(String.raw`F_j^{(y)}:=\sigma_j^x\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})\ (j\in\{1,\dots,m-1\})`),
        " and ",
        math(String.raw`F_m^{(y)}:=\sigma_m^y\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", namely",
      ]),
      displayMath(String.raw`Y_m=\prod_{j=1}^{m}F_j^{(y)}`),
      paragraph([
        "That is, the factors are arranged in ascending order of the site number and multiplied from left to right. For ",
        math(String.raw`m=1`),
        ", this product is ",
        math(String.raw`\prod_{j=1}^{1}F_j^{(y)}=F_1^{(y)}`),
        " (the case ",
        math(String.raw`r=1`),
        " of ",
        ref("def_finite_product_of_matrices"),
        "), and since ",
        math(String.raw`F_1^{(y)}=\sigma_1^y`),
        " (the definition of ",
        math(String.raw`F_m^{(y)}`),
        " with ",
        math(String.raw`m=1`),
        "), we have ",
        math(String.raw`Y_1=\sigma_1^y`),
        ". At the periodic end, we also set ",
        math(String.raw`Y_{M_{\mathrm{col}}+1}:=Y_1`),
        ". In holonomic quantum fields, ",
        math(String.raw`Y_m`),
        " is written as ",
        math(String.raw`q_m`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧来の複合定義から、Jordan--Wigner 行列族 Y_m と周期端の規約だけを一つの定義として分離した。旧ラベルからの後続参照は、残した複合定義が本定義を明示参照することで意味を保つ。",
      ],
    },
  },
  {
    id: "transfer_matrix_000e_definition_global_spin_flip_matrix",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 6 },
    title: { text: "Global spin-flip matrix" },
    labels: ["def_global_spin_flip_matrix"],
    lean: ["Ising2D.epsilon", "Ising2D.epsilon_eq_finiteMatrixProduct"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ". Using the site-wise family of Pauli matrices defined in ",
        ref("def_site_pauli_matrices"),
        ", we define the global spin-flip matrix by",
      ]),
      displayMath(
        String.raw`\varepsilon:=\sigma_1^x\sigma_2^x\cdots\sigma_{M_{\mathrm{col}}}^x\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "The right-hand side denotes the finite product of ",
        ref("def_finite_product_of_matrices"),
        " (",
        math(String.raw`n\to 2^{M_{\mathrm{col}}},\ r\to M_{\mathrm{col}},\ A_j\to\sigma_j^x`),
        "), namely",
      ]),
      displayMath(String.raw`\varepsilon=\prod_{j=1}^{M_{\mathrm{col}}}\sigma_j^x`),
      paragraph([
        "That is, the factors are arranged in ascending order of the site number and multiplied from left to right.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧来の複合定義から、全スピン反転行列の定義だけを分離した。Jordan--Wigner 行列による表示は <global_spin_flip_jordan_wigner_representation> へ分離し、そこから本定義を明示参照している。旧ラベルからの後続参照は、残した複合定義が新しい表示主張を明示参照することで意味を保つ。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 並べて書いた積 σ_1^x⋯σ_{M_col}^x の括弧の付け方が定まっていなかったので、def_jordan_wigner_Z_matrices・def_jordan_wigner_Y_matrices と同じく、def_finite_product_of_matrices の有限積 Π_{j=1}^{M_col}σ_j^x を表すと書いた。",
      ],
    },
  },
  {
    id: "projection_claim_site_pauli_prefix_product_kronecker_form",
    kind: "claim",
    title: { text: "Kronecker product form of the product of site Pauli matrices arranged from the first site" },
    labels: ["site_pauli_prefix_product_kronecker_form"],
    lean: ["Ising2D.site_pauli_prefix_product_kronecker_form"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`r \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", ",
        math(String.raw`a_1,\dots,a_r \in \{x,y,z\}`),
        ", and use ",
        math(String.raw`\sigma_k^a \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_site_pauli_matrices"),
        ", ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z`),
        " of ",
        ref("def_pauli_matrices"),
        ", ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        "), the Kronecker product ",
        math(String.raw`\boxtimes`),
        " of ",
        ref("def_kronecker"),
        ", and the finite product of ",
        ref("def_finite_product_of_matrices"),
        " (",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A_j \to \sigma_j^{a_j}`),
        "). The product ",
        math(String.raw`\sigma_1^{a_1}\sigma_2^{a_2}\cdots\sigma_r^{a_r}`),
        " written with the factors arranged in ascending order of the site number denotes this finite product ",
        math(String.raw`\prod_{j=1}^{r}\sigma_j^{a_j}`),
        " (multiplied from left to right). Then",
      ]),
      displayMath(
        String.raw`\prod_{j=1}^{r}\sigma_j^{a_j}
= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_r}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}`,
      ),
      paragraph([
        "holds (when ",
        math(String.raw`r = M_{\mathrm{col}}`),
        ", there is no factor ",
        math(String.raw`I`),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`s \in \{1,\dots,r\}`),
        ", we show ",
        math(String.raw`\prod_{j=1}^{s}\sigma_j^{a_j} = \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_s}\boxtimes I\boxtimes\cdots\boxtimes I`),
        " (with ",
        math(String.raw`M_{\mathrm{col}}-s`),
        " copies of ",
        math(String.raw`I`),
        ") by induction on ",
        math(String.raw`s`),
        ". The case ",
        math(String.raw`s = r`),
        " is the claim. For ",
        math(String.raw`s = 1`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{1}\sigma_j^{a_j}
&= \sigma_1^{a_1}
&&(\because\ \blkref{def_finite_product_of_matrices}\ \text{, the first formula}\ (A_j \to \sigma_j^{a_j}))\\
&= \sigma^{a_1}\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{def_site_pauli_matrices}\ \text{with}\ k = 1)
\end{aligned}`),
      paragraph([
        "If it holds for ",
        math(String.raw`s < r`),
        ", then",
      ]),
      displayMath(String.raw`\begin{aligned}
\prod_{j=1}^{s+1}\sigma_j^{a_j}
&= \Bigl(\prod_{j=1}^{s}\sigma_j^{a_j}\Bigr)\,\sigma_{s+1}^{a_{s+1}}
&&(\because\ \blkref{def_finite_product_of_matrices}\ \text{, the second formula}\ (r \to s,\ A_j \to \sigma_j^{a_j}))\\
&= \Bigl(\sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_s}\boxtimes\overbrace{I}^{(s+1)\text{th}}\boxtimes I\boxtimes\cdots\boxtimes I\Bigr)
   \Bigl(I\boxtimes\cdots\boxtimes I\boxtimes\overbrace{\sigma^{a_{s+1}}}^{(s+1)\text{th}}\boxtimes I\boxtimes\cdots\boxtimes I\Bigr)
&&(\because\ \text{the induction hypothesis and}\ \blkref{def_site_pauli_matrices}\ \text{with}\ k = s+1)\\
&= (\sigma^{a_1}I)\boxtimes\cdots\boxtimes(\sigma^{a_s}I)\boxtimes(I\sigma^{a_{s+1}})\boxtimes(II)\boxtimes\cdots\boxtimes(II)
&&(\because\ \blkref{kronecker_product_rule}\ (1))\\
&= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_s}\boxtimes(I\sigma^{a_{s+1}})\boxtimes(II)\boxtimes\cdots\boxtimes(II)
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{applied simultaneously to the factors}\ 1\ \text{through}\ s\ \text{})\\
&= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_s}\boxtimes\sigma^{a_{s+1}}\boxtimes(II)\boxtimes\cdots\boxtimes(II)
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (A \to \sigma^{a_{s+1}}))\\
&= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_{s+1}}\boxtimes I\boxtimes\cdots\boxtimes I
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (A \to I)\ \text{applied simultaneously to the factors from}\ s+2\ \text{onward})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と転送行列の可換性の証明が ε・Z_m・Y_m のクロネッカー積表示を根拠なしで使っていたので、V1_in_Z_Y_epsilon の証明 Step 1 の帰納法を主張として切り出した。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 左辺を、P_1 := σ_1^{a_1}・P_{s+1} := P_sσ_{s+1}^{a_{s+1}} で定めた積 σ_1^{a_1}⋯σ_r^{a_r} から、def_finite_product_of_matrices の有限積 Π_{j=1}^{r}σ_j^{a_j} に述べ直した（二つは同じ漸化式で定まる同じ行列）。帰納法の段の P_1・P_{s+1} の定義の行は def_finite_product_of_matrices の第 1 式・第 2 式の行になった。並べて書いた積 σ_1^{a_1}⋯σ_r^{a_r} がこの有限積を表すことを主張の文に書いた（この主張を並べて書いた形から当てる箇所のため）。右辺と証明の残りの行は不変。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 主張の文で σ^x, σ^y, σ^z を引く出典を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替え、I := I_{Mat(2,C)} は def_identity_matrix（n = 2）から引く形にした（Pauli 行列の定義を主張から分けたため）。式は不変。",
      ],
    },
  },
  {
    id: "projection_claim_global_spin_flip_kronecker_form",
    kind: "claim",
    title: { text: "Kronecker product form of the global spin-flip matrix" },
    labels: ["global_spin_flip_kronecker_form"],
    lean: ["Ising2D.global_spin_flip_kronecker_form"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ", and use ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        ", ",
        math(String.raw`\sigma^x`),
        " of ",
        ref("def_pauli_matrices"),
        ", and the Kronecker product of ",
        ref("def_kronecker"),
        ". Then",
      ]),
      displayMath(String.raw`\varepsilon = \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}}`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\varepsilon
&= \prod_{j=1}^{M_{\mathrm{col}}}\sigma_j^x
&&(\because\ \blkref{def_global_spin_flip_matrix})\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to M_{\mathrm{col}},\ a_1 = \cdots = a_{M_{\mathrm{col}}} = x))
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と転送行列の可換性の証明の準備として足した。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: def_global_spin_flip_matrix が ε を有限積 Π_{j=1}^{M_col}σ_j^x と定めたので、第 1 行をその有限積にし、「括弧は左から掛ける形に付け替える」と mat_mult_associative の根拠を外した。site_pauli_prefix_product_kronecker_form の左辺がこの有限積そのものなので、第 2 行はそのまま当たる。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 主張の文で σ^x を引く出典を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替えた（Pauli 行列の定義を主張から分けたため）。式は不変。",
      ],
    },
  },
  {
    id: "projection_claim_epsilon_commutes_with_site_sigma_x",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ and } \sigma_k^x \text{ commute}` },
    labels: ["epsilon_commutes_with_site_sigma_x"],
    lean: ["Ising2D.epsilon_commute_sigmaX"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". For ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`\sigma_k^x`),
        " of ",
        ref("def_site_pauli_matrices"),
        ",",
      ]),
      displayMath(String.raw`\varepsilon\,\sigma_k^{x} = \sigma_k^{x}\,\varepsilon`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". By ",
        ref("global_spin_flip_kronecker_form"),
        ", the ",
        math(String.raw`i`),
        "-th factor of ",
        math(String.raw`\varepsilon`),
        " is ",
        math(String.raw`x_i := \sigma^x`),
        "; by ",
        ref("def_site_pauli_matrices"),
        ", the ",
        math(String.raw`i`),
        "-th factor of ",
        math(String.raw`\sigma_k^{x}`),
        " is ",
        math(String.raw`y_k := \sigma^{x}`),
        " and ",
        math(String.raw`y_i := I`),
        " (",
        math(String.raw`i \neq k`),
        "). For ",
        math(String.raw`i \neq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
y_ix_i
&= I\sigma^x
&&(\because\ x_i, y_i\ \text{: definitions})\\
&= \sigma^x
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \sigma^xI
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= x_iy_i
&&(\because\ x_i, y_i\ \text{: definitions})
\end{aligned}`),
      paragraph([
        "and ",
        math(String.raw`y_kx_k = \sigma^x\sigma^x = x_ky_k`),
        ". Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon\,\sigma_k^x
&= (\sigma^x\boxtimes\cdots\boxtimes\sigma^x)(I\boxtimes\cdots\boxtimes\overbrace{\sigma^{x}}^{k\text{th}}\boxtimes\cdots\boxtimes I)
&&(\because\ \blkref{global_spin_flip_kronecker_form}\ \text{and}\ \blkref{def_site_pauli_matrices})\\
&= (I\boxtimes\cdots\boxtimes\overbrace{\sigma^{x}}^{k\text{th}}\boxtimes\cdots\boxtimes I)(\sigma^x\boxtimes\cdots\boxtimes\sigma^x)
&&(\because\ \blkref{tensor_commutation_from_all_sites}\ (X \to \varepsilon,\ Y \to \sigma_k^x))\\
&= \sigma_k^x\,\varepsilon
&&(\because\ \blkref{def_site_pauli_matrices}\ \text{and}\ \blkref{global_spin_flip_kronecker_form})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と転送行列の可換性の証明 Step 1 の三つの関係を、1 ブロック 1 主張で切り出した。",
      ],
    },
  },
  {
    id: "projection_claim_epsilon_anticommutes_with_site_sigma_z",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ and } \sigma_k^z \text{ anticommute}` },
    labels: ["epsilon_anticommutes_with_site_sigma_z"],
    lean: ["Ising2D.epsilon_anticomm_sigmaZ"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`k \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". For ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`\sigma_k^z`),
        " of ",
        ref("def_site_pauli_matrices"),
        ",",
      ]),
      displayMath(String.raw`\varepsilon\,\sigma_k^{z} = -\bigl(\sigma_k^{z}\,\varepsilon\bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". By ",
        ref("global_spin_flip_kronecker_form"),
        ", the ",
        math(String.raw`i`),
        "-th factor of ",
        math(String.raw`\varepsilon`),
        " is ",
        math(String.raw`x_i := \sigma^x`),
        "; by ",
        ref("def_site_pauli_matrices"),
        ", the ",
        math(String.raw`i`),
        "-th factor of ",
        math(String.raw`\sigma_k^{z}`),
        " is ",
        math(String.raw`y_k := \sigma^{z}`),
        " and ",
        math(String.raw`y_i := I`),
        " (",
        math(String.raw`i \neq k`),
        "). For ",
        math(String.raw`i \neq k`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
y_ix_i
&= I\sigma^x
&&(\because\ x_i, y_i\ \text{: definitions})\\
&= \sigma^x
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \sigma^xI
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= x_iy_i
&&(\because\ x_i, y_i\ \text{: definitions})
\end{aligned}`),
      paragraph([
        "and ",
        math(String.raw`y_kx_k = \sigma^{z}\sigma^x = -(\sigma^x\sigma^{z}) = -(x_ky_k)`),
        " (",
        ref("pauli_matrix_products"),
        "). Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon\,\sigma_k^{z} + \sigma_k^{z}\,\varepsilon
&= (\sigma^x\boxtimes\cdots\boxtimes\sigma^x)(I\boxtimes\cdots\boxtimes\overbrace{\sigma^{z}}^{k\text{th}}\boxtimes\cdots\boxtimes I) + (I\boxtimes\cdots\boxtimes\overbrace{\sigma^{z}}^{k\text{th}}\boxtimes\cdots\boxtimes I)(\sigma^x\boxtimes\cdots\boxtimes\sigma^x)
&&(\because\ \blkref{global_spin_flip_kronecker_form}\ \text{and}\ \blkref{def_site_pauli_matrices})\\
&= O
&&(\because\ \blkref{tensor_anticommutation_from_single_site}\ (X \to \varepsilon,\ Y \to \sigma_k^{z},\ j \to k))
\end{aligned}`),
      paragraph([
        "and we obtain the claim by applying ",
        ref("matrix_equals_negation_if_sum_is_zero"),
        " with ",
        math(String.raw`X \to \varepsilon\,\sigma_k^{z}`),
        ", ",
        math(String.raw`Y \to \sigma_k^{z}\,\varepsilon`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と転送行列の可換性の証明 Step 1 の三つの関係を、1 ブロック 1 主張で切り出した。",
      ],
    },
  },
  {
    id: "projection_claim_epsilon_anticommutes_with_jordan_wigner_Z",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ and } Z_m \text{ anticommute}` },
    labels: ["epsilon_anticommutes_with_jordan_wigner_Z"],
    lean: ["Ising2D.epsilon_anticomm_Z"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". For ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`Z_m`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        ",",
      ]),
      displayMath(String.raw`\varepsilon\,Z_m = -\bigl(Z_m\,\varepsilon\bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". For ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ", set",
      ]),
      displayMath(String.raw`a_j := \begin{cases}x & (j<m)\\ z & (j=m)\end{cases}`),
      paragraph([
        "(",
        math(String.raw`a_j \in \{x,y,z\}`),
        "). For the factors ",
        math(String.raw`F_j^{(z)}`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        " (the symbols set in that definition with its ",
        math(String.raw`m`),
        " taken to be the ",
        math(String.raw`m`),
        " of the claim), we have, when ",
        math(String.raw`j<m`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
F_j^{(z)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{:}\ F_j^{(z)}\ (j<m))\\
&= \sigma_j^{a_j}
&&(\because\ a_j\ \text{: definition}\ (j<m)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["and, when ", math(String.raw`j=m`), ","]),
      displayMath(String.raw`\begin{aligned}
F_m^{(z)}
&= \sigma_m^{z}
&&(\because\ \blkref{def_jordan_wigner_Z_matrices}\ \text{:}\ F_m^{(z)})\\
&= \sigma_m^{a_m}
&&(\because\ a_m\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "We call these equalities (k). First (when ",
        math(String.raw`m=1`),
        ", there is no factor ",
        math(String.raw`\sigma^x`),
        ", and when ",
        math(String.raw`m=M_{\mathrm{col}}`),
        ", there is no factor ",
        math(String.raw`I`),
        "), we have",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_m
&= \prod_{j=1}^{m}F_j^{(z)}
&&(\because\ \blkref{def_jordan_wigner_Z_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j}
&&(\because\ \text{(k) applied to the}\ m\ \text{factors})\\
&= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_m}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{z}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j\ \text{: definition, applied at}\ m\ \text{places})
\end{aligned}`),
      paragraph([
        "By ",
        ref("global_spin_flip_kronecker_form"),
        ", the ",
        math(String.raw`i`),
        "-th factor of ",
        math(String.raw`\varepsilon`),
        " is ",
        math(String.raw`u_i := \sigma^x`),
        ", and by the above form, the ",
        math(String.raw`i`),
        "-th factor ",
        math(String.raw`v_i`),
        " of ",
        math(String.raw`Z_m`),
        " is ",
        math(String.raw`\sigma^x`),
        " for ",
        math(String.raw`i < m`),
        ", ",
        math(String.raw`\sigma^{z}`),
        " for ",
        math(String.raw`i = m`),
        ", and ",
        math(String.raw`I`),
        " for ",
        math(String.raw`i > m`),
        ". For ",
        math(String.raw`i < m`),
        ", ",
        math(String.raw`v_iu_i = \sigma^x\sigma^x = u_iv_i`),
        ", and for ",
        math(String.raw`i > m`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
v_iu_i
&= I\sigma^x
&&(\because\ u_i, v_i\ \text{: definitions})\\
&= \sigma^x
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \sigma^xI
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= u_iv_i
&&(\because\ u_i, v_i\ \text{: definitions})
\end{aligned}`),
      paragraph([
        "and ",
        math(String.raw`v_mu_m = \sigma^{z}\sigma^x = -(\sigma^x\sigma^{z}) = -(u_mv_m)`),
        " (",
        ref("pauli_matrix_products"),
        "). Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon\,Z_m + Z_m\,\varepsilon
&= (\sigma^x\boxtimes\cdots\boxtimes\sigma^x)\bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{z}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\bigr) + \bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{z}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\bigr)(\sigma^x\boxtimes\cdots\boxtimes\sigma^x)
&&(\because\ \blkref{global_spin_flip_kronecker_form}\ \text{and the above form of}\ Z_m\ \text{})\\
&= O
&&(\because\ \blkref{tensor_anticommutation_from_single_site}\ (M \to M_{\mathrm{col}},\ x_i \to u_i,\ y_i \to v_i,\ X \to \varepsilon,\ Y \to Z_m,\ j \to m))
\end{aligned}`),
      paragraph([
        "and we obtain the claim by applying ",
        ref("matrix_equals_negation_if_sum_is_zero"),
        " with ",
        math(String.raw`X \to \varepsilon\,Z_m`),
        ", ",
        math(String.raw`Y \to Z_m\,\varepsilon`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と転送行列の可換性の証明 Step 4 の εZ_m = -Z_mε を、1 ブロック 1 主張で切り出した（V1_restriction_to_eigenspaces の証明 Step 1 と同じ内容）。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: Z_m をクロネッカー積へ直す鎖を、Z_Y_linearly_independent の Step 3 と同じ「def_jordan_wigner_Z_matrices の有限積 Π F_j^{(z)} → 因子を σ_j^{a_j} に → site_pauli_prefix_product_kronecker_form → a_j の定義」の形にし、「括弧は左から掛ける形に付け替える」と mat_mult_associative の根拠を外した。新しく置いた a_j の文字 x・y と混ざらないよう、第 i 因子の名前 x_i・y_i を u_i・v_i に替え、tensor_anticommutation_from_single_site の根拠に x_i → u_i・y_i → v_i・M → M_col の当てはめを書いた。",
      ],
    },
  },
  {
    id: "projection_claim_epsilon_anticommutes_with_jordan_wigner_Y",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ and } Y_m \text{ anticommute}` },
    labels: ["epsilon_anticommutes_with_jordan_wigner_Y"],
    lean: ["Ising2D.epsilon_anticomm_Y"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". For ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`Y_m`),
        " of ",
        ref("def_jordan_wigner_Y_matrices"),
        ",",
      ]),
      displayMath(String.raw`\varepsilon\,Y_m = -\bigl(Y_m\,\varepsilon\bigr)`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        ". For ",
        math(String.raw`j \in \{1,\dots,m\}`),
        ", set",
      ]),
      displayMath(String.raw`a_j := \begin{cases}x & (j<m)\\ y & (j=m)\end{cases}`),
      paragraph([
        "(",
        math(String.raw`a_j \in \{x,y,z\}`),
        "). For the factors ",
        math(String.raw`F_j^{(y)}`),
        " of ",
        ref("def_jordan_wigner_Y_matrices"),
        " (the symbols set in that definition with its ",
        math(String.raw`m`),
        " taken to be the ",
        math(String.raw`m`),
        " of the claim), we have, when ",
        math(String.raw`j<m`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
F_j^{(y)}
&= \sigma_j^x
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{:}\ F_j^{(y)}\ (j<m))\\
&= \sigma_j^{a_j}
&&(\because\ a_j\ \text{: definition}\ (j<m)\ \text{, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph(["and, when ", math(String.raw`j=m`), ","]),
      displayMath(String.raw`\begin{aligned}
F_m^{(y)}
&= \sigma_m^{y}
&&(\because\ \blkref{def_jordan_wigner_Y_matrices}\ \text{:}\ F_m^{(y)})\\
&= \sigma_m^{a_m}
&&(\because\ a_m\ \text{: definition, from the right-hand side to the left-hand side})
\end{aligned}`),
      paragraph([
        "We call these equalities (k). First (when ",
        math(String.raw`m=1`),
        ", there is no factor ",
        math(String.raw`\sigma^x`),
        ", and when ",
        math(String.raw`m=M_{\mathrm{col}}`),
        ", there is no factor ",
        math(String.raw`I`),
        "), we have",
      ]),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \prod_{j=1}^{m}F_j^{(y)}
&&(\because\ \blkref{def_jordan_wigner_Y_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j}
&&(\because\ \text{(k) applied to the}\ m\ \text{factors})\\
&= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_m}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{y}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j\ \text{: definition, applied at}\ m\ \text{places})
\end{aligned}`),
      paragraph([
        "By ",
        ref("global_spin_flip_kronecker_form"),
        ", the ",
        math(String.raw`i`),
        "-th factor of ",
        math(String.raw`\varepsilon`),
        " is ",
        math(String.raw`u_i := \sigma^x`),
        ", and by the above form, the ",
        math(String.raw`i`),
        "-th factor ",
        math(String.raw`v_i`),
        " of ",
        math(String.raw`Y_m`),
        " is ",
        math(String.raw`\sigma^x`),
        " for ",
        math(String.raw`i < m`),
        ", ",
        math(String.raw`\sigma^{y}`),
        " for ",
        math(String.raw`i = m`),
        ", and ",
        math(String.raw`I`),
        " for ",
        math(String.raw`i > m`),
        ". For ",
        math(String.raw`i < m`),
        ", ",
        math(String.raw`v_iu_i = \sigma^x\sigma^x = u_iv_i`),
        ", and for ",
        math(String.raw`i > m`),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
v_iu_i
&= I\sigma^x
&&(\because\ u_i, v_i\ \text{: definitions})\\
&= \sigma^x
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \sigma^xI
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= u_iv_i
&&(\because\ u_i, v_i\ \text{: definitions})
\end{aligned}`),
      paragraph([
        "and ",
        math(String.raw`v_mu_m = \sigma^{y}\sigma^x = -(\sigma^x\sigma^{y}) = -(u_mv_m)`),
        " (",
        ref("pauli_matrix_products"),
        "). Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon\,Y_m + Y_m\,\varepsilon
&= (\sigma^x\boxtimes\cdots\boxtimes\sigma^x)\bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{y}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\bigr) + \bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{y}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\bigr)(\sigma^x\boxtimes\cdots\boxtimes\sigma^x)
&&(\because\ \blkref{global_spin_flip_kronecker_form}\ \text{and the above form of}\ Y_m\ \text{})\\
&= O
&&(\because\ \blkref{tensor_anticommutation_from_single_site}\ (M \to M_{\mathrm{col}},\ x_i \to u_i,\ y_i \to v_i,\ X \to \varepsilon,\ Y \to Y_m,\ j \to m))
\end{aligned}`),
      paragraph([
        "and we obtain the claim by applying ",
        ref("matrix_equals_negation_if_sum_is_zero"),
        " with ",
        math(String.raw`X \to \varepsilon\,Y_m`),
        ", ",
        math(String.raw`Y \to Y_m\,\varepsilon`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 原文（Typst）に対応ブロックは無い。ε と転送行列の可換性の証明 Step 4 の εY_m = -Y_mε を、1 ブロック 1 主張で切り出した（V1_restriction_to_eigenspaces の証明 Step 1 と同じ内容）。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: Y_m をクロネッカー積へ直す鎖を、Z_Y_linearly_independent の Step 3 と同じ「def_jordan_wigner_Y_matrices の有限積 Π F_j^{(y)} → 因子を σ_j^{a_j} に → site_pauli_prefix_product_kronecker_form → a_j の定義」の形にし、「括弧は左から掛ける形に付け替える」と mat_mult_associative の根拠を外した。新しく置いた a_j の文字 x・y と混ざらないよう、第 i 因子の名前 x_i・y_i を u_i・v_i に替え、tensor_anticommutation_from_single_site の根拠に x_i → u_i・y_i → v_i・M → M_col の当てはめを書いた。",
      ],
    },
  },
  {
    id: "transfer_matrix_000f_claim_global_spin_flip_jordan_wigner_representation",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 7 },
    title: { text: "Jordan–Wigner representation of the global spin-flip matrix" },
    labels: ["global_spin_flip_jordan_wigner_representation"],
    lean: ["Ising2D.epsilon_eq_i_pow_smul_zyPrefixProduct", "Ising2D.zyPrefixProduct_eq_neg_i_pow_smul_xString"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`Z_1,\dots,Z_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        ", ",
        math(String.raw`Y_1,\dots,Y_{M_{\mathrm{col}}}`),
        " of ",
        ref("def_jordan_wigner_Y_matrices"),
        ", and the global spin-flip matrix ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        ",",
      ]),
      displayMath(
        String.raw`\varepsilon=i^{M_{\mathrm{col}}}(Z_1Y_1)(Z_2Y_2)\cdots(Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}})\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "holds. The right-hand side is a product of the ",
        math(String.raw`Z_mY_m`),
        ", not a sum.",
      ]),
    ],
    proof: [
      paragraph([
        "From the entrywise form of the Pauli matrices in ",
        ref("def_pauli_matrices"),
        ", the matrix product of ",
        ref("mat_mult"),
        ", and the arithmetic operations of complex numbers in ",
        ref("complex_numbers_form_a_field"),
        ", we have",
      ]),
      displayMath(String.raw`\begin{aligned}
\sigma^z\sigma^y
&=\begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because\ \blkref{def_pauli_matrices})\\
&=\begin{pmatrix}0&-i\\-i&0\end{pmatrix}
&&(\because\ 2\times2\text{ matrix product: definition; }\blkref{mat_mult})\\
&=-i\begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because\ \mathbb{C}\text{: arithmetic operations})\\
&=-i\,\sigma^x
&&(\because\ \blkref{def_pauli_matrices})
\end{aligned}`),
      paragraph([
        "Next, fix an arbitrary ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        ". First, for ",
        math(String.raw`r\in\{0,1,\dots,M_{\mathrm{col}}\}`),
        " put ",
        math(String.raw`P_r:=\sigma_1^x\cdots\sigma_r^x\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)`),
        ", and let ",
        math(String.raw`P_0:=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}`),
        ". By finite induction using ",
        ref("def_site_pauli_matrices"),
        " and ",
        ref("kronecker_product_rule"),
        ", we show the following representation. Later, when we take a complex scalar out of one factor, we use the linearity in each factor from ",
        ref("kronecker_multilinear"),
        ".",
      ]),
      displayMath(String.raw`P_r=
\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}
\qquad(0\leq r\leq M_{\mathrm{col}})`),
      paragraph(["This is the representation to be shown. For the initial term,"]),
      displayMath(String.raw`\begin{aligned}
P_0
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}
&&(\because\ P_0\text{: definition})\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}}
&&(\because\ \text{Kronecker product of identity factors; }\blkref{kronecker_product_rule})
\end{aligned}`),
      paragraph([
        "holds. Assume that the induction hypothesis holds for ",
        math(String.raw`0\leq r<M_{\mathrm{col}}`),
        ". Then",
      ]),
      displayMath(String.raw`\begin{aligned}
P_{r+1}
&=P_r\sigma_{r+1}^x
&&(\because\ P_{r+1}\text{: definition})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}\right)\sigma_{r+1}^x
&&(\because\ \text{induction hypothesis})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}\right)
\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{r}
\boxtimes\sigma^x\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r-1}\right)
&&(\because\ \text{definition of the site matrices; }\blkref{def_site_pauli_matrices})\\
&=\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{r}
\boxtimes(I\sigma^x)\boxtimes
\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-r-1}
&&(\because\ \text{product rule for Kronecker products; }\blkref{kronecker_product_rule})\\
&=\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{r+1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r-1}
&&(\because\ AI=IA=A)
\end{aligned}`),
      paragraph([
        "follows. Hence, by finite induction, the above representation of ",
        math(String.raw`P_r`),
        " holds for all ",
        math(String.raw`0\leq r\leq M_{\mathrm{col}}`),
        ". In particular, from ",
        ref("def_jordan_wigner_Z_matrices"),
        " and ",
        ref("def_jordan_wigner_Y_matrices"),
        ",",
      ]),
      displayMath(String.raw`\begin{aligned}
Z_m
&=P_{m-1}\sigma_m^z
&&(\because\ Z_m\text{: definition; }\blkref{def_jordan_wigner_Z_matrices})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)\sigma_m^z
&&(\because\ P_{m-1}\text{: the representation above})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)
\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{definition of the site matrices; }\blkref{def_site_pauli_matrices})\\
&=\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{m-1}
\boxtimes(I\sigma^z)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \text{product rule for Kronecker products; }\blkref{kronecker_product_rule})\\
&=\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ AI=IA=A)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&=P_{m-1}\sigma_m^y
&&(\because\ Y_m\text{: definition; }\blkref{def_jordan_wigner_Y_matrices})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)\sigma_m^y
&&(\because\ P_{m-1}\text{: the representation above})\\
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m+1}\right)
\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{definition of the site matrices; }\blkref{def_site_pauli_matrices})\\
&=\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{m-1}
\boxtimes(I\sigma^y)\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \text{product rule for Kronecker products; }\blkref{kronecker_product_rule})\\
&=\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ AI=IA=A)
\end{aligned}`),
      paragraph(["are obtained. Therefore"]),
      displayMath(String.raw`\begin{aligned}
Z_mY_m
&=\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^z\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
\left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\sigma^y\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{the preceding Kronecker product representations of }Z_m,Y_m\text{})\\
&=\overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}
\boxtimes(\sigma^z\sigma^y)\boxtimes
\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \text{product rule for Kronecker products; }\blkref{kronecker_product_rule})\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes(\sigma^z\sigma^y)\boxtimes
\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m}
&&(\because\ \sigma^x\sigma^x=I.\ \blkref{pauli_matrix_products})\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes(\sigma^z\sigma^y)\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ II=I)\\
&=\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes(-i\,\sigma^x)\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \text{the above }\sigma^z\sigma^y=-i\sigma^x)\\
&=-i\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\sigma^x\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\right)
&&(\because\ \text{linearity of the Kronecker product; }\blkref{kronecker_multilinear})\\
&=-i\,\sigma_m^x
&&(\because\ \text{definition of the site matrices; }\blkref{def_site_pauli_matrices})
\end{aligned}`),
      paragraph([
        "For ",
        math(String.raw`m=1`),
        " the leading ",
        math(String.raw`m-1`),
        " factors are read as the empty product, and for ",
        math(String.raw`m=M_{\mathrm{col}}`),
        " the trailing ",
        math(String.raw`M_{\mathrm{col}}-m`),
        " factors are read as the empty product. Now put ",
        math(String.raw`Q_0:=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}`),
        " and ",
        math(String.raw`Q_r:=(Z_1Y_1)\cdots(Z_rY_r)\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)`),
        ". We show ",
        math(String.raw`Q_r=(-i)^rP_r`),
        " for ",
        math(String.raw`r=0,\dots,M_{\mathrm{col}}`),
        " by finite induction. The initial term is",
      ]),
      displayMath(String.raw`\begin{aligned}
Q_0
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}
&&(\because\ Q_0\text{: definition})\\
&=(-i)^0I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)}
&&(\because\ (-i)^0=1)\\
&=(-i)^0P_0
&&(\because\ P_0\text{: definition})
\end{aligned}`),
      paragraph([
        "holds. Assuming that the induction hypothesis holds for ",
        math(String.raw`0\leq r<M_{\mathrm{col}}`),
        ", we have, without reordering the factors,",
      ]),
      displayMath(String.raw`\begin{aligned}
Q_{r+1}
&=Q_r(Z_{r+1}Y_{r+1})
&&(\because\ Q_{r+1}\text{: definition})\\
&=(-i)^rP_r(Z_{r+1}Y_{r+1})
&&(\because\ \text{induction hypothesis})\\
&=(-i)^rP_r(-i\,\sigma_{r+1}^x)
&&(\because\ Z_{r+1}Y_{r+1}=-i\sigma_{r+1}^x)\\
&=(-i)^r\bigl(P_r(-i\,\sigma_{r+1}^x)\bigr)
&&(\because\ \text{compatibility of scalar multiplication on the left with the matrix product})\\
&=(-i)^r\bigl((-i)(P_r\sigma_{r+1}^x)\bigr)
&&(\because\ \text{compatibility of scalar multiplication on the right with the matrix product})\\
&=\bigl((-i)^r(-i)\bigr)(P_r\sigma_{r+1}^x)
&&(\because\ \text{associativity of scalar multiplication})\\
&=(-i)^{r+1}P_r\sigma_{r+1}^x
&&(\because\ \text{recursion for powers})\\
&=(-i)^{r+1}P_{r+1}
&&(\because\ P_{r+1}\text{: definition})
\end{aligned}`),
      paragraph([
        "Therefore, at the final step ",
        math(String.raw`r=M_{\mathrm{col}}`),
        " of the finite induction, we obtain ",
        math(String.raw`Q_{M_{\mathrm{col}}}=(-i)^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon
&=\sigma_1^x\sigma_2^x\cdots\sigma_{M_{\mathrm{col}}}^x
&&(\because\ \text{definition of the global spin-flip matrix; }\blkref{def_global_spin_flip_matrix})\\
&=P_{M_{\mathrm{col}}}
&&(\because\ P_{M_{\mathrm{col}}}\text{: definition})\\
&=1^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}
&&(\because\ 1^{M_{\mathrm{col}}}=1)\\
&=(i(-i))^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}
&&(\because\ i(-i)=1)\\
&=i^{M_{\mathrm{col}}}(-i)^{M_{\mathrm{col}}}P_{M_{\mathrm{col}}}
&&(\because\ \mathbb{C}\text{: commutativity of multiplication and the law of exponents})\\
&=i^{M_{\mathrm{col}}}Q_{M_{\mathrm{col}}}
&&(\because\ \text{final step of the finite induction})\\
&=i^{M_{\mathrm{col}}}(Z_1Y_1)(Z_2Y_2)\cdots(Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}})
&&(\because\ Q_{M_{\mathrm{col}}}\text{: definition})
\end{aligned}`),
      paragraph(["Hence the claim is proved."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧来の複合定義から、全スピン反転行列の Jordan--Wigner 表示だけを独立した主張として分離した。各サイトの積 Z_mY_m=-i sigma_m^x と昇順の有限積を明示し、右辺が和でないことを保持した。Lean の zyPrefixProduct_eq_neg_i_pow_smul_xString と epsilon_eq_i_pow_smul_zyPrefixProduct が本文の向きの第二の有限帰納法と終端に対応し、NecSuf.prefix_eq_pow_smul_of_local_smul が同じ手順の必要十分版を担う。SageMath は同じ各行を global_spin_flip_jordan_wigner_representation で検算する。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 証明の冒頭で Pauli 行列の成分表示を引く出典を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替えた（Pauli 行列の定義を主張から分けたため）。式は不変。",
      ],
    },
  },
  {
    id: "transfer_matrix_000j_claim_first_dual_coupling_relation",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    title: { text: "Duality relation between the first coupling constant and its dual coupling constant" },
    labels: ["first_dual_coupling_relation"],
    lean: ["Ising2D.first_dual_coupling_relation"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`K_1,K_1^*\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_first_dual_coupling_constant"),
        ",",
      ]),
      displayMath(String.raw`\sinh(2K_1)\sinh(2K_1^*)=1`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "(Escape to ",
        math(String.raw`\mathbb{R}`),
        " via the real logarithm.) This proof uses the real-valued hyperbolic tangent of ",
        ref("def_positive_coupling_tanh"),
        ", the real logarithm of ",
        ref("def_real_logarithm_positive"),
        ", the definitions of the hyperbolic functions in ",
        ref("def_cosh_sinh"),
        ", and the basic properties of the real hyperbolic functions in ",
        ref("cosh_sinh_basic_properties"),
        ". First, we check that each denominator is nonzero.",
      ]),
      displayMath(String.raw`\begin{aligned}
K_1\in\mathbb{R}_{>0}
&\Longrightarrow \cosh K_1>\sinh K_1>0
&&\left(\because\ \blkref{cosh_sinh_basic_properties}\text{ (3)}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh K_1>\sinh K_1>0
&\Longrightarrow \sinh K_1\ne0\ \land\ \cosh K_1\ne0
&&\left(\because\ \mathbb{R}\text{: positive elements are nonzero}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh K_1\ne0\ \land\ \cosh K_1\ne0
&\Longrightarrow \sinh K_1\cosh K_1\ne0
&&\left(\because\ \mathbb{R}\text{ is a field}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_1\in\mathbb{R}_{>0}
&\Longrightarrow 0<\tanh K_1<1
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0<\tanh K_1
&\Longrightarrow \tanh K_1\in\mathbb{R}_{>0}
&&\left(\because\ \mathbb{R}_{>0}\text{: definition}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\tanh K_1\in\mathbb{R}_{>0}
&\Longrightarrow \tanh K_1\ne0
&&\left(\because\ \mathbb{R}\text{: positive elements are nonzero}\right)
\end{aligned}`),
      paragraph(["Rewriting the definition of the dual coupling constant in terms of the exponential function,"]),
      displayMath(String.raw`\begin{aligned}
K_1^*&=-\frac12\log(\tanh K_1)
&&\left(\because\ \blkref{def_first_dual_coupling_constant}\right)\\
2K_1^*&=-\log(\tanh K_1)
&&\left(\because\ \mathbb{R}\text{: both sides of the equality multiplied by }2\text{}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
&\exp\!\left(-\log(\tanh K_1)\right)\tanh K_1\\
&\qquad=\exp\!\left(-\log(\tanh K_1)\right)\exp\!\left(\log(\tanh K_1)\right)
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\exp(\log y)=y\right)\\
&\qquad=\exp\!\left(-\log(\tanh K_1)+\log(\tanh K_1)\right)
&&\left(\because\ \exp(x)\exp(y)=\exp(x+y)\ \blkref{scalar_exp_product}\right)\\
&\qquad=\exp(0)
&&\left(\because\ \mathbb{R}\text{: additive inverse}\right)\\
&\qquad=1
&&\left(\because\ \exp(0)=1\ \blkref{scalar_exp_zero}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp\!\left(-\log(\tanh K_1)\right)
&=\frac1{\tanh K_1}
&&\left(\because\ \text{dividing both sides of the preceding equality by }\tanh K_1\ne0\text{}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp(2K_1^*)
&=\exp\!\left(-\log(\tanh K_1)\right)
&&\left(\because\ 2K_1^*=-\log(\tanh K_1)\right)\\
&=\frac{1}{\tanh K_1}
&&\left(\because\ \text{the preceding equality}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-2K_1^*&=\log(\tanh K_1)
&&\left(\because\ 2K_1^*=-\log(\tanh K_1)\text{: both sides negated}\right)\\
\exp(-2K_1^*)&=\exp(\log(\tanh K_1))
&&\left(\because\ \text{applying the exponential function to equal real numbers}\right)\\
&=\tanh K_1
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\exp(\log y)=y\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh(2K_1^*)
&=\frac{\exp(2K_1^*)-\exp(-2K_1^*)}{2}
&&\left(\because\ \blkref{def_cosh_sinh}\right)\\
&=\frac{\frac1{\tanh K_1}-\exp(-2K_1^*)}{2}
&&\left(\because\ \exp(2K_1^*)=\frac1{\tanh K_1}\right)\\
&=\frac{\frac1{\tanh K_1}-\tanh K_1}{2}
&&\left(\because\ \exp(-2K_1^*)=\tanh K_1\right)\\
&=\frac12\left(\frac1{\tanh K_1}-\tanh K_1\right)
&&\left(\because\ \mathbb{R}\text{: distributivity}\right)
\end{aligned}`),
      paragraph(["On the other hand, by definition, the hyperbolic sine of the double angle satisfies"]),
      displayMath(String.raw`\begin{aligned}
2\sinh K_1\cosh K_1
&=2\frac{\exp(K_1)-\exp(-K_1)}2\frac{\exp(K_1)+\exp(-K_1)}2
&&\left(\because\ \blkref{def_cosh_sinh}\right)\\
&=\frac12\left(\exp(K_1)-\exp(-K_1)\right)\left(\exp(K_1)+\exp(-K_1)\right)
&&\left(\because\ 2\cdot\frac12\cdot\frac12=\frac12\right)\\
&=\frac{\exp(K_1)^2-\exp(-K_1)^2}{2}
&&\left(\because\ (a-b)(a+b)=a^2-b^2\right)\\
&=\frac{\exp(2K_1)-\exp(-2K_1)}2
&&\left(\because\ \exp(x)\exp(y)=\exp(x+y)\ \blkref{scalar_exp_product}\right)\\
&=\sinh(2K_1)
&&\left(\because\ \blkref{def_cosh_sinh}\right)
\end{aligned}`),
      paragraph(["Therefore,"]),
      displayMath(String.raw`\begin{aligned}
\sinh(2K_1)\sinh(2K_1^*)
&=2\sinh K_1\cosh K_1\sinh(2K_1^*)
&&\left(\because\ \sinh(2K_1)=2\sinh K_1\cosh K_1\right)\\
&=2\sinh K_1\cosh K_1\cdot\frac12\left(\frac1{\tanh K_1}-\tanh K_1\right)
&&\left(\because\ \sinh(2K_1^*)=\frac12\left(\frac1{\tanh K_1}-\tanh K_1\right)\right)\\
&=\sinh K_1\cosh K_1\left(\frac1{\tanh K_1}-\tanh K_1\right)
&&\left(\because\ 2\cdot\frac12=1\right)\\
&=\sinh K_1\cosh K_1\left(\frac1{\sinh K_1/\cosh K_1}-\frac{\sinh K_1}{\cosh K_1}\right)
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)\\
&=\sinh K_1\cosh K_1\left(\frac{\cosh K_1}{\sinh K_1}-\frac{\sinh K_1}{\cosh K_1}\right)
&&\left(\because\ \sinh K_1\ne0\ \land\ \cosh K_1\ne0\right)\\
&=\sinh K_1\cosh K_1\frac{(\cosh K_1)^2-(\sinh K_1)^2}{\sinh K_1\cosh K_1}
&&\left(\because\ \mathbb{R}\text{: reducing fractions to a common denominator}\right)\\
&=(\cosh K_1)^2-(\sinh K_1)^2
&&\left(\because\ \sinh K_1\cosh K_1\ne0\right)\\
&=1
&&\left(\because\ \blkref{cosh_sinh_basic_properties}\text{ (2)}\right)
\end{aligned}`),
      paragraph(["Hence the duality relation between the first coupling constant and its dual coupling constant is proved."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "残余複合定義から第一の双対関係だけを独立した主張として分離した。第一の双対結合定数、双曲線正接、実対数、および双曲線関数の基本性質を先行入力とし、指数関数へ戻す計算から双対関係を一段ずつ示した。第二の双対結合定数、第二の双対関係、双曲線関数の略記、および残る正値性には進んでいない。",
      ],
    },
  },
  {
    id: "transfer_matrix_000l_claim_second_dual_coupling_relation",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    title: { text: "Duality relation between the second coupling constant and its dual coupling constant" },
    labels: ["second_dual_coupling_relation"],
    lean: ["Ising2D.second_dual_coupling_relation"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`K_2,K_2^*\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_second_dual_coupling_constant"),
        ",",
      ]),
      displayMath(String.raw`\sinh(2K_2)\sinh(2K_2^*)=1`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "(Escape to ",
        math(String.raw`\mathbb{R}`),
        " via the real logarithm.) This proof uses the real-valued hyperbolic tangent of ",
        ref("def_positive_coupling_tanh"),
        ", the real logarithm of ",
        ref("def_real_logarithm_positive"),
        ", the definitions of the hyperbolic functions in ",
        ref("def_cosh_sinh"),
        ", and the basic properties of the real hyperbolic functions in ",
        ref("cosh_sinh_basic_properties"),
        ". First, we check that each denominator is nonzero.",
      ]),
      displayMath(String.raw`\begin{aligned}
K_2\in\mathbb{R}_{>0}
&\Longrightarrow \cosh K_2>\sinh K_2>0
&&\left(\because\ \blkref{cosh_sinh_basic_properties}\text{ (3)}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh K_2>\sinh K_2>0
&\Longrightarrow \sinh K_2\ne0\ \land\ \cosh K_2\ne0
&&\left(\because\ \mathbb{R}\text{: positive elements are nonzero}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh K_2\ne0\ \land\ \cosh K_2\ne0
&\Longrightarrow \sinh K_2\cosh K_2\ne0
&&\left(\because\ \mathbb{R}\text{ is a field}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_2\in\mathbb{R}_{>0}
&\Longrightarrow 0<\tanh K_2<1
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0<\tanh K_2
&\Longrightarrow \tanh K_2\in\mathbb{R}_{>0}
&&\left(\because\ \mathbb{R}_{>0}\text{: definition}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\tanh K_2\in\mathbb{R}_{>0}
&\Longrightarrow \tanh K_2\ne0
&&\left(\because\ \mathbb{R}\text{: positive elements are nonzero}\right)
\end{aligned}`),
      paragraph(["Rewriting the definition of the dual coupling constant in terms of the exponential function,"]),
      displayMath(String.raw`\begin{aligned}
K_2^*&=-\frac12\log(\tanh K_2)
&&\left(\because\ \blkref{def_second_dual_coupling_constant}\right)\\
2K_2^*&=-\log(\tanh K_2)
&&\left(\because\ \mathbb{R}\text{: both sides of the equality multiplied by }2\text{}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
&\exp\!\left(-\log(\tanh K_2)\right)\exp\!\left(\log(\tanh K_2)\right)\\
&\qquad=\exp\!\left(-\log(\tanh K_2)+\log(\tanh K_2)\right)
&&\left(\because\ \exp(x)\exp(y)=\exp(x+y)\ \blkref{scalar_exp_product}\right)\\
&\qquad=\exp(0)
&&\left(\because\ \mathbb{R}\text{: additive inverse}\right)\\
&\qquad=1
&&\left(\because\ \exp(0)=1\ \blkref{scalar_exp_zero}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp\!\left(-\log(\tanh K_2)\right)\tanh K_2
&=1
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\exp(\log y)=y\right)\\
\exp\!\left(-\log(\tanh K_2)\right)
&=\frac1{\tanh K_2}
&&\left(\because\ \tanh K_2\ne0\text{ and }\mathbb{R}\text{: division}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp(2K_2^*)
&=\exp\!\left(-\log(\tanh K_2)\right)
&&\left(\because\ 2K_2^*=-\log(\tanh K_2)\right)\\
&=\frac{1}{\tanh K_2}
&&\left(\because\ \text{the preceding equality}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-2K_2^*&=\log(\tanh K_2)
&&\left(\because\ 2K_2^*=-\log(\tanh K_2)\text{: both sides negated}\right)\\
\exp(-2K_2^*)&=\exp(\log(\tanh K_2))
&&\left(\because\ \text{applying the exponential function to equal real numbers}\right)\\
&=\tanh K_2
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\exp(\log y)=y\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh(2K_2^*)
&=\frac{\exp(2K_2^*)-\exp(-2K_2^*)}{2}
&&\left(\because\ \blkref{def_cosh_sinh}\right)\\
&=\frac{\frac1{\tanh K_2}-\exp(-2K_2^*)}{2}
&&\left(\because\ \exp(2K_2^*)=\frac1{\tanh K_2}\right)\\
&=\frac{\frac1{\tanh K_2}-\tanh K_2}{2}
&&\left(\because\ \exp(-2K_2^*)=\tanh K_2\right)\\
&=\frac12\left(\frac1{\tanh K_2}-\tanh K_2\right)
&&\left(\because\ \mathbb{R}\text{: distributivity}\right)
\end{aligned}`),
      paragraph(["On the other hand, by definition, the hyperbolic sine of the double angle satisfies"]),
      displayMath(String.raw`\begin{aligned}
2\sinh K_2\cosh K_2
&=2\frac{\exp(K_2)-\exp(-K_2)}2\frac{\exp(K_2)+\exp(-K_2)}2
&&\left(\because\ \blkref{def_cosh_sinh}\right)\\
&=\frac12\left(\exp(K_2)-\exp(-K_2)\right)\left(\exp(K_2)+\exp(-K_2)\right)
&&\left(\because\ 2\cdot\frac12\cdot\frac12=\frac12\right)\\
&=\frac{\exp(K_2)^2-\exp(-K_2)^2}{2}
&&\left(\because\ (a-b)(a+b)=a^2-b^2\right)\\
&=\frac{\exp(2K_2)-\exp(-2K_2)}2
&&\left(\because\ \exp(x)\exp(y)=\exp(x+y)\ \blkref{scalar_exp_product}\right)\\
&=\sinh(2K_2)
&&\left(\because\ \blkref{def_cosh_sinh}\right)
\end{aligned}`),
      paragraph(["Therefore,"]),
      displayMath(String.raw`\begin{aligned}
\sinh(2K_2)\sinh(2K_2^*)
&=2\sinh K_2\cosh K_2\sinh(2K_2^*)
&&\left(\because\ \sinh(2K_2)=2\sinh K_2\cosh K_2\right)\\
&=2\sinh K_2\cosh K_2\cdot\frac12\left(\frac1{\tanh K_2}-\tanh K_2\right)
&&\left(\because\ \sinh(2K_2^*)=\frac12\left(\frac1{\tanh K_2}-\tanh K_2\right)\right)\\
&=\sinh K_2\cosh K_2\left(\frac1{\tanh K_2}-\tanh K_2\right)
&&\left(\because\ 2\cdot\frac12=1\right)\\
&=\sinh K_2\cosh K_2\left(\frac1{\sinh K_2/\cosh K_2}-\frac{\sinh K_2}{\cosh K_2}\right)
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)\\
&=\sinh K_2\cosh K_2\left(\frac{\cosh K_2}{\sinh K_2}-\frac{\sinh K_2}{\cosh K_2}\right)
&&\left(\because\ \sinh K_2\ne0\ \land\ \cosh K_2\ne0\right)\\
&=\sinh K_2\cosh K_2\frac{(\cosh K_2)^2-(\sinh K_2)^2}{\sinh K_2\cosh K_2}
&&\left(\because\ \mathbb{R}\text{: reducing fractions to a common denominator}\right)\\
&=(\cosh K_2)^2-(\sinh K_2)^2
&&\left(\because\ \sinh K_2\cosh K_2\ne0\right)\\
&=1
&&\left(\because\ \blkref{cosh_sinh_basic_properties}\text{ (2)}\right)
\end{aligned}`),
      paragraph(["Hence the duality relation between the second coupling constant and its dual coupling constant is proved."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "残余複合定義から第二の双対関係だけを独立した主張として分離した。第二の双対結合定数、双曲線正接、実対数、および双曲線関数の基本性質を先行入力とし、指数関数へ戻す計算から双対関係を一段ずつ示した。双曲線関数の略記と残る正値性には進んでいない。",
      ],
    },
  },
  {
    id: "transfer_matrix_000n_claim_indexed_hyperbolic_abbreviations_positive",
    kind: "claim",
    origin: { path: "_old/typst/parts/004_転送行列/000_definition_転送行列の記号の定義.typ", ordinal: 1 },
    title: { text: "Positivity of the indexed shorthand for hyperbolic functions" },
    labels: ["indexed_hyperbolic_abbreviations_positive"],
    lean: ["Ising2D.indexedHyperbolicAbbreviations_pos"],
    statement: [
      paragraph([
        "For each ",
        math(String.raw`i\in\{1,2\}`),
        ", if ",
        math(String.raw`K_i,K_i^*\in\mathbb{R}_{>0}`),
        ", then the shorthands of ",
        ref("def_indexed_hyperbolic_abbreviations"),
        " are ",
        math(String.raw`c_i,s_i,c_i^*,s_i^*\in\mathbb{R}`),
        ", and",
      ]),
      displayMath(String.raw`c_i>0,\qquad s_i>0,\qquad c_i^*>0,\qquad s_i^*>0`),
      paragraph(["hold."]),
    ],
    proof: [
      paragraph([
        "Fix an arbitrary ",
        math(String.raw`i\in\{1,2\}`),
        ". (Escape to the real numbers via evaluation of the real hyperbolic functions and the order of the real numbers.) Here we feed ",
        math(String.raw`K_i,K_i^*\in\mathbb{R}_{>0}`),
        " into the real hyperbolic functions and compare the values by the order of the real numbers. Therefore, the following are claims over the real numbers that use evaluation of the real hyperbolic functions and the order of the real numbers.",
      ]),
      displayMath(String.raw`\begin{aligned}
2K_i&>0
&&\bigl(\because 2>0,\ K_i>0,\ \text{product of positive numbers}\bigr),\\
2K_i^*&>0
&&\bigl(\because 2>0,\ K_i^*>0,\ \text{product of positive numbers}\bigr).
\end{aligned}`),
      paragraph([
        ref("cosh_sinh_basic_properties"),
        " (3) is applied to the two positive arguments.",
      ]),
      displayMath(String.raw`\begin{aligned}
\cosh(2K_i)&>\sinh(2K_i)>0
&&\bigl(\because \blkref{cosh_sinh_basic_properties}\text{ (3) and }2K_i>0\bigr),\\
\cosh(2K_i^*)&>\sinh(2K_i^*)>0
&&\bigl(\because \blkref{cosh_sinh_basic_properties}\text{ (3) and }2K_i^*>0\bigr).
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_i&>s_i>0
&&\bigl(\because \blkref{def_indexed_hyperbolic_abbreviations}\text{: the first formula above rewritten by the definition}\bigr),\\
c_i^*&>s_i^*>0
&&\bigl(\because \blkref{def_indexed_hyperbolic_abbreviations}\text{: the second formula above rewritten by the definition}\bigr),\\
s_i&>0
&&\bigl(\because c_i>s_i>0\text{: its latter half}\bigr),\\
s_i^*&>0
&&\bigl(\because c_i^*>s_i^*>0\text{: its latter half}\bigr),\\
c_i&>0
&&\bigl(\because c_i>s_i\text{ and }s_i>0\text{ with transitivity}\bigr),\\
c_i^*&>0
&&\bigl(\because c_i^*>s_i^*\text{ and }s_i^*>0\text{ with transitivity}\bigr).
\end{aligned}`),
      paragraph(["These hold."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "残余複合定義から、添字つき略記の正値性だけを独立した主張へ分離した。実数の順序を用いる実数への脱出であるため、双曲線関数の基本性質を入力として正値性を一段ずつ示した。",
      ],
    },
  },
  {
    id: "transfer_matrix_001_definition_symbols",
    kind: "definition",
    origin: { path: "_old/typst/parts/004_転送行列/000_definition_転送行列の記号の定義.typ", ordinal: 1 },
    title: { text: "Notation" },
    labels: ["def_transfer_matrix_symbols"],
    lean: ["Ising2D.TensorPow"],
    statement: [
      paragraph([
        "We use the transfer matrices ",
        math(String.raw`V_1, V_2`),
        " defined by their entries in ",
        ref("def_transfer_matrix"),
        ", the Pauli-matrix form of ",
        math(String.raw`V_1`),
        " shown in ",
        ref("first_transfer_matrix_pauli_form"),
        ", the Pauli-matrix form of ",
        math(String.raw`V_2`),
        " shown in ",
        ref("second_transfer_matrix_pauli_form"),
        ", the periodic extension ",
        math(String.raw`\sigma_{M_{\mathrm{col}}+1}^z=\sigma_1^z`),
        " defined in ",
        ref("def_site_pauli_periodic_extension"),
        ", the Pauli matrices of order two defined in ",
        ref("def_pauli_matrices"),
        ", the identity matrix of order two ",
        math(String.raw`I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " given by ",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        ", the Kronecker product of identity matrices of order two shown in (2) of ",
        ref("kronecker_product_rule"),
        ", the site-wise family of Pauli matrices defined in ",
        ref("def_site_pauli_matrices"),
        ", the Jordan--Wigner representation of the global spin-flip matrix shown in ",
        ref("global_spin_flip_jordan_wigner_representation"),
        ", and the hyperbolic cosine and hyperbolic sine defined in ",
        ref("def_cosh_sinh"),
        ". Also, the hyperbolic tangent appearing in the formulas for the dual coupling constants is the one defined in ",
        ref("def_positive_coupling_tanh"),
        ". The real logarithm is the one defined in ",
        ref("def_real_logarithm_positive"),
        ". The first dual coupling constant is the one defined in ",
        ref("def_first_dual_coupling_constant"),
        ". The first duality relation is the one shown in ",
        ref("first_dual_coupling_relation"),
        ". The second dual coupling constant is the one defined in ",
        ref("def_second_dual_coupling_constant"),
        ". In addition to the second duality relation shown in ",
        ref("second_dual_coupling_relation"),
        ", we use the indexed shorthand for hyperbolic functions defined in ",
        ref("def_indexed_hyperbolic_abbreviations"),
        ", and its positivity shown in ",
        ref("indexed_hyperbolic_abbreviations_positive"),
        ".",
      ]),
      paragraph([
        "Here ",
        math(String.raw`\boxtimes`),
        " is the Kronecker product of ",
        ref("def_kronecker"),
        ", and ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " is the set of all complex square matrices of order ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        ". That is, the above ",
        math(String.raw`\sigma_k^x, \sigma_k^y, \sigma_k^z, Z_m, Y_m, \varepsilon`),
        " and so on are all concrete complex matrices of order ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。I_{(Mat(2,C))^{⊗M}} を 2^M 次の単位行列 I_{Mat(2^M,C)} へ、Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ、A_1⊗⋯⊗A_M 型の積を <def_kronecker> のクロネッカー積 A_1⊠⋯⊠A_M へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "第一の転送行列と周期規約は <def_first_transfer_matrix_pauli> へ分離した。旧ラベルを使う後続参照の意味を保つため、本ブロックから新定義を明示参照している。",
        "第二の転送行列は <def_second_transfer_matrix_pauli> へ分離した。旧ラベルを使う後続参照の意味を保つため、本ブロックから新定義を明示参照している。",
        "Jordan--Wigner 行列族 Z_m は <def_jordan_wigner_Z_matrices> へ分離した。旧ラベルを使う後続参照の意味を保つため、本ブロックから新定義を明示参照している。",
        "Jordan--Wigner 行列族 Y_m は <def_jordan_wigner_Y_matrices> へ分離した。旧ラベルを使う後続参照の意味を保つため、本ブロックから新定義を明示参照している。",
        "全スピン反転行列 epsilon は <def_global_spin_flip_matrix> へ、その Jordan--Wigner 行列による表示は <global_spin_flip_jordan_wigner_representation> へ分離した。旧ラベルを使う後続参照の意味を保つため、本ブロックから新しい表示主張を明示参照している。",
        "二次の単位行列 I_{Mat(2,C)} は <pauli_matrix_products> で既に定義されているため、本ブロックの重複した一覧項目を削除し、先頭段落の参照だけで接続した。",
        "2^M 次の単位行列 I_{Mat(2^M,C)} と二次の単位行列のクロネッカー積の等式は <kronecker_product_rule> (2) で既に示されているため、本ブロックの重複した一覧項目を削除し、先頭段落の参照だけで接続した。",
        "第一の双対結合定数 K_1^* の定義と正値性は <def_first_dual_coupling_constant> へ、第一の双対関係は <first_dual_coupling_relation> へ分離した。旧ラベルを使う後続参照の意味を保つため、本ブロックから両者を明示参照している。",
        "第二の双対結合定数 K_2^* の定義と正値性は <def_second_dual_coupling_constant> へ、第二の双対関係は <second_dual_coupling_relation> へ分離した。旧ラベルを使う後続参照の意味を保つため、本ブロックから両者を明示参照している。",
        "双曲線関数の添字つき略記は <def_indexed_hyperbolic_abbreviations> へ、その正値性は <indexed_hyperbolic_abbreviations_positive> へ分離した。旧ラベルを使う後続参照の意味を保つため、本ブロックから両者を明示参照している。",
        '旧 main.typ には、見出し「対角化の計算」直下に同内容のインライン #definition("記号の定義") が' +
          "重複して置かれていた。相違は双対関係の注記のみで、そちらは旧版の sinh(K_i)sinh(K_i^*)=1" +
          "（parts/004/000 で sinh(2K_i)sinh(2K_i^*)=1 に訂正済み）。よって重複ブロックは作らず、" +
          "本ブロックへ集約した（インライン側にのみ在った σ_k^y, σ_k^z, I_{(Mat(2,C))^{⊗M}}, " +
          "p_m/q_m の対応は本ブロックへ補記済み）。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。本ブロックは V_1, V_2 を定義せず、<def_transfer_matrix> の成分定義と、<first_transfer_matrix_pauli_form>・<second_transfer_matrix_pauli_form> のパウリ行列表示を参照する。上の <def_first_transfer_matrix_pauli>・<def_second_transfer_matrix_pauli> への分離の記録は、両ブロックがこの主張へ統合されたため歴史的な記録である。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 先頭段落で二次の Pauli 行列と単位行列を引く出典を、pauli_matrix_products（Pauli 行列の積の主張）から、Pauli 行列は定義 def_pauli_matrices、I_{Mat(2,C)} は def_identity_matrix（n = 2）に替えた（Pauli 行列の定義を主張から分けたため）。定めた記号は不変。",
        "2026-12-07（Lean の点検の直し）: 本文のどの証明からも根拠として引かれない global_spin_flip_jordan_wigner_representation と first_dual_coupling_relation を参照用ノート claims_unused_by_chapter_goals_not_adopted.ts へ移した。先頭段落の Z_m, Y_m, ε の出典は、移した表示の主張から、その主張が引いていた定義 def_jordan_wigner_Z_matrices・def_jordan_wigner_Y_matrices・def_global_spin_flip_matrix に替え、第一の双対関係を用いるとした文を外した。定めた記号は不変。",
        "2026-12-11（代表の答え「戻して良いです」）: 2026-12-07 の書き換えを戻し、先頭段落の Z_m, Y_m, ε の出典を global_spin_flip_jordan_wigner_representation に、第一の双対関係を用いるとした文を first_dual_coupling_relation の引用ごと元の文言に戻した。二つの主張は主張と証明ごと本文の元の位置へ戻した。定めた記号は不変。",
      ],
    },
  },
  {
    id: "transfer_matrix_003_claim_V1_in_Z_Y_epsilon",
    kind: "claim",
    origin: { path: "_old/typst/parts/004_転送行列/002_claim_V1V2をZYepsilonで表す.typ", ordinal: 3 },
    title: { tex: String.raw`V_1 \text{ expressed in terms of } Z, Y, \varepsilon \text{}` },
    labels: ["V1_in_Z_Y_epsilon"],
    lean: ["Ising2D.V1_in_Z_Y_epsilon"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " and consider the ",
        math(String.raw`V_1, Z_m, Y_m, \varepsilon, K_1`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ". Then, in ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ",",
      ]),
      displayMath(
        String.raw`V_1 = \exp\!\left(i K_1 (Y_1 Z_2 + Y_2 Z_3 + \cdots + Y_{M_{\mathrm{col}}-1} Z_{M_{\mathrm{col}}} - \varepsilon Y_{M_{\mathrm{col}}} Z_1)\right)`,
      ),
      paragraph([
        "holds (where ",
        math(String.raw`i \in \mathbb{C}`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Strategy of the proof: we show that the arguments of ",
        math(String.raw`\exp`),
        " are equal as elements of ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ". Since ",
        math(String.raw`\exp`),
        " is a map, once this is shown the values of ",
        math(String.raw`\exp`),
        " are also equal and the claim follows (hence we do not use a decomposition of ",
        math(String.raw`\exp`),
        " such as ",
        ref("theorem_exp_product"),
        ").",
      ]),
      paragraph([
        "In what follows, let ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z \in \mathrm{Mat}(2,\mathbb{C})`),
        " be the Pauli matrices of ",
        ref("def_pauli_matrices"),
        " and ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        "). We repeatedly use the fact that a product of Kronecker products is the product taken site by site (",
        ref("kronecker_product_rule"),
        " (1))",
      ]),
      displayMath(
        String.raw`(A_1\boxtimes\cdots\boxtimes A_{M_{\mathrm{col}}})(B_1\boxtimes\cdots\boxtimes B_{M_{\mathrm{col}}})
= (A_1B_1)\boxtimes\cdots\boxtimes(A_{M_{\mathrm{col}}}B_{M_{\mathrm{col}}})
\quad (\because \text{multiplication rule for Kronecker products})`,
      ),
      paragraph([
        "and the fact that the Kronecker product is ",
        math(String.raw`\mathbb{C}`),
        "-linear in each factor (",
        ref("kronecker_multilinear"),
        ")",
      ]),
      displayMath(
        String.raw`C_1\boxtimes\cdots\boxtimes\overbrace{(c\,C_j)}^{j\text{th}}\boxtimes\cdots\boxtimes C_{M_{\mathrm{col}}}
= c\,(C_1\boxtimes\cdots\boxtimes C_{M_{\mathrm{col}}}) \quad (c\in\mathbb{C})
\quad (\because \text{linearity in the } j \text{-th factor over } \mathbb{C}\text{})`,
      ),
      paragraph(["throughout the proof."]),
      paragraph([
        "Step 0: products of Pauli matrices on a single site. In addition to ",
        math(String.raw`\sigma^x\sigma^x = I`),
        " of ",
        ref("pauli_matrix_products"),
        ", we verify the following 3 formulas by computing the entries of products of ",
        math(String.raw`2\times 2`),
        " matrices.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^y\sigma^x
&= \begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot0+(-i)\cdot1 & 0\cdot1+(-i)\cdot0 \\ i\cdot0+0\cdot1 & i\cdot1+0\cdot0\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+(-i)\cdot1 & 0+(-i)\cdot0 \\ i\cdot0+0 & i\cdot1+0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ i\cdot0+0 & i\cdot1+0\end{pmatrix}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to (-i)\cdot1,\ (-i)\cdot0)\ \text{applied at 2 places}\bigr) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ i\cdot0 & i\cdot1\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the additive identity (applied to the 0 added on the right, at 2 places); }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ 0 & i\cdot1\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & i\cdot1\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & i\cdot\bigl((-1)\cdot(-1)\bigr)\end{pmatrix}
&&(\because \mathbb{C}\ \text{satisfies}\ (-1)\cdot(-1)=1\text{, by the product defined in }\blkref{definition_of_cc}\ \text{}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & \bigl(i\cdot(-1)\bigr)\cdot(-1)\end{pmatrix}
&&(\because \text{associativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & \bigl((-1)\cdot i\bigr)\cdot(-1)\end{pmatrix}
&&(\because \text{commutativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & (-i)\cdot(-1)\end{pmatrix}
&&(\because \blkref{multiply_by_minus_one}) \\
&= -i\begin{pmatrix}1&0\\0&-1\end{pmatrix}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= -i\,\sigma^z
&&(\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^x\sigma^y
&= \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot0+1\cdot i & 0\cdot(-i)+1\cdot0 \\ 1\cdot0+0\cdot i & 1\cdot(-i)+0\cdot0\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+1\cdot i & 0+1\cdot0 \\ 1\cdot0+0 & 1\cdot(-i)+0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}) \\
&= \begin{pmatrix}1\cdot i & 1\cdot0 \\ 1\cdot0+0 & 1\cdot(-i)+0\end{pmatrix}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 1\cdot i,\ 1\cdot0)\ \text{applied at 2 places}\bigr) \\
&= \begin{pmatrix}1\cdot i & 1\cdot0 \\ 1\cdot0 & 1\cdot(-i)\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the additive identity (applied to the 0 added on the right, at 2 places); }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}1\cdot i & 0 \\ 0 & 1\cdot(-i)\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}1\cdot i & 0 \\ 0 & -i\end{pmatrix}
&&(\because 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}1\cdot i & 0 \\ 0 & (-1)\cdot i\end{pmatrix}
&&(\because \blkref{multiply_by_minus_one}) \\
&= \begin{pmatrix}i\cdot1 & 0 \\ 0 & i\cdot(-1)\end{pmatrix}
&&(\because \text{commutativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}i\cdot1 & i\cdot0 \\ i\cdot0 & i\cdot(-1)\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}) \\
&= i\begin{pmatrix}1&0\\0&-1\end{pmatrix}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= i\,\sigma^z
&&(\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z\sigma^y
&= \begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&&(\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}1\cdot0+0\cdot i & 1\cdot(-i)+0\cdot0 \\ 0\cdot0+(-1)\cdot i & 0\cdot(-i)+(-1)\cdot0\end{pmatrix}
&&(\because \blkref{mat_mult}) \\
&= \begin{pmatrix}1\cdot0+0 & 1\cdot(-i)+0 \\ 0+(-1)\cdot i & 0+(-1)\cdot0\end{pmatrix}
&&(\because \blkref{complex_zero_times_is_zero}) \\
&= \begin{pmatrix}1\cdot0+0 & 1\cdot(-i)+0 \\ (-1)\cdot i & (-1)\cdot0\end{pmatrix}
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to (-1)\cdot i,\ (-1)\cdot0)\ \text{applied at 2 places}\bigr) \\
&= \begin{pmatrix}1\cdot0 & 1\cdot(-i) \\ (-1)\cdot i & (-1)\cdot0\end{pmatrix}
&&(\because 0_{\mathbb{C}}\ \text{is the additive identity (applied to the 0 added on the right, at 2 places); }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}0 & 1\cdot(-i) \\ (-1)\cdot i & 0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot0 & 1\cdot(-i) \\ (-1)\cdot i & (-i)\cdot0\end{pmatrix}
&&(\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot1 \\ (-1)\cdot i & (-i)\cdot0\end{pmatrix}
&&(\because \text{commutativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot1 \\ -i & (-i)\cdot0\end{pmatrix}
&&(\because \blkref{multiply_by_minus_one}) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot1 \\ (-i)\cdot1 & (-i)\cdot0\end{pmatrix}
&&(\because 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= -i\begin{pmatrix}0&1\\1&0\end{pmatrix}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= -i\,\sigma^x
&&(\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
      paragraph([
        "Step 1: representation of ",
        math(String.raw`Z_m, Y_m, \varepsilon, \sigma_m^z\sigma_{m+1}^z, \sigma_m^x`),
        " by Kronecker products. First, for ",
        math(String.raw`1\le r\le M_{\mathrm{col}}`),
        " and ",
        math(String.raw`a_1,\dots,a_r\in\{x,y,z\}`),
        ",",
      ]),
      displayMath(
        String.raw`\sigma_1^{a_1}\sigma_2^{a_2}\cdots\sigma_r^{a_r}
= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_r}\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}`,
      ),
      paragraph([
        "holds. We show this by induction on ",
        math(String.raw`r`),
        ". For ",
        math(String.raw`r=1`),
        ", this is exactly the definition of ",
        math(String.raw`\sigma_1^{a_1}`),
        " in ",
        ref("def_transfer_matrix_symbols"),
        ". Assuming that it holds for ",
        math(String.raw`r`),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_1^{a_1}\cdots\sigma_r^{a_r}\sigma_{r+1}^{a_{r+1}}
&= \left(\sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_r}\boxtimes I\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes I\boxtimes\overbrace{\sigma^{a_{r+1}}}^{(r+1)\text{th}}\boxtimes I\boxtimes\cdots\boxtimes I\right)
&&(\because \text{induction hypothesis}) \\
&= (\sigma^{a_1}I)\boxtimes\cdots\boxtimes(\sigma^{a_r}I)\boxtimes(I\sigma^{a_{r+1}})\boxtimes(II)\boxtimes\cdots\boxtimes(II)
&&(\because \text{multiplication rule for Kronecker products}) \\
&= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_{r+1}}\boxtimes
   \overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-(r+1)}
&&(\because AI=IA=A)
\end{aligned}`,
      ),
      paragraph([
        "Applying this to ",
        math(String.raw`Z_m = \sigma_1^x\cdots\sigma_{m-1}^x\sigma_m^z`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        ", ",
        math(String.raw`Y_m = \sigma_1^x\cdots\sigma_{m-1}^x\sigma_m^y`),
        " of ",
        ref("def_jordan_wigner_Y_matrices"),
        ", and ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        " (for ",
        math(String.raw`m=1`),
        ", these are ",
        math(String.raw`Z_1=\sigma_1^z`),
        " and ",
        math(String.raw`Y_1=\sigma_1^y`),
        " in the case ",
        math(String.raw`m=1`),
        " of ",
        ref("def_jordan_wigner_Z_matrices"),
        " and ",
        ref("def_jordan_wigner_Y_matrices"),
        "; in the formulas below, take the number of ",
        math(String.raw`\sigma^x`),
        " to be ",
        math(String.raw`0`),
        "), we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_m &= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{\sigma^z}^{m\text{th}}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because \text{the general formula above and the definition of } Z_m \text{}) \\
Y_m &= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{\sigma^y}^{m\text{th}}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because \text{the general formula above and the definition of } Y_m \text{ in }\blkref{def_jordan_wigner_Y_matrices}) \\
\varepsilon &= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}}
&&(\because \text{the general formula above (with } r=M_{\mathrm{col}} \text{) and the definition of } \varepsilon \text{})
\end{aligned}`,
      ),
      paragraph([
        "Also, ",
        math(String.raw`\sigma_m^x`),
        " has ",
        math(String.raw`\sigma^x`),
        " in the ",
        math(String.raw`m`),
        "-th factor only and ",
        math(String.raw`I`),
        " in the other factors, and for ",
        math(String.raw`1\le m\le M_{\mathrm{col}}-1`),
        " (all factors other than the ",
        math(String.raw`m`),
        "-th and the ",
        math(String.raw`m+1`),
        "-th are ",
        math(String.raw`II=I`),
        ")",
      ]),
      displayMath(
        String.raw`\sigma_m^z\sigma_{m+1}^z
= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\overbrace{\sigma^z}^{m\text{th}}\boxtimes\overbrace{\sigma^z}^{(m+1)\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
\quad (\because \text{multiplication rule for Kronecker products})`,
      ),
      paragraph([
        "holds. Similarly, since ",
        math(String.raw`M_{\mathrm{col}}\ge 2`),
        ", the ",
        math(String.raw`1`),
        "st factor and the ",
        math(String.raw`M_{\mathrm{col}}`),
        "-th factor are different, so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_{M_{\mathrm{col}}}^z\sigma_1^z
&= \overbrace{\sigma^z}^{1\text{st}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-2}\boxtimes\overbrace{\sigma^z}^{M_{\mathrm{col}}\text{th}}
&& (\because \text{multiplication rule for Kronecker products})\\
&= \sigma_1^z\sigma_{M_{\mathrm{col}}}^z
&& (\because \text{multiplication rule for Kronecker products})
\end{aligned}`,
      ),
      paragraph([
        "Step 2: for ",
        math(String.raw`1\le m\le M_{\mathrm{col}}-1`),
        ", ",
        math(String.raw`Y_m Z_{m+1} = -i\,\sigma_m^z\sigma_{m+1}^z`),
        ". We compute factor by factor using the representations of Step 1.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y_m Z_{m+1}
&= \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^y}^{m\text{th}}\boxtimes I\boxtimes\cdots\boxtimes I\right)
   \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^x}^{m\text{th}}\boxtimes\overbrace{\sigma^z}^{(m+1)\text{th}}\boxtimes I\boxtimes\cdots\boxtimes I\right)
&& (\because \text{Step 1}) \\
&= \overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}
   \boxtimes\overbrace{(\sigma^y\sigma^x)}^{m\text{th}}\boxtimes\overbrace{(I\sigma^z)}^{(m+1)\text{th}}\boxtimes(II)\boxtimes\cdots\boxtimes(II)
&& (\because \text{multiplication rule for Kronecker products}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\overbrace{(-i\,\sigma^z)}^{m\text{th}}\boxtimes\overbrace{\sigma^z}^{(m+1)\text{th}}\boxtimes I\boxtimes\cdots\boxtimes I
&& (\because \sigma^x\sigma^x = I,\ \sigma^y\sigma^x = -i\,\sigma^z \text{ (Step 0)}) \\
&= (-i)\left(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\overbrace{\sigma^z}^{m\text{th}}\boxtimes\overbrace{\sigma^z}^{(m+1)\text{th}}\boxtimes I\boxtimes\cdots\boxtimes I\right)
&& (\because \text{linearity in the } m \text{-th factor over } \mathbb{C}\text{}) \\
&= -i\,\sigma_m^z\sigma_{m+1}^z
&& (\because \text{Step 1}) \\
\sigma_m^z\sigma_{m+1}^z
&= \bigl(i\cdot(-i)\bigr)\sigma_m^z\sigma_{m+1}^z
&& (\because\ i\cdot(-i)=1\text{ (arithmetic operations of complex numbers)})\\
&= i\bigl((-i)\sigma_m^z\sigma_{m+1}^z\bigr)
&& (\because\ \text{associativity of multiplication by complex numbers})\\
&= i\,Y_m Z_{m+1}
&& (\because\ \text{the equality of Step 2 above})
\qquad (1\le m\le M_{\mathrm{col}}-1)
\end{aligned}`,
      ),
      paragraph([
        "Step 3: the boundary term ",
        math(String.raw`\varepsilon\, Y_{M_{\mathrm{col}}} Z_1 = i\,\sigma_{M_{\mathrm{col}}}^z\sigma_1^z`),
        ". Here the Jordan--Wigner string ",
        math(String.raw`\sigma_1^x\cdots\sigma_{M_{\mathrm{col}}-1}^x`),
        " goes once around the periodic boundary, and since no string is attached on the side of ",
        math(String.raw`Z_1 = \sigma_1^z`),
        ", in the computation of Step 2 the ",
        math(String.raw`\sigma^x`),
        " in the ",
        math(String.raw`1`),
        "st factor would remain without cancelling. What cancels it is ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        ". Indeed, under ",
        math(String.raw`M_{\mathrm{col}}\ge 2`),
        ", computing the product of the 3 elements factor by factor (using the multiplication rule for Kronecker products twice) gives",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon\, Y_{M_{\mathrm{col}}} Z_1
&= \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}}\right)
   \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-1}\boxtimes\overbrace{\sigma^y}^{M_{\mathrm{col}}\text{th}}\right)
   \left(\overbrace{\sigma^z}^{1\text{st}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-1}\right)
&& (\because \text{Step 1}) \\
&= \overbrace{(\sigma^x\sigma^x\sigma^z)}^{1\text{st}}
   \boxtimes\overbrace{(\sigma^x\sigma^x I)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x I)}^{2\text{nd},\dots,(M_{\mathrm{col}}-1)\text{th}}
   \boxtimes\overbrace{(\sigma^x\sigma^y I)}^{M_{\mathrm{col}}\text{th}}
&& (\because \text{multiplication rule for Kronecker products}) \\
&= \overbrace{\sigma^z}^{1\text{st}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-2}\boxtimes\overbrace{(i\,\sigma^z)}^{M_{\mathrm{col}}\text{th}}
&& (\because \sigma^x\sigma^x = I,\ AI=A,\ \sigma^x\sigma^y = i\,\sigma^z \text{ (Step 0)}) \\
&= i\left(\overbrace{\sigma^z}^{1\text{st}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-2}\boxtimes\overbrace{\sigma^z}^{M_{\mathrm{col}}\text{th}}\right)
&& (\because \text{linearity in the } M_{\mathrm{col}} \text{-th factor over } \mathbb{C}\text{}) \\
&= i\,\sigma_{M_{\mathrm{col}}}^z\sigma_1^z
&& (\because \text{the last formula of Step 1})
\end{aligned}`,
      ),
      paragraph([
        "Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_{M_{\mathrm{col}}}^z\sigma_1^z
&= \bigl((-i)\cdot i\bigr)\sigma_{M_{\mathrm{col}}}^z\sigma_1^z
&& (\because\ (-i)\cdot i=1\text{ (arithmetic operations of complex numbers)})\\
&= (-i)\bigl(i\,\sigma_{M_{\mathrm{col}}}^z\sigma_1^z\bigr)
&& (\because\ \text{associativity of multiplication by complex numbers})\\
&= -i\,\varepsilon\, Y_{M_{\mathrm{col}}} Z_1
&& (\because\ \text{the equality of Step 3 above})
\end{aligned}`,
      ),
      paragraph([
        "Step 4: the expression for ",
        math(String.raw`V_1`),
        ". Writing the argument of the exponential in ",
        math(String.raw`V_1`),
        " of ",
        ref("first_transfer_matrix_pauli_form"),
        " with only the last term ",
        math(String.raw`\sigma_{M_{\mathrm{col}}}^z\sigma_{M_{\mathrm{col}}+1}^z = \sigma_{M_{\mathrm{col}}}^z\sigma_1^z`),
        " split off, using ",
        math(String.raw`\sigma_{M_{\mathrm{col}}+1}^z = \sigma_1^z`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
K_1\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z
&= K_1\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\right) + K_1\,\sigma_{M_{\mathrm{col}}}^z\sigma_1^z
&&(\because\ \sigma_{M_{\mathrm{col}}+1}^z=\sigma_1^z\ \text{is used to split off the last term of the finite sum}) \\
&= K_1\left(\sum_{m=1}^{M_{\mathrm{col}}-1} i\,Y_m Z_{m+1}\right) + K_1\left(-i\,\varepsilon\,Y_{M_{\mathrm{col}}} Z_1\right)
&&(\because \text{Step 2, Step 3}) \\
&= i K_1\left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_m Z_{m+1} - \varepsilon\, Y_{M_{\mathrm{col}}} Z_1\right)
&&(\because \mathbb{C}\text{-linear space } \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C}) \text{: distributivity of scalar multiplication}) \\
&= i K_1\left(Y_1Z_2 + Y_2Z_3 + \cdots + Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}} - \varepsilon\,Y_{M_{\mathrm{col}}} Z_1\right)
&&(\because\ \text{writing out the finite sum term by term})
\end{aligned}`,
      ),
      paragraph([
        "Since both sides are the same element of ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", the values of ",
        math(String.raw`\exp`),
        " are also equal, and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V_1
&= \exp\!\left(K_1\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\right)
&&(\because\ \blkref{first_transfer_matrix_pauli_form}) \\
&= \exp\!\left(i K_1 (Y_1 Z_2 + Y_2 Z_3 + \cdots + Y_{M_{\mathrm{col}}-1} Z_{M_{\mathrm{col}}} - \varepsilon Y_{M_{\mathrm{col}}} Z_1)\right)
&&(\because\ \text{the preceding equality of the exponents})
\end{aligned}`,
      ),
      paragraph(["This proves the claim."]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ、A_1⊗⋯⊗A_M 型の積を <def_kronecker> のクロネッカー積 A_1⊠⋯⊠A_M へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "原文の proof は「TODO」のみ。ここで証明を与えた。",
        "証明の過程で、原文の V_1 の定義に含まれていた虚数単位が誤りであることが判明したため、" +
          "<def_transfer_matrix_symbols> 側を訂正した（理由はそちらの conversion.notes を参照）。",
        "原文の statement は式のみで M の範囲・記号の出典が書かれていなかったため、M ≥ 2 と" +
          "参照先（<def_transfer_matrix_symbols>）を明示した（主張の内容自体は変えていない）。",
        "2026-09-02 の式変形統一で、Step 1 の帰納法と Z_m・Y_m・ε の三本の表示に行中の " +
          "\\quad (\\because …) で置かれていた根拠 6 行を、aligned の行末の根拠列へ揃えた。" +
          "内容・式変形・根拠・参照は変えていない。",
        "2026-09-02 の式変形統一で、Step 3 の境界項 εY_MZ_1 の鎖に行中の " +
          "\\quad (\\because …) で置かれていた根拠 5 行を、aligned の行末の根拠列へ揃えた。" +
          "内容・式変形・根拠・参照は変えていない。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。パウリ行列の指数表示を引く箇所の参照先を <first_transfer_matrix_pauli_form>・<second_transfer_matrix_pauli_form> にした。",
        "2026-11-01: Step 0 の 3 本の鎖で、2 つの事実を 1 段に束ねていた「行列のスカラー倍の定義」の段を、def_matrix_scalar_multiple を引く段と、ℂ の事実（0·z = 0、加法の単位元、z·0 = 0、積の単位元・可換律・結合律、multiply_by_minus_one、(-1)·(-1) = 1）を 1 段に 1 つずつ使う段に割った。「ℂ の四則」で複数の事実を束ねていた段も同じく割り、「2×2 行列の積の成分計算」「Pauli 行列の定義」を mat_mult・pauli_matrix_products へのラベル参照に替えた。主張は変えていない。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 証明の冒頭で σ^x, σ^y, σ^z と I を置く段落の出典と、Step 0 の 3 本の鎖の 1 行目（σ の成分）と最後の行（= ∓iσ^a）の根拠 6 行を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替え、I := I_{Mat(2,C)} は def_identity_matrix（n = 2）から引く形にした（Pauli 行列の定義を主張から分けたため）。σ^xσ^x = I を引く行は積の公式なので替えていない。式は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: Step 0 の 3 本の鎖で、左から足す 0_C と右から足す 0_C を「0_C は加法の単位元」の 1 行でまとめて消していた行を、左から足す 0_C（complex_zero_plus_is_original を 2 か所へ）と右から足す 0_C（complex_numbers_form_a_field の加法の単位元を 2 か所へ）の 2 行に分けた。complex_numbers_form_a_field が示すのは z + 0_C = z だけであるため。式の両端は不変。",
      ],
    },
  },
  {
    id: "transfer_matrix_003a_claim_V2_in_Z_Y",
    kind: "claim",
    origin: { path: "_old/typst/parts/004_転送行列/002_claim_V1V2をZYepsilonで表す.typ", ordinal: 3 },
    title: { tex: String.raw`V_2 \text{ expressed in terms of } Z, Y \text{}` },
    labels: ["V2_in_Z_Y"],
    lean: ["Ising2D.V2_in_Z_Y"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and consider the ",
        math(String.raw`V_2, Z_m, Y_m, K_2^*, s_2 \;(= \sinh 2K_2)`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ". Then, in ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ",",
      ]),
      displayMath(
        String.raw`V_2 = (2s_2)^{M_{\mathrm{col}}/2} \exp\!\left(i K_2^* (Z_1 Y_1 + Z_2 Y_2 + \cdots + Z_{M_{\mathrm{col}}} Y_{M_{\mathrm{col}}})\right)`,
      ),
      paragraph([
        "holds (where ",
        math(String.raw`i \in \mathbb{C}`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Strategy of the proof: we show that the arguments of ",
        math(String.raw`\exp`),
        " are equal as elements of ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ". In what follows, let ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z`),
        " be the Pauli matrices of ",
        ref("def_pauli_matrices"),
        " and ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        "). We use the multiplication rule for Kronecker products (",
        ref("kronecker_product_rule"),
        " (1)) and the ",
        math(String.raw`\mathbb{C}`),
        "-linearity in each factor (",
        ref("kronecker_multilinear"),
        ").",
      ]),
      paragraph([
        "Step 0: we verify the single-site product ",
        math(String.raw`\sigma^z\sigma^y=-i\,\sigma^x`),
        " by computing entries.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z\sigma^y
&= \begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&-i\\i&0\end{pmatrix}
&& (\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}1\cdot0+0\cdot i & 1\cdot(-i)+0\cdot0 \\ 0\cdot0+(-1)\cdot i & 0\cdot(-i)+(-1)\cdot0\end{pmatrix}
&& (\because \blkref{mat_mult}) \\
&= \begin{pmatrix}1\cdot0+0 & 1\cdot(-i)+0 \\ 0+(-1)\cdot i & 0+(-1)\cdot0\end{pmatrix}
&& (\because \blkref{complex_zero_times_is_zero}) \\
&= \begin{pmatrix}1\cdot0+0 & 1\cdot(-i)+0 \\ (-1)\cdot i & (-1)\cdot0\end{pmatrix}
&& \bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to (-1)\cdot i,\ (-1)\cdot0)\ \text{applied at 2 places}\bigr) \\
&= \begin{pmatrix}1\cdot0 & 1\cdot(-i) \\ (-1)\cdot i & (-1)\cdot0\end{pmatrix}
&& (\because 0_{\mathbb{C}}\ \text{is the additive identity (applied to the 0 added on the right, at 2 places); }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}0 & 1\cdot(-i) \\ (-1)\cdot i & 0\end{pmatrix}
&& (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot0 & 1\cdot(-i) \\ (-1)\cdot i & (-i)\cdot0\end{pmatrix}
&& (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot1 \\ (-1)\cdot i & (-i)\cdot0\end{pmatrix}
&& (\because \text{commutativity of multiplication; }\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot1 \\ -i & (-i)\cdot0\end{pmatrix}
&& (\because \blkref{multiply_by_minus_one}) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot1 \\ (-i)\cdot1 & (-i)\cdot0\end{pmatrix}
&& (\because 1_{\mathbb{C}}\ \text{is the multiplicative identity; }\blkref{complex_numbers_form_a_field}) \\
&= -i\begin{pmatrix}0&1\\1&0\end{pmatrix}
&& (\because \blkref{def_matrix_scalar_multiple}) \\
&= -i\,\sigma^x
&& (\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
      paragraph([
        "Step 1: representation of ",
        math(String.raw`Z_m,Y_m,\sigma_m^x`),
        " by Kronecker products. First, for ",
        math(String.raw`1\le r\le M_{\mathrm{col}}`),
        " and ",
        math(String.raw`a_1,\dots,a_r\in\{x,y,z\}`),
        ",",
      ]),
      displayMath(
        String.raw`\sigma_1^{a_1}\cdots\sigma_r^{a_r}
= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_r}\boxtimes
\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-r}`,
      ),
      paragraph([
        "holds. The case ",
        math(String.raw`r=1`),
        " is the definition in ",
        ref("def_transfer_matrix_symbols"),
        ". Assuming that it holds for ",
        math(String.raw`r`),
        " and multiplying by ",
        math(String.raw`\sigma_{r+1}^{a_{r+1}}`),
        " from the right, we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_1^{a_1}\cdots\sigma_r^{a_r}\sigma_{r+1}^{a_{r+1}}
&= \left(\sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_r}\boxtimes I\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes I\boxtimes\overbrace{\sigma^{a_{r+1}}}^{(r+1)\text{th}}\boxtimes I\boxtimes\cdots\boxtimes I\right)
&& (\because \text{induction hypothesis and the definition of the site operators}) \\
&= (\sigma^{a_1}I)\boxtimes\cdots\boxtimes(\sigma^{a_r}I)\boxtimes(I\sigma^{a_{r+1}})\boxtimes(II)\boxtimes\cdots\boxtimes(II)
&& (\because \text{multiplication rule for Kronecker products}) \\
&= \sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_{r+1}}\boxtimes
   \overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-(r+1)}
&& (\because AI=IA=A)
\end{aligned}`,
      ),
      paragraph(["Hence the general formula holds by induction. Applying it to the definitions gives"]),
      displayMath(
        String.raw`\begin{aligned}
Z_m &= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{\sigma^z}^{m\text{th}}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}, \\
Y_m &= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}
\boxtimes\overbrace{\sigma^y}^{m\text{th}}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}, \\
\sigma_m^x &= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}
\boxtimes\overbrace{\sigma^x}^{m\text{th}}
\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
\end{aligned}
\quad (\because \text{the general formula and the definition of the site operators})`,
      ),
      paragraph([
        "Step 2: for ",
        math(String.raw`1\le m\le M_{\mathrm{col}}`),
        ", ",
        math(String.raw`Z_mY_m=-i\,\sigma_m^x`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_mY_m
&= \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^z\boxtimes I\boxtimes\cdots\boxtimes I\right)
   \left(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^y\boxtimes I\boxtimes\cdots\boxtimes I\right)
&& (\because \text{Step 1}) \\
&= \overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}\boxtimes(\sigma^z\sigma^y)\boxtimes(II)\boxtimes\cdots\boxtimes(II)
&& (\because \text{multiplication rule for Kronecker products}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(-i\,\sigma^x)\boxtimes I\boxtimes\cdots\boxtimes I
&& (\because \sigma^x\sigma^x=I\ \text{(}\blkref{pauli_matrix_products}\text{) and Step 0}) \\
&= -i\,\sigma_m^x
&& (\because \text{complex linearity in the }m\text{-th factor and Step 1})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma_m^x
&= \bigl(i\cdot(-i)\bigr)\sigma_m^x
&& (\because i\cdot(-i)=1) \\
&= i\bigl((-i)\sigma_m^x\bigr)
&& (\because \text{associativity of multiplication by complex numbers}) \\
&= i\,Z_mY_m
&& (\because \text{Step 2})
\end{aligned}`,
      ),
      paragraph([
        "Step 3: the expression for ",
        math(String.raw`V_2`),
        ". The argument of the exponential is",
      ]),
      displayMath(
        String.raw`\begin{aligned}
K_2^*\left(\sigma_1^x+\cdots+\sigma_{M_{\mathrm{col}}}^x\right)
&= K_2^*\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x
&& (\because \text{writing the finite sum in}\ \textstyle\sum\ \text{notation}) \\
&= K_2^*\sum_{m=1}^{M_{\mathrm{col}}}i\,Z_mY_m
&& (\because \text{applying the equality right after Step 2 to each term}) \\
&= iK_2^*\left(Z_1Y_1+\cdots+Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}\right)
&& (\because \text{distributivity of scalar multiplication, and writing out the finite sum term by term})
\end{aligned}`,
      ),
      paragraph([
        "Applying the matrix exponential to both sides and using the Pauli-matrix form of ",
        math(String.raw`V_2`),
        " in ",
        ref("second_transfer_matrix_pauli_form"),
        " and the definition ",
        math(String.raw`s_2=\sinh 2K_2`),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V_2
&= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(K_2^*(\sigma_1^x+\cdots+\sigma_{M_{\mathrm{col}}}^x)\right)
&& (\because \blkref{second_transfer_matrix_pauli_form}) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(K_2^*(\sigma_1^x+\cdots+\sigma_{M_{\mathrm{col}}}^x)\right)
&& (\because s_2=\sinh 2K_2) \\
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*(Z_1Y_1+\cdots+Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}})\right)
&& (\because \text{the preceding equality of the exponents})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "旧ブロックは独立した V1 と V2 の二等式を一つの主張へ束ねていたため、一ブロック一主張の規約に従って V2 の等式を分離した。",
        "抽象テンソル積を使わず、具体的なクロネッカー積と二次 Pauli 行列の成分計算だけで証明した。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。パウリ行列の指数表示を引く箇所の参照先を <first_transfer_matrix_pauli_form>・<second_transfer_matrix_pauli_form> にした。",
        "2026-11-01: Step 0 の鎖で、2 つの事実を 1 段に束ねていた「行列のスカラー倍の定義」の段を、def_matrix_scalar_multiple を引く段と、ℂ の事実（0·z = 0、加法の単位元、z·0 = 0、積の単位元・可換律、multiply_by_minus_one）を 1 段に 1 つずつ使う段に割った。「ℂ の四則」で複数の事実を束ねていた段も同じく割り、「2×2 行列の積の成分計算」「Pauli 行列の定義」を mat_mult・pauli_matrix_products へのラベル参照に替えた。主張は変えていない。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 証明の冒頭で σ^x, σ^y, σ^z と I を置く段落の出典と、Step 0 の鎖の 1 行目（σ の成分）と最後の行（= -iσ^x）の根拠 2 行を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替え、I := I_{Mat(2,C)} は def_identity_matrix（n = 2）から引く形にした（Pauli 行列の定義を主張から分けたため）。式は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: Step 0 の鎖で、左から足す 0_C（第 2 行）と右から足す 0_C（第 1 行）を「0_C は加法の単位元」の 1 行でまとめて消していた行を、左から足す 0_C（complex_zero_plus_is_original を 2 か所へ）と右から足す 0_C（complex_numbers_form_a_field の加法の単位元を 2 か所へ）の 2 行に分けた。complex_numbers_form_a_field が示すのは z + 0_C = z だけであるため。式の両端は不変。",
        "2026-12-06: Step 2 の第 3 行は、本文で示した σ^xσ^x = I を参照なしで使っていたので、pauli_matrix_products の参照を足した。式は不変。",
      ],
    },
  },
  {
    id: "transfer_matrix_004_definition_eigenspace_even_of_epsilon",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 4 },
    title: { tex: String.raw`\varepsilon\text{: the set of eigenvectors for the eigenvalue }+1\text{}` },
    labels: ["def_even_eigenvectors_of_epsilon"],
    lean: ["Ising2D.evenEigenvectors"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        " and consider ",
        math(String.raw`\varepsilon\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ". We let ",
        math(String.raw`\varepsilon`),
        " act on complex vectors with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " entries by the usual product of a matrix and a column vector of ",
        ref("mat_mult"),
        ", and define",
      ]),
      displayMath(
        String.raw`\mathcal{F}^{(+)}
:=\left\{f\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\;\middle|\;\varepsilon f=f\right\}`,
      ),
      paragraph([
        "That is, ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " is the set of complex vectors that are unchanged when multiplied from the left by the global spin-flip matrix.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "二つの固有ベクトル集合と二つの部分空間性を束ねていたブロックから、固有値 +1 の集合定義だけを分離した。",
        "抽象線型写像 end(ε) を経由せず、2^M 次複素行列 ε と数ベクトルの積で定義した。",
      ],
    },
  },
  {
    id: "transfer_matrix_004b_claim_epsilon_square_and_eigenvalues",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 4 },
    title: { tex: String.raw`\varepsilon\text{ squared}` },
    labels: ["epsilon_square_and_eigenvalues", "epsilon_square_identity"],
    lean: ["Ising2D.epsilon_mul_self", "Ising2D.epsilon_square_and_eigenvalues_kronecker_form"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`\varepsilon\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", we have",
      ]),
      displayMath(String.raw`\varepsilon^2=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
    ],
    proof: [
      paragraph([
        "First, we use the shorthand ",
        math(String.raw`I:=I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " and set ",
        math(String.raw`P_0:=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " and ",
        math(String.raw`P_r:=\sigma_1^x\cdots\sigma_r^x\ (1\leq r\leq M_{\mathrm{col}})`),
        ". For each ",
        math(String.raw`r\in\{0,\dots,M_{\mathrm{col}}\}`),
        ", we show",
      ]),
      displayMath(
        String.raw`P_r
=\underbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}_{r}
 \boxtimes
 \underbrace{I\boxtimes\cdots\boxtimes I}_{M_{\mathrm{col}}-r}`,
      ),
      paragraph([
        "Here, parts with zero factors are not written. In the case ",
        math(String.raw`r=0`),
        ", repeated use of ",
        ref("kronecker_product_rule"),
        " (2) shows that the right-hand side is ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}=P_0`),
        ". Assume that this formula holds for some ",
        math(String.raw`r\in\{0,\dots,M_{\mathrm{col}}-1\}`),
        ". Then, since ",
        math(String.raw`r+1\leq M_{\mathrm{col}}`),
        ", by the definition of the site operators and ",
        ref("kronecker_product_rule"),
        " (1)(2),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P_{r+1}=P_r\sigma_{r+1}^x
&=\left(
   \underbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}_{r}
   \boxtimes
   \underbrace{I\boxtimes\cdots\boxtimes I}_{M_{\mathrm{col}}-r}
  \right)
  \left(
   \underbrace{I\boxtimes\cdots\boxtimes I}_{r}
   \boxtimes\sigma^x\boxtimes
   \underbrace{I\boxtimes\cdots\boxtimes I}_{M_{\mathrm{col}}-r-1}
  \right)
&&(\because\ \text{induction hypothesis and the definition of}\ \sigma_{r+1}^x\ \text{})\\
&=\underbrace{(\sigma^x I)\boxtimes\cdots\boxtimes(\sigma^x I)}_{r}
  \boxtimes(I\sigma^x)\boxtimes
  \underbrace{(II)\boxtimes\cdots\boxtimes(II)}_{M_{\mathrm{col}}-r-1}
&&(\because\ \text{multiplication rule for Kronecker products})\\
&=\underbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}_{r+1}
  \boxtimes
  \underbrace{I\boxtimes\cdots\boxtimes I}_{M_{\mathrm{col}}-r-1}
&&(\because\ \sigma^x I=I\sigma^x=\sigma^x\ \text{and}\ II=I).
\end{aligned}`,
      ),
      paragraph([
        "Hence the general formula holds by finite induction. From ",
        math(String.raw`r=M_{\mathrm{col}}`),
        " and the definition ",
        math(String.raw`\varepsilon=\sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        " in ",
        ref("def_transfer_matrix_symbols"),
        ", we obtain ",
        math(String.raw`\varepsilon=\sigma^x\boxtimes\cdots\boxtimes\sigma^x`),
        ". Therefore, by ",
        math(String.raw`\sigma^x\sigma^x = I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " of ",
        ref("pauli_matrix_products"),
        " and ",
        ref("kronecker_product_rule"),
        " (1)(2),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon^2
&= (\sigma^x\boxtimes\cdots\boxtimes\sigma^x)(\sigma^x\boxtimes\cdots\boxtimes\sigma^x)
&&(\because\ \varepsilon=\sigma^x\boxtimes\cdots\boxtimes\sigma^x)\\
&= (\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)
&&(\because\ \text{multiplication rule for Kronecker products})\\
&= \underbrace{I_{\mathrm{Mat}(2,\mathbb{C})}\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}}_{M_{\mathrm{col}}}
&&(\because\ \sigma^x\sigma^x=I_{\mathrm{Mat}(2,\mathbb{C})}\ \text{applied simultaneously to each factor})\\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \text{identity rule for Kronecker products})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: ["全スピン反転行列の二乗と固有値候補を、一ブロック一主張になるよう分離した。"],
    },
  },
  {
    id: "transfer_matrix_006_claim_V1_restriction_to_eigenspaces",
    kind: "claim",
    standing: "mainTheorem",
    origin: { path: "_old/typst/parts/004_転送行列/005_claim_V1の固有空間への制限.typ", ordinal: 6 },
    title: { tex: String.raw`V_1 \text{: restriction to }\mathcal{F}^{(+)}\text{}` },
    labels: ["V1_restriction_to_eigenspaces"],
    lean: ["Ising2D.V1_restriction_to_eigenspaces"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`V_1`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", ",
        math(String.raw`\mathbf{end}`),
        " of ",
        ref("def_end_iso"),
        ", and ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " of ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", we have",
      ]),
      displayMath(
        String.raw`\left(\mathbf{end}(V_1)\right)\big|_{\mathcal{F}^{(+)}}
= \left(\mathbf{end}\!\left(\exp\!\left(i K_1 (Y_1 Z_2 + \cdots + Y_{M_{\mathrm{col}}-1} Z_{M_{\mathrm{col}}} - Y_{M_{\mathrm{col}}} Z_1)\right)\right)\right)\big|_{\mathcal{F}^{(+)}}`,
      ),
      paragraph([
        "This means that both sides agree as maps from ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " to ",
        math(String.raw`\mathcal{F}`),
        " (within this proof we write ",
        math(String.raw`V_1^{(+)}`),
        " as shorthand for the ",
        math(String.raw`\exp(\cdots)`),
        " on the right-hand side).",
      ]),
    ],
    proof: [
      paragraph([
        "We fix the notation. By ",
        ref("V1_in_Z_Y_epsilon"),
        ", ",
        math(String.raw`V_1 = \exp(G)`),
        ", and by the shorthand above, ",
        math(String.raw`V_1^{(+)} = \exp(G^{(+)})`),
        ". Here",
      ]),
      displayMath(
        String.raw`\begin{aligned}
W &:= Y_{M_{\mathrm{col}}} Z_1 \ \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C}) \\
G &:= i K_1\left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_m Z_{m+1} - \varepsilon W\right) \ \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C}) \\
G^{(+)} &:= i K_1\left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_m Z_{m+1} - W\right) \ \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})
\end{aligned}`,
      ),
      paragraph([
        "In what follows, for ",
        math(String.raw`A \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " we write ",
        math(String.raw`\hat{A} := \mathbf{end}(A) \in \mathrm{End}(\mathcal{F})`),
        ". By ",
        ref("end_is_algebra_isomorphism"),
        ", ",
        math(String.raw`\widehat{AB} = \hat{A}\circ\hat{B}`),
        ", and ",
        math(String.raw`A \mapsto \hat{A}`),
        " is ",
        math(String.raw`\mathbb{C}`),
        "-linear.",
      ]),
      paragraph([
        "Step 1: ",
        math(String.raw`\varepsilon`),
        " anticommutes with each ",
        math(String.raw`Z_m, Y_m`),
        " (",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        "). That is,",
      ]),
      displayMath(
        String.raw`\varepsilon Z_m = -\,Z_m\varepsilon, \qquad \varepsilon Y_m = -\,Y_m\varepsilon`,
      ),
      paragraph([
        "Under the same representation by Kronecker products as in Step 1 of the proof of ",
        ref("V1_in_Z_Y_epsilon"),
      ]),
      displayMath(
        String.raw`\varepsilon = \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}},\qquad
Z_m = \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^z}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m},\qquad
Y_m = \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^y}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}`,
      ),
      paragraph([
        "we apply ",
        ref("tensor_anticommutation_from_single_site"),
        " to ",
        math(String.raw`X=\varepsilon`),
        ", ",
        math(String.raw`Y=Z_m`),
        ". The pair ",
        math(String.raw`(x_k,y_k)`),
        " of the ",
        math(String.raw`k`),
        "-th factors is",
      ]),
      list([
        [
          math(String.raw`(\sigma^x,\sigma^x)`),
          " when ",
          math(String.raw`k<m`),
          "; they commute since ",
          math(String.raw`\sigma^x\sigma^x = \sigma^x\sigma^x`),
          ".",
        ],
        [
          math(String.raw`(\sigma^x,\sigma^z)`),
          " when ",
          math(String.raw`k=m`),
          "; they anticommute by ",
          math(String.raw`\sigma^z\sigma^x = -\,\sigma^x\sigma^z`),
          " of ",
          ref("pauli_matrix_products"),
          ".",
        ],
        [
          math(String.raw`(\sigma^x,I)`),
          " when ",
          math(String.raw`k>m`),
          "; they commute since ",
          math(String.raw`I\sigma^x = \sigma^x I`),
          ".",
        ],
      ]),
      paragraph([
        "and exactly one site (",
        math(String.raw`k=m`),
        ") anticommutes, so ",
        math(String.raw`[\varepsilon, Z_m]_+ = \varepsilon Z_m + Z_m\varepsilon = 0`),
        ", that is, ",
        math(String.raw`\varepsilon Z_m = -Z_m\varepsilon`),
        ". For ",
        math(String.raw`Y_m`),
        " as well, the pair at ",
        math(String.raw`k=m`),
        " is ",
        math(String.raw`(\sigma^x,\sigma^y)`),
        ", which anticommutes by ",
        math(String.raw`\sigma^y\sigma^x = -\,\sigma^x\sigma^y`),
        " of ",
        ref("pauli_matrix_products"),
        ", and the other sites commute in the same way, so ",
        math(String.raw`\varepsilon Y_m = -Y_m\varepsilon`),
        ".",
      ]),
      paragraph([
        "Step 2: ",
        math(String.raw`\varepsilon`),
        " commutes with ",
        math(String.raw`W`),
        ", with each ",
        math(String.raw`Y_mZ_{m+1}`),
        ", with ",
        math(String.raw`\varepsilon W`),
        ", and with ",
        math(String.raw`G, G^{(+)}`),
        ". Indeed, for ",
        math(String.raw`a,b\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", using Step 1 twice, we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon (Y_a Z_b)
&= (\varepsilon Y_a) Z_b
&&(\because\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})\ \text{: associativity of the product})\\
&= (-Y_a\varepsilon)Z_b
&&(\because\ \text{Step 1: }\ \varepsilon Y_a = -Y_a\varepsilon)\\
&= -\left(Y_a\varepsilon\right)Z_b
&&(\because\ \text{commutativity of scalar multiplication with the product})\\
&= -Y_a(\varepsilon Z_b)
&&(\because\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})\ \text{: associativity of the product})\\
&= -Y_a(-Z_b\varepsilon)
&&(\because\ \text{Step 1: }\ \varepsilon Z_b = -Z_b\varepsilon)\\
&= (Y_a Z_b)\varepsilon
&&(\because\ \text{commutativity of scalar multiplication with the product, and}\ -(-1)=1)
\end{aligned}`,
      ),
      paragraph([
        "In particular, ",
        math(String.raw`\varepsilon W = W\varepsilon`),
        " and ",
        math(String.raw`\varepsilon(Y_mZ_{m+1}) = (Y_mZ_{m+1})\varepsilon`),
        ". Also,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon(\varepsilon W)
&= \varepsilon(W\varepsilon)
&&(\because\ \text{shown above:}\ \varepsilon W = W\varepsilon)\\
&= (\varepsilon W)\varepsilon
&&(\because\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})\ \text{: associativity of the product})
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`G, G^{(+)}`),
        " are both ",
        math(String.raw`\mathbb{C}`),
        "-linear combinations of elements commuting with ",
        math(String.raw`\varepsilon`),
        ", and by bilinearity of the product, ",
        math(String.raw`\varepsilon G = G\varepsilon`),
        " and ",
        math(String.raw`\varepsilon G^{(+)} = G^{(+)}\varepsilon`),
        ".",
      ]),
      paragraph([
        "Step 3: ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " is invariant under ",
        math(String.raw`\hat{W}, \hat{G}, \hat{G}^{(+)}`),
        ". Each ",
        math(String.raw`A \in \{W, G, G^{(+)}\}`),
        " satisfies ",
        math(String.raw`\varepsilon A = A\varepsilon`),
        " by Step 2, so by (2) of ",
        ref("end_is_algebra_isomorphism"),
        " the following holds.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{\varepsilon}\circ\hat{A}
&= \widehat{\varepsilon A}
&&(\because\ \mathbf{end}\ \text{preserves products})\\
&= \widehat{A\varepsilon}
&&(\because\ \text{Step 2: }\ \varepsilon A = A\varepsilon)\\
&= \hat{A}\circ\hat{\varepsilon}
&&(\because\ \mathbf{end}\ \text{preserves products})
\end{aligned}`,
      ),
      paragraph([
        "Therefore, for ",
        math(String.raw`f\in\mathcal{F}^{(+)}`),
        " (that is, ",
        math(String.raw`\hat{\varepsilon}f = f`),
        "),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{\varepsilon}\left(\hat{A}f\right)
&= \hat{A}\left(\hat{\varepsilon}f\right)
&&(\because\ \hat{\varepsilon}\circ\hat{A} = \hat{A}\circ\hat{\varepsilon})\\
&= \hat{A}f
&&(\because\ f\in\mathcal{F}^{(+)}\ \text{, that is,}\ \hat{\varepsilon}f = f\ \text{ (}\blkref{end_agrees_with_matrix_vector_product}\text{)})
\end{aligned}`,
      ),
      paragraph([
        "and by ",
        ref("end_agrees_with_matrix_vector_product"),
        ", ",
        math(String.raw`\hat{A}f \in \mathcal{F}^{(+)}`),
        ".",
      ]),
      paragraph([
        "Step 4: for ",
        math(String.raw`f\in\mathcal{F}^{(+)}`),
        ", ",
        math(String.raw`\hat{G}f = \hat{G}^{(+)}f`),
        ". First, in ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
G-G^{(+)}
&=iK_1\left(\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}-\varepsilon W\right)
  -iK_1\left(\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}- W\right)
&&\left(\because\ G,G^{(+)}\ \text{: their definitions}\right)\\
&=iK_1\left(
  \left(\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}-\varepsilon W\right)
  -\left(\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}- W\right)
\right)
&&\left(\because\ \text{distributivity of scalar multiplication}\right)\\
&=iK_1\left(-\varepsilon W+ W\right)
&&\left(\because\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb C)\ \text{: the arithmetic operations of addition}\right)
\end{aligned}`,
      ),
      paragraph([
        "By the linearity and (2) of ",
        ref("end_is_algebra_isomorphism"),
        ", ",
        math(String.raw`\widehat{\varepsilon W} = \hat{\varepsilon}\circ\hat{W}`),
        ", so using ",
        math(String.raw`\hat{W}f\in\mathcal{F}^{(+)}`),
        " from Step 3,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\hat{G} - \hat{G}^{(+)}\right)f
&= \left(\widehat{G-G^{(+)}}\right)f
&&(\because\ \mathbf{end}\ \text{: linearity (the image of a difference is the difference of the images)})\\
&= \left(\widehat{iK_1\left(-\varepsilon W+ W\right)}\right)f
&&(\because\ \text{the expression shown above for}\ G-G^{(+)}\ \text{})\\
&= i K_1\left(-\widehat{\varepsilon W} + \hat{W}\right)f
&&(\because\ \mathbf{end}\ \text{: linearity})\\
&= i K_1\left(-\hat{\varepsilon}\!\left(\hat{W}f\right) + \hat{W}f\right)
&&(\because\ \widehat{\varepsilon W} = \hat{\varepsilon}\circ\hat{W}\ \text{ (}\mathbf{end}\ \text{preserves products), and writing out the values of the maps})\\
&= i K_1\left(-\hat{W}f + \hat{W}f\right)
&&(\because\ \hat{W}f\in\mathcal{F}^{(+)}\ \text{gives}\ \hat{\varepsilon}(\hat{W}f) = \hat{W}f\text{ (Step 3, }\blkref{end_agrees_with_matrix_vector_product}\text{)})\\
&= i K_1\cdot 0
&&(\because\ -x + x = 0)\\
&= 0
&&(\because\ \text{a scalar multiple of the zero vector is the zero vector})
\end{aligned}`,
      ),
      paragraph([
        "holds. Therefore ",
        math(String.raw`\hat{G}f = \hat{G}^{(+)}f`),
        ".",
      ]),
      paragraph([
        "Step 5: for ",
        math(String.raw`n\in\mathbb{Z}_{\geq 0}`),
        " and ",
        math(String.raw`f\in\mathcal{F}^{(+)}`),
        ", ",
        math(String.raw`\hat{G}^{\,n}f = \left(\hat{G}^{(+)}\right)^{n}f`),
        " (",
        math(String.raw`\hat{G}^{\,0} := \mathrm{id}_{\mathcal{F}}`),
        "). We prove this by induction on ",
        math(String.raw`n`),
        ". For ",
        math(String.raw`n=0`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{G}^{\,0}f
&= \mathrm{id}_{\mathcal F}(f)
&&(\because\ \text{the definition of the zeroth power of a map})\\
&= f
&&(\because\ \text{the definition of the identity map})\\
&= \mathrm{id}_{\mathcal F}(f)
&&(\because\ \text{the definition of the identity map})\\
&= \left(\hat{G}^{(+)}\right)^{0}f
&&(\because\ \text{the definition of the zeroth power of a map})
\end{aligned}`,
      ),
      paragraph([
        "Suppose the claim holds for ",
        math(String.raw`n`),
        " and take ",
        math(String.raw`f\in\mathcal{F}^{(+)}`),
        ". By Step 4, ",
        math(String.raw`g := \hat{G}f = \hat{G}^{(+)}f`),
        ", and by Step 3, ",
        math(String.raw`g\in\mathcal{F}^{(+)}`),
        ", so the induction hypothesis can be applied to ",
        math(String.raw`g`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{G}^{\,n+1}f
&= \hat{G}^{\,n}\!\left(\hat{G}f\right)
&&(\because\ \text{the definition of powers of a map})\\
&= \hat{G}^{\,n}g
&&(\because\ g := \hat{G}f)\\
&= \left(\hat{G}^{(+)}\right)^{n}g
&&(\because\ \text{applying the induction hypothesis to}\ g\in\mathcal{F}^{(+)}\ \text{})\\
&= \left(\hat{G}^{(+)}\right)^{n}\!\left(\hat{G}^{(+)}f\right)
&&(\because\ \text{Step 4: }\ g = \hat{G}^{(+)}f)\\
&= \left(\hat{G}^{(+)}\right)^{n+1}f
&&(\because\ \text{the definition of powers of a map})
\end{aligned}`,
      ),
      paragraph([
        "Step 6: lifting to ",
        math(String.raw`\exp`),
        ". We apply ",
        ref("end_preserves_matrix_exponential"),
        " to ",
        math(String.raw`A=G`),
        " and ",
        math(String.raw`A=G^{(+)}`),
        ". For any ",
        math(String.raw`f\in\mathcal{F}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\mathbf{end}(V_1)\right)(f)
&= \left(\mathbf{end}(\exp(G))\right)(f)
&&\left(\because\ V_1=\exp(G)\right)\\
&= \lim_{N\to\infty}\sum_{n=0}^{N}\frac{1}{n!}\hat{G}^{\,n}f
&&\left(\because\ \text{preservation of the exponential function between the matrix form and the linear-map form}\right),
\end{aligned}`,
      ),
      paragraph(["and"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\mathbf{end}\!\left(V_1^{(+)}\right)\right)(f)
&= \left(\mathbf{end}\!\left(\exp\!\left(G^{(+)}\right)\right)\right)(f)
&&\left(\because\ V_1^{(+)}=\exp(G^{(+)})\right)\\
&= \lim_{N\to\infty}\sum_{n=0}^{N}\frac{1}{n!}\left(\hat{G}^{(+)}\right)^{n}f
&&\left(\because\ \text{preservation of the exponential function between the matrix form and the linear-map form}\right)
\end{aligned}`,
      ),
      paragraph([
        "hold. This is the only place where we pass to an analytic operation (the limit of an infinite series over ",
        math(String.raw`\mathbb{C}`),
        "); Steps 1 to 5 are all algebraic equalities among finitely many elements.",
      ]),
      paragraph([
        "Now take any ",
        math(String.raw`f\in\mathcal{F}^{(+)}`),
        ". By Step 5, for each ",
        math(String.raw`N\in\mathbb{Z}_{\geq 0}`),
        " the partial sums agree:",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_N := \sum_{n=0}^{N}\frac{1}{n!}\hat{G}^{\,n}f
&= \sum_{n=0}^{N}\frac{1}{n!}\left(\hat{G}^{(+)}\right)^{n}f
&&(\because\ \text{applying Step 5 to each}\ n\in\{0,\dots,N\}\ \text{})\\
&=: S_N^{(+)}
&&(\because\ S_N^{(+)}\ \text{: its definition})
\end{aligned}`,
      ),
      paragraph([
        "By the pointwise convergence above, ",
        math(String.raw`S_N \to \left(\mathbf{end}(V_1)\right)(f)`),
        " and ",
        math(String.raw`S_N^{(+)} = S_N \to \left(\mathbf{end}(V_1^{(+)})\right)(f)`),
        ". If one and the same sequence of points has two limits ",
        math(String.raw`\alpha,\beta`),
        ", the triangle inequality for the norm and the definition of the limit give the following chain. We use the nonnegativity, the triangle inequality, and the nondegeneracy of the norm from ",
        ref("matrix_norm_triangle_inequality"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&\leq \|\alpha-\beta\|
&&\left(\because\ \text{nonnegativity of the norm}\right)\\
&\leq \|\alpha-S_N\|+\|S_N-\beta\|
&&\left(\because\ \alpha-\beta=(\alpha-S_N)+(S_N-\beta)\ \text{and the triangle inequality}\right)\\
&\longrightarrow 0
&&\left(\because\ S_N\to\alpha\ \text{and}\ S_N\to\beta\right).
\end{aligned}`,
      ),
      paragraph(["Hence we obtain the following chain."]),
      displayMath(
        String.raw`\begin{aligned}
\|\alpha-\beta\|
&=0
&&\left(\because\ 0\leq\|\alpha-\beta\|\leq\|\alpha-S_N\|+\|S_N-\beta\|\to0\right)\\
\alpha
&=\beta
&&\left(\because\ \|\alpha-\beta\|=0\ \text{implies}\ \alpha-\beta=0\right).
\end{aligned}`,
      ),
      paragraph(["Therefore"]),
      displayMath(
        String.raw`\begin{aligned}
\left(\mathbf{end}(V_1)\right)f
&= \left(\mathbf{end}\!\left(V_1^{(+)}\right)\right)f
&&(\because\ \text{uniqueness of the limit of the same sequence of points}\ S_N = S_N^{(+)}\ \text{})
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`f\in\mathcal{F}^{(+)}`),
        " was arbitrary, as maps on ",
        math(String.raw`\mathcal{F}^{(+)}`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\mathbf{end}(V_1)\right)\big|_{\mathcal{F}^{(+)}}
&= \left(\mathbf{end}\!\left(V_1^{(+)}\right)\right)\big|_{\mathcal{F}^{(+)}}
&&(\because\ \text{the equality above holds for every}\ f\in\mathcal{F}^{(+)}\ \text{})\\
&= \left(\mathbf{end}\!\left(\exp\!\left(i K_1 (Y_1 Z_2 + \cdots + Y_{M_{\mathrm{col}}-1} Z_{M_{\mathrm{col}}} - Y_{M_{\mathrm{col}}} Z_1)\right)\right)\right)\big|_{\mathcal{F}^{(+)}}
&&(\because\ V_1^{(+)}\ \text{: its definition})
\end{aligned}`,
      ),
      paragraph(["has been shown."]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ、A_1⊗⋯⊗A_M 型の積を <def_kronecker> のクロネッカー積 A_1⊠⋯⊠A_M へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "原文の proof は「TODO」のみ。ここで証明を与えた。",
        "証明には end が単位的代数の同型であること（積の保存）が必要であり、原文のように" +
          "「線型同型を一つ取る」だけでは Step 3・Step 4 が成立しない。<def_end_iso> を書き換えた理由はそちら参照。",
        "原文の statement は式のみで、両辺が F^{(±)} 上の写像として一致するという意味であることと" +
          "M の範囲が書かれていなかったため明示した（主張の内容自体は変えていない）。",
        "式変形の書き方の統一（2026-08-14）: 同一の点列の極限の一意性を散文中で圧縮していた箇所を、" +
          "三角不等式・二つの収束・ノルム零からの一致を一行ずつ根拠付きで示す鎖へ開いた。内容は変えていない。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-12-06: F^{(+)} に入ることと \\hat{ε}g = g を行き来する 3 か所（Step 3 の鎖の 2 行目と結論、Step 4 の Step 3 を引く行）に end_agrees_with_matrix_vector_product の参照を足した（F^{(+)} は行列とベクトルの積で定めた集合で、end の値との一致はこの主張による）。式は不変。",
      ],
    },
  },
  {
    id: "transfer_matrix_007_definition_V1_pm",
    kind: "definition",
    origin: { path: "_old/typst/parts/004_転送行列/006_definition_V1_plus_minusの定義.typ", ordinal: 7 },
    title: { tex: String.raw`V_1^{(+)} \text{}` },
    labels: ["def_V1_plus"],
    lean: ["Ising2D.V1plus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". Using ",
        math(String.raw`K_1,Y_m,Z_m`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        " and the imaginary unit ",
        math(String.raw`i \in \mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ", we set",
      ]),
      displayMath(
        String.raw`V_1^{(+)} := \exp\!\left(i K_1 (Y_1 Z_2 + Y_2 Z_3 + \cdots + Y_{M_{\mathrm{col}}-1} Z_{M_{\mathrm{col}}} - Y_{M_{\mathrm{col}}} Z_1)\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "Here ",
        math(String.raw`\exp`),
        " is the ",
        math(String.raw`\exp`),
        " of ",
        ref("def_exp"),
        " under the identification of ",
        ref("def_end_iso"),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "参照のためラベル <def_V1_pm> を付け、M の範囲と exp の意味（<def_end_iso> の同一視による）を" +
          "明示した（定義の内容自体は変えていない）。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_011a_definition_H1_pm",
    kind: "definition",
    origin: { path: "_old/typst/parts/004_転送行列/010_definition_H1_H2の定義とV1V2の表式.typ", ordinal: 11 },
    title: { tex: String.raw`\text{Generator } H_1^{(+)}` },
    labels: ["def_H1_plus"],
    lean: ["Ising2D.H1plus", "Ising2D.H1plus_eq_sub", "Ising2D.H1plus_eq_bulk_sub_boundary"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ". For each ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", we use the concrete complex matrices ",
        math(String.raw`Y_m,Z_m\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " defined in ",
        ref("def_jordan_wigner_Y_matrices"),
        " and ",
        ref("def_jordan_wigner_Z_matrices"),
        ". We define ",
        math(String.raw`H_1^{(+)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " by",
      ]),
      displayMath(
        String.raw`H_1^{(+)} := \sum_{m=1}^{M_{\mathrm{col}}-1} Y_m Z_{m+1} - Y_{M_{\mathrm{col}}} Z_1`,
      ),
      paragraph(["The product of matrices is given by the entrywise computation of ", ref("mat_mult"), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧複合ブロック <def_H1_H2> から、一般生成子 H_1^{(±)} の定義だけを独立させた。端点を含めて曖昧さのない有限和で、元の式と同じ内容を記した。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_011b_definition_H2",
    kind: "definition",
    origin: { path: "_old/typst/parts/004_転送行列/010_definition_H1_H2の定義とV1V2の表式.typ", ordinal: 11 },
    title: { tex: String.raw`\text{Generator } H_2` },
    labels: ["def_H2"],
    lean: ["Ising2D.H2"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ". For each ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", we use the concrete complex matrices ",
        math(String.raw`Z_m,Y_m\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " defined in ",
        ref("def_jordan_wigner_Z_matrices"),
        " and ",
        ref("def_jordan_wigner_Y_matrices"),
        ", and define ",
        math(String.raw`H_2\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " by",
      ]),
      displayMath(String.raw`H_2 := \sum_{m=1}^{M_{\mathrm{col}}} Z_m Y_m`),
      paragraph(["The product of matrices is given by the entrywise computation of ", ref("mat_mult"), "."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧複合ブロック <def_H1_H2> から、一般生成子 H_2 の定義だけを独立させた。端点を含めて曖昧さのない有限和で、元の式と同じ内容を記した。",
      ],
    },
  },
  {
    id: "transfer_matrix_011c_claim_V1_pm_exponential_representation",
    kind: "claim",
    standing: "mainTheorem",
    origin: { path: "_old/typst/parts/004_転送行列/010_definition_H1_H2の定義とV1V2の表式.typ", ordinal: 11 },
    title: { tex: String.raw`V_1^{(+)} \text{: exponential form in terms of the generator}` },
    labels: ["V1_plus_exponential_representation"],
    lean: ["Ising2D.V1plus_exponential_representation"],
    statement: [
      paragraph([
        "We use ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        ", ",
        math(String.raw`K_1\in\mathbb{R}_{>0}\subset\mathbb{C}`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", and the imaginary unit ",
        math(String.raw`i\in\mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ". For ",
        math(String.raw`H_1^{(+)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_H1_plus"),
        " and ",
        math(String.raw`V_1^{(+)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_V1_plus"),
        ",",
      ]),
      displayMath(
        String.raw`V_1^{(+)}
= \exp\!\left(i K_1 H_1^{(+)}\right)`,
      ),
    ],
    proof: [
      paragraph([
        "In the expression of ",
        ref("def_V1_plus"),
        ", ",
        math(String.raw`Y_1Z_2+Y_2Z_3+\cdots+Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}}`),
        " stands for the finite sum ",
        math(String.raw`\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}`),
        " with no index omitted. In particular, for ",
        math(String.raw`M_{\mathrm{col}}=2`),
        " it is the single term ",
        math(String.raw`Y_1Z_2`),
        ". Therefore,",
      ]),
      displayMath(String.raw`\begin{aligned}
V_1^{(+)}
&=\exp\!\left(iK_1\left(\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}- Y_{M_{\mathrm{col}}}Z_1\right)\right)
&&(\because\ \text{the definition of the first transfer matrix and the finite-sum notation above; }\blkref{def_V1_plus})\\
&=\exp\!\left(iK_1H_1^{(+)}\right)
&&(\because\ \text{the definition of the generator; }\blkref{def_H1_plus})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧複合ブロック <def_H1_H2> から、V1^{(±)} の指数表示だけを独立主張として分離した。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_011d_claim_V2_exponential_representation",
    kind: "claim",
    standing: "mainTheorem",
    origin: { path: "_old/typst/parts/004_転送行列/010_definition_H1_H2の定義とV1V2の表式.typ", ordinal: 11 },
    title: { tex: String.raw`V_2 \text{: exponential form in terms of the generator}` },
    labels: ["V2_exponential_representation"],
    lean: ["Ising2D.V2_exponential_representation"],
    statement: [
      paragraph([
        "We use ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`K_2^*,s_2\in\mathbb{R}_{>0}\subset\mathbb{C}`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", and the imaginary unit ",
        math(String.raw`i\in\mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ". For ",
        math(String.raw`H_2\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_H2"),
        " and ",
        math(String.raw`V_2\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " also of that Notation definition, combining with ",
        ref("V2_in_Z_Y"),
        " we have",
      ]),
      displayMath(
        String.raw`V_2
= (2s_2)^{M_{\mathrm{col}}/2} \exp\!\left(i K_2^* H_2\right)`,
      ),
    ],
    proof: [
      paragraph([
        "In the expression of ",
        ref("V2_in_Z_Y"),
        ", ",
        math(String.raw`Z_1Y_1+Z_2Y_2+\cdots+Z_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}`),
        " stands for the finite sum ",
        math(String.raw`\sum_{m=1}^{M_{\mathrm{col}}}Z_mY_m`),
        " with no index omitted. In particular, for ",
        math(String.raw`M_{\mathrm{col}}=1`),
        " it is the single term ",
        math(String.raw`Z_1Y_1`),
        ". Therefore,",
      ]),
      displayMath(String.raw`\begin{aligned}
V_2
&=(2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*\sum_{m=1}^{M_{\mathrm{col}}}Z_mY_m\right)
&&(\because\ \text{the Jordan--Wigner representation of the second transfer matrix and the finite-sum notation above; }\blkref{V2_in_Z_Y})\\
&=(2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*H_2\right)
&&(\because\ \text{the definition of the generator; }\blkref{def_H2})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧複合ブロック <def_H1_H2> から、V2 の指数表示だけを独立主張として分離した。",
      ],
    },
  },
  {
    id: "bridge_008_definition_epsilon_projectors",
    kind: "definition",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 10 },
    title: { tex: String.raw`\mathcal{F}^{(+)} \text{: the projector onto it, } P^{(+)}` },
    labels: ["def_epsilon_projectors"],
    lean: ["Ising2D.epsProjPlus"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", we define",
      ]),
      displayMath(
        String.raw`P^{(+)} := \tfrac{1}{2}\left(I + \varepsilon\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "Here ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。I_{(Mat(2,C))^{⊗M}} を 2^M 次の単位行列 I_{Mat(2^M,C)} へ、Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
      ],
    },
  },
  {
    id: "bridge_009_claim_epsilon_projector_properties",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 11 },
    title: { tex: String.raw`P^{(+)} \text{: properties}` },
    labels: ["epsilon_projector_properties"],
    lean: ["Ising2D.epsProjPlus_sq", "Ising2D.epsProjPlus_mulVec_eq_self", "Ising2D.epsProjPlus_mulVec_mem", "Ising2D.epsilon_projector_properties_image"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`P^{(+)}`),
        " of ",
        ref("def_epsilon_projectors"),
        " and ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " of ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", the following two hold. Here, for ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ", we write ",
        math(String.raw`X^2 := XX`),
        ".",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \left(P^{(+)}\right)^2 = P^{(+)}`)],
        [
          math(String.raw`\text{(2)}\quad \mathrm{im}\,P^{(+)} := \left\{P^{(+)}x \;\middle|\; x\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\right\} = \mathcal{F}^{(+)}`),
        ],
      ]),
    ],
    proof: [
      paragraph([
        "In what follows we write ",
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        " and ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        ", and elements of ",
        math(String.raw`\mathbb{C}^{n}`),
        " enter products as matrices with ",
        math(String.raw`n`),
        " rows and 1 column, as in ",
        ref("mat_mult"),
        ". The scalars ",
        math(String.raw`\tfrac{1}{2},\ \tfrac{1}{4},\ 2`),
        " are the elements of ",
        math(String.raw`\mathbb{C}`),
        " obtained by mapping the real numbers ",
        math(String.raw`\tfrac{1}{2},\ \tfrac{1}{4},\ 2`),
        " by the inclusion of ",
        ref("inclusion_rr_to_cc"),
        ", and all equalities of numbers below are equalities in ",
        math(String.raw`\mathbb{C}`),
        ".",
      ]),
      paragraph(["(1)"]),
      displayMath(
        String.raw`\begin{aligned}
\left(P^{(+)}\right)^2
&= P^{(+)}P^{(+)}
   \quad (\because X^2 := XX) \\
&= \left(\tfrac{1}{2}\left(I + \varepsilon\right)\right)\left(\tfrac{1}{2}\left(I + \varepsilon\right)\right)
   \quad (\because \blkref{def_epsilon_projectors}) \\
&= \tfrac{1}{2}\left(\left(I + \varepsilon\right)\left(\tfrac{1}{2}\left(I + \varepsilon\right)\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \tfrac{1}{2}\left(\tfrac{1}{2}\left(\left(I + \varepsilon\right)\left(I + \varepsilon\right)\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(\tfrac{1}{2}\cdot\tfrac{1}{2}\right)\left(\left(I + \varepsilon\right)\left(I + \varepsilon\right)\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \tfrac{1}{4}\left(\left(I + \varepsilon\right)\left(I + \varepsilon\right)\right)
   \quad (\because \blkref{real_inclusion_preserves_product}\ \text{and}\ \mathbb{R}\ \text{satisfies}\ \tfrac{1}{2}\cdot\tfrac{1}{2} = \tfrac{1}{4}) \\
&= \tfrac{1}{4}\left(I\left(I + \varepsilon\right) + \varepsilon\left(I + \varepsilon\right)\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= \tfrac{1}{4}\left(\left(II + I\varepsilon\right) + \left(\varepsilon I + \varepsilon\varepsilon\right)\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{applied simultaneously to the two products}) \\
&= \tfrac{1}{4}\left(\left(I + \varepsilon\right) + \left(\varepsilon I + \varepsilon\varepsilon\right)\right)
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied simultaneously to}\ II,\ I\varepsilon\ \text{}) \\
&= \tfrac{1}{4}\left(\left(I + \varepsilon\right) + \left(\varepsilon + \varepsilon\varepsilon\right)\right)
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \tfrac{1}{4}\left(\left(I + \varepsilon\right) + \left(\varepsilon + I\right)\right)
   \quad (\because \varepsilon\varepsilon = \varepsilon^2 = I,\ \blkref{epsilon_square_and_eigenvalues}) \\
&= \tfrac{1}{4}\left(\left(I + \varepsilon\right) + \left(I + \varepsilon\right)\right)
   \quad (\because \blkref{def_matrix_sum}\ \text{: entrywise commutativity of addition}) \\
&= \tfrac{1}{4}\left(2\left(I + \varepsilon\right)\right)
   \quad (\because \blkref{def_matrix_sum}\ \text{and}\ \blkref{def_matrix_scalar_multiple}\ \text{give entrywise}\ z + z = 2z) \\
&= \left(\tfrac{1}{4}\cdot 2\right)\left(I + \varepsilon\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \tfrac{1}{2}\left(I + \varepsilon\right)
   \quad (\because \blkref{real_inclusion_preserves_product}\ \text{and}\ \mathbb{R}\ \text{satisfies}\ \tfrac{1}{4}\cdot 2 = \tfrac{1}{2}) \\
&= P^{(+)}
   \quad (\because \blkref{def_epsilon_projectors})
\end{aligned}`,
      ),
      paragraph([
        "(2) By ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`\mathcal{F}^{(+)} = \{f \in \mathbb{C}^{n} \mid \varepsilon f = f\}`),
        ".",
      ]),
      paragraph([
        math(String.raw`(\subseteq)`),
        " Let ",
        math(String.raw`y \in \mathrm{im}\,P^{(+)}`),
        ". Then ",
        math(String.raw`y = P^{(+)}x`),
        " for some ",
        math(String.raw`x\in\mathbb{C}^{n}`),
        ". In this case",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P^{(+)}y
&= P^{(+)}\left(P^{(+)}x\right)
   \quad (\because y = P^{(+)}x) \\
&= \left(P^{(+)}P^{(+)}\right)x
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(P^{(+)}\right)^2x
   \quad (\because X^2 := XX) \\
&= P^{(+)}x
   \quad (\because \text{(1)}) \\
&= y
   \quad (\because y = P^{(+)}x)
\end{aligned}`,
      ),
      paragraph(["and using this,"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(P^{(+)} y\right)
   \quad (\because \text{the equality above } P^{(+)}y = y) \\
&= \varepsilon\left(\left(\tfrac{1}{2}\left(I + \varepsilon\right)\right) y\right)
   \quad (\because \blkref{def_epsilon_projectors}) \\
&= \varepsilon\left(\tfrac{1}{2}\left(\left(I + \varepsilon\right) y\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \tfrac{1}{2}\left(\varepsilon\left(\left(I + \varepsilon\right) y\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon\left(I + \varepsilon\right)\right) y\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon I + \varepsilon\varepsilon\right) y\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon + \varepsilon\varepsilon\right) y\right)
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon + I\right) y\right)
   \quad (\because \varepsilon\varepsilon = \varepsilon^2 = I,\ \blkref{epsilon_square_and_eigenvalues}) \\
&= \tfrac{1}{2}\left(\left(I + \varepsilon\right) y\right)
   \quad (\because \blkref{def_matrix_sum}\ \text{: entrywise commutativity of addition}) \\
&= \left(\tfrac{1}{2}\left(I + \varepsilon\right)\right) y
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= P^{(+)}y
   \quad (\because \blkref{def_epsilon_projectors}) \\
&= y
   \quad (\because \text{the equality above } P^{(+)}y = y)
\end{aligned}`,
      ),
      paragraph([
        "holds. Hence, by ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`y \in \mathcal{F}^{(+)}`),
        ".",
      ]),
      paragraph([
        math(String.raw`(\supseteq)`),
        " Let ",
        math(String.raw`f \in \mathcal{F}^{(+)}`),
        ". By ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`\varepsilon f = f`),
        ", and",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P^{(+)} f
&= \left(\tfrac{1}{2}\left(I + \varepsilon\right)\right) f
   \quad (\because \blkref{def_epsilon_projectors}) \\
&= \tfrac{1}{2}\left(\left(I + \varepsilon\right) f\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \tfrac{1}{2}\left(If + \varepsilon f\right)
   \quad (\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= \tfrac{1}{2}\left(f + \varepsilon f\right)
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \tfrac{1}{2}\left(f + f\right)
   \quad (\because \text{the assumption } \varepsilon f = f) \\
&= \tfrac{1}{2}\left(2f\right)
   \quad (\because \blkref{def_matrix_sum}\ \text{and}\ \blkref{def_matrix_scalar_multiple}\ \text{give entrywise}\ z + z = 2z) \\
&= \left(\tfrac{1}{2}\cdot 2\right)f
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\,f
   \quad (\because \blkref{real_inclusion_preserves_product}\ \text{and}\ \mathbb{R}\ \text{satisfies}\ \tfrac{1}{2}\cdot 2 = 1) \\
&= f
   \quad (\because \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        "holds. Hence ",
        math(String.raw`f = P^{(+)}f`),
        ", and by the definition of ",
        math(String.raw`\mathrm{im}\,P^{(+)}`),
        " (taking ",
        math(String.raw`x := f`),
        "), ",
        math(String.raw`f \in \mathrm{im}\,P^{(+)}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "式変形の書き方の統一（2026-08-14）: 各式変形の行末に残っていた根拠に対応するラベル参照を、各鎖の直後へ追加した。等式・不等式・場合分け・使用する根拠の内容は変えていない。",
        "式変形の書き方の統一（2026-09-03）: 各鎖の直後に置かれた参照段落を削り、参照を実際に使う各式変形行の行末の \\blkref へ移した。内容・式変形・根拠・参照は不変である。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。旧 (1) の P^{(+)}P^{(-)}=0 と旧 (2) の P^{(+)}+P^{(-)}=I を除き、旧 (3) を (2) とした。F^{(+)} の定義の参照先を <def_even_eigenvectors_of_epsilon> にし、像を数ベクトル空間 C^{2^M} の部分集合として書いた。",
        "2026-11-02（全証明の SageMath 検算 epsilon_projector_properties）: 分配法則と単位行列の性質を一行に束ねていた行、スカラー倍の出し入れ・結合法則を根拠なしで行っていた行、P(Px) = (P^2)x で行列の積の結合法則を引いていなかった行を、002_linear_space_general の行列の演算の主張へのラベル参照付きの一行一操作に分けた。X^2 := XX の表記を主張に、n := 2^{M_col}・C^n の元を n 行 1 列の行列として積に入れること・スカラー 1/2, 1/4, 2 が inclusion_rr_to_cc による C の元であることを証明の冒頭に置いた。(I+ε)+(ε+I) = 2I+2ε の行を、加法の可換性と A+A = 2A の二行に分けた。数の積の行に real_inclusion_preserves_product を引いた。計算の誤りは無かった。",
      ],
    },
  },
  {
    id: "bridge_definition_V1_pm_square_root",
    kind: "definition",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`V_1^{(+)} \text{: the matrix used as its square root}` },
    labels: ["def_V1_plus_square_root"],
    lean: ["Ising2D.V1plusHalf"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". Using ",
        math(String.raw`K_1\in\mathbb{R}_{>0}\subset\mathbb{C}`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        " and ",
        math(String.raw`H_1^{(+)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_H1_plus"),
        ", we set",
      ]),
      displayMath(
        String.raw`\left(V_1^{(+)}\right)^{1/2}
:= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "Here ",
        math(String.raw`i`),
        " is the imaginary unit of ",
        ref("def_imaginary_unit"),
        ". Since ",
        math(String.raw`2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}} = (2,0) \neq (0,0) = 0_{\mathbb{C}}`),
        " (",
        ref("inclusion_rr_to_cc"),
        "; the first entry is ",
        math(String.raw`2\neq0`),
        "), we have ",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        " (",
        ref("multiplicative_group_of_cc"),
        "), and ",
        math(String.raw`\tfrac{i}{2}`),
        " is the quotient ",
        math(String.raw`\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1} \in \mathbb{C}`),
        " of ",
        ref("def_complex_quotient"),
        " (",
        math(String.raw`z\to i,\ w\to2_{\mathbb{C}}`),
        "); this is the same as the ",
        math(String.raw`\tfrac{i}{2}`),
        " of ",
        ref("cosh_sinh_coefficient_conversion_for_check"),
        ". With ",
        math(String.raw`r_{\mathbb{C}}`),
        " the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", we read ",
        math(String.raw`\tfrac{i}{2} K_1 H_1^{(+)}`),
        " as the scalar multiple ",
        math(String.raw`\bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\bigr)H_1^{(+)}`),
        " of ",
        math(String.raw`H_1^{(+)}`),
        " by the element ",
        math(String.raw`\tfrac{i}{2}(K_1)_{\mathbb{C}}`),
        " of ",
        math(String.raw`\mathbb{C}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: i/2 の読みを、各自で置いていた i·2_C^{-1} から def_complex_quotient の商（z→i, w→2_C）の参照に替え、2_C ∈ C^× を inclusion_rr_to_cc・multiplicative_group_of_cc で書いた。定めた行列は変えていない。",
        "2026-11-04（Lean の通しの証明のゴールラインの確認）: i/2 の読み（i·2_C^{-1}。cosh_sinh_coefficient_conversion_for_check と同じ）と、(i/2)K_1H_1^{(+)} を ℂ の元 (i/2)(K_1)_C によるスカラー倍と読むことを書いた（V_plus_is_positive_definite の鎖が引く）。定めた行列は変えていない。",
        "もとの可換性の主張で未定義のまま使われていた (V_1^{(\pm)})^{1/2} を、1 ブロック 1 定義に従って独立させた。二乗が V_1^{(\pm)} に等しいことは後続の平方根の主張で証明する。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。偶セクターの章にあった同じ行列の重複定義（exp((i/2)K_1H_1^{(+)}) の形）を削除してこのブロックを唯一の定義とし、式をその形にそろえた。ラベルを <def_V1_pm_square_root> から <def_V1_plus_square_root> に改めた。",
      ],
    },
  },
  {
    id: "evensectorT_definition_V_plus",
    kind: "definition",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`V^{(+)} := \left(V_1^{(+)}\right)^{1/2} V_2 \left(V_1^{(+)}\right)^{1/2}` },
    labels: ["def_V_plus"],
    lean: ["Ising2D.VPlusOfTransfer", "Ising2D.VPlusOfTransfer_eq_VPlus"],
    statement: [
      paragraph([
        "Using ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}`),
        " of ",
        ref("def_V1_plus_square_root"),
        " and ",
        math(String.raw`V_2 = (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^* H_2\right)`),
        " of ",
        ref("V2_exponential_representation"),
        ", we set",
      ]),
      displayMath(
        String.raw`V^{(+)} := \left(\left(V_1^{(+)}\right)^{1/2} V_2\right) \left(V_1^{(+)}\right)^{1/2}
\ \in\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "The products are those of ",
        ref("mat_mult"),
        ". By ",
        ref("mat_mult_associative"),
        " the matrix is the same regardless of how the parentheses are placed, so from now on we also write it as ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2} V_2 \left(V_1^{(+)}\right)^{1/2}`),
        " with the parentheses omitted.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。V^{(+)} の定義を偶セクターの章からこの章へ移し、唯一の定義とした（対称化転送行列の章が前方参照しないため）。",
      ],
    },
  },
  {
    id: "projection_claim_epsilon_commutes_with_bond_sum",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`\varepsilon \text{ and } \textstyle\sum_m \sigma_m^z\sigma_{m+1}^z \text{ commute}` },
    labels: ["epsilon_commutes_with_bond_sum"],
    lean: ["Ising2D.epsilon_commute_sum_sigmaZ_sigmaZ"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ". Using ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        ", ",
        math(String.raw`\sigma_m^z`),
        " of ",
        ref("def_site_pauli_matrices"),
        ", and ",
        math(String.raw`\sigma_{M_{\mathrm{col}}+1}^z := \sigma_1^z`),
        " of ",
        ref("def_site_pauli_periodic_extension"),
        ", we set",
      ]),
      displayMath(String.raw`D := \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
      paragraph([
        "(the finite sum is that of ",
        ref("def_finite_sum_of_matrices"),
        "). Then ",
        math(String.raw`\varepsilon D = D\varepsilon`),
        " holds.",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". Applying ",
        ref("epsilon_anticommutes_with_site_sigma_z"),
        " with ",
        math(String.raw`k \to m`),
        " gives ",
        math(String.raw`\varepsilon\sigma_m^z = -(\sigma_m^z\varepsilon)`),
        ". Applying the same claim with ",
        math(String.raw`k \to m+1`),
        " if ",
        math(String.raw`m < M_{\mathrm{col}}`),
        ", and with ",
        math(String.raw`\sigma_{M_{\mathrm{col}}+1}^z = \sigma_1^z`),
        " of ",
        ref("def_site_pauli_periodic_extension"),
        " and ",
        math(String.raw`k \to 1`),
        " if ",
        math(String.raw`m = M_{\mathrm{col}}`),
        ", gives ",
        math(String.raw`\varepsilon\sigma_{m+1}^z = -(\sigma_{m+1}^z\varepsilon)`),
        ". Hence by ",
        ref("product_of_anticommuting_matrices_commutes"),
        " (",
        math(String.raw`G \to \varepsilon,\ X \to \sigma_m^z,\ Y \to \sigma_{m+1}^z`),
        ") we have ",
        math(String.raw`\varepsilon(\sigma_m^z\sigma_{m+1}^z) = (\sigma_m^z\sigma_{m+1}^z)\varepsilon`),
        ". Therefore",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon D
&= \varepsilon\Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\Bigr)
&&(\because\ D\ \text{: definition})\\
&= \Bigl(\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\Bigr)\varepsilon
&&(\because\ \blkref{commuting_with_finite_sum}\ (G \to \varepsilon,\ X_m \to \sigma_m^z\sigma_{m+1}^z,\ r \to M_{\mathrm{col}}))\\
&= D\varepsilon
&&(\because\ D\ \text{: definition})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 旧 epsilon_commutes_with_transfer_matrices（ε は V_1, V_2, V_1^{(+)}, (V_1^{(+)})^{1/2} と可換）を 1 ブロック 1 主張に分けた。旧 Step 3 の前半（ε と D の可換性）。熱力学極限の章の epsilon_commutes_with_W が引く。",
      ],
    },
  },
  {
    id: "bridge_010_claim_epsilon_commutes_with_V2",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`\varepsilon \text{ and } V_2 \text{ commute}` },
    labels: ["epsilon_commutes_with_V2"],
    lean: ["Ising2D.epsilon_commute_V2"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`V_2`),
        " of ",
        ref("def_transfer_matrix"),
        " (with coupling constant ",
        math(String.raw`K_2 \in \mathbb{R}_{>0}`),
        "), ",
        math(String.raw`\varepsilon V_2 = V_2\varepsilon`),
        " holds.",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_second_dual_coupling_constant"),
        ", set ",
        math(String.raw`R := (K_2^*)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x`),
        " and ",
        math(String.raw`\lambda := \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}} \in \mathbb{C}`),
        " (the prefactor of ",
        ref("def_second_transfer_matrix_prefactor"),
        "; since ",
        math(String.raw`\sinh`),
        " and the square root take real values, we use ",
        math(String.raw`\mathbb{R}`),
        " here;",
        " ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "). By ",
        ref("epsilon_commutes_with_site_sigma_x"),
        ", ",
        math(String.raw`\varepsilon\sigma_m^x = \sigma_m^x\varepsilon`),
        " for each ",
        math(String.raw`m`),
        "; by ",
        ref("commuting_with_finite_sum"),
        " (",
        math(String.raw`G \to \varepsilon,\ X_m \to \sigma_m^x,\ r \to M_{\mathrm{col}}`),
        "), ",
        math(String.raw`\varepsilon\sum_m\sigma_m^x = \bigl(\sum_m\sigma_m^x\bigr)\varepsilon`),
        "; by ",
        ref("commuting_with_scalar_multiple"),
        " (",
        math(String.raw`c \to (K_2^*)_{\mathbb{C}}`),
        "), ",
        math(String.raw`\varepsilon R = R\varepsilon`),
        "; and by ",
        ref("commuting_matrix_commutes_with_exp"),
        " (",
        math(String.raw`A \to \varepsilon,\ B \to R`),
        "), ",
        math(String.raw`\varepsilon\exp(R) = \exp(R)\varepsilon`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon V_2
&= \varepsilon\bigl(\lambda\exp(R)\bigr)
&&(\because\ \blkref{second_transfer_matrix_pauli_form}\ \text{and}\ R, \lambda\ \text{: definitions})\\
&= \bigl(\lambda\exp(R)\bigr)\varepsilon
&&(\because\ \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ c \to \lambda,\ X \to \exp(R)))\\
&= V_2\varepsilon
&&(\because\ \blkref{second_transfer_matrix_pauli_form}\ \text{and}\ R, \lambda\ \text{: definitions})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 旧 epsilon_commutes_with_transfer_matrices（ε は V_1, V_2, V_1^{(+)}, (V_1^{(+)})^{1/2} と可換）を 1 ブロック 1 主張に分けた。旧 Step 2。",
      ],
    },
  },
  {
    id: "projection_claim_epsilon_commutes_with_H1_plus",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`\varepsilon \text{ and } H_1^{(+)} \text{ commute}` },
    labels: ["epsilon_commutes_with_H1_plus"],
    lean: ["Ising2D.epsilon_commute_H1plus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`H_1^{(+)}`),
        " of ",
        ref("def_H1_plus"),
        ", ",
        math(String.raw`\varepsilon H_1^{(+)} = H_1^{(+)}\varepsilon`),
        " holds.",
      ]),
    ],
    proof: [
      paragraph([
        "For ",
        math(String.raw`a, b \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", since ",
        math(String.raw`\varepsilon Y_a = -(Y_a\varepsilon)`),
        " by ",
        ref("epsilon_anticommutes_with_jordan_wigner_Y"),
        " and ",
        math(String.raw`\varepsilon Z_b = -(Z_b\varepsilon)`),
        " by ",
        ref("epsilon_anticommutes_with_jordan_wigner_Z"),
        ", we have ",
        math(String.raw`\varepsilon(Y_aZ_b) = (Y_aZ_b)\varepsilon`),
        " by ",
        ref("product_of_anticommuting_matrices_commutes"),
        " (",
        math(String.raw`G \to \varepsilon,\ X \to Y_a,\ Y \to Z_b`),
        "). Since ",
        math(String.raw`M_{\mathrm{col}} - 1 \geq 1`),
        ", by ",
        ref("commuting_with_finite_sum"),
        " (",
        math(String.raw`X_m \to Y_mZ_{m+1},\ r \to M_{\mathrm{col}}-1`),
        ") we have ",
        math(String.raw`\varepsilon\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1} = \bigl(\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}\bigr)\varepsilon`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon H_1^{(+)}
&= \varepsilon\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1\Bigr)
&&(\because\ \blkref{def_H1_plus})\\
&= \Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} - Y_{M_{\mathrm{col}}}Z_1\Bigr)\varepsilon
&&(\because\ \blkref{commuting_with_difference}\ (G \to \varepsilon,\ X \to \textstyle\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1},\ W \to Y_{M_{\mathrm{col}}}Z_1))\\
&= H_1^{(+)}\varepsilon
&&(\because\ \blkref{def_H1_plus})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 旧 epsilon_commutes_with_transfer_matrices（ε は V_1, V_2, V_1^{(+)}, (V_1^{(+)})^{1/2} と可換）を 1 ブロック 1 主張に分けた。旧 Step 4 の前半。",
      ],
    },
  },
  {
    id: "bridge_010_claim_epsilon_commutes_with_V1_plus",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`\varepsilon \text{ and } V_1^{(+)} \text{ commute}` },
    labels: ["epsilon_commutes_with_V1_plus"],
    lean: ["Ising2D.epsilon_commute_V1plus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`V_1^{(+)}`),
        " of ",
        ref("def_V1_plus"),
        ", ",
        math(String.raw`\varepsilon V_1^{(+)} = V_1^{(+)}\varepsilon`),
        " holds.",
      ]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`c := i\,(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " (",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "). By ",
        ref("epsilon_commutes_with_H1_plus"),
        " and ",
        ref("commuting_with_scalar_multiple"),
        " (",
        math(String.raw`G \to \varepsilon,\ X \to H_1^{(+)}`),
        "), we have ",
        math(String.raw`\varepsilon\bigl(cH_1^{(+)}\bigr) = \bigl(cH_1^{(+)}\bigr)\varepsilon`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon V_1^{(+)}
&= \varepsilon\exp\bigl(cH_1^{(+)}\bigr)
&&(\because\ \blkref{V1_plus_exponential_representation})\\
&= \exp\bigl(cH_1^{(+)}\bigr)\varepsilon
&&(\because\ \blkref{commuting_matrix_commutes_with_exp}\ (A \to \varepsilon,\ B \to cH_1^{(+)}))\\
&= V_1^{(+)}\varepsilon
&&(\because\ \blkref{V1_plus_exponential_representation})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 旧 epsilon_commutes_with_transfer_matrices（ε は V_1, V_2, V_1^{(+)}, (V_1^{(+)})^{1/2} と可換）を 1 ブロック 1 主張に分けた。旧 Step 4 の後半（V_1^{(+)}）。",
      ],
    },
  },
  {
    id: "bridge_010_claim_epsilon_commutes_with_V1_plus_square_root",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`\varepsilon \text{ and } \left(V_1^{(+)}\right)^{1/2} \text{ commute}` },
    labels: ["epsilon_commutes_with_V1_plus_square_root"],
    lean: ["Ising2D.epsilon_commute_V1plusHalf"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}`),
        " of ",
        ref("def_V1_plus_square_root"),
        ", ",
        math(String.raw`\varepsilon \left(V_1^{(+)}\right)^{1/2} = \left(V_1^{(+)}\right)^{1/2}\varepsilon`),
        " holds.",
      ]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`c := \tfrac{i}{2}\,(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " (",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "). By ",
        ref("epsilon_commutes_with_H1_plus"),
        " and ",
        ref("commuting_with_scalar_multiple"),
        " (",
        math(String.raw`G \to \varepsilon,\ X \to H_1^{(+)}`),
        "), we have ",
        math(String.raw`\varepsilon\bigl(cH_1^{(+)}\bigr) = \bigl(cH_1^{(+)}\bigr)\varepsilon`),
        ". Hence",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon \left(V_1^{(+)}\right)^{1/2}
&= \varepsilon\exp\bigl(cH_1^{(+)}\bigr)
&&(\because\ \blkref{def_V1_plus_square_root})\\
&= \exp\bigl(cH_1^{(+)}\bigr)\varepsilon
&&(\because\ \blkref{commuting_matrix_commutes_with_exp}\ (A \to \varepsilon,\ B \to cH_1^{(+)}))\\
&= \left(V_1^{(+)}\right)^{1/2}\varepsilon
&&(\because\ \blkref{def_V1_plus_square_root})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_commutes_with_transfer_matrices）: 旧 epsilon_commutes_with_transfer_matrices（ε は V_1, V_2, V_1^{(+)}, (V_1^{(+)})^{1/2} と可換）を 1 ブロック 1 主張に分けた。旧 Step 4 の後半（平方根）。",
      ],
    },
  },
  {
    id: "bridge_claim_epsilon_projector_commutes_with_epsilon_commuting_matrix",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`\varepsilon \text{: a matrix commuting with it also commutes with } P^{(+)} \text{}` },
    labels: ["epsilon_projector_commutes_with_epsilon_commuting_matrix"],
    lean: ["Ising2D.commute_epsProjPlus_of_commute_epsilon"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ", and use ",
        math(String.raw`\varepsilon`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " and ",
        math(String.raw`P^{(+)}`),
        " of ",
        ref("def_epsilon_projectors"),
        ". If ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " satisfies ",
        math(String.raw`\varepsilon X = X\varepsilon`),
        ", then",
      ]),
      displayMath(String.raw`P^{(+)}X = XP^{(+)}`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Write ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        ". The scalar ",
        math(String.raw`\tfrac{1}{2}`),
        " is the element of ",
        math(String.raw`\mathbb{C}`),
        " obtained by mapping the real number ",
        math(String.raw`\tfrac{1}{2}`),
        " under the inclusion of ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(+)}X
&= \left(\tfrac{1}{2}\left(I + \varepsilon\right)\right)X
&&(\because\ \blkref{def_epsilon_projectors})\\
&= \tfrac{1}{2}\left(\left(I + \varepsilon\right)X\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= \tfrac{1}{2}\left(IX + \varepsilon X\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= \tfrac{1}{2}\left(X + \varepsilon X\right)
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \tfrac{1}{2}\left(X + X\varepsilon\right)
&&(\because\ \text{assumption}\ \varepsilon X = X\varepsilon)\\
&= \tfrac{1}{2}\left(XI + X\varepsilon\right)
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= \tfrac{1}{2}\left(X\left(I + \varepsilon\right)\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= X\left(\tfrac{1}{2}\left(I + \varepsilon\right)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&= XP^{(+)}
&&(\because\ \blkref{def_epsilon_projectors})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_projectors_commute_with_transfer_matrices）: 旧 epsilon_projectors_commute_with_transfer_matrices（P^{(+)} は V_1, V_2, V_1^{(+)}, (V_1^{(+)})^{1/2} と可換）を 1 ブロック 1 主張に分けた。旧ブロックの証明（ε と可換な行列は P^{(+)} とも可換）を一般の主張にし、根拠の書かれていなかった分配法則・単位行列・スカラー倍の出し入れを 002_linear_space_general の主張の参照にした。",
      ],
    },
  },
  {
    id: "bridge_claim_epsilon_projector_commutes_with_V2",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`P^{(+)} \text{ and } V_2 \text{ commute}` },
    labels: ["epsilon_projector_commutes_with_V2"],
    lean: ["Ising2D.commute_V2_epsProjPlus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`P^{(+)}`),
        " of ",
        ref("def_epsilon_projectors"),
        " and ",
        math(String.raw`V_2`),
        " of ",
        ref("def_transfer_matrix"),
        " (with coupling constant ",
        math(String.raw`K_2 \in \mathbb{R}_{>0}`),
        ")",
        ", ",
        math(String.raw`P^{(+)}V_2 = V_2P^{(+)}`),
        " holds.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
P^{(+)}V_2
&= V_2P^{(+)}
&&(\because\ \blkref{epsilon_projector_commutes_with_epsilon_commuting_matrix}\ (X \to V_2),\ \text{its assumption is}\ \blkref{epsilon_commutes_with_V2})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_projectors_commute_with_transfer_matrices）: 旧 epsilon_projectors_commute_with_transfer_matrices（P^{(+)} は V_1, V_2, V_1^{(+)}, (V_1^{(+)})^{1/2} と可換）を 1 ブロック 1 主張に分けた。旧ブロックの V2 の部分。",
      ],
    },
  },
  {
    id: "bridge_claim_epsilon_projector_commutes_with_V1_plus_square_root",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 12 },
    title: { tex: String.raw`P^{(+)} \text{ and } \left(V_1^{(+)}\right)^{1/2} \text{ commute}` },
    labels: ["epsilon_projector_commutes_with_V1_plus_square_root"],
    lean: ["Ising2D.commute_V1plusHalf_epsProjPlus"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        ". For ",
        math(String.raw`P^{(+)}`),
        " of ",
        ref("def_epsilon_projectors"),
        " and ",
        math(String.raw`\left(V_1^{(+)}\right)^{1/2}`),
        " of ",
        ref("def_V1_plus_square_root"),
        ", ",
        math(String.raw`P^{(+)}\left(V_1^{(+)}\right)^{1/2} = \left(V_1^{(+)}\right)^{1/2}P^{(+)}`),
        " holds.",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
P^{(+)}\left(V_1^{(+)}\right)^{1/2}
&= \left(V_1^{(+)}\right)^{1/2}P^{(+)}
&&(\because\ \blkref{epsilon_projector_commutes_with_epsilon_commuting_matrix}\ (X \to \left(V_1^{(+)}\right)^{1/2}),\ \text{its assumption is}\ \blkref{epsilon_commutes_with_V1_plus_square_root})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02（全証明の SageMath 検算 epsilon_projectors_commute_with_transfer_matrices）: 旧 epsilon_projectors_commute_with_transfer_matrices（P^{(+)} は V_1, V_2, V_1^{(+)}, (V_1^{(+)})^{1/2} と可換）を 1 ブロック 1 主張に分けた。旧ブロックの V1_plus_square_root の部分。",
      ],
    },
  },
  {
    id: "maxeig_001_definition_transfer_matrix_square_root",
    kind: "definition",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 3 },
    title: { tex: String.raw`V_1^{1/2} := \exp\!\left(\tfrac{1}{2}K_1D\right)` },
    labels: ["def_transfer_matrix_square_root"],
    lean: ["Ising2D.physicalV1halfC", "Ising2D.physicalV1halfC_mul_self"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`V_1 = \exp(K_1 D)`),
        " of ",
        ref("first_transfer_matrix_pauli_form"),
        " (",
        math(String.raw`D := \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z`),
        ", ",
        math(String.raw`\sigma_{M_{\mathrm{col}}+1}^z := \sigma_1^z`),
        "), we set",
      ]),
      displayMath(
        String.raw`V_1^{1/2} := \exp\!\left(\tfrac{1}{2}K_1 D\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "By ",
        ref("theorem_exp_product"),
        ", ",
        math(String.raw`V_1^{1/2}V_1^{1/2} = \exp(K_1D) = V_1`),
        ", and the symbol ",
        math(String.raw`V_1^{1/2}`),
        " denotes a square root in this sense (",
        math(String.raw`\tfrac12 K_1D`),
        " commutes with itself).",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。V_1 = exp(K_1 D) の参照先を <first_transfer_matrix_pauli_form> にした。",
      ],
    },
  },
  {
    id: "maxeig_001a_definition_symmetrized_transfer_matrix",
    kind: "definition",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 3 },
    title: { tex: String.raw`\text{Symmetrized transfer matrix } W` },
    labels: ["def_symmetrized_transfer_matrix"],
    lean: ["Ising2D.physicalSymTransferC"],
    statement: [
      paragraph([
        "Using ",
        math(String.raw`V_1^{1/2}`),
        " of ",
        ref("def_transfer_matrix_square_root"),
        " and ",
        math(String.raw`V_2`),
        " of ",
        ref("def_transfer_matrix_symbols"),
        ", we set",
      ]),
      displayMath(
        String.raw`W := \left(V_1^{1/2}\,V_2\right)V_1^{1/2}
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "The products are those of ",
        ref("mat_mult"),
        ". By ",
        ref("mat_mult_associative"),
        " the matrix is the same regardless of how the parentheses are placed, so from now on we also write it as ",
        math(String.raw`V_1^{1/2}V_2V_1^{1/2}`),
        " with the parentheses omitted.",
      ]),
    ],
    conversion: { status: "added" },
  },
  {
    id: "maxeig_010b_claim_epsilon_commutes_with_W",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 12 },
    title: { tex: String.raw`\varepsilon W = W\varepsilon` },
    labels: ["epsilon_commutes_with_W"],
    lean: ["Ising2D.epsilon_commute_physicalSymTransferC"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " and let the coupling constants be ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ". Then ",
        math(String.raw`W \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        " commutes with the global spin-flip matrix ",
        math(String.raw`\varepsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        " (the products are those of ",
        ref("mat_mult"),
        ").",
      ]),
      displayMath(String.raw`\varepsilon W = W\varepsilon`),
      paragraph([
        "Consequently ",
        math(String.raw`W`),
        " preserves ",
        math(String.raw`\mathcal{F}^{(+)}`),
        " of ",
        ref("def_even_eigenvectors_of_epsilon"),
        ". That is, ",
        math(String.raw`Wf \in \mathcal{F}^{(+)}`),
        " for every ",
        math(String.raw`f \in \mathcal{F}^{(+)}`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. Set ",
        math(String.raw`S := V_1^{1/2}`),
        " (",
        ref("def_transfer_matrix_square_root"),
        "). The matrix ",
        math(String.raw`D = \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z`),
        " of ",
        ref("def_transfer_matrix_square_root"),
        " is the same matrix as ",
        math(String.raw`D`),
        " of ",
        ref("epsilon_commutes_with_bond_sum"),
        ", defined by the same expression. We read ",
        math(String.raw`\tfrac12 K_1 D`),
        " as the scalar multiple ",
        math(String.raw`cD`),
        " of ",
        ref("def_matrix_scalar_multiple"),
        " by the image ",
        math(String.raw`c := \left(\tfrac12 K_1\right)_{\mathbb{C}} \in \mathbb{C}`),
        " of the real number ",
        math(String.raw`\tfrac12 K_1 \in \mathbb{R}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        ". Hence ",
        math(String.raw`S = \exp(cD)`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon D &= D\varepsilon
   &&(\because \blkref{epsilon_commutes_with_bond_sum}) \\
\varepsilon(cD) &= (cD)\varepsilon
   &&(\because \blkref{commuting_with_scalar_multiple}\ (G \to \varepsilon,\ X \to D)\text{; its assumption }GX = XG\text{ is }\varepsilon D = D\varepsilon) \\
\varepsilon V_2 &= V_2\varepsilon
   &&(\because \blkref{epsilon_commutes_with_V2})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon S
&= \varepsilon\exp(cD)
   &&(\because \blkref{def_transfer_matrix_square_root}) \\
&= \exp(cD)\,\varepsilon
   &&(\because \blkref{commuting_matrix_commutes_with_exp}\ (A \to \varepsilon,\ B \to cD)\text{; its assumption }AB = BA\text{ is }\varepsilon(cD) = (cD)\varepsilon) \\
&= S\varepsilon
   &&(\because \blkref{def_transfer_matrix_square_root})
\end{aligned}`,
      ),
      paragraph([
        "Main computation.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon W
&= \varepsilon\left((SV_2)S\right)
   &&(\because \blkref{def_symmetrized_transfer_matrix}) \\
&= \left(\varepsilon(SV_2)\right)S
   &&(\because \blkref{mat_mult_associative}) \\
&= \left((\varepsilon S)V_2\right)S
   &&(\because \blkref{mat_mult_associative}) \\
&= \left((S\varepsilon)V_2\right)S
   &&(\because \varepsilon S = S\varepsilon) \\
&= \left(S(\varepsilon V_2)\right)S
   &&(\because \blkref{mat_mult_associative}) \\
&= \left(S(V_2\varepsilon)\right)S
   &&(\because \varepsilon V_2 = V_2\varepsilon) \\
&= \left((SV_2)\varepsilon\right)S
   &&(\because \blkref{mat_mult_associative}) \\
&= (SV_2)(\varepsilon S)
   &&(\because \blkref{mat_mult_associative}) \\
&= (SV_2)(S\varepsilon)
   &&(\because \varepsilon S = S\varepsilon) \\
&= \left((SV_2)S\right)\varepsilon
   &&(\because \blkref{mat_mult_associative}) \\
&= W\varepsilon
   &&(\because \blkref{def_symmetrized_transfer_matrix})
\end{aligned}`,
      ),
      paragraph([
        "Let ",
        math(String.raw`f \in \mathcal{F}^{(+)}`),
        ". By the convention of ",
        ref("mat_mult"),
        ", ",
        math(String.raw`f`),
        " enters products as a matrix with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " rows and 1 column. By ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", ",
        math(String.raw`\varepsilon f = f`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon(Wf)
&= (\varepsilon W)f
   &&(\because \blkref{mat_mult_associative}\ (q = 1)) \\
&= (W\varepsilon)f
   &&(\because \varepsilon W = W\varepsilon) \\
&= W(\varepsilon f)
   &&(\because \blkref{mat_mult_associative}\ (q = 1)) \\
&= Wf
   &&(\because \varepsilon f = f)
\end{aligned}`,
      ),
      paragraph([
        "From ",
        math(String.raw`Wf \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " (",
        ref("mat_mult"),
        ") and ",
        math(String.raw`\varepsilon(Wf) = Wf`),
        ", we get ",
        math(String.raw`Wf \in \mathcal{F}^{(+)}`),
        " by ",
        ref("def_even_eigenvectors_of_epsilon"),
        ".",

      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-05 の分割で、上限のセクター分解のブロックから、全スピン反転行列との可換性と固有空間の保存を独立させた。式変形と根拠は分割前と同じである。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。",
        "2026-11-05: 全証明の SageMath 検算（sagemath/check/epsilon_commutes_with_W/）に合わせ、括弧を省いた等式鎖を mat_mult_associative と可換性を一行ずつ当てる鎖にし、準備の可換性を (∵) 付きの鎖にした。主張文に M_col・K_1・K_2 の帰属と「F^(+) を保つ」の読み方を書いた（主張は不変）。",
        "2026-12-10: M→∞ の極限と閉形式の章から、ε の固有値 +1 の固有空間への射影と Jordan–Wigner 表示の章の def_symmetrized_transfer_matrix の直後へ移した。文書順で前にある W の全固有値と有限の格子での Z の章（W_on_weighted_check_Q・W_on_weighted_hat_Q）が証明の根拠に引くためである。証明が引くブロックは全てこの位置より前にある。主張と証明は変えていない。",
      ],
    },
  },
  {
    id: "maxeig_claim_symmetrized_transfer_matrix_on_sectors",
    kind: "claim",
    origin: { path: "structured-latex/content/011_max_eigenvalue.ts", ordinal: 12 },
    title: { tex: String.raw`W P^{(+)} = V^{(+)}P^{(+)}` },
    labels: ["symmetrized_transfer_matrix_on_sectors"],
    lean: ["Ising2D.symmetrized_transfer_matrix_on_sectors"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " and let the coupling constants be ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ". For ",
        math(String.raw`W`), " of ", ref("def_symmetrized_transfer_matrix"),
        ", ", math(String.raw`P^{(+)}`), " of ", ref("def_epsilon_projectors"),
        ", and ", math(String.raw`V^{(+)}`), " of ", ref("def_V_plus"),
        " (all of them elements of ", math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`), ")",
        ", the following holds.",
      ]),
      displayMath(String.raw`W P^{(+)} = V^{(+)}P^{(+)}`),
    ],
    proof: [
      paragraph([
        "We write ",
        math(String.raw`n := 2^{M_{\mathrm{col}}}`), ", ",
        math(String.raw`B:=V_1^{1/2}`), " (", ref("def_transfer_matrix_square_root"), "), ",
        math(String.raw`C:=\left(V_1^{(+)}\right)^{1/2}`), " (", ref("def_V1_plus_square_root"), "), and ",
        math(String.raw`P:=P^{(+)}`), ". ",
        "Elements of ", math(String.raw`\mathbb{C}^{n}`), " enter products as matrices with ", math(String.raw`n`),
        " rows and 1 column, as in ", ref("mat_mult"), ". ",
        "Let ", math(String.raw`V_1'\in\mathrm{Mat}(n,\mathbb{C})`), " be the matrix ",
        math(String.raw`V_1`), " of ", ref("def_transfer_matrix"),
        " built with the coupling constant ", math(String.raw`\tfrac12 K_1\in\mathbb{R}_{>0}`), ". ",
        math(String.raw`D := \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z`),
        " is the one of ", ref("def_transfer_matrix_square_root"), ", ",
        math(String.raw`H_1^{(+)}`), " is the one of ", ref("def_H1_plus"), ", and ",
        math(String.raw`\mathcal F^{(+)}`), " is the one of ", ref("def_even_eigenvectors_of_epsilon"),
        "; ",
        "when the real numbers ", math(String.raw`\tfrac12,\ K_1,\ \tfrac12K_1`), " enter scalar multiples of matrices, we write the elements of ",
        math(String.raw`\mathbb{C}`), " to which they are sent by the inclusion of ", ref("inclusion_rr_to_cc"),
        " by the same symbols (only in the 4 lines from the 3rd to the 6th line from the end of the first chain below do we write the inclusion as ", math(String.raw`(\tfrac12)_{\mathbb{C}},\ (K_1)_{\mathbb{C}}`), "). ",
        "For every ", math(String.raw`f\in\mathcal F^{(+)}`), ",",
      ]),
      displayMath(String.raw`\begin{aligned}
Bf
&=\exp\!\left(\tfrac12 K_1 D\right)f
  &&(\because\ \blkref{def_transfer_matrix_square_root})\\
&=V_1'f
  &&(\because\ \blkref{first_transfer_matrix_pauli_form}\ (K_1\to\tfrac12K_1))\\
&=\left(\mathbf{end}(V_1')\right)(f)
  &&(\because\ \blkref{end_agrees_with_matrix_vector_product})\\
&=\left(\mathbf{end}\!\left(\exp\!\left(i\left(\tfrac12K_1\right)\left(Y_1Z_2+\cdots+Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}}-Y_{M_{\mathrm{col}}}Z_1\right)\right)\right)\right)(f)
  &&(\because\ \blkref{V1_restriction_to_eigenspaces}\ (K_1\to\tfrac12K_1),\ f\in\mathcal F^{(+)})\\
&=\left(\mathbf{end}\!\left(\exp\!\left(i\left(\tfrac12K_1\right)H_1^{(+)}\right)\right)\right)(f)
  &&(\because\ \blkref{def_H1_plus})\\
&=\exp\!\left(i\left(\tfrac12K_1\right)H_1^{(+)}\right)f
  &&(\because\ \blkref{end_agrees_with_matrix_vector_product})\\
&=\exp\!\left(\Bigl(i\bigl(\bigl(\tfrac12\bigr)_{\mathbb{C}}(K_1)_{\mathbb{C}}\bigr)\Bigr)H_1^{(+)}\right)f
  &&(\because\ \blkref{real_inclusion_preserves_product}\ (a\to\tfrac12,\ b\to K_1\text{; from the right-hand side to the left-hand side})\text{. The image of the real product }\tfrac12K_1\text{ is the product in }\mathbb{C}\text{ of the images})\\
&=\exp\!\left(\Bigl(\bigl(i\bigl(\tfrac12\bigr)_{\mathbb{C}}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(+)}\right)f
  &&(\because\ \mathbb{C}\ \text{: associativity of multiplication, }\blkref{complex_numbers_form_a_field})\\
&=\exp\!\left(\Bigl(\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(+)}\right)f
  &&(\because\ \blkref{real_inclusion_of_one_half_is_inverse_of_two})\\
&=\exp\!\left(\Bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\Bigr)H_1^{(+)}\right)f
  &&(\because\ \blkref{def_complex_quotient}\ (z\to i,\ w\to2_{\mathbb{C}})\ \text{from the right-hand side to the left-hand side; }2_{\mathbb{C}}\in\mathbb{C}^{\times}\ \text{holds by the reading of}\ \blkref{def_V1_plus_square_root}\ \text{})\\
&=\exp\!\left(\tfrac{i}{2}K_1H_1^{(+)}\right)f
  &&(\because\ \blkref{def_V1_plus_square_root}\ \text{: its reading (a scalar multiple by the element of }\mathbb{C}\ \text{given by}\ \tfrac{i}{2}(K_1)_{\mathbb{C}}\ \text{)})\\
&=Cf
  &&(\because\ \blkref{def_V1_plus_square_root}).
\end{aligned}`),
      paragraph([
        "For every ", math(String.raw`x\in\mathbb C^{n}`), ", we have ",
        math(String.raw`Px\in\mathcal F^{(+)}`), " by ",
        ref("epsilon_projector_properties"), " (2), so",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\mathbf{end}(BP)\right)(x)
&=(BP)x
  &&(\because\ \blkref{end_agrees_with_matrix_vector_product})\\
&=B(Px)
  &&(\because\ \blkref{mat_mult_associative})\\
&=C(Px)
  &&(\because\ \text{the above }Bf=Cf\text{ with }f\to Px\text{})\\
&=(CP)x
  &&(\because\ \blkref{mat_mult_associative})\\
&=\left(\mathbf{end}(CP)\right)(x)
  &&(\because\ \blkref{end_agrees_with_matrix_vector_product}).
\end{aligned}`),
      paragraph([
        "Since this holds for all ", math(String.raw`x\in\mathbb C^{n}`), ", we have ",
        math(String.raw`\mathbf{end}(BP)=\mathbf{end}(CP)`), " as maps on ",
        math(String.raw`\mathcal F = \mathbb C^{n}`), ", and by the injectivity in ",
        ref("end_is_algebra_isomorphism"), " (1), ",
        math(String.raw`BP=CP`), ". Using this together with ",
        math(String.raw`PC=CP`), " of ",
        ref("epsilon_projector_commutes_with_V1_plus_square_root"), " and ",
        math(String.raw`PV_2=V_2P`), " of ",
        ref("epsilon_projector_commutes_with_V2"), ", we get",
      ]),
      displayMath(String.raw`\begin{aligned}
WP
&=\left((BV_2)B\right)P &&(\because\ \blkref{def_symmetrized_transfer_matrix})\\
&=(BV_2)(BP) &&(\because\ \blkref{mat_mult_associative})\\
&=(BV_2)(CP) &&(\because\ BP=CP)\\
&=(BV_2)(PC) &&(\because\ \blkref{epsilon_projector_commutes_with_V1_plus_square_root})\\
&=\left((BV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left(B(V_2P)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left(B(PV_2)\right)C &&(\because\ \blkref{epsilon_projector_commutes_with_V2})\\
&=\left((BP)V_2\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left((CP)V_2\right)C &&(\because\ BP=CP)\\
&=\left(C(PV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left(C(V_2P)\right)C &&(\because\ \blkref{epsilon_projector_commutes_with_V2})\\
&=\left((CV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=(CV_2)(PC) &&(\because\ \blkref{mat_mult_associative})\\
&=(CV_2)(CP) &&(\because\ \blkref{epsilon_projector_commutes_with_V1_plus_square_root})\\
&=\left((CV_2)C\right)P &&(\because\ \blkref{mat_mult_associative})\\
&=V^{(+)}P &&(\because\ \blkref{def_V_plus}).
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明のゴールラインの確認）: 第一の鎖の i·2_C^{-1} を i/2 に戻す行の根拠を、def_V1_plus_square_root の読みから def_complex_quotient（z→i, w→2_C。右辺から左辺へ）の参照に替えた。鎖の式は変えていない。",
        "2026-11-04（Lean の通しの証明のゴールラインの確認）: 第一の鎖の局所の置き方 i/2 := i·(1/2) をやめ、def_V1_plus_square_root の i/2 = i·2_C^{-1} の読みへ、real_inclusion_preserves_product・ℂ の積の結合律・real_inclusion_of_one_half_is_inverse_of_two・def_V1_plus_square_root の 2 つの読みの 5 行でつないだ（後ろから 3〜6 行目は包含を (·)_C で書く）。主張は変えていない。",
        "セクター射影子による表示を上限の最大値分解から分離した。Lean の具体版は PhysicalSymTransferBridge.lean の Ising2D.symmetrized_transfer_matrix_on_sectors で、2026-11-02 に書き直す前の人手証明（九段）の形のままであり、新しい鎖と 1 対 1 ではない。",
        "2026-09-26: (−) セクターを本文から外し、(+) セクターだけで述べる形にした。V^{(+)} の定義の参照先を <def_V_plus> にし、射影子の像の参照を <epsilon_projector_properties> (2) に直した。",
        "2026-11-02（全証明の SageMath 検算 symmetrized_transfer_matrix_on_sectors）: 主張に M_col ≥ 2・K_1, K_2 > 0 の帰属を書いた。散文で「K_1/2 を代入すると Bf = Cf」としていた段を、def_transfer_matrix_square_root・first_transfer_matrix_pauli_form（結合定数 K_1/2 の V_1'）・end_agrees_with_matrix_vector_product・V1_restriction_to_eigenspaces・def_H1_plus・real_inclusion_preserves_product・ℂ の結合律・def_V1_plus_square_root の一行一操作の鎖に、「すべての数ベクトルへの作用が等しいため BP = CP」を end の単射性（end_is_algebra_isomorphism (1)）から示す形に、ラベルの無かった「行列積の結合則」を mat_mult_associative の参照にした。W と V^{(+)} の定義に積の括弧を明示し、WP の鎖を括弧どおりの十六等号にして、括弧の付け替えを mat_mult_associative の一行ずつにした。044 の九本の浮動小数点の行単位検査は厳密な検算 sagemath/check/symmetrized_transfer_matrix_on_sectors/ に置き換えた。計算の誤りは無かった。",
      ],
    },
  },
  {
    id: "projection_and_jordan_wigner_claim_V_plus_exponential_form",
    kind: "claim",
    title: { tex: String.raw`V^{(+)} \text{: exponential form in terms of } H_1^{(+)},\ H_2 \text{}` },
    labels: ["V_plus_exponential_form"],
    lean: ["Ising2D.V_plus_exponential_form"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " and ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", and use the imaginary unit ",
        math(String.raw`i\in\mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ".",
        " For ",
        math(String.raw`V^{(+)}`),
        " of ",
        ref("def_V_plus"),
        ", ",
        math(String.raw`H_1^{(+)}`),
        " of ",
        ref("def_H1_plus"),
        ", ",
        math(String.raw`H_2`),
        " of ",
        ref("def_H2"),
        " (all of them elements of ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "), and ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_second_dual_coupling_constant"),
        ",",
      ]),
      displayMath(
        String.raw`V^{(+)}
= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)
  \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)`,
      ),
      paragraph([
        "holds. The ",
        math(String.raw`\exp`),
        " appearing here is the matrix exponential function defined as an entrywise series in ",
        ref("def_exp"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "We use the shorthand ",
        math(String.raw`s_2 := \sinh 2K_2`),
        " from ",
        ref("def_indexed_hyperbolic_abbreviations"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(+)}
&= \left(V_1^{(+)}\right)^{1/2} V_2 \left(V_1^{(+)}\right)^{1/2}
&&(\because\ \blkref{def_V_plus}) \\
&= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right) V_2 \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
&&(\because\ \blkref{def_V1_plus_square_root}) \\
&= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
  (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)
  \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
&&(\because\ \blkref{V2_exponential_representation}) \\
&= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
  (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)
  \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: 章立ての組み直しで、章立て案のこの章のゴールの式が V^{(+)} そのものの指数表示を含むので、それを主張として立てた。式変形は、それまでこの章の最後にあった W P^{(+)} の指数表示の主張（参照用ノートへ退避）の証明の 2〜5 行目を、右から P^{(+)} を掛けない形でそのまま運んだもので、根拠は変えていない。",
      ],
    },
  },
  {
    id: "projection_and_jordan_wigner_claim_W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form",
    kind: "claim",
    standing: "mainTheorem",
    title: {
      tex: String.raw`W P^{(+)} = V^{(+)} P^{(+)}\text{, }\mathcal{F}^{(+)} = \mathrm{im}\,P^{(+)}\text{, and }V^{(+)}\text{: exponential form}`,
    },
    labels: ["W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form"],
    lean: ["Ising2D.W_P_plus_eq_V_plus_P_plus_image_and_V_plus_exponential_form"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " and ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", and use the imaginary unit ",
        math(String.raw`i\in\mathbb{C}`),
        " of ",
        ref("def_imaginary_unit"),
        ".",
        " For ",
        math(String.raw`\varepsilon=\sigma_1^x\sigma_2^x\cdots\sigma_{M_{\mathrm{col}}}^x`),
        " of ",
        ref("def_global_spin_flip_matrix"),
        ", ",
        math(String.raw`P^{(+)}=\tfrac12\left(I+\varepsilon\right)`),
        " of ",
        ref("def_epsilon_projectors"),
        " (",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "), ",
        math(String.raw`W`),
        " of ",
        ref("def_symmetrized_transfer_matrix"),
        ", ",
        math(String.raw`V^{(+)}`),
        " of ",
        ref("def_V_plus"),
        ", ",
        math(String.raw`H_1^{(+)}=\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}-Y_{M_{\mathrm{col}}}Z_1`),
        " of ",
        ref("def_H1_plus"),
        ", ",
        math(String.raw`H_2=\sum_{m=1}^{M_{\mathrm{col}}}Z_mY_m`),
        " of ",
        ref("def_H2"),
        " (all of them elements of ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "), ",
        math(String.raw`\mathcal{F}^{(+)}=\left\{x\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\;\middle|\;\varepsilon x=x\right\}`),
        " of ",
        ref("def_even_eigenvectors_of_epsilon"),
        ", and ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_second_dual_coupling_constant"),
        ", the following three hold.",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad W P^{(+)} = V^{(+)} P^{(+)}`)],
        [
          math(String.raw`\text{(2)}\quad \mathcal{F}^{(+)} = \mathrm{im}\,P^{(+)} := \left\{P^{(+)}x \;\middle|\; x\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\right\}`),
        ],
        [
          math(String.raw`\text{(3)}\quad V^{(+)} = \exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)(2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(i K_2^* H_2\right)\exp\!\left(\tfrac{i}{2} K_1 H_1^{(+)}\right)`),
        ],
      ]),
      paragraph([
        "The ",
        math(String.raw`\exp`),
        " appearing in (3) is the matrix exponential function defined as an entrywise series in ",
        ref("def_exp"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "(1) This is ",
        ref("symmetrized_transfer_matrix_on_sectors"),
        " itself.",
      ]),
      paragraph([
        "(2) This is ",
        math(String.raw`\mathrm{im}\,P^{(+)}=\mathcal{F}^{(+)}`),
        " of (2) of ",
        ref("epsilon_projector_properties"),
        " with its two sides swapped.",
      ]),
      paragraph([
        "(3) This is ",
        ref("V_plus_exponential_form"),
        " itself.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-10-31: 章立ての組み直しで、章立て案のこの章のゴールの式（W P^{(+)} = V^{(+)} P^{(+)}、F^{(+)} = im P^{(+)}、V^{(+)} の指数表示）を一つの主張として立てた。既存の三つの主張を挙げるだけで、新しい証明は無い。",
      ],
    },
  },
]);
