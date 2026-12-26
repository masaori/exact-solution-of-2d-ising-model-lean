import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * 部「固有値問題」の章「ε の固有値 −1 の側の V^{(−)} とその対角化」。章の中の依存順に並べる。
 * ε の固有値 −1 の固有空間 F^{(−)}、射影 P^{(−)}、H_1^{(−)}・V_1^{(−)}・V^{(−)}、W P^{(−)} = V^{(−)} P^{(−)}、
 * tr(W^n) の二つのセクターへの分解を、(+) の側（章「ε の固有値 +1 の固有空間への射影と Jordan–Wigner 表示」）と同じ形で置く。
 * 続けて、整数運動量 θ_μ = 2πμ/M（μ = 1,…,M）の Fourier 変換 Ẑ_μ・Ŷ_μ から T_{(V^{(−)})} の作用 A(θ_μ) を出し、
 * A(θ) の対角化を一般の実数 θ で述べて θ_μ に当てはめる。零モード μ = M は符号つきの e(0) = 2(K_2^* − K_1) で扱う。
 */

const MOVED_FROM_NOTE =
  "2026-12-08: 参照用ノート minus_sector_not_adopted.ts の (−) セクターの議論を、いまの (+) の側の記法（章「ε の固有値 +1 の固有空間への射影と Jordan–Wigner 表示」）に合わせて書き直して本文へ移した。";

const MOVED_FROM_INTEGER_NOTE =
  "2026-12-08: 参照用ノート integer_momentum_route_not_adopted.ts の整数運動量の議論を、いまの (+) の側の記法（章「離散 Fourier 変換による 2×2 行列 A(θ̃_μ) への帰着」と章「A(θ̃_μ) の対角化と V^{(+)} の指数表示」）に合わせて書き直して本文へ移した。";

const ADDED_FOR_MINUS_SECTOR = "2026-12-08: (−) の側の整数運動量での対角化のために足した。";

export default defineBlocks([
  {
    id: "heading_chapter_minus_sector_diagonalization",
    kind: "heading",
    level: 2,
    title: { tex: String.raw`\varepsilon\text{ の固有値 }-1\text{ の側の }V^{(-)}\text{ とその対角化}` },
    labels: [],
  },
  {
    id: "minus_sector_definition_odd_eigenvectors_of_epsilon",
    kind: "definition",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 1 },
    title: { tex: String.raw`\varepsilon\text{ の固有値 }-1\text{ の固有ベクトル全体}` },
    labels: ["def_odd_eigenvectors_of_epsilon"],
    lean: ["Ising2D.oddEigenvectors"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を考える。",
        math(String.raw`\varepsilon`),
        " を ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 成分の複素数ベクトルへ ",
        ref("mat_mult"),
        " の通常の行列と数ベクトルの積として作用させ、",
      ]),
      displayMath(
        String.raw`\mathcal{F}^{(-)}
:=\left\{f\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\;\middle|\;\varepsilon f=-f\right\}`,
      ),
      paragraph([
        "と定める。",
        math(String.raw`-f`),
        " は ",
        ref("def_matrix_negation"),
        " の符号反転（",
        math(String.raw`f`),
        " を ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 行 1 列の行列として読む）である。すなわち ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " は、全スピン反転行列を左から掛けると符号が反転する複素数ベクトルの全体である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " もとはノートのブロック note_transfer_matrix_004_definition_eigenspace_even_of_epsilon_minus_sector_transfer_matrix_004_definition_eigenspace_odd_of_epsilon。def_even_eigenvectors_of_epsilon と同じ形にし、−f の出典 def_matrix_negation を書いた。",
      ],
    },
  },
  {
    id: "minus_sector_definition_H1_minus",
    kind: "definition",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 3 },
    title: { tex: String.raw`\text{一般生成子 } H_1^{(-)}` },
    labels: ["def_H1_minus"],
    lean: ["Ising2D.H1minus", "Ising2D.H1minus_eq_add"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        " とし、各 ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        " について、",
        ref("def_jordan_wigner_Y_matrices"),
        " と ",
        ref("def_jordan_wigner_Z_matrices"),
        " で定めた具体的な複素行列 ",
        math(String.raw`Y_m,Z_m\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いる。",
        math(String.raw`H_1^{(-)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`H_1^{(-)} := \left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_m Z_{m+1}\right) + Y_{M_{\mathrm{col}}} Z_1`,
      ),
      paragraph([
        "と定める。行列の積は ",
        ref("mat_mult"),
        "、有限和は ",
        ref("def_finite_sum_of_matrices"),
        "、和は ",
        ref("def_matrix_sum"),
        " による。",
        ref("def_H1_plus"),
        " の ",
        math(String.raw`H_1^{(+)}`),
        " とは、境界の項 ",
        math(String.raw`Y_{M_{\mathrm{col}}}Z_1`),
        " の符号だけが違う。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートは V_1^{(±)}・H_1^{(±)} を両符号の旧い定義で引いていた。(+) の側の def_H1_plus と同じ形で、境界の項の符号を + にして定めた。",
      ],
    },
  },
  {
    id: "minus_sector_definition_V1_minus",
    kind: "definition",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 3 },
    title: { tex: String.raw`V_1^{(-)} \text{ の定義}` },
    labels: ["def_V1_minus"],
    lean: ["Ising2D.V1minus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`K_1\in\mathbb{R}_{>0}`),
        "、",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)}`),
        "、",
        ref("def_imaginary_unit"),
        " の虚数単位 ",
        math(String.raw`i \in \mathbb{C}`),
        " を用いて",
      ]),
      displayMath(
        String.raw`V_1^{(-)} := \exp\!\left(i K_1 H_1^{(-)}\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "とおく。",
        math(String.raw`\exp`),
        " は ",
        ref("def_exp"),
        " の ",
        math(String.raw`\exp`),
        " である。",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " の略記として、",
        math(String.raw`iK_1H_1^{(-)}`),
        " は ",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`i\,(K_1)_{\mathbb{C}}`),
        " による ",
        math(String.raw`H_1^{(-)}`),
        " のスカラー倍 ",
        math(String.raw`\bigl(i\,(K_1)_{\mathbb{C}}\bigr)H_1^{(-)}`),
        "（",
        ref("def_matrix_scalar_multiple"),
        "）と読む。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " (+) の側は V_1^{(+)} を和の形で定めてから指数表示 V1_plus_exponential_representation を主張しているが、(−) の側は H_1^{(−)} を先に定め、指数表示そのものを定義にした（同じ行列で、表示の主張を一つ省くため）。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_commutes_with_jordan_wigner_Y_Z_product",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ は } Y_aZ_b \text{ と可換}` },
    labels: ["epsilon_commutes_with_jordan_wigner_Y_Z_product"],
    lean: ["Ising2D.epsilon_commute_jordanWigner_YZ"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`a, b \in \{1,\dots,M_{\mathrm{col}}\}`),
        " とし、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        "、",
        ref("def_jordan_wigner_Y_matrices"),
        " の ",
        math(String.raw`Y_a`),
        "、",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`Z_b`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）を考える。積は ",
        ref("mat_mult"),
        " による。このとき",
      ]),
      displayMath(String.raw`\varepsilon\left(Y_aZ_b\right) = \left(Y_aZ_b\right)\varepsilon`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
&\varepsilon Y_a = -\left(Y_a\varepsilon\right)
&&(\because\ \blkref{epsilon_anticommutes_with_jordan_wigner_Y})\\
&\varepsilon Z_b = -\left(Z_b\varepsilon\right)
&&(\because\ \blkref{epsilon_anticommutes_with_jordan_wigner_Z})\\
&\Longrightarrow\ \varepsilon\left(Y_aZ_b\right) = \left(Y_aZ_b\right)\varepsilon
&&\bigl(\because\ \blkref{product_of_anticommuting_matrices_commutes}\ (n \to 2^{M_{\mathrm{col}}},\ G \to \varepsilon,\ X \to Y_a,\ Y \to Z_b)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: epsilon_commutes_with_H1_minus と V1_restriction_to_odd_eigenspace の二つの証明が使う ε(Y_aZ_b) = (Y_aZ_b)ε を、一方の証明の中で示して他方から引く形をやめ、二つが引く主張として切り出した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_commutes_with_open_chain_Y_Z_bond_sum",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ は } \sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} \text{ と可換}` },
    labels: ["epsilon_commutes_with_open_chain_Y_Z_bond_sum"],
    lean: ["Ising2D.epsilon_commute_open_chain_YZ_sum"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("epsilon_commutes_with_jordan_wigner_Y_Z_product"),
        " の記号で",
      ]),
      displayMath(String.raw`S := \sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
      paragraph([
        "と置く（有限和は ",
        ref("def_finite_sum_of_matrices"),
        " による）。このとき ",
        math(String.raw`\varepsilon S = S\varepsilon`),
        " が成り立つ。",
        math(String.raw`S`),
        " は ",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)}`),
        " の、境界の項を除いた部分である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        " なら ",
        math(String.raw`m, m+1 \in \{1,\dots,M_{\mathrm{col}}\}`),
        " なので、",
        ref("epsilon_commutes_with_jordan_wigner_Y_Z_product"),
        "（",
        math(String.raw`a \to m,\ b \to m+1`),
        "）より ",
        math(String.raw`\varepsilon(Y_mZ_{m+1}) = (Y_mZ_{m+1})\varepsilon`),
        " である。",
        math(String.raw`M_{\mathrm{col}} - 1 \geq 1`),
        " なので ",
        ref("commuting_with_finite_sum"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ G \to \varepsilon,\ X_m \to Y_mZ_{m+1},\ r \to M_{\mathrm{col}}-1`),
        "）より ",
        math(String.raw`\varepsilon S = S\varepsilon`),
        " である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: epsilon_commutes_with_H1_minus と V1_restriction_to_odd_eigenspace の二つの証明が使う εS = Sε を、一方の証明の中で示して他方から引く形をやめ、二つが引く主張として切り出した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_commutes_with_H1_minus",
    kind: "claim",
    title: { tex: String.raw`\varepsilon \text{ は } H_1^{(-)} \text{ と可換}` },
    labels: ["epsilon_commutes_with_H1_minus"],
    lean: ["Ising2D.epsilon_commute_H1minus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " と ",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)}`),
        " について ",
        math(String.raw`\varepsilon H_1^{(-)} = H_1^{(-)}\varepsilon`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`S := \sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}`),
        "、",
        math(String.raw`R := Y_{M_{\mathrm{col}}}Z_1`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）と書く。",
        ref("epsilon_commutes_with_jordan_wigner_Y_Z_product"),
        "（",
        math(String.raw`a \to M_{\mathrm{col}},\ b \to 1`),
        "）より ",
        math(String.raw`\varepsilon R = R\varepsilon`),
        "、",
        ref("epsilon_commutes_with_open_chain_Y_Z_bond_sum"),
        " より ",
        math(String.raw`\varepsilon S = S\varepsilon`),
        " である。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon H_1^{(-)}
&= \varepsilon\left(S + R\right)
&&(\because\ \blkref{def_H1_minus})\\
&= \varepsilon S + \varepsilon R
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= S\varepsilon + \varepsilon R
&&(\because\ \varepsilon S = S\varepsilon)\\
&= S\varepsilon + R\varepsilon
&&(\because\ \varepsilon R = R\varepsilon)\\
&= \left(S + R\right)\varepsilon
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= H_1^{(-)}\varepsilon
&&(\because\ \blkref{def_H1_minus})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (−) の側の H_1^{(−)} について、(+) の側の epsilon_commutes_with_H1_plus と同じ筋で足した。境界の項が和で入るので、commuting_with_difference の代わりに行列の積の分配法則の二行で示す。",
        "2026-12-08: εR = Rε と εS = Sε を証明の中で導いていたのを、V1_restriction_to_odd_eigenspace と共有する主張 epsilon_commutes_with_jordan_wigner_Y_Z_product・epsilon_commutes_with_open_chain_Y_Z_bond_sum として切り出し、それを引く形にした。",
      ],
    },
  },
  {
    id: "minus_sector_claim_V1_restriction_to_odd_eigenspace",
    kind: "claim",
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 3 },
    title: { tex: String.raw`V_1 \text{ の }\mathcal{F}^{(-)}\text{ への制限}` },
    labels: ["V1_restriction_to_odd_eigenspace"],
    lean: ["Ising2D.V1_restriction_to_odd_eigenspace"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`V_1`),
        "、",
        ref("def_V1_minus"),
        " の ",
        math(String.raw`V_1^{(-)}`),
        "、",
        ref("def_odd_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " を考える。任意の ",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " について",
      ]),
      displayMath(String.raw`V_1 f = V_1^{(-)} f`),
      paragraph([
        "が成り立つ。積は ",
        ref("mat_mult"),
        " による行列と数ベクトルの積である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        " と書き、",
        math(String.raw`\mathbb{C}^{n}`),
        " の元は ",
        ref("mat_mult"),
        " のとおり ",
        math(String.raw`n`),
        " 行 1 列の行列として積に入れる。",
        math(String.raw`S := \sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}`),
        "、",
        math(String.raw`R := Y_{M_{\mathrm{col}}}Z_1`),
        "、",
        math(String.raw`c := i\,(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        "（",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）、",
      ]),
      displayMath(String.raw`G := c\left(S - \varepsilon R\right),\qquad G^{(-)} := cH_1^{(-)}
\qquad\left(G, G^{(-)} \in \mathrm{Mat}(n,\mathbb{C})\right)`),
      paragraph([
        "と置く（差は ",
        ref("def_matrix_difference"),
        "）。",
        ref("V1_in_Z_Y_epsilon"),
        " の指数の中の ",
        math(String.raw`Y_1Z_2+\cdots+Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}}`),
        " は有限和 ",
        math(String.raw`S`),
        " を表すので ",
        math(String.raw`V_1 = \exp(G)`),
        " であり、",
        ref("def_V1_minus"),
        " の読みより ",
        math(String.raw`V_1^{(-)} = \exp(G^{(-)})`),
        " である。",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " について ",
        math(String.raw`\hat{A} := \mathbf{end}(A)`),
        "（",
        ref("def_end_iso"),
        "）と書き、",
        ref("end_preserves_matrix_exponential"),
        " のとおり ",
        math(String.raw`\hat{A}^{0} := \mathrm{id}_{\mathcal{F}}`),
        "、",
        math(String.raw`\hat{A}^{k+1} := \hat{A}^{k}\circ\hat{A}`),
        "（",
        math(String.raw`k\in\mathbb{Z}_{\geq 0}`),
        "）と定める。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\varepsilon`),
        " は ",
        math(String.raw`R`),
        "、",
        math(String.raw`G`),
        "、",
        math(String.raw`G^{(-)}`),
        " と可換）。",
        ref("epsilon_commutes_with_jordan_wigner_Y_Z_product"),
        "（",
        math(String.raw`a \to M_{\mathrm{col}},\ b \to 1`),
        "）より ",
        math(String.raw`\varepsilon R = R\varepsilon`),
        "、",
        ref("epsilon_commutes_with_open_chain_Y_Z_bond_sum"),
        " より ",
        math(String.raw`\varepsilon S = S\varepsilon`),
        " である。さらに",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon(\varepsilon R)
&= \varepsilon(R\varepsilon)
&&(\because\ \varepsilon R = R\varepsilon)\\
&= (\varepsilon R)\varepsilon
&&(\because\ \blkref{mat_mult_associative})
\end{aligned}`),
      paragraph([
        "なので、",
        ref("commuting_with_difference"),
        "（",
        math(String.raw`G \to \varepsilon,\ X \to S,\ W \to \varepsilon R`),
        "）より ",
        math(String.raw`\varepsilon(S - \varepsilon R) = (S - \varepsilon R)\varepsilon`),
        "、",
        ref("commuting_with_scalar_multiple"),
        "（",
        math(String.raw`G \to \varepsilon,\ X \to S - \varepsilon R`),
        "）より ",
        math(String.raw`\varepsilon G = G\varepsilon`),
        " である。また ",
        ref("epsilon_commutes_with_H1_minus"),
        " と ",
        ref("commuting_with_scalar_multiple"),
        "（",
        math(String.raw`G \to \varepsilon,\ X \to H_1^{(-)}`),
        "）より ",
        math(String.raw`\varepsilon G^{(-)} = G^{(-)}\varepsilon`),
        " である。",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`\mathcal{F}^{(-)}`),
        " は ",
        math(String.raw`\varepsilon`),
        " と可換な行列で保たれる）。",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        " が ",
        math(String.raw`\varepsilon A = A\varepsilon`),
        " を満たし、",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " とする。",
        ref("def_odd_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`\varepsilon f = -f`),
        " だから、",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon(Af)
&= (\varepsilon A)f
&&(\because\ \blkref{mat_mult_associative})\\
&= (A\varepsilon)f
&&(\because\ \varepsilon A = A\varepsilon)\\
&= A(\varepsilon f)
&&(\because\ \blkref{mat_mult_associative})\\
&= A(-f)
&&(\because\ \varepsilon f = -f)\\
&= -(Af)
&&(\because\ \blkref{negation_factors_out_of_right_factor})
\end{aligned}`),
      paragraph([
        "であり、",
        ref("def_odd_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`Af \in \mathcal{F}^{(-)}`),
        " である。Step 1 より、これは ",
        math(String.raw`A \in \{R, G, G^{(-)}\}`),
        " に当てはまる。",
      ]),
      paragraph([
        "Step 3（",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " に対し ",
        math(String.raw`Gf = G^{(-)}f`),
        "）。Step 2 を ",
        math(String.raw`A \to R`),
        " で引いた ",
        math(String.raw`\varepsilon(Rf) = -(Rf)`),
        " を使うと、",
      ]),
      displayMath(String.raw`\begin{aligned}
Gf
&= \bigl(c\left(S - \varepsilon R\right)\bigr)f
&&(\because\ G\ \text{の置き方})\\
&= c\bigl(\left(S - \varepsilon R\right)f\bigr)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= c\bigl(Sf - (\varepsilon R)f\bigr)
&&(\because\ \blkref{matrix_difference_mul_vector}\ \text{を右辺から左辺へ})\\
&= c\bigl(Sf - \varepsilon(Rf)\bigr)
&&(\because\ \blkref{mat_mult_associative})\\
&= c\bigl(Sf - \left(-(Rf)\right)\bigr)
&&(\because\ \varepsilon(Rf) = -(Rf))\\
&= c\bigl(Sf + \left(-\left(-(Rf)\right)\right)\bigr)
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})\\
&= c\bigl(Sf + Rf\bigr)
&&(\because\ \blkref{matrix_double_negation})\\
&= c\bigl(\left(S + R\right)f\bigr)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= c\bigl(H_1^{(-)}f\bigr)
&&(\because\ \blkref{def_H1_minus})\\
&= \bigl(cH_1^{(-)}\bigr)f
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= G^{(-)}f
&&(\because\ G^{(-)}\ \text{の置き方})
\end{aligned}`),
      paragraph([
        "Step 4（",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " と ",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " について ",
        math(String.raw`\hat{G}^{k}f = \bigl(\hat{G}^{(-)}\bigr)^{k}f`),
        "）。",
        math(String.raw`k`),
        " についての帰納法で示す。",
        math(String.raw`k = 0`),
        " では",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{G}^{0}f
&= \mathrm{id}_{\mathcal{F}}(f)
&&(\because\ \text{写像の零乗の定義})\\
&= \bigl(\hat{G}^{(-)}\bigr)^{0}f
&&(\because\ \text{写像の零乗の定義})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`k`),
        " で全ての ",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " について成り立つとし、",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " を取る。",
        math(String.raw`g := \hat{G}f`),
        " と置くと",
      ]),
      displayMath(String.raw`\begin{aligned}
g
&= Gf
&&(\because\ \blkref{end_agrees_with_matrix_vector_product})\\
&= G^{(-)}f
&&(\because\ \text{Step 3})\\
&= \hat{G}^{(-)}f
&&(\because\ \blkref{end_agrees_with_matrix_vector_product})
\end{aligned}`),
      paragraph([
        "であり、Step 2（",
        math(String.raw`A \to G`),
        "）より ",
        math(String.raw`g = Gf \in \mathcal{F}^{(-)}`),
        " である。よって帰納法の仮定を ",
        math(String.raw`g`),
        " に適用でき、",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{G}^{k+1}f
&= \hat{G}^{k}\bigl(\hat{G}f\bigr)
&&(\because\ \hat{G}^{k+1} := \hat{G}^{k}\circ\hat{G})\\
&= \hat{G}^{k}g
&&(\because\ g := \hat{G}f)\\
&= \bigl(\hat{G}^{(-)}\bigr)^{k}g
&&(\because\ \text{帰納法の仮定を}\ g\in\mathcal{F}^{(-)}\ \text{に適用})\\
&= \bigl(\hat{G}^{(-)}\bigr)^{k}\bigl(\hat{G}^{(-)}f\bigr)
&&(\because\ g = \hat{G}^{(-)}f)\\
&= \bigl(\hat{G}^{(-)}\bigr)^{k+1}f
&&(\because\ \bigl(\hat{G}^{(-)}\bigr)^{k+1} := \bigl(\hat{G}^{(-)}\bigr)^{k}\circ\hat{G}^{(-)})
\end{aligned}`),
      paragraph([
        "Step 5（",
        math(String.raw`\exp`),
        " への持ち上げ）。",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " を取り、",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        " について部分和 ",
        math(String.raw`T_N := \sum_{k=0}^{N}\frac{1}{k!}\hat{G}^{k}f`),
        "、",
        math(String.raw`T_N^{(-)} := \sum_{k=0}^{N}\frac{1}{k!}\bigl(\hat{G}^{(-)}\bigr)^{k}f`),
        "（",
        math(String.raw`\mathcal{F}`),
        " の元）と置く。Step 4 を各 ",
        math(String.raw`k \in \{0,\dots,N\}`),
        " に適用すると ",
        math(String.raw`T_N = T_N^{(-)}`),
        " である。",
        ref("end_preserves_matrix_exponential"),
        " を ",
        math(String.raw`A \to G`),
        " と ",
        math(String.raw`A \to G^{(-)}`),
        " に適用すると、",
        math(String.raw`\mathcal{F}`),
        " のノルムに関して ",
        math(String.raw`T_N \to \left(\mathbf{end}(\exp(G))\right)(f)`),
        " かつ ",
        math(String.raw`T_N = T_N^{(-)} \to \left(\mathbf{end}(\exp(G^{(-)}))\right)(f)`),
        " である。ここで解析的操作（",
        math(String.raw`\mathbb{C}`),
        " 上の無限級数の極限）へ移行するのはこの箇所だけであり、Step 1〜4 はすべて有限個の元の代数的な等式である。",
        "同じ点列の極限は一意（",
        ref("matrix_norm_triangle_inequality"),
        " (4) の数ベクトル版）なので、",
      ]),
      displayMath(String.raw`\begin{aligned}
V_1f
&= \left(\mathbf{end}(V_1)\right)(f)
&&(\because\ \blkref{end_agrees_with_matrix_vector_product})\\
&= \left(\mathbf{end}(\exp(G))\right)(f)
&&(\because\ V_1 = \exp(G))\\
&= \left(\mathbf{end}(\exp(G^{(-)}))\right)(f)
&&(\because\ \text{同じ点列}\ T_N\ \text{の極限の一意性、}\blkref{matrix_norm_triangle_inequality}\ (4))\\
&= \left(\mathbf{end}\bigl(V_1^{(-)}\bigr)\right)(f)
&&(\because\ V_1^{(-)} = \exp(G^{(-)}))\\
&= V_1^{(-)}f
&&(\because\ \blkref{end_agrees_with_matrix_vector_product})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「セクター上での V_1 の置き換え」（V_1P^{(±)} = V_1^{(±)}P^{(±)}）は (+) の側の V1_restriction_to_eigenspaces を両符号で引くだけで、(−) の側の証明が無かった。ここで (+) の側の V1_restriction_to_eigenspaces と同じ筋（ε との可換性、F^{(−)} の不変性、生成子の一致、冪の一致、級数の極限）で証明を与えた。生成子の一致は数ベクトルの上の一続きの鎖にし、極限の一意性は matrix_norm_triangle_inequality (4) を引いた。主張は end の制限ではなく行列と数ベクトルの積の等式で述べた（end_agrees_with_matrix_vector_product で同じこと）。",
        "2026-12-08: Step 1 が εR = Rε・εS = Sε を epsilon_commutes_with_H1_minus の証明の中から引いていたのを、切り出した主張 epsilon_commutes_with_jordan_wigner_Y_Z_product・epsilon_commutes_with_open_chain_Y_Z_bond_sum を引く形にした。",
      ],
    },
  },
  {
    id: "minus_sector_definition_epsilon_minus_projector",
    kind: "definition",
    lean: ["Ising2D.epsProjMinus"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`\mathcal{F}^{(-)} \text{ への射影子 } P^{(-)}` },
    labels: ["def_epsilon_minus_projector"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`\varepsilon = \sigma_1^x\cdots\sigma_{M_{\mathrm{col}}}^x \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について",
      ]),
      displayMath(
        String.raw`P^{(-)} := \tfrac{1}{2}\left(I - \varepsilon\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "と定める。ここで ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "、差は ",
        ref("def_matrix_difference"),
        "、スカラー ",
        math(String.raw`\tfrac12`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の包含で実数 ",
        math(String.raw`\tfrac12`),
        " を写した ",
        math(String.raw`\mathbb{C}`),
        " の元である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートは P^{(±)} = (1/2)(I ± ε) を def_epsilon_projectors の両符号の旧い定義として引いていた。(+) の側の def_epsilon_projectors と同じ形で、符号を − にして定めた。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_properties",
    kind: "claim",
    lean: ["Ising2D.epsProjMinus_sq", "Ising2D.epsProjMinus_mulVec_mem", "Ising2D.epsProjMinus_mulVec_eq_self", "Ising2D.epsProjMinus_image"],
    title: { tex: String.raw`P^{(-)} \text{ の性質}` },
    labels: ["epsilon_minus_projector_properties"],
    statement: [
      paragraph([
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " と ",
        ref("def_odd_eigenvectors_of_epsilon"),
        " の ",
        math(String.raw`\mathcal{F}^{(-)}`),
        " について、次の二つが成り立つ。ここで ",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について ",
        math(String.raw`X^2 := XX`),
        " と書く。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \left(P^{(-)}\right)^2 = P^{(-)}`)],
        [
          math(String.raw`\text{(2)}\quad \mathrm{im}\,P^{(-)} = \left\{P^{(-)}x \;\middle|\; x\in\mathbb{C}^{2^{M_{\mathrm{col}}}}\right\} = \mathcal{F}^{(-)}`),
          "（",
          math(String.raw`\mathrm{im}\,P^{(-)}`),
          " は ",
          ref("def_matrix_image"),
          "（",
          math(String.raw`n \to 2^{M_{\mathrm{col}}},\ Q \to P^{(-)}`),
          "）の像）",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "以下 ",
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " と書き、",
        math(String.raw`\mathbb{C}^{n}`),
        " の元は ",
        ref("mat_mult"),
        " のとおり ",
        math(String.raw`n`),
        " 行 1 列の行列として積に入れる。スカラー ",
        math(String.raw`\tfrac{1}{2},\ \tfrac{1}{4},\ 2`),
        " は、",
        ref("inclusion_rr_to_cc"),
        " の包含で実数 ",
        math(String.raw`\tfrac{1}{2},\ \tfrac{1}{4},\ 2`),
        " を写した ",
        math(String.raw`\mathbb{C}`),
        " の元であり、以下の数の等式はすべて ",
        math(String.raw`\mathbb{C}`),
        " の中の等式である。",
        math(String.raw`J := I + (-\varepsilon)`),
        " と置くと、",
        ref("matrix_difference_is_sum_with_negation"),
        " より ",
        math(String.raw`I - \varepsilon = J`),
        " である。",
      ]),
      paragraph(["(1)"]),
      displayMath(
        String.raw`\begin{aligned}
\left(P^{(-)}\right)^2
&= P^{(-)}P^{(-)}
   \quad (\because X^2 := XX) \\
&= \left(\tfrac{1}{2}J\right)\left(\tfrac{1}{2}J\right)
   \quad (\because \blkref{def_epsilon_minus_projector}\ \text{と}\ I - \varepsilon = J) \\
&= \tfrac{1}{2}\left(J\left(\tfrac{1}{2}J\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \tfrac{1}{2}\left(\tfrac{1}{2}\left(JJ\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \left(\tfrac{1}{2}\cdot\tfrac{1}{2}\right)\left(JJ\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \tfrac{1}{4}\left(JJ\right)
   \quad (\because \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{での}\ \tfrac{1}{2}\cdot\tfrac{1}{2} = \tfrac{1}{4}) \\
&= \tfrac{1}{4}\left(IJ + (-\varepsilon)J\right)
   \quad (\because J\ \text{の置き方と}\ \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= \tfrac{1}{4}\left(\left(II + I(-\varepsilon)\right) + \left((-\varepsilon)I + (-\varepsilon)(-\varepsilon)\right)\right)
   \quad (\because J\ \text{の置き方と}\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{を二つの積へ同時に適用}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon)I + (-\varepsilon)(-\varepsilon)\right)\right)
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{を}\ II,\ I(-\varepsilon)\ \text{へ同時に適用}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + (-\varepsilon)(-\varepsilon)\right)\right)
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + \left(-\left(\varepsilon(-\varepsilon)\right)\right)\right)\right)
   \quad (\because \blkref{negation_factors_out_of_left_factor}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + \left(-\left(-\left(\varepsilon\varepsilon\right)\right)\right)\right)\right)
   \quad (\because \blkref{negation_factors_out_of_right_factor}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + \varepsilon\varepsilon\right)\right)
   \quad (\because \blkref{matrix_double_negation}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left((-\varepsilon) + I\right)\right)
   \quad (\because \varepsilon\varepsilon = \varepsilon^2 = I,\ \blkref{epsilon_square_and_eigenvalues}) \\
&= \tfrac{1}{4}\left(\left(I + (-\varepsilon)\right) + \left(I + (-\varepsilon)\right)\right)
   \quad (\because \blkref{matrix_sum_is_commutative}) \\
&= \tfrac{1}{4}\left(2\left(I + (-\varepsilon)\right)\right)
   \quad (\because \blkref{def_matrix_sum}\ \text{と}\ \blkref{def_matrix_scalar_multiple}\ \text{により成分ごとに}\ z + z = 2z) \\
&= \left(\tfrac{1}{4}\cdot 2\right)\left(I + (-\varepsilon)\right)
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \tfrac{1}{2}\left(I + (-\varepsilon)\right)
   \quad (\because \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{での}\ \tfrac{1}{4}\cdot 2 = \tfrac{1}{2}) \\
&= \tfrac{1}{2}\left(I - \varepsilon\right)
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}\ \text{を右辺から左辺へ}) \\
&= P^{(-)}
   \quad (\because \blkref{def_epsilon_minus_projector})
\end{aligned}`,
      ),
      paragraph([
        "(2) ",
        ref("def_odd_eigenvectors_of_epsilon"),
        " より ",
        math(String.raw`\mathcal{F}^{(-)} = \{f \in \mathbb{C}^{n} \mid \varepsilon f = -f\}`),
        " である。",
      ]),
      paragraph([
        math(String.raw`(\subseteq)`),
        " ",
        math(String.raw`y \in \mathrm{im}\,P^{(-)}`),
        " とすると、ある ",
        math(String.raw`x\in\mathbb{C}^{n}`),
        " について ",
        math(String.raw`y = P^{(-)}x`),
        " と書ける。このとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P^{(-)}y
&= P^{(-)}\left(P^{(-)}x\right)
   \quad (\because y = P^{(-)}x) \\
&= \left(P^{(-)}P^{(-)}\right)x
   \quad (\because \blkref{mat_mult_associative}) \\
&= \left(P^{(-)}\right)^2x
   \quad (\because X^2 := XX) \\
&= P^{(-)}x
   \quad (\because \text{(1)}) \\
&= y
   \quad (\because y = P^{(-)}x)
\end{aligned}`,
      ),
      paragraph(["であり、これを使うと"]),
      displayMath(
        String.raw`\begin{aligned}
\varepsilon y
&= \varepsilon\left(P^{(-)} y\right)
   \quad (\because \text{上の等式 } P^{(-)}y = y) \\
&= \varepsilon\left(\left(\tfrac{1}{2}J\right) y\right)
   \quad (\because \blkref{def_epsilon_minus_projector}\ \text{と}\ I - \varepsilon = J) \\
&= \varepsilon\left(\tfrac{1}{2}\left(J y\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \tfrac{1}{2}\left(\varepsilon\left(J y\right)\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon J\right) y\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon I + \varepsilon(-\varepsilon)\right) y\right)
   \quad (\because J\ \text{の置き方と}\ \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon + \varepsilon(-\varepsilon)\right) y\right)
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon + \left(-\left(\varepsilon\varepsilon\right)\right)\right) y\right)
   \quad (\because \blkref{negation_factors_out_of_right_factor}) \\
&= \tfrac{1}{2}\left(\left(\varepsilon + (-I)\right) y\right)
   \quad (\because \varepsilon\varepsilon = \varepsilon^2 = I,\ \blkref{epsilon_square_and_eigenvalues}) \\
&= \tfrac{1}{2}\left(\left((-I) + \varepsilon\right) y\right)
   \quad (\because \blkref{matrix_sum_is_commutative}) \\
&= \tfrac{1}{2}\left(\left((-I) + \left(-(-\varepsilon)\right)\right) y\right)
   \quad (\because \blkref{matrix_double_negation}\ \text{を右辺から左辺へ}) \\
&= \tfrac{1}{2}\left(\left(-\left(I + (-\varepsilon)\right)\right) y\right)
   \quad (\because \blkref{negation_distributes_over_matrix_sum}\ \text{を右辺から左辺へ}) \\
&= \tfrac{1}{2}\left(-\left(J y\right)\right)
   \quad (\because J\ \text{の置き方と}\ \blkref{negation_factors_out_of_left_factor}) \\
&= -\left(\tfrac{1}{2}\left(J y\right)\right)
   \quad (\because \blkref{scalar_multiple_of_negated_matrix}) \\
&= -\left(\left(\tfrac{1}{2}J\right) y\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= -\left(P^{(-)}y\right)
   \quad (\because I - \varepsilon = J\ \text{と}\ \blkref{def_epsilon_minus_projector}) \\
&= -y
   \quad (\because \text{上の等式 } P^{(-)}y = y)
\end{aligned}`,
      ),
      paragraph([
        "となる。よって ",
        ref("def_odd_eigenvectors_of_epsilon"),
        " により ",
        math(String.raw`y \in \mathcal{F}^{(-)}`),
        " である。",
      ]),
      paragraph([
        math(String.raw`(\supseteq)`),
        " ",
        math(String.raw`f \in \mathcal{F}^{(-)}`),
        " とする。",
        ref("def_odd_eigenvectors_of_epsilon"),
        " により ",
        math(String.raw`\varepsilon f = -f`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P^{(-)} f
&= \left(\tfrac{1}{2}\left(I - \varepsilon\right)\right) f
   \quad (\because \blkref{def_epsilon_minus_projector}) \\
&= \tfrac{1}{2}\left(\left(I - \varepsilon\right) f\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= \tfrac{1}{2}\left(If - \varepsilon f\right)
   \quad (\because \blkref{matrix_difference_mul_vector}\ \text{を右辺から左辺へ}) \\
&= \tfrac{1}{2}\left(f - \varepsilon f\right)
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \tfrac{1}{2}\left(f - (-f)\right)
   \quad (\because \text{仮定 } \varepsilon f = -f) \\
&= \tfrac{1}{2}\left(f + \left(-(-f)\right)\right)
   \quad (\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= \tfrac{1}{2}\left(f + f\right)
   \quad (\because \blkref{matrix_double_negation}) \\
&= \tfrac{1}{2}\left(2f\right)
   \quad (\because \blkref{def_matrix_sum}\ \text{と}\ \blkref{def_matrix_scalar_multiple}\ \text{により成分ごとに}\ z + z = 2z) \\
&= \left(\tfrac{1}{2}\cdot 2\right)f
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\,f
   \quad (\because \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{での}\ \tfrac{1}{2}\cdot 2 = 1) \\
&= f
   \quad (\because \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        "となる。よって ",
        math(String.raw`f = P^{(-)}f`),
        " であり、",
        ref("def_matrix_image"),
        " の ",
        math(String.raw`\mathrm{im}\,P^{(-)}`),
        " の定義（",
        math(String.raw`x := f`),
        " と取る）により ",
        math(String.raw`f \in \mathrm{im}\,P^{(-)}`),
        " である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の epsilon_projector_properties と同じ二つの性質を P^{(−)} について足した（ノートは両符号の旧い主張を引いていた）。鎖は (+) の側と同じ順で、差 I − ε を和 I + (−ε) に直し、符号反転の出し入れ（negation_factors_out_of_left_factor・negation_factors_out_of_right_factor・matrix_double_negation・negation_distributes_over_matrix_sum・scalar_multiple_of_negated_matrix）の行を足した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_projectors_sum_to_identity",
    kind: "claim",
    lean: ["Ising2D.epsilon_projectors_sum_to_identity"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`P^{(+)} + P^{(-)} = I` },
    labels: ["epsilon_projectors_sum_to_identity"],
    statement: [
      paragraph([
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}`),
        " と ",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " について",
      ]),
      displayMath(String.raw`P^{(+)} + P^{(-)} = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
      paragraph(["が成り立つ。和は ", ref("def_matrix_sum"), " による。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " と書く。",
        math(String.raw`\tfrac12,\ 2`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の包含で写した ",
        math(String.raw`\mathbb{C}`),
        " の元である。任意の ",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        " について、",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(P^{(+)} + P^{(-)}\right)_{kl}
&= \left(P^{(+)}\right)_{kl} + \left(P^{(-)}\right)_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= \left(\tfrac12\left(I + \varepsilon\right)\right)_{kl} + \left(\tfrac12\left(I - \varepsilon\right)\right)_{kl}
&&(\because\ \blkref{def_epsilon_projectors}\ \text{と}\ \blkref{def_epsilon_minus_projector})\\
&= \tfrac12\left(I + \varepsilon\right)_{kl} + \tfrac12\left(I - \varepsilon\right)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple})\\
&= \tfrac12\left(I_{kl} + \varepsilon_{kl}\right) + \tfrac12\left(I - \varepsilon\right)_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= \tfrac12\left(I_{kl} + \varepsilon_{kl}\right) + \tfrac12\left(I_{kl} - \varepsilon_{kl}\right)
&&(\because\ \blkref{def_matrix_difference})\\
&= \tfrac12\Bigl(\left(I_{kl} + \varepsilon_{kl}\right) + \left(I_{kl} - \varepsilon_{kl}\right)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&= \tfrac12\left(I_{kl} + I_{kl}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の結合律・可換律と}\ \varepsilon_{kl} - \varepsilon_{kl} = 0)\\
&= \tfrac12\left(2I_{kl}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律と}\ \blkref{one_plus_one_is_two_in_cc})\\
&= \left(\tfrac12\cdot 2\right)I_{kl}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= I_{kl}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{と}\ \mathbb{R}\ \text{での}\ \tfrac12\cdot 2 = 1)
\end{aligned}`),
      paragraph(["全ての成分が一致するので主張を得る。"]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「分配関数の偶奇セクター分解」の Step 1 が引いていた旧 epsilon_projector_properties (3) の P^{(+)} + P^{(−)} = I を、成分の鎖で独立に示した（(+) の側の epsilon_projector_properties からは 2026-09-26 に外されている）。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_commutes_with_epsilon_commuting_matrix",
    kind: "claim",
    lean: ["Ising2D.commute_epsProjMinus_of_commute_epsilon"],
    title: { tex: String.raw`\varepsilon \text{ と可換な行列は } P^{(-)} \text{ とも可換}` },
    labels: ["epsilon_minus_projector_commutes_with_epsilon_commuting_matrix"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " と ",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " を用いる。",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " が ",
        math(String.raw`\varepsilon X = X\varepsilon`),
        " を満たすならば、",
      ]),
      displayMath(String.raw`P^{(-)}X = XP^{(-)}`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " と書く。スカラー ",
        math(String.raw`\tfrac{1}{2}`),
        " は、",
        ref("inclusion_rr_to_cc"),
        " の包含で実数 ",
        math(String.raw`\tfrac{1}{2}`),
        " を写した ",
        math(String.raw`\mathbb{C}`),
        " の元である。",
      ]),
      displayMath(String.raw`\begin{aligned}
P^{(-)}X
&= \left(\tfrac{1}{2}\left(I - \varepsilon\right)\right)X
&&(\because\ \blkref{def_epsilon_minus_projector})\\
&= \left(\tfrac{1}{2}\left(I + (-\varepsilon)\right)\right)X
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})\\
&= \tfrac{1}{2}\left(\left(I + (-\varepsilon)\right)X\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= \tfrac{1}{2}\left(IX + (-\varepsilon)X\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor})\\
&= \tfrac{1}{2}\left(X + (-\varepsilon)X\right)
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})\\
&= \tfrac{1}{2}\left(X + \left(-(\varepsilon X)\right)\right)
&&(\because\ \blkref{negation_factors_out_of_left_factor})\\
&= \tfrac{1}{2}\left(X + \left(-(X\varepsilon)\right)\right)
&&(\because\ \text{仮定}\ \varepsilon X = X\varepsilon)\\
&= \tfrac{1}{2}\left(X + X(-\varepsilon)\right)
&&(\because\ \blkref{negation_factors_out_of_right_factor}\ \text{を右辺から左辺へ})\\
&= \tfrac{1}{2}\left(XI + X(-\varepsilon)\right)
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= \tfrac{1}{2}\left(X\left(I + (-\varepsilon)\right)\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= X\left(\tfrac{1}{2}\left(I + (-\varepsilon)\right)\right)
&&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&= X\left(\tfrac{1}{2}\left(I - \varepsilon\right)\right)
&&(\because\ \blkref{matrix_difference_is_sum_with_negation})\\
&= XP^{(-)}
&&(\because\ \blkref{def_epsilon_minus_projector})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の epsilon_projector_commutes_with_epsilon_commuting_matrix と同じ鎖を P^{(−)} について足した（ノートは「I + ε を I − ε に替えた同じ鎖」と散文で引いていた）。差を和と符号反転に直す行を足した。",
      ],
    },
  },
  {
    id: "minus_sector_definition_V1_minus_square_root",
    kind: "definition",
    lean: ["Ising2D.V1minusHalf"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`V_1^{(-)} \text{ の平方根として用いる行列}` },
    labels: ["def_V1_minus_square_root"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_transfer_matrix_symbols"),
        " の ",
        math(String.raw`K_1\in\mathbb{R}_{>0}\subset\mathbb{C}`),
        " と ",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いて",
      ]),
      displayMath(
        String.raw`\left(V_1^{(-)}\right)^{1/2}
:= \exp\!\left(\tfrac{i}{2} K_1 H_1^{(-)}\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "と定める。",
        math(String.raw`i`),
        " と ",
        math(String.raw`\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1} \in \mathbb{C}`),
        " の読みは ",
        ref("def_V1_plus_square_root"),
        " と同じ（",
        ref("def_complex_quotient"),
        " の商。",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        "）であり、",
        math(String.raw`\tfrac{i}{2} K_1 H_1^{(-)}`),
        " は、",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`\tfrac{i}{2}(K_1)_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        " の略記）による ",
        math(String.raw`H_1^{(-)}`),
        " のスカラー倍 ",
        math(String.raw`\bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\bigr)H_1^{(-)}`),
        " と読む。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「分配関数の偶奇セクター分解」が (V_1^{(±)})^{1/2} := exp((1/2)iK_1H_1^{(±)}) として主張の中に置いていた定義を、(+) の側の def_V1_plus_square_root と同じ形で独立させた。",
      ],
    },
  },
  {
    id: "minus_sector_definition_V_minus",
    kind: "definition",
    lean: ["Ising2D.VMinusOfTransfer"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`V^{(-)} := \left(V_1^{(-)}\right)^{1/2} V_2 \left(V_1^{(-)}\right)^{1/2}` },
    labels: ["def_V_minus"],
    statement: [
      paragraph([
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}`),
        " と ",
        ref("V2_exponential_representation"),
        " の ",
        math(String.raw`V_2 = (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^* H_2\right)`),
        " を用いて",
      ]),
      displayMath(
        String.raw`V^{(-)} := \left(\left(V_1^{(-)}\right)^{1/2} V_2\right) \left(V_1^{(-)}\right)^{1/2}
\ \in\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "積は ",
        ref("mat_mult"),
        " による。",
        ref("mat_mult_associative"),
        " より括弧の付け方によらず同じ行列なので、以後括弧を省いて ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2} V_2 \left(V_1^{(-)}\right)^{1/2}`),
        " とも書く。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " (+) の側の def_V_plus と同じ形にした。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_commutes_with_V1_minus_square_root",
    kind: "claim",
    lean: ["Ising2D.epsilon_commute_V1minusHalf"],
    title: { tex: String.raw`\varepsilon \text{ は } \left(V_1^{(-)}\right)^{1/2} \text{ と可換}` },
    labels: ["epsilon_commutes_with_V1_minus_square_root"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_global_spin_flip_matrix"),
        " の ",
        math(String.raw`\varepsilon`),
        " と ",
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}`),
        " について ",
        math(String.raw`\varepsilon \left(V_1^{(-)}\right)^{1/2} = \left(V_1^{(-)}\right)^{1/2}\varepsilon`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`c := \tfrac{i}{2}\,(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        "（",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）と置く。",
        ref("epsilon_commutes_with_H1_minus"),
        " と ",
        ref("commuting_with_scalar_multiple"),
        "（",
        math(String.raw`G \to \varepsilon,\ X \to H_1^{(-)}`),
        "）より ",
        math(String.raw`\varepsilon\bigl(cH_1^{(-)}\bigr) = \bigl(cH_1^{(-)}\bigr)\varepsilon`),
        " である。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
\varepsilon \left(V_1^{(-)}\right)^{1/2}
&= \varepsilon\exp\bigl(cH_1^{(-)}\bigr)
&&(\because\ \blkref{def_V1_minus_square_root})\\
&= \exp\bigl(cH_1^{(-)}\bigr)\varepsilon
&&(\because\ \blkref{commuting_matrix_commutes_with_exp}\ (A \to \varepsilon,\ B \to cH_1^{(-)}))\\
&= \left(V_1^{(-)}\right)^{1/2}\varepsilon
&&(\because\ \blkref{def_V1_minus_square_root})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: (+) の側の epsilon_commutes_with_V1_plus_square_root と同じ鎖を (V_1^{(−)})^{1/2} について足した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_commutes_with_V2",
    kind: "claim",
    lean: ["Ising2D.epsProjMinus_commute_V2"],
    title: { tex: String.raw`P^{(-)} \text{ は } V_2 \text{ と可換}` },
    labels: ["epsilon_minus_projector_commutes_with_V2"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " と ",
        ref("def_transfer_matrix"),
        " の ",
        math(String.raw`V_2`),
        "（結合定数 ",
        math(String.raw`K_2 \in \mathbb{R}_{>0}`),
        "）について ",
        math(String.raw`P^{(-)}V_2 = V_2P^{(-)}`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
P^{(-)}V_2
&= V_2P^{(-)}
&&(\because\ \blkref{epsilon_minus_projector_commutes_with_epsilon_commuting_matrix}\ (X \to V_2),\ \text{その仮定は}\ \blkref{epsilon_commutes_with_V2})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: ["2026-12-08: (+) の側の epsilon_projector_commutes_with_V2 と同じ一行を P^{(−)} について足した。"],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_commutes_with_V1_minus_square_root",
    kind: "claim",
    lean: ["Ising2D.epsProjMinus_commute_V1minusHalf"],
    title: { tex: String.raw`P^{(-)} \text{ は } \left(V_1^{(-)}\right)^{1/2} \text{ と可換}` },
    labels: ["epsilon_minus_projector_commutes_with_V1_minus_square_root"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " と ",
        ref("def_V1_minus_square_root"),
        " の ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}`),
        " について ",
        math(String.raw`P^{(-)}\left(V_1^{(-)}\right)^{1/2} = \left(V_1^{(-)}\right)^{1/2}P^{(-)}`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
P^{(-)}\left(V_1^{(-)}\right)^{1/2}
&= \left(V_1^{(-)}\right)^{1/2}P^{(-)}
&&(\because\ \blkref{epsilon_minus_projector_commutes_with_epsilon_commuting_matrix}\ (X \to \left(V_1^{(-)}\right)^{1/2}),\ \text{その仮定は}\ \blkref{epsilon_commutes_with_V1_minus_square_root})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: ["2026-12-08: (+) の側の epsilon_projector_commutes_with_V1_plus_square_root と同じ一行を P^{(−)} について足した。"],
    },
  },
  {
    id: "minus_sector_claim_symmetrized_transfer_matrix_on_minus_sector",
    kind: "claim",
    lean: ["Ising2D.symmetrized_transfer_matrix_on_minus_sector"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 3 },
    title: { tex: String.raw`W P^{(-)} = V^{(-)}P^{(-)}` },
    labels: ["symmetrized_transfer_matrix_on_minus_sector"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"), " の ", math(String.raw`W`),
        "、", ref("def_epsilon_minus_projector"), " の ", math(String.raw`P^{(-)}`),
        "、", ref("def_V_minus"), " の ", math(String.raw`V^{(-)}`),
        "（いずれも ", math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`), " の元）",
        "について、次が成り立つ。",
      ]),
      displayMath(String.raw`W P^{(-)} = V^{(-)}P^{(-)}`),
    ],
    proof: [
      paragraph([
        math(String.raw`n := 2^{M_{\mathrm{col}}}`), "、",
        math(String.raw`B:=V_1^{1/2}`), "（", ref("def_transfer_matrix_square_root"), "）、",
        math(String.raw`C:=\left(V_1^{(-)}\right)^{1/2}`), "（", ref("def_V1_minus_square_root"), "）、",
        math(String.raw`P:=P^{(-)}`), " と書く。",
        math(String.raw`\mathbb{C}^{n}`), " の元は ", ref("mat_mult"),
        " のとおり ", math(String.raw`n`), " 行 1 列の行列として積に入れる。",
        math(String.raw`V_1'\in\mathrm{Mat}(n,\mathbb{C})`), " を、",
        ref("def_transfer_matrix"), " の ", math(String.raw`V_1`),
        " を結合定数 ", math(String.raw`\tfrac12 K_1\in\mathbb{R}_{>0}`), " で作った行列とする。",
        math(String.raw`D := \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z`),
        " は ", ref("def_transfer_matrix_square_root"), " のもの、",
        math(String.raw`H_1^{(-)}`), " は ", ref("def_H1_minus"), " のもの、",
        math(String.raw`\mathcal F^{(-)}`), " は ", ref("def_odd_eigenvectors_of_epsilon"),
        " のもので、",
        "実数 ", math(String.raw`\tfrac12,\ K_1,\ \tfrac12K_1`), " は、行列のスカラー倍に入るときは ",
        ref("inclusion_rr_to_cc"), " の包含で写した ", math(String.raw`\mathbb{C}`),
        " の元を同じ記号で書く（下の第一の鎖の後ろから 3〜6 行目の 4 行だけは、包含を ", math(String.raw`(\tfrac12)_{\mathbb{C}},\ (K_1)_{\mathbb{C}}`), " と書く）。",
        "任意の ", math(String.raw`f\in\mathcal F^{(-)}`), " について",
      ]),
      displayMath(String.raw`\begin{aligned}
Bf
&=\exp\!\left(\tfrac12 K_1 D\right)f
  &&(\because\ \blkref{def_transfer_matrix_square_root})\\
&=V_1'f
  &&(\because\ \blkref{first_transfer_matrix_pauli_form}\ (K_1\to\tfrac12K_1))\\
&=\exp\!\left(i\left(\tfrac12K_1\right)H_1^{(-)}\right)f
  &&(\because\ \blkref{V1_restriction_to_odd_eigenspace}\ (K_1\to\tfrac12K_1),\ f\in\mathcal F^{(-)}\text{。右辺の行列は}\ \blkref{def_V1_minus}\ (K_1\to\tfrac12K_1))\\
&=\exp\!\left(\Bigl(i\bigl(\bigl(\tfrac12\bigr)_{\mathbb{C}}(K_1)_{\mathbb{C}}\bigr)\Bigr)H_1^{(-)}\right)f
  &&(\because\ \blkref{real_inclusion_preserves_product}\ (a\to\tfrac12,\ b\to K_1\text{。右辺から左辺へ})\text{。実数の積 }\tfrac12K_1\text{ の像は像どうしの }\mathbb{C}\text{ の積})\\
&=\exp\!\left(\Bigl(\bigl(i\bigl(\tfrac12\bigr)_{\mathbb{C}}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)f
  &&(\because\ \mathbb{C}\ \text{の積の結合律 }\blkref{complex_numbers_form_a_field})\\
&=\exp\!\left(\Bigl(\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)f
  &&(\because\ \blkref{real_inclusion_of_one_half_is_inverse_of_two})\\
&=\exp\!\left(\Bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)f
  &&(\because\ \blkref{def_complex_quotient}\ (z\to i,\ w\to2_{\mathbb{C}})\ \text{を右辺から左辺へ。}2_{\mathbb{C}}\in\mathbb{C}^{\times}\ \text{は}\ \blkref{def_V1_plus_square_root}\ \text{の読み})\\
&=\exp\!\left(\tfrac{i}{2}K_1H_1^{(-)}\right)f
  &&(\because\ \blkref{def_V1_minus_square_root}\ \text{の読み（}\mathbb{C}\ \text{の元}\ \tfrac{i}{2}(K_1)_{\mathbb{C}}\ \text{によるスカラー倍）})\\
&=Cf
  &&(\because\ \blkref{def_V1_minus_square_root}).
\end{aligned}`),
      paragraph([
        "任意の ", math(String.raw`x\in\mathbb C^{n}`), " について、",
        ref("epsilon_minus_projector_properties"), " (2) より ",
        math(String.raw`Px\in\mathcal F^{(-)}`), " なので、",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\mathbf{end}(BP)\right)(x)
&=(BP)x
  &&(\because\ \blkref{end_agrees_with_matrix_vector_product})\\
&=B(Px)
  &&(\because\ \blkref{mat_mult_associative})\\
&=C(Px)
  &&(\because\ \text{上の }Bf=Cf\text{ を }f\to Px\text{ で})\\
&=(CP)x
  &&(\because\ \blkref{mat_mult_associative})\\
&=\left(\mathbf{end}(CP)\right)(x)
  &&(\because\ \blkref{end_agrees_with_matrix_vector_product}).
\end{aligned}`),
      paragraph([
        "これがすべての ", math(String.raw`x\in\mathbb C^{n}`), " で成り立つので、",
        math(String.raw`\mathcal F = \mathbb C^{n}`), " 上の写像として ",
        math(String.raw`\mathbf{end}(BP)=\mathbf{end}(CP)`), " であり、",
        ref("end_is_algebra_isomorphism"), " (1) の単射性より ",
        math(String.raw`BP=CP`), " である。これと ",
        ref("epsilon_minus_projector_commutes_with_V1_minus_square_root"), " の ",
        math(String.raw`PC=CP`), "、",
        ref("epsilon_minus_projector_commutes_with_V2"), " の ",
        math(String.raw`PV_2=V_2P`), " を用いると、",
      ]),
      displayMath(String.raw`\begin{aligned}
WP
&=\left((BV_2)B\right)P &&(\because\ \blkref{def_symmetrized_transfer_matrix})\\
&=(BV_2)(BP) &&(\because\ \blkref{mat_mult_associative})\\
&=(BV_2)(CP) &&(\because\ BP=CP)\\
&=(BV_2)(PC) &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V1_minus_square_root})\\
&=\left((BV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left(B(V_2P)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left(B(PV_2)\right)C &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V2})\\
&=\left((BP)V_2\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left((CP)V_2\right)C &&(\because\ BP=CP)\\
&=\left(C(PV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=\left(C(V_2P)\right)C &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V2})\\
&=\left((CV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&=(CV_2)(PC) &&(\because\ \blkref{mat_mult_associative})\\
&=(CV_2)(CP) &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V1_minus_square_root})\\
&=\left((CV_2)C\right)P &&(\because\ \blkref{mat_mult_associative})\\
&=V^{(-)}P &&(\because\ \blkref{def_V_minus}).
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「セクター上での V_1 の置き換え」（V_1P^{(±)} = V_1^{(±)}P^{(±)}）とその冪への反復は、非対称な V_1V_2 で述べていた。いまの (+) の側は対称化した W で symmetrized_transfer_matrix_on_sectors を述べるので、それと同じ三つの鎖（Bf = Cf、BP = CP、WP = V^{(−)}P の十六等号）で書き直した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_projector_commutes_with_V_plus",
    kind: "claim",
    lean: ["Ising2D.epsProjPlus_commute_VPlusOfTransfer"],
    title: { tex: String.raw`P^{(+)} \text{ は } V^{(+)} \text{ と可換}` },
    labels: ["epsilon_projector_commutes_with_V_plus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_epsilon_projectors"),
        " の ",
        math(String.raw`P^{(+)}`),
        " と ",
        ref("def_V_plus"),
        " の ",
        math(String.raw`V^{(+)}`),
        " について ",
        math(String.raw`P^{(+)}V^{(+)} = V^{(+)}P^{(+)}`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`C := \left(V_1^{(+)}\right)^{1/2}`),
        "（",
        ref("def_V1_plus_square_root"),
        "）、",
        math(String.raw`P := P^{(+)}`),
        " と書く。",
      ]),
      displayMath(String.raw`\begin{aligned}
PV^{(+)}
&= P\left((CV_2)C\right) &&(\because\ \blkref{def_V_plus})\\
&= \left(P(CV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left((PC)V_2\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left((CP)V_2\right)C &&(\because\ \blkref{epsilon_projector_commutes_with_V1_plus_square_root})\\
&= \left(C(PV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left(C(V_2P)\right)C &&(\because\ \blkref{epsilon_projector_commutes_with_V2})\\
&= \left((CV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= (CV_2)(PC) &&(\because\ \blkref{mat_mult_associative})\\
&= (CV_2)(CP) &&(\because\ \blkref{epsilon_projector_commutes_with_V1_plus_square_root})\\
&= \left((CV_2)C\right)P &&(\because\ \blkref{mat_mult_associative})\\
&= V^{(+)}P &&(\because\ \blkref{def_V_plus})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: tr(W^n) のセクター分解で W^nP^{(+)} = (V^{(+)})^nP^{(+)} を冪へ運ぶのに要るので足した。ノートの「セクター上での置き換えを転送行列の積の冪へ反復」が「P は V_1, V_2 と可換なので (V_1V_2)^n とも可換」と散文で済ませていた段に当たる。",
      ],
    },
  },
  {
    id: "minus_sector_claim_epsilon_minus_projector_commutes_with_V_minus",
    kind: "claim",
    lean: ["Ising2D.epsProjMinus_commute_VMinusOfTransfer"],
    title: { tex: String.raw`P^{(-)} \text{ は } V^{(-)} \text{ と可換}` },
    labels: ["epsilon_minus_projector_commutes_with_V_minus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        ref("def_epsilon_minus_projector"),
        " の ",
        math(String.raw`P^{(-)}`),
        " と ",
        ref("def_V_minus"),
        " の ",
        math(String.raw`V^{(-)}`),
        " について ",
        math(String.raw`P^{(-)}V^{(-)} = V^{(-)}P^{(-)}`),
        " が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`C := \left(V_1^{(-)}\right)^{1/2}`),
        "（",
        ref("def_V1_minus_square_root"),
        "）、",
        math(String.raw`P := P^{(-)}`),
        " と書く。",
      ]),
      displayMath(String.raw`\begin{aligned}
PV^{(-)}
&= P\left((CV_2)C\right) &&(\because\ \blkref{def_V_minus})\\
&= \left(P(CV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left((PC)V_2\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left((CP)V_2\right)C &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V1_minus_square_root})\\
&= \left(C(PV_2)\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= \left(C(V_2P)\right)C &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V2})\\
&= \left((CV_2)P\right)C &&(\because\ \blkref{mat_mult_associative})\\
&= (CV_2)(PC) &&(\because\ \blkref{mat_mult_associative})\\
&= (CV_2)(CP) &&(\because\ \blkref{epsilon_minus_projector_commutes_with_V1_minus_square_root})\\
&= \left((CV_2)C\right)P &&(\because\ \blkref{mat_mult_associative})\\
&= V^{(-)}P &&(\because\ \blkref{def_V_minus})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08: epsilon_projector_commutes_with_V_plus と同じ鎖を (−) の側で足した。",
      ],
    },
  },
  {
    id: "minus_sector_claim_matrix_power_agrees_on_image_of_commuting_idempotent",
    kind: "claim",
    lean: ["Ising2D.matrix_power_agrees_on_image_of_commuting_idempotent"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 4 },
    title: { text: "射影の像の上で一致する行列の冪" },
    labels: ["matrix_power_agrees_on_image_of_commuting_idempotent"],
    statement: [
      paragraph([
        math(String.raw`d \in \mathbb{Z}_{\geq 1}`),
        "、",
        math(String.raw`X, Y, P \in \mathrm{Mat}(d,\mathbb{C})`),
        " が",
      ]),
      displayMath(String.raw`PP = P,\qquad PY = YP,\qquad XP = YP`),
      paragraph([
        "を満たすとする。積は ",
        ref("mat_mult"),
        "、冪は ",
        ref("def_exp"),
        " (1) の ",
        math(String.raw`A^0 := I_{\mathrm{Mat}(d,\mathbb{C})}`),
        "、",
        math(String.raw`A^{k+1} := A^kA`),
        " による。このとき任意の ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " について",
      ]),
      displayMath(String.raw`X^{k}P = Y^{k}P`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`k`),
        " についての帰納法で示す。",
        math(String.raw`I := I_{\mathrm{Mat}(d,\mathbb{C})}`),
        " と書く。",
        math(String.raw`k = 0`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
X^{0}P
&= IP &&(\because\ \blkref{def_exp}\ (1)\ \text{の}\ X^0 := I)\\
&= Y^{0}P &&(\because\ \blkref{def_exp}\ (1)\ \text{の}\ Y^0 := I)
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`k`),
        " で成り立つとすると、",
      ]),
      displayMath(String.raw`\begin{aligned}
X^{k+1}P
&= \left(X^{k}X\right)P &&(\because\ \blkref{def_exp}\ (1)\ \text{の}\ X^{k+1} := X^kX)\\
&= X^{k}(XP) &&(\because\ \blkref{mat_mult_associative})\\
&= X^{k}(YP) &&(\because\ XP = YP)\\
&= X^{k}\left(Y(PP)\right) &&(\because\ PP = P)\\
&= X^{k}\left((YP)P\right) &&(\because\ \blkref{mat_mult_associative})\\
&= X^{k}\left((PY)P\right) &&(\because\ PY = YP)\\
&= X^{k}\left(P(YP)\right) &&(\because\ \blkref{mat_mult_associative})\\
&= \left(X^{k}P\right)(YP) &&(\because\ \blkref{mat_mult_associative})\\
&= \left(Y^{k}P\right)(YP) &&(\because\ \text{帰納法の仮定})\\
&= Y^{k}\left(P(YP)\right) &&(\because\ \blkref{mat_mult_associative})\\
&= Y^{k}\left((PY)P\right) &&(\because\ \blkref{mat_mult_associative})\\
&= Y^{k}\left((YP)P\right) &&(\because\ PY = YP)\\
&= Y^{k}\left(Y(PP)\right) &&(\because\ \blkref{mat_mult_associative})\\
&= Y^{k}(YP) &&(\because\ PP = P)\\
&= \left(Y^{k}Y\right)P &&(\because\ \blkref{mat_mult_associative})\\
&= Y^{k+1}P &&(\because\ \blkref{def_exp}\ (1)\ \text{の}\ Y^{k+1} := Y^kY)
\end{aligned}`),
      paragraph([
        "となり ",
        math(String.raw`k+1`),
        " でも成り立つ。ゆえにすべての ",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        " で成り立つ。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「セクター上での置き換えを転送行列の積の冪へ反復」（(V_1V_2)^nP^{(±)} = (V_1^{(±)}V_2)^nP^{(±)}）の帰納法を、使う性質（PP = P、PY = YP、XP = YP）だけを仮定にした複素行列の主張として書き直した。ノートの鎖は P が V_1・V_2 と可換であることを使っていたが、この形では X と P の可換性は要らない。",
      ],
    },
  },
  {
    id: "minus_sector_claim_trace_of_W_power_sector_decomposition",
    kind: "claim",
    lean: ["Ising2D.trace_of_W_power_sector_decomposition"],
    origin: { path: "structured-latex/notes/minus_sector_not_adopted.ts", ordinal: 5 },
    title: { tex: String.raw`\mathrm{tr}(W^{n}) \text{ の二つのセクターへの分解}` },
    labels: ["trace_of_W_power_sector_decomposition"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、結合定数 ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とする。",
        ref("def_symmetrized_transfer_matrix"), " の ", math(String.raw`W`),
        "、", ref("def_epsilon_projectors"), " の ", math(String.raw`P^{(+)}`),
        "、", ref("def_epsilon_minus_projector"), " の ", math(String.raw`P^{(-)}`),
        "、", ref("def_V_plus"), " の ", math(String.raw`V^{(+)}`),
        "、", ref("def_V_minus"), " の ", math(String.raw`V^{(-)}`),
        " と ", ref("def_trace"), " のトレースについて、任意の ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " で",
      ]),
      displayMath(String.raw`\mathrm{tr}\!\left(W^{n}\right)
= \mathrm{tr}\!\left(\left(V^{(+)}\right)^{n}P^{(+)}\right)
+ \mathrm{tr}\!\left(\left(V^{(-)}\right)^{n}P^{(-)}\right)`),
      paragraph([
        "が成り立つ。冪は ",
        ref("def_exp"),
        " (1) による。",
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
        " である。以下で引くトレースの定義と性質は、この大きさの前提を満たす。",
      ]),
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " と書く。",
        ref("matrix_power_agrees_on_image_of_commuting_idempotent"),
        " を ",
        math(String.raw`X \to W,\ Y \to V^{(+)},\ P \to P^{(+)}`),
        " に適用する。仮定は、",
        ref("epsilon_projector_properties"),
        " (1) の ",
        math(String.raw`P^{(+)}P^{(+)} = P^{(+)}`),
        "、",
        ref("epsilon_projector_commutes_with_V_plus"),
        "、",
        ref("symmetrized_transfer_matrix_on_sectors"),
        " である。よって ",
        math(String.raw`W^{n}P^{(+)} = \left(V^{(+)}\right)^{n}P^{(+)}`),
        " である。同じ主張を ",
        math(String.raw`X \to W,\ Y \to V^{(-)},\ P \to P^{(-)}`),
        " に適用する。仮定は、",
        ref("epsilon_minus_projector_properties"),
        " (1)、",
        ref("epsilon_minus_projector_commutes_with_V_minus"),
        "、",
        ref("symmetrized_transfer_matrix_on_minus_sector"),
        " である。よって ",
        math(String.raw`W^{n}P^{(-)} = \left(V^{(-)}\right)^{n}P^{(-)}`),
        " である。したがって",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\!\left(W^{n}\right)
&= \mathrm{tr}\!\left(W^{n}I\right)
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= \mathrm{tr}\!\left(W^{n}\left(P^{(+)} + P^{(-)}\right)\right)
&&(\because\ \blkref{epsilon_projectors_sum_to_identity})\\
&= \mathrm{tr}\!\left(W^{n}P^{(+)} + W^{n}P^{(-)}\right)
&&(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor})\\
&= \mathrm{tr}\!\left(1_{\mathbb{C}}\left(W^{n}P^{(+)}\right) + 1_{\mathbb{C}}\left(W^{n}P^{(-)}\right)\right)
&&(\because\ \blkref{scalar_multiple_by_one}\ \text{を二つの項へ同時に右辺から左辺へ})\\
&= 1_{\mathbb{C}}\,\mathrm{tr}\!\left(W^{n}P^{(+)}\right) + 1_{\mathbb{C}}\,\mathrm{tr}\!\left(W^{n}P^{(-)}\right)
&&(\because\ \blkref{trace_basic_properties}\ (1)\ (\alpha, \beta \to 1_{\mathbb{C}}))\\
&= \mathrm{tr}\!\left(W^{n}P^{(+)}\right) + \mathrm{tr}\!\left(W^{n}P^{(-)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の}\ 1_{\mathbb{C}}z = z\ \text{を二つの項へ同時に})\\
&= \mathrm{tr}\!\left(\left(V^{(+)}\right)^{n}P^{(+)}\right) + \mathrm{tr}\!\left(W^{n}P^{(-)}\right)
&&(\because\ W^{n}P^{(+)} = \left(V^{(+)}\right)^{n}P^{(+)})\\
&= \mathrm{tr}\!\left(\left(V^{(+)}\right)^{n}P^{(+)}\right) + \mathrm{tr}\!\left(\left(V^{(-)}\right)^{n}P^{(-)}\right)
&&(\because\ W^{n}P^{(-)} = \left(V^{(-)}\right)^{n}P^{(-)})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_NOTE + " ノートの「分配関数の偶奇セクター分解」は Z = tr((V_1V_2)^N) から出発し、トレースの分割・セクターごとの V_1 の置き換え・対称化の三段を踏んでいた。いまの本文は対称化した W で Z_equals_trace_of_W（(Z(K_1,K_2))_ℂ = tr(W^{N_row})）を述べるので、tr(W^n) を分ける形に書き直した。対称化の段は symmetrized_transfer_matrix_on_sectors・symmetrized_transfer_matrix_on_minus_sector に吸収され、要らない。分配関数への当てはめ (Z(K_1,K_2))_ℂ = tr((V^{(+)})^{N_row}P^{(+)}) + tr((V^{(−)})^{N_row}P^{(−)}) は、この主張を n → N_row で引き Z_equals_trace_of_W と合わせれば一行で出るが、Z_equals_trace_of_W は文書順でこの章より後ろの章「N → ∞ の極限と最大固有値 c(M)」にあるので、ここでは引かない。",
      ],
    },
  },
  {
    id: "minus_sector_definition_theta_integer_momentum",
    kind: "definition",
    title: { tex: String.raw`\text{整数運動量 }\theta_\mu\ (\mu\in\mathbb{Z})\ \text{の定義}` },
    labels: ["def_theta_integer_momentum"],
    lean: ["Ising2D.thetaInteger"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_theta_tilde"),
        " で定めた記号 ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}\in\mathbb N_{\geq2}`),
        "、",
        math(String.raw`n_{\mathbb Z}`),
        "（",
        math(String.raw`n\in\mathbb N`),
        "）、",
        math(String.raw`a_{\mathbb R}`),
        "・",
        math(String.raw`a_{\mathbb C}`),
        "（",
        math(String.raw`a\in\mathbb Z`),
        "）、",
        math(String.raw`n_{\mathbb R}`),
        "・",
        math(String.raw`n_{\mathbb C}`),
        "（",
        math(String.raw`n\in\mathbb N`),
        "）をそのまま用いる。",
        ref("def_theta_tilde"),
        " の前置きのとおり ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\ne0_{\mathbb R}`),
        " である。",
        math(String.raw`\pi\in\mathbb R`),
        " を ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の円周率とし、",
        math(String.raw`\mu \in \mathbb{Z}`),
        " について",
      ]),
      displayMath(
        String.raw`\theta_\mu := \frac{2\pi\,\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}} \in \mathbb{R}`,
      ),
      paragraph([
        "と定め、",
        math(String.raw`\theta_\mu`),
        " を**整数運動量**と呼ぶ。分母は ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\ne0_{\mathbb R}`),
        " により定まり、分数は ",
        ref("def_real_quotient"),
        " の商である。",
        ref("def_theta_tilde"),
        " の半整数運動量 ",
        math(String.raw`\tilde\theta_\mu`),
        " の分子の ",
        math(String.raw`\mu_{\mathbb R}-\tfrac12`),
        " を ",
        math(String.raw`\mu_{\mathbb R}`),
        " に替えたものである。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの θ_μ = 2πμ/M を、(+) の側の def_theta_tilde と同じ包含の記号で書き直した。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: π を real_cos_sin_and_pi_used_without_proof の円周率と書いた。"] },
  },
  {
    id: "minus_sector_definition_integer_momentum_hatZ",
    kind: "definition",
    title: { tex: String.raw`\hat{Z}_\mu \text{（整数運動量 }\theta_\mu\text{ による }Z_j\text{ の離散 Fourier 変換）}` },
    labels: ["def_integer_momentum_hatZ"],
    lean: ["Ising2D.integerHatZ"],
    statement: [
      paragraph([
        ref("set_and_algebra_notation"),
        " の記号で ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        " とする。",
        ref("def_theta_tilde"),
        " で定めた ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}\in\mathbb N_{\geq2}`),
        " と整数・実数への像 ",
        math(String.raw`j_{\mathbb Z},j_{\mathbb R}`),
        "、",
        ref("def_theta_integer_momentum"),
        " の各 ",
        math(String.raw`\mu\in\mathbb Z`),
        " に対する ",
        math(String.raw`\theta_\mu\in\mathbb R`),
        " を用いる。複素数と虚数単位は ",
        ref("definition_of_cc"),
        " の ",
        math(String.raw`\mathbb C`),
        " と ",
        ref("def_imaginary_unit"),
        " の ",
        math(String.raw`i=(0_{\mathbb R},1_{\mathbb R})\in\mathbb C`),
        " である。",
      ]),
      paragraph([
        math(String.raw`j\in\{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        " なら ",
        math(String.raw`j_{\mathbb Z}\in\{1,\dots,M_{\mathrm{col}}\}`),
        " なので、",
        ref("def_jordan_wigner_Z_matrices"),
        " から ",
        math(String.raw`Z_{j_{\mathbb Z}}\in\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb C)`),
        " である。複素指数の読みと所属は ",
        ref("def_half_integer_checkZ"),
        " と同じく扱い、",
        math(String.raw`\exp(-i(j_{\mathbb R}\theta_\mu)_{\mathbb C})\in\mathbb C`),
        " を仮定する。指数の ",
        math(String.raw`-i(j_{\mathbb R}\theta_\mu)_{\mathbb C}`),
        " は、",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）を掛けた ",
        math(String.raw`(-i)\,(j_{\mathbb R}\theta_\mu)_{\mathbb C}`),
        " の意味である。この複素数によるスカラー倍と同じ行列空間内の有限和を用いて",
      ]),
      displayMath(
        String.raw`\hat{Z}_\mu
:=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}
\exp(-i(j_{\mathbb R}\theta_\mu)_{\mathbb C})Z_{j_{\mathbb Z}}
\in\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb C)`,
      ),
      paragraph(["と定める。"]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの \\hat Z_μ（記録 def_hatZ_pm）を、(+) の側の def_half_integer_checkZ と同じ形で θ̃_μ を θ_μ に替えて書いた。ノートの \\hat Z_{±μ} の二つの記号は、μ を整数全体で動かすので一つにまとまる。"] },
  },
  {
    id: "minus_sector_definition_integer_momentum_hatY",
    kind: "definition",
    title: { tex: String.raw`\hat{Y}_\mu \text{（整数運動量 }\theta_\mu\text{ による }Y_j\text{ の離散 Fourier 変換）}` },
    labels: ["def_integer_momentum_hatY"],
    lean: ["Ising2D.integerHatY"],
    statement: [
      paragraph([
        ref("set_and_algebra_notation"),
        " の記号で ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        " とする。",
        ref("def_theta_tilde"),
        " で定めた ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}\in\mathbb N_{\geq2}`),
        " と整数・実数への像 ",
        math(String.raw`j_{\mathbb Z},j_{\mathbb R}`),
        "、",
        ref("def_theta_integer_momentum"),
        " の各 ",
        math(String.raw`\mu\in\mathbb Z`),
        " に対する ",
        math(String.raw`\theta_\mu\in\mathbb R`),
        " を用いる。複素数と虚数単位は ",
        ref("definition_of_cc"),
        " の ",
        math(String.raw`\mathbb C`),
        " と ",
        ref("def_imaginary_unit"),
        " の ",
        math(String.raw`i=(0_{\mathbb R},1_{\mathbb R})\in\mathbb C`),
        " である。",
      ]),
      paragraph([
        math(String.raw`j\in\{1,\dots,(M_{\mathrm{col}})_{\mathbb N}\}`),
        " なら ",
        math(String.raw`j_{\mathbb Z}\in\{1,\dots,M_{\mathrm{col}}\}`),
        " なので、",
        ref("def_jordan_wigner_Y_matrices"),
        " から ",
        math(String.raw`Y_{j_{\mathbb Z}}\in\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb C)`),
        " である。複素指数の読みと所属は ",
        ref("def_half_integer_checkY"),
        " と同じく扱い、",
        math(String.raw`\exp(-i(j_{\mathbb R}\theta_\mu)_{\mathbb C})\in\mathbb C`),
        " を仮定する。指数の読みは ",
        ref("def_integer_momentum_hatZ"),
        " と同じである。この複素数によるスカラー倍と同じ行列空間内の有限和を用いて",
      ]),
      displayMath(
        String.raw`\hat{Y}_\mu
:=\sum_{j=1}^{(M_{\mathrm{col}})_{\mathbb N}}
\exp(-i(j_{\mathbb R}\theta_\mu)_{\mathbb C})Y_{j_{\mathbb Z}}
\in\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb C)`,
      ),
      paragraph(["と定める。"]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの \\hat Y_μ（記録 def_hatY）を、(+) の側の def_half_integer_checkY と同じ形で θ̃_μ を θ_μ に替えて書いた。"] },
  },
  {
    id: "minus_sector_claim_exp_of_negative_i_two_pi_integer",
    kind: "claim",
    title: { tex: String.raw`n\in\mathbb Z\text{ について }\exp(-i(2\pi n_{\mathbb R})_{\mathbb C}) = 1_{\mathbb C}` },
    labels: ["exp_of_negative_i_two_pi_integer_is_one"],
    lean: ["Ising2D.exp_neg_I_two_pi_integer_eq_one"],
    symbolUses: [{ from: "real_cos_sin_and_pi_used_without_proof", tex: String.raw`\pi`, lean: "Real.pi" }],
    statement: [
      paragraph([
        math(String.raw`n\in\mathbb Z`),
        " とし、",
        math(String.raw`n_{\mathbb R}\in\mathbb R`),
        " は ",
        ref("def_theta_tilde"),
        " の整数の実数への像、",
        math(String.raw`r_{\mathbb C}`),
        "（",
        math(String.raw`r\in\mathbb R`),
        "）は ",
        ref("inclusion_rr_to_cc"),
        " の像、",
        math(String.raw`\pi`),
        " は ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の円周率である。主張の ",
        math(String.raw`-i(\cdot)_{\mathbb C}`),
        " は、",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）を掛けた ",
        math(String.raw`(-i)\,(\cdot)_{\mathbb C}`),
        " の意味である。このとき",
      ]),
      displayMath(String.raw`\exp(-i(2\pi n_{\mathbb R})_{\mathbb C}) = 1_{\mathbb C}`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        "準備として、",
        math(String.raw`\mathbb Z`),
        " の符号反転 ",
        math(String.raw`-n\in\mathbb Z`),
        " の像を求める。",
      ]),
      displayMath(String.raw`\begin{aligned}
(-n)_{\mathbb R}
&=\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}-n)
&&\bigl(\because\ \blkref{def_theta_tilde}\ \text{の}\ a_{\mathbb R}:=\iota_{\mathbb Z\to\mathbb R}(a)\ \text{と}\ \mathbb Z\ \text{で}\ -n=0_{\mathbb Z}-n\bigr) \\
&=\iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z})-\iota_{\mathbb Z\to\mathbb R}(n)
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_difference}\ (a\to0_{\mathbb Z},\ b\to n)\bigr) \\
&=0_{\mathbb R}-n_{\mathbb R}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr}\ \text{の}\ \iota_{\mathbb Z\to\mathbb R}(0_{\mathbb Z}):=0_{\mathbb R}\ \text{と}\ \blkref{def_theta_tilde}\bigr) \\
&=0_{\mathbb R}+(-n_{\mathbb R})
&&\bigl(\because\ \blkref{def_real_difference}\ (y\to0_{\mathbb R},\ z\to n_{\mathbb R})\bigr) \\
&=-(n_{\mathbb R})
&&\bigl(\because\ 0_{\mathbb R}\text{ は }\mathbb R\text{ の加法の単位元。}\ \blkref{set_and_algebra_notation}\bigr)
\end{aligned}`),
      paragraph(["主張の左辺から"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i(2\pi n_{\mathbb R})_{\mathbb C})
&=\exp\bigl(-\bigl(i(2\pi n_{\mathbb R})_{\mathbb C}\bigr)\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z\to(2\pi n_{\mathbb R})_{\mathbb C})\bigr) \\
&=\exp\bigl(i\bigl(-(2\pi n_{\mathbb R})\bigr)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ (\theta\to2\pi n_{\mathbb R})\ \text{を右辺から左辺へ}\bigr) \\
&=\exp\bigl(i\bigl(2\pi\,(-(n_{\mathbb R}))\bigr)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x\to2\pi,\ t\to n_{\mathbb R})\ \text{を右辺から左辺へ}\bigr) \\
&=\exp\bigl(i\bigl(2\pi\,(-n)_{\mathbb R}\bigr)_{\mathbb C}\bigr)
&&\bigl(\because\ \text{準備の}\ (-n)_{\mathbb R}=-(n_{\mathbb R})\ \text{を右辺から左辺へ}\bigr) \\
&=\exp\bigl(i\bigl(2\pi\,\iota_{\mathbb Z\to\mathbb R}(-n)\bigr)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{def_theta_tilde}\ \text{の}\ a_{\mathbb R}:=\iota_{\mathbb Z\to\mathbb R}(a)\ (a\to-n)\bigr) \\
&=1_{\mathbb C}
&&\bigl(\because\ \blkref{exp_of_i_two_pi_integer_is_one}\ (n\to-n)\bigr)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " 整数運動量の位相の周期性と零モードの位相を、この一つの計算から引くために置いた。(+) の側の conjugate_index_of_check_Z_Y (2) の証明の中の同じ計算を、主張として切り出した形である。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: 「全実数への拡張は未整備」の注記を除き、−i(2πn_ℝ)_ℂ = i(2π(−n)_ℝ)_ℂ と書き直して exp_of_i_two_pi_integer_is_one（n → −n）から導く証明に替えた。(−n)_ℝ = −(n_ℝ) は inclusion_zz_to_rr_preserves_difference と inclusion_zz_to_rr の ι(0)=0 から準備で示した。"] },
  },
  {
    id: "minus_sector_claim_integer_momentum_phase_periodicity",
    kind: "claim",
    title: { tex: String.raw`\theta_\mu \text{ の周期性 } \exp(-i((M_{\mathrm{col}})_{\mathbb R}\theta_\mu)_{\mathbb C}) = 1_{\mathbb C}` },
    labels: ["integer_momentum_phase_periodicity"],
    lean: ["Ising2D.integerMomentum_phase_periodicity"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        "、",
        math(String.raw`\mu\in\mathbb Z`),
        " とする。",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu\in\mathbb R`),
        "、",
        ref("def_theta_tilde"),
        " の像の記号 ",
        math(String.raw`a_{\mathbb R}`),
        "（",
        math(String.raw`a\in\mathbb Z`),
        "）、",
        ref("inclusion_rr_to_cc"),
        " の ",
        math(String.raw`r_{\mathbb C}`),
        "（",
        math(String.raw`r\in\mathbb R`),
        "）を用いる。主張の ",
        math(String.raw`-i(\cdot)_{\mathbb C}`),
        " は、",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）を掛けた ",
        math(String.raw`(-i)\,(\cdot)_{\mathbb C}`),
        " の意味である。このとき",
      ]),
      displayMath(String.raw`\exp(-i((M_{\mathrm{col}})_{\mathbb R}\theta_\mu)_{\mathbb C}) = 1_{\mathbb C}`),
      paragraph([
        "が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        "指数の中の実数を求める。",
        ref("def_theta_tilde"),
        " の前置きより ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
(M_{\mathrm{col}})_{\mathbb R}\theta_\mu
&=(M_{\mathrm{col}})_{\mathbb R}\cdot\frac{2\pi\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \theta_\mu\text{ の定義。}\blkref{def_theta_integer_momentum}\bigr)\\
&=(M_{\mathrm{col}})_{\mathbb R}\Bigl((2\pi\mu_{\mathbb R})\,(M_{\mathrm{col}})_{\mathbb R}^{-1}\Bigr)
&&\bigl(\because\ \blkref{def_real_quotient}\bigr)\\
&=(2\pi\mu_{\mathbb R})\Bigl((M_{\mathrm{col}})_{\mathbb R}\,(M_{\mathrm{col}})_{\mathbb R}^{-1}\Bigr)
&&\bigl(\because\ \mathbb R\text{ の積の結合律と交換律}\bigr)\\
&=(2\pi\mu_{\mathbb R})\cdot1_{\mathbb R}
&&\bigl(\because\ \mathbb R\text{ の乗法の逆元}\ ((M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R})\bigr)\\
&=2\pi\mu_{\mathbb R}
&&\bigl(\because\ \mathbb R\text{ の乗法の単位元}\bigr)
\end{aligned}`),
      paragraph(["これを使って、主張の左辺から"]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i((M_{\mathrm{col}})_{\mathbb R}\theta_\mu)_{\mathbb C})
&=\exp(-i(2\pi\mu_{\mathbb R})_{\mathbb C})
&&\bigl(\because\ \text{直前の鎖}\bigr) \\
&=1_{\mathbb C}
&&\bigl(\because\ \blkref{exp_of_negative_i_two_pi_integer_is_one}\ (n\to\mu)\bigr)
\end{aligned}`,
      ),
      paragraph(["となる。"]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの周期性 e^{-iMθ_μ} = 1 を、(+) の側の half_integer_phase_antiperiodicity と同じ形で書いた。"] },
  },
  {
    id: "minus_sector_claim_integer_momentum_special_values",
    kind: "claim",
    title: { tex: String.raw`\theta_{M_{\mathrm{col}}} = 2\pi\text{ と零モードの位相}` },
    labels: ["integer_momentum_special_values"],
    lean: ["Ising2D.integerMomentum_theta_zero_mode", "Ising2D.integerMomentum_zero_mode_negative_phase", "Ising2D.integerMomentum_zero_mode_positive_phase"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        " とし、",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu`),
        " と、",
        ref("def_theta_tilde"),
        "・",
        ref("inclusion_rr_to_cc"),
        " の像の記号を用いる。このとき次が成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \theta_{M_{\mathrm{col}}} = 2\pi`)],
        [
          math(
            String.raw`\text{(3)}\quad \exp(-i(j_{\mathbb R}\theta_{M_{\mathrm{col}}})_{\mathbb C}) = 1_{\mathbb C},\qquad \exp(i(j_{\mathbb R}\theta_{M_{\mathrm{col}}})_{\mathbb C}) = 1_{\mathbb C}\qquad(j\in\mathbb Z)`,
          ),
        ],
      ]),
      paragraph([
        "(3) の ",
        math(String.raw`-i(\cdot)_{\mathbb C}`),
        " は、",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）を掛けた ",
        math(String.raw`(-i)\,(\cdot)_{\mathbb C}`),
        " の意味である。",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " を**零モード**と呼ぶ。",
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        ref("def_theta_tilde"),
        " の前置きより ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\theta_{M_{\mathrm{col}}}
&=\frac{2\pi\,(M_{\mathrm{col}})_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_theta_integer_momentum}\text{ を }\mu=M_{\mathrm{col}}\text{ で}\bigr)\\
&=\bigl(2\pi\,(M_{\mathrm{col}})_{\mathbb R}\bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
&&\bigl(\because\ \blkref{def_real_quotient}\bigr)\\
&=2\pi\bigl((M_{\mathrm{col}})_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}^{-1}\bigr)
&&\bigl(\because\ \mathbb R\text{ の積の結合律}\bigr)\\
&=2\pi\cdot1_{\mathbb R}
&&\bigl(\because\ \mathbb R\text{ の乗法の逆元}\ ((M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R})\bigr)\\
&=2\pi
&&\bigl(\because\ \mathbb R\text{ の乗法の単位元}\bigr)
\end{aligned}`),
      paragraph([
        "(3) ",
        math(String.raw`j\in\mathbb Z`),
        " とする。(1) より ",
        math(String.raw`j_{\mathbb R}\theta_{M_{\mathrm{col}}}=j_{\mathbb R}\cdot2\pi=2\pi j_{\mathbb R}`),
        "（",
        math(String.raw`\mathbb R`),
        " の積の交換律）である。第一の式は",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp(-i(j_{\mathbb R}\theta_{M_{\mathrm{col}}})_{\mathbb C})
&=\exp(-i(2\pi j_{\mathbb R})_{\mathbb C})
&&\bigl(\because\ j_{\mathbb R}\theta_{M_{\mathrm{col}}}=2\pi j_{\mathbb R}\bigr)\\
&=1_{\mathbb C}
&&\bigl(\because\ \blkref{exp_of_negative_i_two_pi_integer_is_one}\ (n\to j)\bigr)
\end{aligned}`),
      paragraph([
        "である。第二の式のために、",
        math(String.raw`-j\in\mathbb Z`),
        " の像が ",
        math(String.raw`(-j)_{\mathbb R}=-(j_{\mathbb R})`),
        "（包含は和と零を保つ）であることを使って指数を書き直す。",
      ]),
      displayMath(String.raw`\begin{aligned}
(-i)\bigl(2\pi(-j)_{\mathbb R}\bigr)_{\mathbb C}
&=(-i)\bigl(-(2\pi j_{\mathbb R})\bigr)_{\mathbb C}
&&\bigl(\because\ (-j)_{\mathbb R}=-(j_{\mathbb R})\ \text{と}\ \blkref{real_times_negation_is_negation_of_product}\ (x\to2\pi,\ t\to j_{\mathbb R})\bigr)\\
&=(-i)\bigl((-1_{\mathbb R})(2\pi j_{\mathbb R})\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a\to2\pi j_{\mathbb R})\ \text{を右辺から左辺へ}\bigr)\\
&=(-i)\bigl((-1_{\mathbb R})_{\mathbb C}\,(2\pi j_{\mathbb R})_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\bigr)\\
&=\bigl((-1_{\mathbb C})\,i\bigr)\bigl((-1_{\mathbb C})\,(2\pi j_{\mathbb R})_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ \text{と}\ (-1_{\mathbb R})_{\mathbb C}=(-1_{\mathbb R},0_{\mathbb R})=-1_{\mathbb C}\ (\blkref{inclusion_rr_to_cc})\bigr)\\
&=\bigl((-1_{\mathbb C})(-1_{\mathbb C})\bigr)\bigl(i\,(2\pi j_{\mathbb R})_{\mathbb C}\bigr)
&&\bigl(\because\ \mathbb C\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&=1_{\mathbb C}\bigl(i\,(2\pi j_{\mathbb R})_{\mathbb C}\bigr)
&&\bigl(\because\ (-1_{\mathbb C})(-1_{\mathbb C})=1_{\mathbb C}\ (\blkref{complex_numbers_form_a_field})\bigr)\\
&=i\,(2\pi j_{\mathbb R})_{\mathbb C}
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元}\ (\blkref{complex_numbers_form_a_field})\bigr)
\end{aligned}`),
      paragraph(["これを使って"]),
      displayMath(String.raw`\begin{aligned}
\exp(i(j_{\mathbb R}\theta_{M_{\mathrm{col}}})_{\mathbb C})
&=\exp(i(2\pi j_{\mathbb R})_{\mathbb C})
&&\bigl(\because\ j_{\mathbb R}\theta_{M_{\mathrm{col}}}=2\pi j_{\mathbb R}\bigr)\\
&=\exp\bigl((-i)(2\pi(-j)_{\mathbb R})_{\mathbb C}\bigr)
&&\bigl(\because\ \text{直前の鎖を右辺から左辺へ}\bigr)\\
&=1_{\mathbb C}
&&\bigl(\because\ \blkref{exp_of_negative_i_two_pi_integer_is_one}\ (n\to-j)\bigr)
\end{aligned}`),
      paragraph(["となる。"]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの「零モード μ = M（θ = 0 と同じ位相）」と「M が偶数のときの μ = M/2（θ = π）」の扱いを、一つの主張にまとめて本文に置いた。", "2026-12-13: どのブロックも使わない (2)（θ_{M_col/2} = π）と「運動量 π のモード」の呼び名、(3) の言い換えの文（零モードの Ẑ・Ŷ の係数がすべて 1）と、(2) の証明の段を、参照用ノート note_minus_sector_claim_integer_momentum_special_values_unused_item_pi_mode へ移した。(1)(3) の番号は変えていない。"] },
  },
  {
    id: "minus_sector_definition_hat_index_set",
    kind: "definition",
    title: { tex: String.raw`\text{整数運動量の添字集合 } \hat{\mathcal{M}} := \{1, \dots, M_{\mathrm{col}}\} \text{ と共役添字 } \bar\mu` },
    labels: ["def_hat_index_set"],
    lean: ["Ising2D.IntegerMomentumIndex", "Ising2D.IntegerMomentumNonzeroIndex", "Ising2D.integerMomentumConjugateIndex", "Ising2D.integerMomentumNonzeroIndex_subset", "Ising2D.integerMomentumConjugateIndex_zero", "Ising2D.integerMomentumConjugateIndex_nonzero", "Ising2D.integerMomentumConjugateIndex_closed", "Ising2D.integerMomentum_pair_iff", "Ising2D.integerMomentum_delta_pair"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu`),
        "（",
        math(String.raw`\mu \in \mathbb{Z}`),
        " について定義されている）を用いる。",
      ]),
      displayMath(
        String.raw`\hat{\mathcal{M}} := \left\{1, 2, \dots, M_{\mathrm{col}}\right\} \subset \mathbb{Z},
\qquad
\hat{\mathcal{M}}^{\circ} := \left\{1, 2, \dots, M_{\mathrm{col}}-1\right\} \subset \hat{\mathcal{M}}`,
      ),
      paragraph([
        "と定め、",
        math(String.raw`\hat{\mathcal{M}}`),
        " を**整数運動量の添字集合**、",
        math(String.raw`\hat{\mathcal{M}}^{\circ}`),
        " を**零モードを除いた添字集合**と呼ぶ（零モードは ",
        ref("integer_momentum_special_values"),
        " の ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        "）。",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " の**共役添字** ",
        math(String.raw`\bar\mu \in \mathbb{Z}`),
        " を",
      ]),
      displayMath(
        String.raw`\bar\mu := \begin{cases} M_{\mathrm{col}} - \mu & (\mu \in \hat{\mathcal{M}}^{\circ}) \\ M_{\mathrm{col}} & (\mu = M_{\mathrm{col}}) \end{cases}`,
      ),
      paragraph([
        "と定める。",
        "**この章のここから後の主張は、とくに断らない限り ",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        " について述べる。** 次の性質を後で使う。",
      ]),
      list([
        [
          math(String.raw`\text{共役添字の閉性：}\quad \mu \in \hat{\mathcal{M}} \implies \bar\mu \in \hat{\mathcal{M}},\qquad \mu \in \hat{\mathcal{M}}^{\circ} \implies \bar\mu \in \hat{\mathcal{M}}^{\circ}`),
        ],
        [
          math(
            String.raw`\text{対の判定：}\quad
\mu, \nu \in \hat{\mathcal{M}} \implies
\left(\mu+\nu \equiv 0 \pmod{M_{\mathrm{col}}} \iff \nu = \bar\mu\right)`,
          ),
          "。したがって ",
          math(String.raw`\mu,\nu \in \hat{\mathcal{M}}`),
          " では ",
          math(String.raw`\delta^{(M_{\mathrm{col}})}_{(\mu+\nu,\,0)} = \delta_{\nu,\,\bar\mu}`),
          " である（右辺は通常のクロネッカーのデルタ）。",
        ],
        [
          math(String.raw`\text{共役添字の対合：}\quad \mu \in \hat{\mathcal{M}} \implies \bar{\bar\mu} = \mu`),
          "（左辺は、共役添字の閉性による ",
          math(String.raw`\bar\mu \in \hat{\mathcal{M}}`),
          " の共役添字）。",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "共役添字の閉性。",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " なら ",
        math(String.raw`\bar\mu = M_{\mathrm{col}} \in \hat{\mathcal{M}}`),
        "。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " なら ",
        math(String.raw`1 \leq \mu \leq M_{\mathrm{col}}-1`),
        " の各辺に ",
        math(String.raw`-1`),
        " を掛けて ",
        math(String.raw`-(M_{\mathrm{col}}-1) \leq -\mu \leq -1`),
        "、さらに ",
        math(String.raw`M_{\mathrm{col}}`),
        " を足して ",
        math(String.raw`1 \leq M_{\mathrm{col}}-\mu \leq M_{\mathrm{col}}-1`),
        " である。",
        math(String.raw`M_{\mathrm{col}}-\mu \in \mathbb{Z}`),
        " なので ",
        math(String.raw`\bar\mu = M_{\mathrm{col}}-\mu \in \hat{\mathcal{M}}^{\circ} \subset \hat{\mathcal{M}}`),
        "。",
      ]),
      paragraph([
        "対の判定 ",
        math(String.raw`(\Leftarrow)`),
        "。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " なら ",
        math(String.raw`\mu+\bar\mu = M_{\mathrm{col}} = 1\cdot M_{\mathrm{col}}`),
        "、",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " なら ",
        math(String.raw`\mu+\bar\mu = 2M_{\mathrm{col}}`),
        " であり、どちらも ",
        math(String.raw`M_{\mathrm{col}}`),
        " の倍数なので ",
        math(String.raw`\mu+\bar\mu \equiv 0 \pmod{M_{\mathrm{col}}}`),
        "（",
        ref("def_delta_M"),
        " の合同の意味）。",
      ]),
      paragraph([
        math(String.raw`(\Rightarrow)`),
        "。",
        math(String.raw`1 \leq \mu \leq M_{\mathrm{col}}`),
        " と ",
        math(String.raw`1 \leq \nu \leq M_{\mathrm{col}}`),
        " を足すと ",
        math(String.raw`2 \leq \mu+\nu \leq 2M_{\mathrm{col}}`),
        "。仮定より ",
        math(String.raw`\mu+\nu = lM_{\mathrm{col}}`),
        "（",
        math(String.raw`l \in \mathbb{Z}`),
        "）と書ける。",
        math(String.raw`l \leq 0`),
        " なら ",
        math(String.raw`lM_{\mathrm{col}} \leq 0 < 2`),
        "、",
        math(String.raw`l \geq 3`),
        " なら ",
        math(String.raw`lM_{\mathrm{col}} \geq 3M_{\mathrm{col}} > 2M_{\mathrm{col}}`),
        " なので、",
        math(String.raw`l \in \{1, 2\}`),
        " である。",
        math(String.raw`l = 2`),
        " なら ",
        math(String.raw`\mu+\nu = 2M_{\mathrm{col}}`),
        " と ",
        math(String.raw`\mu, \nu \leq M_{\mathrm{col}}`),
        " から ",
        math(String.raw`\mu = \nu = M_{\mathrm{col}}`),
        "（どちらかが ",
        math(String.raw`M_{\mathrm{col}}`),
        " より小さければ和は ",
        math(String.raw`2M_{\mathrm{col}}`),
        " より小さい）であり、",
        math(String.raw`\nu = M_{\mathrm{col}} = \bar\mu`),
        "。",
        math(String.raw`l = 1`),
        " なら ",
        math(String.raw`\mu = M_{\mathrm{col}} - \nu \leq M_{\mathrm{col}} - 1`),
        " なので ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " であり、",
        math(String.raw`\nu = M_{\mathrm{col}} - \mu = \bar\mu`),
        "。",
      ]),
      paragraph([
        "デルタの等式は、",
        ref("def_delta_M"),
        " より ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}_{(\mu+\nu,0)} = 1 \iff \mu+\nu \equiv 0 \pmod{M_{\mathrm{col}}}`),
        " であり、いま示した同値によりこれが ",
        math(String.raw`\nu = \bar\mu`),
        " と同値だからである。",
      ]),
      paragraph([
        "共役添字の対合。",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " の場合。",
      ]),
      displayMath(String.raw`\begin{aligned}
\bar{\bar\mu}
&= \overline{M_{\mathrm{col}}}
&&(\because\ \text{共役添字の定め方の}\ \mu = M_{\mathrm{col}}\ \text{の場合}\ \bar\mu = M_{\mathrm{col}})\\
&= M_{\mathrm{col}}
&&(\because\ \text{共役添字の定め方の}\ \mu = M_{\mathrm{col}}\ \text{の場合})\\
&= \mu
&&(\because\ \mu = M_{\mathrm{col}})
\end{aligned}`),
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " の場合。共役添字の閉性より ",
        math(String.raw`\bar\mu \in \hat{\mathcal{M}}^{\circ}`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\bar{\bar\mu}
&= M_{\mathrm{col}} - \bar\mu
&&(\because\ \text{共役添字の定め方の}\ \hat{\mathcal{M}}^{\circ}\ \text{の場合を}\ \bar\mu \in \hat{\mathcal{M}}^{\circ}\ \text{に})\\
&= M_{\mathrm{col}} - \left(M_{\mathrm{col}} - \mu\right)
&&(\because\ \text{共役添字の定め方の}\ \hat{\mathcal{M}}^{\circ}\ \text{の場合を}\ \mu \in \hat{\mathcal{M}}^{\circ}\ \text{に})\\
&= M_{\mathrm{col}} + \left(-M_{\mathrm{col}} + \mu\right)
&&(\because\ \mathbb{Z}\ \text{で}\ -(a - b) = -a + b\ (a \to M_{\mathrm{col}},\ b \to \mu))\\
&= \left(M_{\mathrm{col}} + \left(-M_{\mathrm{col}}\right)\right) + \mu
&&(\because\ \mathbb{Z}\ \text{の加法の結合律})\\
&= 0 + \mu
&&(\because\ -M_{\mathrm{col}}\ \text{は}\ \mathbb{Z}\ \text{における}\ M_{\mathrm{col}}\ \text{の加法の逆元})\\
&= \mu
&&(\because\ 0\ \text{は}\ \mathbb{Z}\ \text{の加法の単位元})
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの添字の対 μ ↔ M − μ と零モード μ = M（θ = 0 と同じ位相）、M が偶数のときの μ = M/2 を、(+) の側の def_check_index_set と同じ形で書いた。(+) の側の共役添字 M + 1 − μ は 𝓜̌ の全体で閉じるが、(−) の側の M − μ は μ = M で 0 になって 𝓜̂ から出るので、零モードだけ自分自身を共役添字にした。", "2026-12-08（本文3c のレビューの直し）: action_of_T_hat_Vprime_on_hat_psi の証明の冒頭で対の判定から導いていた対合 μ̄̄ = μ を、この定義の性質の一つとして置き、その証明を場合ごとの鎖で書いた。", "2026-12-13: ほかの定義の紹介の文（μ ∈ ℤ 全体で定めた記号 δ・θ_μ・Ẑ_μ・Ŷ_μ の紹介）を、参照用ノート note_minus_sector_definition_hat_index_set_non_ground_citation へ移した。"] },
  },
  {
    id: "minus_sector_claim_conjugate_index_of_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`\hat{\mathcal{M}} \text{ の共役添字}` },
    labels: ["conjugate_index_of_hat_Z_Y"],
    lean: ["Ising2D.thetaInteger_conjugate"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        " とし、",
        ref("def_theta_integer_momentum"),
        " の記号を用いる。このとき次が成り立つ。",
      ]),
      list([
        [math(String.raw`\text{(1)}\quad \theta_{M_{\mathrm{col}}-\mu} = 2\pi - \theta_\mu \qquad (\mu \in \mathbb{Z})`)],
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        ref("def_theta_tilde"),
        " の前置きより ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        "、包含は和と符号反転を保つので ",
        math(String.raw`(M_{\mathrm{col}}-\mu)_{\mathbb R} = (M_{\mathrm{col}})_{\mathbb R} + (-\mu_{\mathbb R})`),
        " である（",
        ref("inclusion_zz_to_rr_preserves_difference"),
        " と ",
        ref("def_real_difference"),
        "）。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\theta_{M_{\mathrm{col}}-\mu}
&= \frac{2\pi\,(M_{\mathrm{col}}-\mu)_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
   &&\bigl(\because\ \blkref{def_theta_integer_momentum}\text{ を }M_{\mathrm{col}}-\mu\in\mathbb Z\text{ で}\bigr) \\
&= \frac{2\pi\left((M_{\mathrm{col}})_{\mathbb R}+(-\mu_{\mathbb R})\right)}{(M_{\mathrm{col}})_{\mathbb R}}
   &&\bigl(\because\ (M_{\mathrm{col}}-\mu)_{\mathbb R} = (M_{\mathrm{col}})_{\mathbb R} + (-\mu_{\mathbb R})\bigr) \\
&= \Bigl(2\pi(M_{\mathrm{col}})_{\mathbb R}+2\pi(-\mu_{\mathbb R})\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
   &&\bigl(\because\ \blkref{def_real_quotient}\ \text{と}\ \mathbb R\text{ の分配法則}\bigr) \\
&= \Bigl(2\pi(M_{\mathrm{col}})_{\mathbb R}\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}+\Bigl(2\pi(-\mu_{\mathbb R})\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
   &&\bigl(\because\ \mathbb R\text{ の右からの分配律}\bigr) \\
&= 2\pi\Bigl((M_{\mathrm{col}})_{\mathbb R}(M_{\mathrm{col}})_{\mathbb R}^{-1}\Bigr)+\Bigl(-\bigl(2\pi\mu_{\mathbb R}\bigr)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
   &&\bigl(\because\ \mathbb R\text{ の乗法の結合律と}\ \blkref{real_times_negation_is_negation_of_product}\ (x \to 2\pi,\ t \to \mu_{\mathbb R})\bigr) \\
&= 2\pi\cdot1_{\mathbb R}+\Bigl(-\bigl(2\pi\mu_{\mathbb R}\bigr)\Bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}
   &&\bigl(\because\ \mathbb R\text{ の乗法の逆元}\ ((M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R})\bigr) \\
&= 2\pi+\Bigl(-\Bigl(\bigl(2\pi\mu_{\mathbb R}\bigr)(M_{\mathrm{col}})_{\mathbb R}^{-1}\Bigr)\Bigr)
   &&\bigl(\because\ \mathbb R\text{ の乗法の単位元と}\ \blkref{real_negation_times_is_negation_of_product}\ \bigl(x \to 2\pi\mu_{\mathbb R},\ t \to (M_{\mathrm{col}})_{\mathbb R}^{-1}\bigr)\bigr) \\
&= 2\pi+\left(-\frac{2\pi\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}\right)
   &&\bigl(\because\ \blkref{def_real_quotient}\text{ を右辺から左辺へ}\bigr) \\
&= 2\pi+\left(-\theta_\mu\right)
   &&\bigl(\because\ \blkref{def_theta_integer_momentum}\bigr) \\
&= 2\pi - \theta_\mu
   &&\bigl(\because\ \blkref{def_real_difference}\ (y \to 2\pi,\ z \to \theta_\mu)\text{ を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートで e^{iθ_{M−μ}} = e^{−iθ_μ} として使っていた対の位相の関係を、(+) の側の conjugate_index_of_check_Z_Y と同じ形で書いた。零モードは自分自身が共役添字なので、integer_momentum_special_values (3) で扱う。", "2026-12-13: どのブロックも使わない (2)（共役添字の位相の反転）と、その記号の断りの文・証明の段を、参照用ノート note_minus_sector_claim_conjugate_index_of_hat_Z_Y_unused_item_phase_conjugation へ移した。(2) だけが使う def_hat_index_set の引用も外した。(1) の番号は変えていない。"] },
  },
  {
    id: "minus_sector_claim_commutator_of_H_minus_and_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`H_1^{(-)}, H_2 \text{ と } \hat{Z}, \hat{Y} \text{ の交換関係}` },
    labels: ["commutator_of_H_minus_and_hat_Z_Y"],
    lean: ["Ising2D.nextSite_previousSite", "Ising2D.nextSite_injective", "Ising2D.commutator_H1minus_Z_site", "Ising2D.commutator_H2_integer_Z_site", "Ising2D.commutator_H2_integer_Y_site", "Ising2D.commutator_H1minus_Y_site", "Ising2D.commutator_H2_integerHatZ", "Ising2D.commutator_H2_integerHatY", "Ising2D.commutator_H1minus_integerHatZ", "Ising2D.commutator_H1minus_integerHatY"],
    statement: [
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）について（",
        math(String.raw`H_1^{(-)}`),
        " は ",
        ref("def_H1_minus"),
        " の定義により ",
        math(String.raw`H_1^{(-)} = \left(\sum_{m=1}^{M_{\mathrm{col}}-1}Y_mZ_{m+1}\right) + Y_{M_{\mathrm{col}}}Z_1`),
        "、",
        math(String.raw`i \in \mathbb{C}`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位）、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\text{(A)}\quad \left[H_1^{(-)},\ \hat{Z}_\mu\right] &= 2\,\exp(-i\theta_\mu)\,\hat{Y}_\mu, &
\text{(B)}\quad \left[H_1^{(-)},\ \hat{Y}_\mu\right] &= -2\,\exp(i\theta_\mu)\,\hat{Z}_\mu, \\
\text{(C)}\quad \left[H_2,\ \hat{Z}_\mu\right] &= -2\,\hat{Y}_\mu, &
\text{(D)}\quad \left[H_2,\ \hat{Y}_\mu\right] &= 2\,\hat{Z}_\mu
\end{aligned}`,
      ),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        "準備として、", math(String.raw`A,B,C \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " に対する交換子の第 1 引数の加法性を、成分ごとの行列の和（", ref("def_matrix_sum"), "）から示す。",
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
&= [A,C]+[B,C] &&(\because \blkref{def_matrix_commutator})
\end{aligned}`),
      paragraph([
        "同じ ",
        math(String.raw`A,B,C`),
        " と ",
        math(String.raw`c \in \mathbb{C}`),
        " について、第 2 引数の加法性とスカラー倍を示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
[C,A+B]
&= C(A+B)-(A+B)C &&(\because \blkref{def_matrix_commutator}) \\
&= (CA+CB)-(A+B)C &&(\because \blkref{mat_mult_distributes_over_sum_in_right_factor}) \\
&= (CA+CB)-(AC+BC) &&(\because \blkref{mat_mult_distributes_over_sum_in_left_factor}) \\
&= (CA+CB)+(-(AC+BC)) &&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= (CA+CB)+((-AC)+(-BC)) &&(\because \blkref{negation_distributes_over_matrix_sum}) \\
&= (CA+(-AC))+(CB+(-BC)) &&(\because \blkref{complex_numbers_form_a_field}) \\
&= (CA-AC)+(CB-BC) &&(\because \blkref{matrix_difference_is_sum_with_negation}) \\
&= [C,A]+[C,B] &&(\because \blkref{def_matrix_commutator}) \\[2mm]
[C,cA]
&= C(cA)-(cA)C &&(\because \blkref{def_matrix_commutator}) \\
&= c(CA)-(cA)C &&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= c(CA)-c(AC) &&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= c(CA-AC) &&(\because \blkref{scalar_multiple_distributes_over_matrix_difference}) \\
&= c[C,A] &&(\because \blkref{def_matrix_commutator})
\end{aligned}`),
      paragraph(["有限和については、これらを項の個数だけ繰り返し適用する。"]),
      paragraph([
        "位相の指数積も準備する。",
        math(String.raw`l \in \mathbb{Z}`),
        "、",
        math(String.raw`x, y \in \mathbb{R}`),
        " とする。",
        math(String.raw`\exp(-il\theta_\mu)`),
        " は ",
        math(String.raw`\exp\left((-i)\left(l_{\mathbb R}\theta_\mu\right)_{\mathbb C}\right)`),
        " のことである（",
        ref("def_integer_momentum_hatZ"),
        " の係数）。実数の積の和と符号について",
      ]),
      displayMath(String.raw`\begin{aligned}
(l+1)_{\mathbb R}\,\theta_\mu
&= \left(l_{\mathbb R}+(1_{\mathbb Z})_{\mathbb R}\right)\theta_\mu &&(\because \blkref{inclusion_zz_to_rr_preserves_sum}) \\
&= \left(l_{\mathbb R}+1_{\mathbb R}\right)\theta_\mu &&(\because \blkref{inclusion_zz_to_rr_of_one}) \\
&= l_{\mathbb R}\theta_\mu+\theta_\mu &&(\because \mathbb{R}\text{ の分配律}) \\
&= \theta_\mu+l_{\mathbb R}\theta_\mu &&(\because \mathbb{R}\text{ の和の交換律}) \\[2mm]
(l-1)_{\mathbb R}\,\theta_\mu
&= -\theta_\mu+\left(\theta_\mu+(l-1)_{\mathbb R}\theta_\mu\right) &&(\because \mathbb{R}\text{ で }-\theta_\mu+(\theta_\mu+a)=a\text{ を右辺から左辺へ}) \\
&= -\theta_\mu+l_{\mathbb R}\theta_\mu &&(\because \text{上の鎖の }l\to l-1\text{ を右辺から左辺へ})
\end{aligned}`),
      paragraph(["であり、位相について"]),
      displayMath(String.raw`\begin{aligned}
\exp\left((-i)(x+y)_{\mathbb C}\right)
&= \exp\left((-i)\left(x_{\mathbb C}+y_{\mathbb C}\right)\right) &&(\because \blkref{real_inclusion_preserves_sum}\text{ を右辺から左辺へ}) \\
&= \exp\left((-i)x_{\mathbb C}+(-i)y_{\mathbb C}\right) &&(\because \blkref{complex_numbers_form_a_field}) \\
&= \exp\left((-i)x_{\mathbb C}\right)\exp\left((-i)y_{\mathbb C}\right) &&(\because \blkref{theorem_exp_product}\ (n=1)) \\[2mm]
\exp\left((-i)(-x)_{\mathbb C}\right)
&= \exp\left(-\left(i\,(-x)_{\mathbb C}\right)\right) &&(\because \blkref{negative_i_times_complex_is_negation_of_i_times}) \\
&= \exp\left(i\,x_{\mathbb C}\right) &&(\because \blkref{negation_of_i_times_negated_real_is_i_times}) \\[2mm]
\exp(-i(l+1)\theta_\mu)
&= \exp\left((-i)\left(\theta_\mu+l_{\mathbb R}\theta_\mu\right)_{\mathbb C}\right) &&(\because \text{上の }(l+1)_{\mathbb R}\theta_\mu\text{ の鎖}) \\
&= \exp(-i\theta_\mu)\exp(-il\theta_\mu) &&(\because \text{上の }\exp((-i)(x+y)_{\mathbb C})\text{ の鎖}) \\[2mm]
\exp(-i(l-1)\theta_\mu)
&= \exp\left((-i)\left(-\theta_\mu+l_{\mathbb R}\theta_\mu\right)_{\mathbb C}\right) &&(\because \text{上の }(l-1)_{\mathbb R}\theta_\mu\text{ の鎖}) \\
&= \exp\left((-i)(-\theta_\mu)_{\mathbb C}\right)\exp(-il\theta_\mu) &&(\because \text{上の }\exp((-i)(x+y)_{\mathbb C})\text{ の鎖}) \\
&= \exp(i\theta_\mu)\exp(-il\theta_\mu) &&(\because \text{上の }\exp((-i)(-x)_{\mathbb C})\text{ の鎖})
\end{aligned}`),
      paragraph(["である。"]),
      paragraph([
        "Step 1（サイトごとの交換関係）。",
        math(String.raw`j \in \{1,\dots,M_{\mathrm{col}}\}`),
        " について次を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ Z_j\right] &= -2Y_j, &
\left[H_2,\ Y_j\right] &= 2Z_j, \\
\left[H_1^{(-)},\ Z_j\right] &= 2\,Y_{j-1}^{\sharp}, &
\left[H_1^{(-)},\ Y_j\right] &= -2\,Z_{j+1}^{\sharp}
\end{aligned}`,
      ),
      paragraph([
        "ここで**周期的な延長**",
      ]),
      displayMath(
        String.raw`Y_0^{\sharp} := Y_{M_{\mathrm{col}}},\quad Y_j^{\sharp} := Y_j\ (1\leq j\leq M_{\mathrm{col}}),\qquad
Z_{M_{\mathrm{col}}+1}^{\sharp} := Z_1,\quad Z_j^{\sharp} := Z_j\ (1\leq j\leq M_{\mathrm{col}})`,
      ),
      paragraph([
        "を用いた（",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`Z_{M_{\mathrm{col}}+1} := Z_1`),
        " という周期的な規約と同じ符号である）。",
      ]),
      paragraph([
        "準備として、",
        ref("anticommutator_of_Z_and_Y"),
        " から従う関係式をまとめる。",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "、",
        math(String.raw`j, k \in \{1,\dots,M_{\mathrm{col}}\}`),
        " とする。",
        math(String.raw`j \neq k`),
        " なら ",
        math(String.raw`1 \leq j, k \leq M_{\mathrm{col}}`),
        " より ",
        math(String.raw`j \not\equiv k \pmod M_{\mathrm{col}}`),
        " なので ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}_{(j,k)} = 0`),
        "、また ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}_{(j,j)} = 1`),
        " である。これを ",
        ref("anticommutator_of_Z_and_Y"),
        " の 3 式へ代入して移項し、",
        math(String.raw`2Z_jZ_j = 2I`),
        "、",
        math(String.raw`2Y_jY_j = 2I`),
        " の両辺を ",
        math(String.raw`2`),
        " で割ると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Z_jZ_k &= -Z_kZ_j,\quad Y_jY_k = -Y_kY_j
&&\bigl(\because\ \blkref{anticommutator_of_Z_and_Y},\ j\ne k\text{。}\blkref{matrix_equals_negation_if_sum_is_zero}\bigr), \\
Z_jY_k &= -Y_kZ_j,\quad Y_jZ_k = -Z_kY_j
&&\bigl(\because\ \blkref{anticommutator_of_Z_and_Y}\text{。}\blkref{matrix_equals_negation_if_sum_is_zero}\text{、}\blkref{matrix_sum_is_commutative}\bigr), \\
Z_jZ_j &= I,\quad Y_jY_j = I
&&\bigl(\because\ \blkref{anticommutator_of_Z_and_Y},\ \delta^{(M_{\mathrm{col}})}_{(j,j)}=1,\ \mathbb C\text{ の四則}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "を得る。移項の前の式と、両辺を ",
        math(String.raw`2`),
        " で割る計算は、",
        math(String.raw`Z_j`),
        " について次のとおりである（",
        math(String.raw`Y_j`),
        " についても同じ行で示す）。",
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
        "以下の鎖で ",
        ref("anticommutator_of_Z_and_Y"),
        " を根拠とする行は、この 3 行のいずれかを適用している。",
      ]),
      paragraph([
        "まず、相異なる添字の項が消えることを示す。",
        math(String.raw`a, b, j \in \{1,\dots,M_{\mathrm{col}}\}`),
        " とする。",
        math(String.raw`a \neq j`),
        " のとき、一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Z_aY_a,\ Z_j\right]
&= \left(Z_aY_a\right)Z_j - Z_j\left(Z_aY_a\right)
   &&(\because \text{交換子の定義}) \\
&= Z_a\left(Y_aZ_j\right) - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= Z_a\left(-Z_jY_a\right) - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_aZ_j = -Z_jY_a)) \\
&= -\left(Z_aZ_j\right)Y_a - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}\text{ と }\blkref{negation_factors_out_of_right_factor}) \\
&= -\left(-Z_jZ_a\right)Y_a - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_aZ_j = -Z_jZ_a,\ a \neq j)) \\
&= \left(Z_jZ_a\right)Y_a - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{negation_factors_out_of_left_factor}\text{ と }\blkref{matrix_double_negation}) \\
&= Z_j\left(Z_aY_a\right) - Z_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= O
   &&(\because \blkref{matrix_difference_zero_iff_equal}\ \text{の}\ \Leftarrow\ \text{を}\ A = B = Z_j\left(Z_aY_a\right)\ \text{へ適用})
\end{aligned}`,
      ),
      paragraph([
        "であり、同じく ",
        math(String.raw`a \neq j`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Z_aY_a,\ Y_j\right]
&= \left(Z_aY_a\right)Y_j - Y_j\left(Z_aY_a\right)
   &&(\because \text{交換子の定義}) \\
&= Z_a\left(Y_aY_j\right) - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= Z_a\left(-Y_jY_a\right) - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_aY_j = -Y_jY_a,\ a \neq j)) \\
&= -\left(Z_aY_j\right)Y_a - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}\text{ と }\blkref{negation_factors_out_of_right_factor}) \\
&= -\left(-Y_jZ_a\right)Y_a - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_aY_j = -Y_jZ_a)) \\
&= \left(Y_jZ_a\right)Y_a - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{negation_factors_out_of_left_factor}\text{ と }\blkref{matrix_double_negation}) \\
&= Y_j\left(Z_aY_a\right) - Y_j\left(Z_aY_a\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= O
   &&(\because \blkref{matrix_difference_zero_iff_equal}\ \text{の}\ \Leftarrow\ \text{を}\ A = B = Y_j\left(Z_aY_a\right)\ \text{へ適用})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`b \neq j`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_aZ_b,\ Z_j\right]
&= \left(Y_aZ_b\right)Z_j - Z_j\left(Y_aZ_b\right)
   &&(\because \text{交換子の定義}) \\
&= Y_a\left(Z_bZ_j\right) - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_a\left(-Z_jZ_b\right) - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_bZ_j = -Z_jZ_b,\ b \neq j)) \\
&= -\left(Y_aZ_j\right)Z_b - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}\text{ と }\blkref{negation_factors_out_of_right_factor}) \\
&= -\left(-Z_jY_a\right)Z_b - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_aZ_j = -Z_jY_a)) \\
&= \left(Z_jY_a\right)Z_b - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{negation_factors_out_of_left_factor}\text{ と }\blkref{matrix_double_negation}) \\
&= Z_j\left(Y_aZ_b\right) - Z_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= O
   &&(\because \blkref{matrix_difference_zero_iff_equal}\ \text{の}\ \Leftarrow\ \text{を}\ A = B = Z_j\left(Y_aZ_b\right)\ \text{へ適用})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`a \neq j`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_aZ_b,\ Y_j\right]
&= \left(Y_aZ_b\right)Y_j - Y_j\left(Y_aZ_b\right)
   &&(\because \text{交換子の定義}) \\
&= Y_a\left(Z_bY_j\right) - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_a\left(-Y_jZ_b\right) - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_bY_j = -Y_jZ_b)) \\
&= -\left(Y_aY_j\right)Z_b - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}\text{ と }\blkref{negation_factors_out_of_right_factor}) \\
&= -\left(-Y_jY_a\right)Z_b - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_aY_j = -Y_jY_a,\ a \neq j)) \\
&= \left(Y_jY_a\right)Z_b - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{negation_factors_out_of_left_factor}\text{ と }\blkref{matrix_double_negation}) \\
&= Y_j\left(Y_aZ_b\right) - Y_j\left(Y_aZ_b\right)
   &&(\because \blkref{mat_mult_associative}) \\
&= O
   &&(\because \blkref{matrix_difference_zero_iff_equal}\ \text{の}\ \Leftarrow\ \text{を}\ A = B = Y_j\left(Y_aZ_b\right)\ \text{へ適用})
\end{aligned}`,
      ),
      paragraph([
        "である。次に、同じ添字を含む項を計算する。",
        math(String.raw`j \in \{1,\dots,M_{\mathrm{col}}\}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Z_jY_j,\ Z_j\right]
&= \left(Z_jY_j\right)Z_j - Z_j\left(Z_jY_j\right)
   &&(\because \text{交換子の定義}) \\
&= Z_j\left(Y_jZ_j\right) - \left(Z_jZ_j\right)Y_j
   &&(\because \blkref{mat_mult_associative}) \\
&= Z_j\left(-Z_jY_j\right) - \left(Z_jZ_j\right)Y_j
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_jZ_j = -Z_jY_j)) \\
&= -\left(Z_jZ_j\right)Y_j - \left(Z_jZ_j\right)Y_j
   &&(\because \blkref{mat_mult_associative}\text{ と }\blkref{negation_factors_out_of_right_factor}) \\
&= -I\,Y_j - I\,Y_j
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_jZ_j = I)) \\
&= -Y_j - Y_j
   &&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (I\,Y_j = Y_j)) \\
&= -2Y_j
   &&(\because \text{同類項をまとめる。}\blkref{negation_is_scalar_multiple_by_minus_one})
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
\left[Z_jY_j,\ Y_j\right]
&= \left(Z_jY_j\right)Y_j - Y_j\left(Z_jY_j\right)
   &&(\because \text{交換子の定義}) \\
&= Z_j\left(Y_jY_j\right) - \left(Y_jZ_j\right)Y_j
   &&(\because \blkref{mat_mult_associative}) \\
&= Z_j\,I - \left(Y_jZ_j\right)Y_j
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_jY_j = I)) \\
&= Z_j - \left(Y_jZ_j\right)Y_j
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Z_j\,I = Z_j)) \\
&= Z_j - \left(-Z_jY_j\right)Y_j
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_jZ_j = -Z_jY_j)) \\
&= Z_j + Z_j\left(Y_jY_j\right)
   &&(\because \blkref{mat_mult_associative}\text{・}\blkref{negation_factors_out_of_left_factor}\text{・}\blkref{matrix_difference_is_sum_with_negation}\text{ と }\blkref{matrix_double_negation}) \\
&= Z_j + Z_j\,I
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_jY_j = I)) \\
&= Z_j + Z_j
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Z_j\,I = Z_j)) \\
&= 2Z_j
   &&(\because \text{同類項をまとめる})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_mZ_{m+1},\ Z_{m+1}\right]
&= \left(Y_mZ_{m+1}\right)Z_{m+1} - Z_{m+1}\left(Y_mZ_{m+1}\right)
   &&(\because \text{交換子の定義}) \\
&= Y_m\left(Z_{m+1}Z_{m+1}\right) - \left(Z_{m+1}Y_m\right)Z_{m+1}
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_m\,I - \left(Z_{m+1}Y_m\right)Z_{m+1}
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_{m+1}Z_{m+1} = I)) \\
&= Y_m - \left(Z_{m+1}Y_m\right)Z_{m+1}
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Y_m\,I = Y_m)) \\
&= Y_m - \left(-Y_mZ_{m+1}\right)Z_{m+1}
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_{m+1}Y_m = -Y_mZ_{m+1})) \\
&= Y_m + Y_m\left(Z_{m+1}Z_{m+1}\right)
   &&(\because \blkref{mat_mult_associative}\text{・}\blkref{negation_factors_out_of_left_factor}\text{・}\blkref{matrix_difference_is_sum_with_negation}\text{ と }\blkref{matrix_double_negation}) \\
&= Y_m + Y_m\,I
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_{m+1}Z_{m+1} = I)) \\
&= Y_m + Y_m
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Y_m\,I = Y_m)) \\
&= 2Y_m
   &&(\because \text{同類項をまとめる})
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_mZ_{m+1},\ Y_m\right]
&= \left(Y_mZ_{m+1}\right)Y_m - Y_m\left(Y_mZ_{m+1}\right)
   &&(\because \text{交換子の定義}) \\
&= Y_m\left(Z_{m+1}Y_m\right) - \left(Y_mY_m\right)Z_{m+1}
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_m\left(-Y_mZ_{m+1}\right) - \left(Y_mY_m\right)Z_{m+1}
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_{m+1}Y_m = -Y_mZ_{m+1})) \\
&= -\left(Y_mY_m\right)Z_{m+1} - \left(Y_mY_m\right)Z_{m+1}
   &&(\because \blkref{mat_mult_associative}\text{ と }\blkref{negation_factors_out_of_right_factor}) \\
&= -I\,Z_{m+1} - I\,Z_{m+1}
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_mY_m = I)) \\
&= -Z_{m+1} - Z_{m+1}
   &&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (I\,Z_{m+1} = Z_{m+1})) \\
&= -2Z_{m+1}
   &&(\because \text{同類項をまとめる。}\blkref{negation_is_scalar_multiple_by_minus_one})
\end{aligned}`,
      ),
      paragraph([
        "である。境界項については",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
&= \left(Y_{M_{\mathrm{col}}}Z_1\right)Z_1 - Z_1\left(Y_{M_{\mathrm{col}}}Z_1\right)
   &&(\because \text{交換子の定義}) \\
&= Y_{M_{\mathrm{col}}}\left(Z_1Z_1\right) - \left(Z_1Y_{M_{\mathrm{col}}}\right)Z_1
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_{M_{\mathrm{col}}}\,I - \left(Z_1Y_{M_{\mathrm{col}}}\right)Z_1
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_1Z_1 = I)) \\
&= Y_{M_{\mathrm{col}}} - \left(Z_1Y_{M_{\mathrm{col}}}\right)Z_1
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Y_{M_{\mathrm{col}}}\,I = Y_{M_{\mathrm{col}}})) \\
&= Y_{M_{\mathrm{col}}} - \left(-Y_{M_{\mathrm{col}}}Z_1\right)Z_1
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_1Y_{M_{\mathrm{col}}} = -Y_{M_{\mathrm{col}}}Z_1)) \\
&= Y_{M_{\mathrm{col}}} + Y_{M_{\mathrm{col}}}\left(Z_1Z_1\right)
   &&(\because \blkref{mat_mult_associative}\text{・}\blkref{negation_factors_out_of_left_factor}\text{・}\blkref{matrix_difference_is_sum_with_negation}\text{ と }\blkref{matrix_double_negation}) \\
&= Y_{M_{\mathrm{col}}} + Y_{M_{\mathrm{col}}}\,I
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_1Z_1 = I)) \\
&= Y_{M_{\mathrm{col}}} + Y_{M_{\mathrm{col}}}
   &&(\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (Y_{M_{\mathrm{col}}}\,I = Y_{M_{\mathrm{col}}})) \\
&= 2Y_{M_{\mathrm{col}}}
   &&(\because \text{同類項をまとめる}) \\
&= 2\,Y_0^{\sharp}
   &&(\because Y_0^{\sharp} := Y_{M_{\mathrm{col}}})
\end{aligned}`,
      ),
      paragraph(["と"]),
      displayMath(
        String.raw`\begin{aligned}
\left[Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
&= \left(Y_{M_{\mathrm{col}}}Z_1\right)Y_{M_{\mathrm{col}}} - Y_{M_{\mathrm{col}}}\left(Y_{M_{\mathrm{col}}}Z_1\right)
   &&(\because \text{交換子の定義}) \\
&= Y_{M_{\mathrm{col}}}\left(Z_1Y_{M_{\mathrm{col}}}\right) - \left(Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}\right)Z_1
   &&(\because \blkref{mat_mult_associative}) \\
&= Y_{M_{\mathrm{col}}}\left(-Y_{M_{\mathrm{col}}}Z_1\right) - \left(Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}\right)Z_1
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Z_1Y_{M_{\mathrm{col}}} = -Y_{M_{\mathrm{col}}}Z_1)) \\
&= -\left(Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}\right)Z_1 - \left(Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}}\right)Z_1
   &&(\because \blkref{mat_mult_associative}\text{ と }\blkref{negation_factors_out_of_right_factor}) \\
&= -I\,Z_1 - I\,Z_1
   &&(\because \blkref{anticommutator_of_Z_and_Y}\ (Y_{M_{\mathrm{col}}}Y_{M_{\mathrm{col}}} = I)) \\
&= -Z_1 - Z_1
   &&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (I\,Z_1 = Z_1)) \\
&= -2Z_1
   &&(\because \text{同類項をまとめる。}\blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= -2\,Z_{M_{\mathrm{col}}+1}^{\sharp}
   &&(\because Z_{M_{\mathrm{col}}+1}^{\sharp} := Z_1)
\end{aligned}`,
      ),
      paragraph([
        "である。以上を和へまとめる。",
        math(String.raw`H_2`),
        " について、一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ Z_j\right]
&= \left[\sum_{a=1}^{M_{\mathrm{col}}} Z_aY_a,\ Z_j\right]
   &&(\because \blkref{def_H2}) \\
&= \sum_{a=1}^{M_{\mathrm{col}}}\left[Z_aY_a,\ Z_j\right]
   &&(\because \text{上の準備で示した加法性を有限和に反復適用}) \\
&= \left[Z_jY_j,\ Z_j\right] + \sum_{\substack{1 \leq a \leq M_{\mathrm{col}} \\ a \neq j}}\left[Z_aY_a,\ Z_j\right]
   &&(\because a = j \text{ の項を有限和から分ける}) \\
&= \left[Z_jY_j,\ Z_j\right] + \sum_{\substack{1 \leq a \leq M_{\mathrm{col}} \\ a \neq j}} O
   &&(\because \text{上で示した } \left[Z_aY_a, Z_j\right] = O\ (a \neq j) \text{ を各項へ同時適用}) \\
&= \left[Z_jY_j,\ Z_j\right] + O
   &&(\because \text{零行列の和は零行列（一つの添字を除いた集合の上の和。空の和を含む）}) \\
&= \left[Z_jY_j,\ Z_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= -2Y_j
   &&(\because \text{上で示した } \left[Z_jY_j, Z_j\right] = -2Y_j)
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ Y_j\right]
&= \left[\sum_{a=1}^{M_{\mathrm{col}}} Z_aY_a,\ Y_j\right]
   &&(\because \blkref{def_H2}) \\
&= \sum_{a=1}^{M_{\mathrm{col}}}\left[Z_aY_a,\ Y_j\right]
   &&(\because \text{上の準備で示した加法性を有限和に反復適用}) \\
&= \left[Z_jY_j,\ Y_j\right] + \sum_{\substack{1 \leq a \leq M_{\mathrm{col}} \\ a \neq j}}\left[Z_aY_a,\ Y_j\right]
   &&(\because a = j \text{ の項を有限和から分ける}) \\
&= \left[Z_jY_j,\ Y_j\right] + \sum_{\substack{1 \leq a \leq M_{\mathrm{col}} \\ a \neq j}} O
   &&(\because \text{上で示した } \left[Z_aY_a, Y_j\right] = O\ (a \neq j) \text{ を各項へ同時適用}) \\
&= \left[Z_jY_j,\ Y_j\right] + O
   &&(\because \text{零行列の和は零行列（一つの添字を除いた集合の上の和。空の和を含む）}) \\
&= \left[Z_jY_j,\ Y_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= 2Z_j
   &&(\because \text{上で示した } \left[Z_jY_j, Y_j\right] = 2Z_j)
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`H_1^{(-)}`),
        " と ",
        math(String.raw`Z_j`),
        " について、",
        math(String.raw`2 \leq j \leq M_{\mathrm{col}}`),
        " のときは一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(-)},\ Z_j\right]
&= \left[\left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\right) + Y_{M_{\mathrm{col}}}Z_1,\ Z_j\right]
   &&(\because \blkref{def_H1_minus}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Z_j\right] + \left[Y_{M_{\mathrm{col}}}Z_1,\ Z_j\right]
   &&(\because \text{上の準備で示した加法性を有限和に反復適用}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Z_j\right] + O
   &&(\because \text{上で示した } \left[Y_aZ_b, Z_j\right] = O\ (b \neq j) \text{ を } a = M_{\mathrm{col}},\ b = 1 \neq j \text{ に適用}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Z_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= \left[Y_{j-1}Z_j,\ Z_j\right] + \sum_{\substack{1 \leq m \leq M_{\mathrm{col}}-1 \\ m \neq j-1}}\left[Y_mZ_{m+1},\ Z_j\right]
   &&(\because 1 \leq j-1 \leq M_{\mathrm{col}}-1 \text{ なので } m = j-1 \text{ の項を有限和から分ける}) \\
&= \left[Y_{j-1}Z_j,\ Z_j\right] + \sum_{\substack{1 \leq m \leq M_{\mathrm{col}}-1 \\ m \neq j-1}} O
   &&(\because \text{上で示した } \left[Y_aZ_b, Z_j\right] = O\ (b \neq j) \text{ を } a = m,\ b = m+1 \neq j \text{ として各項へ同時適用}) \\
&= \left[Y_{j-1}Z_j,\ Z_j\right] + O
   &&(\because \text{零行列の和は零行列（一つの添字を除いた集合の上の和。空の和を含む）}) \\
&= \left[Y_{j-1}Z_j,\ Z_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= 2Y_{j-1}
   &&(\because \text{上で示した } \left[Y_mZ_{m+1}, Z_{m+1}\right] = 2Y_m \text{ を } m = j-1 \text{ に適用}) \\
&= 2Y_{j-1}^{\sharp}
   &&(\because 1 \leq j-1 \leq M_{\mathrm{col}} \text{ では } Y_{j-1}^{\sharp} := Y_{j-1})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`j = 1`),
        " のときは一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(-)},\ Z_1\right]
&= \left[\left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\right) + Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \blkref{def_H1_minus}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Z_1\right] + \left[Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \text{上の準備で示した加法性}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1} O + \left[Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \text{上で示した } \left[Y_aZ_b, Z_j\right] = O\ (b \neq j) \text{ を } a = m,\ b = m+1 \geq 2,\ j = 1 \text{ として各項へ同時適用}) \\
&= O + \left[Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \blkref{finite_sum_of_zero_matrices}) \\
&= \left[Y_{M_{\mathrm{col}}}Z_1,\ Z_1\right]
   &&(\because \blkref{zero_matrix_plus_matrix}) \\
&= 2\,Y_0^{\sharp}
   &&(\because \text{上で示した境界項の等式})
\end{aligned}`,
      ),
      paragraph([
        "であるから、両方の場合が ",
        math(String.raw`[H_1^{(-)}, Z_j] = 2Y_{j-1}^{\sharp}`),
        " にまとまる。",
        math(String.raw`H_1^{(-)}`),
        " と ",
        math(String.raw`Y_j`),
        " について、",
        math(String.raw`1 \leq j \leq M_{\mathrm{col}}-1`),
        " のときは一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(-)},\ Y_j\right]
&= \left[\left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\right) + Y_{M_{\mathrm{col}}}Z_1,\ Y_j\right]
   &&(\because \blkref{def_H1_minus}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Y_j\right] + \left[Y_{M_{\mathrm{col}}}Z_1,\ Y_j\right]
   &&(\because \text{上の準備で示した加法性を有限和に反復適用}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Y_j\right] + O
   &&(\because \text{上で示した } \left[Y_aZ_b, Y_j\right] = O\ (a \neq j) \text{ を } a = M_{\mathrm{col}} \neq j,\ b = 1 \text{ に適用}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Y_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= \left[Y_jZ_{j+1},\ Y_j\right] + \sum_{\substack{1 \leq m \leq M_{\mathrm{col}}-1 \\ m \neq j}}\left[Y_mZ_{m+1},\ Y_j\right]
   &&(\because 1 \leq j \leq M_{\mathrm{col}}-1 \text{ なので } m = j \text{ の項を有限和から分ける}) \\
&= \left[Y_jZ_{j+1},\ Y_j\right] + \sum_{\substack{1 \leq m \leq M_{\mathrm{col}}-1 \\ m \neq j}} O
   &&(\because \text{上で示した } \left[Y_aZ_b, Y_j\right] = O\ (a \neq j) \text{ を } a = m \neq j,\ b = m+1 \text{ として各項へ同時適用}) \\
&= \left[Y_jZ_{j+1},\ Y_j\right] + O
   &&(\because \text{零行列の和は零行列（一つの添字を除いた集合の上の和。空の和を含む）}) \\
&= \left[Y_jZ_{j+1},\ Y_j\right]
   &&(\because \blkref{matrix_plus_zero_matrix}) \\
&= -2Z_{j+1}
   &&(\because \text{上で示した } \left[Y_mZ_{m+1}, Y_m\right] = -2Z_{m+1} \text{ を } m = j \text{ に適用}) \\
&= -2Z_{j+1}^{\sharp}
   &&(\because 2 \leq j+1 \leq M_{\mathrm{col}} \text{ では } Z_{j+1}^{\sharp} := Z_{j+1})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`j = M_{\mathrm{col}}`),
        " のときは一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(-)},\ Y_{M_{\mathrm{col}}}\right]
&= \left[\left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\right) + Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \blkref{def_H1_minus}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1}\left[Y_mZ_{m+1},\ Y_{M_{\mathrm{col}}}\right] + \left[Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \text{上の準備で示した加法性}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}-1} O + \left[Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \text{上で示した } \left[Y_aZ_b, Y_j\right] = O\ (a \neq j) \text{ を } a = m \leq M_{\mathrm{col}}-1,\ b = m+1,\ j = M_{\mathrm{col}} \text{ として各項へ同時適用}) \\
&= O + \left[Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \blkref{finite_sum_of_zero_matrices}) \\
&= \left[Y_{M_{\mathrm{col}}}Z_1,\ Y_{M_{\mathrm{col}}}\right]
   &&(\because \blkref{zero_matrix_plus_matrix}) \\
&= -2\,Z_{M_{\mathrm{col}}+1}^{\sharp}
   &&(\because \text{上で示した境界項の等式})
\end{aligned}`,
      ),
      paragraph([
        "であるから、両方の場合が ",
        math(String.raw`[H_1^{(-)}, Y_j] = -2Z_{j+1}^{\sharp}`),
        " にまとまる。",
      ]),
      paragraph([
        "Step 2（(C)(D)）。主張 (C) の左辺から一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ \hat{Z}_\mu\right]
&= \left[H_2,\ \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)Z_j\right]
   &&(\because \blkref{def_integer_momentum_hatZ}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\left[H_2,\ Z_j\right]
   &&(\because \text{交換子の第 2 引数についての } \mathbb{C} \text{ 線型性}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\left(-2Y_j\right)
   &&(\because \text{Step 1 の第 1 式}) \\
&= -2\sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)Y_j
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= -2\,\hat{Y}_\mu
   &&(\because \blkref{def_integer_momentum_hatY})
\end{aligned}`,
      ),
      paragraph([
        "である。また、主張 (D) の左辺から一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_2,\ \hat{Y}_\mu\right]
&= \left[H_2,\ \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)Y_j\right]
   &&(\because \blkref{def_integer_momentum_hatY}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\left[H_2,\ Y_j\right]
   &&(\because \text{交換子の第 2 引数についての } \mathbb{C} \text{ 線型性}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\cdot 2Z_j
   &&(\because \text{Step 1 の第 2 式}) \\
&= 2\sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)Z_j
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= 2\,\hat{Z}_\mu
   &&(\because \blkref{def_integer_momentum_hatZ})
\end{aligned}`,
      ),
      paragraph([
        "を得る。",
      ]),
      paragraph([
        "Step 3（(A)）。主計算に先立ち、添字を ",
        math(String.raw`l := j-1`),
        " と置き換える（",
        math(String.raw`j = 1,\dots,M_{\mathrm{col}}`),
        " が ",
        math(String.raw`l = 0,\dots,M_{\mathrm{col}}-1`),
        " に 1 対 1 で対応する）。境界の二項は一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i\cdot 0\cdot\theta_\mu)\,Y_0^{\sharp}
&= \exp((-i)\cdot 0_{\mathbb C})\,Y_0^{\sharp}
   &&(\because \blkref{real_zero_times_is_zero}\ (x\to\theta_\mu)\ \text{と実数の零の複素数への包含}) \\
&= \exp(0_{\mathbb C})\,Y_0^{\sharp}
   &&(\because \blkref{complex_times_zero_is_zero}\ (z\to-i)) \\
&= 1\cdot Y_0^{\sharp}
   &&(\because \blkref{scalar_exp_zero}\ (K\to\mathbb C)) \\
&= 1\cdot Y_{M_{\mathrm{col}}}
   &&(\because Y_0^{\sharp} := Y_{M_{\mathrm{col}}}) \\
&= \exp(-iM_{\mathrm{col}}\theta_\mu)\,Y_{M_{\mathrm{col}}}
   &&(\because \blkref{integer_momentum_phase_periodicity}\ \text{を右辺から左辺へ}) \\
&= \exp(-iM_{\mathrm{col}}\theta_\mu)\,Y_{M_{\mathrm{col}}}^{\sharp}
   &&(\because Y_{M_{\mathrm{col}}}^{\sharp} := Y_{M_{\mathrm{col}}}\ (1 \leq M_{\mathrm{col}} \leq M_{\mathrm{col}}))
\end{aligned}`,
      ),
      paragraph([
        "となる。主張 (A) の左辺から一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(-)},\ \hat{Z}_\mu\right]
&= \left[H_1^{(-)},\ \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)Z_j\right]
   &&(\because \blkref{def_integer_momentum_hatZ}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\left[H_1^{(-)},\ Z_j\right]
   &&(\because \text{交換子の第 2 引数についての } \mathbb{C} \text{ 線型性}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\cdot 2\,Y_{j-1}^{\sharp}
   &&(\because \text{Step 1 の第 3 式}) \\
&= 2\sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\,Y_{j-1}^{\sharp}
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= 2\sum_{l=0}^{M_{\mathrm{col}}-1} \exp(-i(l+1)\theta_\mu)\,Y_l^{\sharp}
   &&(\because \text{有限和の添字の付け替え } l=j-1) \\
&= 2\sum_{l=0}^{M_{\mathrm{col}}-1} \exp(-i\theta_\mu)\exp(-il\theta_\mu)\,Y_l^{\sharp}
   &&(\because \text{準備で示した }\exp(-i(l+1)\theta_\mu)\text{ の鎖}) \\
&= 2\,\exp(-i\theta_\mu)\sum_{l=0}^{M_{\mathrm{col}}-1} \exp(-il\theta_\mu)\,Y_l^{\sharp}
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= 2\,\exp(-i\theta_\mu)\sum_{l=1}^{M_{\mathrm{col}}} \exp(-il\theta_\mu)\,Y_l^{\sharp}
   &&(\because \text{直前の displayMath による } l=0 \text{ の項と } l=M_{\mathrm{col}} \text{ の項の入れ替え}) \\
&= 2\,\exp(-i\theta_\mu)\sum_{l=1}^{M_{\mathrm{col}}} \exp(-il\theta_\mu)\,Y_l
   &&(\because 1 \leq l \leq M_{\mathrm{col}} \text{ では } Y_l^{\sharp} = Y_l) \\
&= 2\,\exp(-i\theta_\mu)\,\hat{Y}_\mu
   &&(\because \blkref{def_integer_momentum_hatY})
\end{aligned}`,
      ),
      paragraph([
        "Step 4（(B)）。主計算に先立ち、添字を ",
        math(String.raw`l := j+1`),
        " と置き換える（",
        math(String.raw`j = 1,\dots,M_{\mathrm{col}}`),
        " が ",
        math(String.raw`l = 2,\dots,M_{\mathrm{col}}+1`),
        " に 1 対 1 で対応する）。境界の二項は一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-i(M_{\mathrm{col}}+1)\theta_\mu)\,Z_{M_{\mathrm{col}}+1}^{\sharp}
&= \exp(-i\theta_\mu)\,\exp(-iM_{\mathrm{col}}\theta_\mu)\,Z_{M_{\mathrm{col}}+1}^{\sharp}
   &&(\because \text{準備で示した }\exp(-i(l+1)\theta_\mu)\text{ の鎖},\ l\to M_{\mathrm{col}}) \\
&= \exp(-iM_{\mathrm{col}}\theta_\mu)\,\exp(-i\theta_\mu)\,Z_{M_{\mathrm{col}}+1}^{\sharp}
   &&(\because \blkref{complex_numbers_form_a_field}) \\
&= \exp(-iM_{\mathrm{col}}\theta_\mu)\,\exp(-i\theta_\mu)\,Z_1
   &&(\because Z_{M_{\mathrm{col}}+1}^{\sharp} := Z_1) \\
&= 1\cdot\exp(-i\theta_\mu)\,Z_1
   &&(\because \blkref{integer_momentum_phase_periodicity}) \\
&= \exp(-i\theta_\mu)\,Z_1
   &&(\because 1\ \text{は}\ \mathbb{C}\ \text{の積の単位元}) \\
&= \exp(-i\cdot 1\cdot\theta_\mu)\,Z_1^{\sharp}
   &&(\because Z_1^{\sharp} := Z_1\text{。}\blkref{inclusion_zz_to_rr_of_one}\text{ と、}1\text{ が }\mathbb{R}\text{ の積の単位元であることから }(1_{\mathbb{Z}})_{\mathbb{R}}\,\theta_\mu = \theta_\mu)
\end{aligned}`,
      ),
      paragraph([
        "となる。主張 (B) の左辺から一続きに",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[H_1^{(-)},\ \hat{Y}_\mu\right]
&= \left[H_1^{(-)},\ \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)Y_j\right]
   &&(\because \blkref{def_integer_momentum_hatY}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\left[H_1^{(-)},\ Y_j\right]
   &&(\because \text{交換子の第 2 引数についての } \mathbb{C} \text{ 線型性}) \\
&= \sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\left(-2\,Z_{j+1}^{\sharp}\right)
   &&(\because \text{Step 1 の第 4 式}) \\
&= -2\sum_{j=1}^{M_{\mathrm{col}}} \exp(-ij\theta_\mu)\,Z_{j+1}^{\sharp}
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= -2\sum_{l=2}^{M_{\mathrm{col}}+1} \exp(-i(l-1)\theta_\mu)\,Z_{l}^{\sharp}
   &&(\because \text{有限和の添字の付け替え } l = j+1) \\
&= -2\sum_{l=2}^{M_{\mathrm{col}}+1} \exp(i\theta_\mu)\exp(-il\theta_\mu)\,Z_{l}^{\sharp}
   &&(\because \text{準備で示した }\exp(-i(l-1)\theta_\mu)\text{ の鎖}) \\
&= -2\,\exp(i\theta_\mu)\sum_{l=2}^{M_{\mathrm{col}}+1} \exp(-il\theta_\mu)\,Z_l^{\sharp}
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= -2\,\exp(i\theta_\mu)\sum_{l=1}^{M_{\mathrm{col}}} \exp(-il\theta_\mu)\,Z_l^{\sharp}
   &&(\because \text{直前の displayMath による } l=M_{\mathrm{col}}+1 \text{ の項と } l=1 \text{ の項の入れ替え}) \\
&= -2\,\exp(i\theta_\mu)\sum_{l=1}^{M_{\mathrm{col}}} \exp(-il\theta_\mu)\,Z_l
   &&(\because 1 \leq l \leq M_{\mathrm{col}} \text{ では } Z_l^{\sharp} = Z_l) \\
&= -2\,\exp(i\theta_\mu)\,\hat{Z}_\mu
   &&(\because \blkref{def_integer_momentum_hatZ})
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [
        MOVED_FROM_INTEGER_NOTE + " (+) の側の commutator_of_H_and_check_Z_Y と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。境界項が +Y_{M_col}Z_1 なので、サイトごとの交換関係の延長を周期的な Y_0^♯ := Y_{M_col}、Z_{M_col+1}^♯ := Z_1 にし、境界の二項の入れ替えで integer_momentum_phase_periodicity（exp(−iM_colθ_μ) = 1）を引く。ほかの行は (+) の側と同じである。",
      ] },
  },
  {
    id: "minus_sector_claim_V1_minus_half_invertible",
    kind: "claim",
    title: { tex: String.raw`\left(V_1^{(-)}\right)^{1/2} \text{ の可逆性}` },
    labels: ["V1_minus_half_invertible"],
    lean: ["Ising2D.isUnit_V1minusHalf"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取った ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いる。",
        ref("def_V1_minus_square_root"),
        " で定めた ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}\in R`),
        " は可逆である。すなわち ",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}\in R^\times`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`X:=\bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\bigr)H_1^{(-)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " による ",
        math(String.raw`K_1\in\mathbb{R}_{>0}`),
        " の像、",
        math(String.raw`\tfrac{i}{2}(K_1)_{\mathbb{C}}\in\mathbb{C}`),
        " によるスカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "。",
        ref("def_V1_minus_square_root"),
        " が ",
        math(String.raw`\mathbb{R}_{>0}\subset\mathbb{C}`),
        " と書いて掛けている ",
        math(String.raw`K_1`),
        " はこの像である）、",
        math(String.raw`h:=\exp(-X)\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        math(String.raw`-X`),
        " は ",
        ref("def_matrix_negation"),
        "、",
        math(String.raw`\exp`),
        " は ",
        ref("def_exp"),
        "）と置く。",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(V_1^{(-)}\right)^{1/2}h
&=\left(V_1^{(-)}\right)^{1/2}\exp(-X)
&&(\because\ h\ \text{の置き方})\\
&=\exp\!\left(\tfrac{i}{2}K_1H_1^{(-)}\right)\exp(-X)
&&\bigl(\because\ \blkref{def_V1_minus_square_root}\bigr)\\
&=\exp(X)\exp(-X)
&&\bigl(\because\ X\ \text{の置き方}\ (K_1\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の}\ (K_1)_{\mathbb{C}})\bigr)\\
&=\exp(-(-X))\exp(-X)
&&\bigl(\because\ \blkref{matrix_double_negation}\ (m\to 2^{M_{\mathrm{col}}},\ n\to 2^{M_{\mathrm{col}}},\ A\to X)\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to -X)\bigr),\\[2mm]
h\left(V_1^{(-)}\right)^{1/2}
&=\exp(-X)\left(V_1^{(-)}\right)^{1/2}
&&(\because\ h\ \text{の置き方})\\
&=\exp(-X)\exp\!\left(\tfrac{i}{2}K_1H_1^{(-)}\right)
&&\bigl(\because\ \blkref{def_V1_minus_square_root}\bigr)\\
&=\exp(-X)\exp(X)
&&\bigl(\because\ X\ \text{の置き方}\ (K_1\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の}\ (K_1)_{\mathbb{C}})\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to X)\bigr)
\end{aligned}`),
      displayMath(String.raw`\left(V_1^{(-)}\right)^{1/2}\in R^\times
\qquad\bigl(\because\ \text{上の二つの積},\ \blkref{def_invertible_elements_of_R}\ (M\to M_{\mathrm{col}},\ g\to \left(V_1^{(-)}\right)^{1/2},\ h\to \exp(-X))\bigr)`),
    ],
    conversion: { status: "added", notes: [
        ADDED_FOR_MINUS_SECTOR + " (+) の側の V1_plus_half_invertible と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。",
      ] },
  },
  {
    id: "minus_sector_definition_T_V_minus",
    kind: "definition",
    title: { tex: String.raw`T_{(V^{(-)})} := T_{\left(V_1^{(-)}\right)^{1/2}} \circ T_{V_2} \circ T_{\left(V_1^{(-)}\right)^{1/2}}` },
    labels: ["def_T_V_minus"],
    lean: ["Ising2D.TVMinus"],
    statement: [
      paragraph([
        ref("def_V_minus"),
        " で ",
        math(String.raw`V^{(-)}`),
        " を作る三つの因子は、",
        ref("V1_minus_half_invertible"),
        " と ",
        ref("V2_invertible"),
        " により可逆である。そこで ",
        ref("def_T_g"),
        " の ",
        math(String.raw`T_g(X) = gXg^{-1}`),
        " を用いて",
      ]),
      displayMath(
        String.raw`T_{(V^{(-)})}(X) := T_{\left(V_1^{(-)}\right)^{1/2}}\!\left(
T_{V_2}\!\left(T_{\left(V_1^{(-)}\right)^{1/2}}(X)\right)\right)
\qquad \left(X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})\right)`,
      ),
    ],
    conversion: { status: "added", notes: [
        MOVED_FROM_INTEGER_NOTE + " (+) の側の def_T_V_plus と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。",
      ] },
  },
  {
    id: "minus_sector_claim_V_minus_factors_invertible",
    kind: "claim",
    title: { tex: String.raw`V^{(-)} \text{ の可逆性}` },
    labels: ["V_minus_factors_invertible"],
    lean: ["Ising2D.isUnit_VMinus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取った ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いる。",
        ref("def_V_minus"),
        " で定めた ",
        math(String.raw`V^{(-)}\in R`),
        " は可逆である。すなわち ",
        math(String.raw`V^{(-)}\in R^\times`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`B:=\left(V_1^{(-)}\right)^{1/2}\in R`),
        "（",
        ref("def_V1_minus_square_root"),
        "）と置く。",
      ]),
      displayMath(String.raw`BV_2\in R^\times
\qquad\bigl(\because\ \blkref{V1_minus_half_invertible},\ \blkref{V2_invertible},\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\ (g_1\to B,\ g_2\to V_2)\bigr)`),
      displayMath(String.raw`\begin{aligned}
V^{(-)}
&=(BV_2)B
&&\bigl(\because\ \blkref{def_V_minus}\bigr)\\
&\in R^\times
&&\bigl(\because\ \text{前の式の}\ BV_2\in R^\times,\ \blkref{V1_minus_half_invertible},\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\ (g_1\to BV_2,\ g_2\to B)\bigr)
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [
        ADDED_FOR_MINUS_SECTOR + " (+) の側の V_plus_factors_invertible と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。",
      ] },
  },
  {
    id: "minus_sector_claim_T_V_minus_is_conjugation",
    kind: "claim",
    title: { tex: String.raw`T_{(V^{(-)})} = T_{V^{(-)}}` },
    labels: ["T_V_minus_is_conjugation"],
    lean: ["Ising2D.TVMinus_eq_TConj"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        " とし、",
        math(String.raw`R:=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と書く（",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取ったもの）。",
        ref("def_T_V_minus"),
        " で合成として定めた写像 ",
        math(String.raw`T_{(V^{(-)})}:R\to R`),
        " は、",
        ref("def_V_minus"),
        " の ",
        math(String.raw`V^{(-)}`),
        "（",
        ref("V_minus_factors_invertible"),
        " により ",
        math(String.raw`V^{(-)}\in R^\times`),
        "）による ",
        ref("def_T_g"),
        " の共役 ",
        math(String.raw`T_{V^{(-)}}:R\to R`),
        " に、写像として一致する。",
      ]),
      displayMath(String.raw`T_{(V^{(-)})} = T_{V^{(-)}}`),
    ],
    proof: [
      paragraph([
        math(String.raw`S:=\left(V_1^{(-)}\right)^{1/2}\in R`),
        "（",
        ref("def_V1_minus_square_root"),
        "）と書く。四つの行列の可逆性を先に並べる。",
      ]),
      displayMath(String.raw`\begin{aligned}
&S\in R^\times
&&\bigl(\because\ \blkref{V1_minus_half_invertible}\bigr)\\
&V_2\in R^\times
&&\bigl(\because\ \blkref{V2_invertible}\bigr)\\
&SV_2\in R^\times
&&\bigl(\because\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\ (g_1\to S,\ g_2\to V_2)\bigr)\\
&V^{(-)}\in R^\times
&&\bigl(\because\ \blkref{V_minus_factors_invertible}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`g\in R^\times`),
        " について、",
        ref("def_matrix_conjugation"),
        " の ",
        math(String.raw`n`),
        " を ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        "、その変数 ",
        math(String.raw`B`),
        " を ",
        math(String.raw`g`),
        " に取った写像を ",
        math(String.raw`T'_g:R\to R`),
        "、",
        math(String.raw`T'_g(X):=(gX)g^{-1}`),
        " と書く（",
        ref("def_matrix_conjugation"),
        " の ",
        math(String.raw`T_B`),
        " と ",
        ref("def_T_g"),
        " の ",
        math(String.raw`T_g`),
        " を記号で区別するため）。",
        math(String.raw`g^{-1}`),
        " は ",
        ref("def_invertible_elements_of_R"),
        " の逆元で ",
        math(String.raw`gg^{-1}=I`),
        " かつ ",
        math(String.raw`g^{-1}g=I`),
        " を満たすので、",
        math(String.raw`g`),
        " は ",
        ref("def_invertible_matrix"),
        " の意味で正則であり、",
        math(String.raw`g^{-1}`),
        " はそこでの逆行列でもある。",
        ref("def_T_g"),
        " の ",
        math(String.raw`g\cdot h\cdot g^{-1}`),
        " は ",
        math(String.raw`(gh)g^{-1}`),
        " と読む。任意の ",
        math(String.raw`X\in R`),
        " について、",
      ]),
      displayMath(String.raw`\begin{aligned}
T_g(X)
&=(gX)g^{-1}
&&\bigl(\because\ \blkref{def_T_g}\bigr)\\
&=T'_g(X)
&&\bigl(\because\ T'_g\text{ の定め方}\bigr)
\end{aligned}`),
      paragraph([
        "である（以下、これを ",
        math(String.raw`T_g=T'_g`),
        " と書いて、",
        math(String.raw`X`),
        " 以外の値へも当てる）。",
        math(String.raw`X\in R`),
        " を任意に取る。",
      ]),
      displayMath(String.raw`\begin{aligned}
T_{(V^{(-)})}(X)
&=T_{S}\Bigl(T_{V_2}\bigl(T_{S}(X)\bigr)\Bigr)
&&\bigl(\because\ \blkref{def_T_V_minus}\bigr)\\
&=T'_{S}\Bigl(T'_{V_2}\bigl(T'_{S}(X)\bigr)\Bigr)
&&\bigl(\because\ \text{準備の }T_g=T'_g\text{ を }g\to S,\ V_2,\ S\text{ の 3 か所へ同時適用}\bigr)\\
&=\bigl(T'_{S}\circ T'_{V_2}\bigr)\bigl(T'_{S}(X)\bigr)
&&\bigl(\because\ \text{写像の合成の定義}\bigr)\\
&=T'_{SV_2}\bigl(T'_{S}(X)\bigr)
&&\bigl(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の合成則}\ (n\to 2^{M_{\mathrm{col}}},\ G\to S,\ H\to V_2)\bigr)\\
&=\bigl(T'_{SV_2}\circ T'_{S}\bigr)(X)
&&\bigl(\because\ \text{写像の合成の定義}\bigr)\\
&=T'_{(SV_2)S}(X)
&&\bigl(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の合成則}\ (n\to 2^{M_{\mathrm{col}}},\ G\to SV_2,\ H\to S)\bigr)\\
&=T'_{V^{(-)}}(X)
&&\bigl(\because\ \blkref{def_V_minus}\text{ の }V^{(-)}:=(SV_2)S\bigr)\\
&=T_{V^{(-)}}(X)
&&\bigl(\because\ \text{準備の }T_g=T'_g\text{ を }g\to V^{(-)}\text{ に}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`X\in R`),
        " は任意だったので、二つの写像 ",
        math(String.raw`T_{(V^{(-)})},\,T_{V^{(-)}}:R\to R`),
        " は全ての値が一致し、写像として等しい。",
      ]),
    ],
    conversion: { status: "added", notes: [
        ADDED_FOR_MINUS_SECTOR + " (+) の側の T_V_plus_is_conjugation と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。",
      ] },
  },
  {
    id: "minus_sector_claim_nesting_of_commutator_of_H_minus_and_hat_Z",
    kind: "claim",
    title: { tex: String.raw`\hat{Z}, \hat{Y} \text{ についての } n \text{ 重交換子}` },
    labels: ["nesting_of_commutator_of_H_minus_and_hat_Z"],
    lean: ["Ising2D.nesting_H1_hatZ_even_integer", "Ising2D.nesting_H1_hatZ_odd_integer", "Ising2D.nesting_H1_hatY_even_integer", "Ising2D.nesting_H1_hatY_odd_integer", "Ising2D.nesting_H2_hatZMinus_even_integer", "Ising2D.nesting_H2_hatZMinus_odd_integer", "Ising2D.nesting_H2_hatY_even_integer", "Ising2D.nesting_H2_hatY_odd_integer"],
    statement: [
      paragraph([
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`), "（", ref("def_hat_index_set"), "）",
        " とし、",
        math(String.raw`\theta := \theta_\mu \in \mathbb{R}`),
        "（",
        ref("def_theta_integer_momentum"),
        "）と略記し、",
        math(String.raw`(\theta)_{\mathbb{C}} \in \mathbb{C}`),
        " をその ",
        ref("inclusion_rr_to_cc"),
        " による像とする。",
        math(String.raw`R := \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " とし、",
        math(String.raw`H_1^{(-)}, H_2, \hat{Z}_\mu, \hat{Y}_\mu \in R`),
        " は ",
        ref("def_H1_minus"),
        "・",
        ref("def_H2"),
        "・",
        ref("def_integer_momentum_hatZ"),
        "・",
        ref("def_integer_momentum_hatY"),
        " のもの、",
        math(String.raw`K_1, K_2^* \in \mathbb{R}`),
        " は ",
        ref("def_transfer_matrix_symbols"),
        " のスカラー、",
        math(String.raw`(K_1)_{\mathbb{C}}, (K_2^*)_{\mathbb{C}} \in \mathbb{C}`),
        " はそれらの ",
        ref("inclusion_rr_to_cc"),
        " による像である。",
        math(String.raw`(K_1)_{\mathbb{C}} H_1^{(-)}`),
        " などはスカラー倍（",
        ref("def_matrix_scalar_multiple"),
        "）である。交換子 ",
        math(String.raw`[X, W] := XW - WX`),
        " と、その反復 ",
        math(String.raw`\mathrm{ad}^{n}_X`),
        "（",
        math(String.raw`\mathrm{ad}^{0}_X(W) = W`),
        "、",
        math(String.raw`\mathrm{ad}^{m+1}_X(W) = [X, \mathrm{ad}^{m}_X(W)]`),
        "）は ",
        ref("def_ad_X_matrix"),
        " のもので、",
        math(String.raw`X, W \in R`),
        " について",
      ]),
      displayMath(
        String.raw`\underbrace{[X,\dots,[X, W]\dots]}_{n} := \mathrm{ad}^{n}_X(W)`,
      ),
      paragraph([
        "と書く。右辺の係数は ",
        math(String.raw`\mathbb{C}`),
        " の元であり、係数に現れる ",
        math(String.raw`2`),
        " は ",
        math(String.raw`2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）を表す。",
        math(String.raw`n`),
        " が偶数なら ",
        math(String.raw`n/2 \in \mathbb{Z}_{\geq 0}`),
        "、奇数なら ",
        math(String.raw`(n-1)/2, (n+1)/2 \in \mathbb{Z}_{\geq 0}`),
        " であり、",
        math(String.raw`-1 \in \mathbb{C}`),
        " の冪と ",
        math(String.raw`\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}`),
        " などの冪は ",
        ref("def_power_of_complex_number"),
        " の約束 ",
        math(String.raw`x^{0} := 1`),
        "、",
        math(String.raw`x^{m+1} := x^{m}x`),
        " による。係数と行列の積はスカラー倍である。このとき次が成り立つ。",
      ]),
      paragraph(["(h1.z)"]),
      displayMath(
        String.raw`\underbrace{\left[(K_1)_{\mathbb{C}} H_1^{(-)}, \dots, \left[(K_1)_{\mathbb{C}} H_1^{(-)}, \hat{Z}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^n \exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu & (n \text{ 奇数}) \\
\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^n\bigr)\hat{Z}_\mu & (n \text{ 偶数})
\end{cases}`,
      ),
      paragraph(["(h1.y)"]),
      displayMath(
        String.raw`\underbrace{\left[(K_1)_{\mathbb{C}} H_1^{(-)}, \dots, \left[(K_1)_{\mathbb{C}} H_1^{(-)}, \hat{Y}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^n \exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu & (n \text{ 奇数}) \\
\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^n\bigr)\hat{Y}_\mu & (n \text{ 偶数})
\end{cases}`,
      ),
      paragraph(["(h2.z)"]),
      displayMath(
        String.raw`\underbrace{\left[(K_2^*)_{\mathbb{C}} H_2, \dots, \left[(K_2^*)_{\mathbb{C}} H_2, \hat{Z}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\hat{Y}_\mu & (n \text{ 奇数}) \\
\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\hat{Z}_\mu & (n \text{ 偶数})
\end{cases}`,
      ),
      paragraph(["(h2.y)"]),
      displayMath(
        String.raw`\underbrace{\left[(K_2^*)_{\mathbb{C}} H_2, \dots, \left[(K_2^*)_{\mathbb{C}} H_2, \hat{Y}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\hat{Z}_\mu & (n \text{ 奇数}) \\
\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\hat{Y}_\mu & (n \text{ 偶数})
\end{cases}`,
      ),
    ],
    proof: [
      paragraph([
        "準備（前提の読み方）。",
        ref("commutator_of_H_minus_and_hat_Z_Y"),
        " の (A)〜(D) の右辺の ",
        math(String.raw`\exp(\mp i\theta_\mu)`),
        " は ",
        ref("def_integer_momentum_hatZ"),
        " の位相と同じく ",
        math(String.raw`\exp\bigl(\mp i(\theta)_{\mathbb{C}}\bigr) \in \mathbb{C}`),
        " を表し、右辺は係数を一つの複素数にまとめたスカラー倍 ",
        math(String.raw`\bigl(2\exp(-i(\theta)_{\mathbb{C}})\bigr)\hat{Y}_\mu`),
        "・",
        math(String.raw`\bigl(-2\exp(i(\theta)_{\mathbb{C}})\bigr)\hat{Z}_\mu`),
        "・",
        math(String.raw`(-2)\hat{Y}_\mu`),
        "・",
        math(String.raw`(2)\hat{Z}_\mu`),
        " である。この右辺の ",
        math(String.raw`-2`),
        " は ",
        math(String.raw`2 = 2_{\mathbb{C}}`),
        " の符号反転 ",
        math(String.raw`-(2_{\mathbb{C}})`),
        "（",
        ref("multiply_by_minus_one"),
        "）を表す。主張と証明の ",
        math(String.raw`-1 \in \mathbb{C}`),
        " は ",
        math(String.raw`-1_{\mathbb{C}} := (-1)_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        " による ",
        math(String.raw`-1 \in \mathbb{R}`),
        " の像。",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`-1_{\mathbb{C}}`),
        "）を表す。括弧の無い 3 つ以上の複素数の積は、左から順に掛けたもの（",
        math(String.raw`xyz := (xy)z`),
        "）を表す。",
      ]),
      paragraph([
        "準備（位相の積）。",
        math(String.raw`-i(\theta)_{\mathbb{C}}`),
        " は ",
        ref("def_integer_momentum_hatZ"),
        " と同じく ",
        math(String.raw`(-i)(\theta)_{\mathbb{C}}`),
        "（",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "）と読む。",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)
&= \exp\bigl(-i(\theta)_{\mathbb{C}} + i(\theta)_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{scalar_exp_product}\text{ を }K = \mathbb{C}\text{ で}\bigr)\\
&= \exp\bigl(-(i(\theta)_{\mathbb{C}}) + i(\theta)_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to (\theta)_{\mathbb{C}})\bigr)\\
&= \exp(0_{\mathbb{C}})
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to i(\theta)_{\mathbb{C}})\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \blkref{scalar_exp_zero}\text{ を }K = \mathbb{C}\text{ で}\bigr)
\end{aligned}`),
      paragraph(["(h1.z) の証明。", math(String.raw`C_n := \underbrace{\left[(K_1)_{\mathbb{C}} H_1^{(-)},\dots,\left[(K_1)_{\mathbb{C}} H_1^{(-)}, \hat{Z}_\mu\right]\dots\right]}_{n}\in R`), "（", math(String.raw`n\in\mathbb{Z}_{\geq 0}`), "）とおき、", math(String.raw`n`), " についての帰納法で示す。基底段階（", math(String.raw`n = 0`), "）。"]),
      displayMath(String.raw`\begin{aligned}
C_0
&= \hat{Z}_\mu
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{。}\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,\hat{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(1_{\mathbb{C}}1_{\mathbb{C}}\bigr)\hat{Z}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ は }\mathbb{C}\text{ の積の単位元}\bigr)\\
&= \bigl((-1)^{0}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{0}\bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{0} := 1\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["帰納段階（", math(String.raw`n`), " が偶数）。", math(String.raw`C_n = \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Z}_\mu`), " を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
C_{n+1}
&= \left[(K_1)_{\mathbb{C}} H_1^{(-)},\ C_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{の再帰。}\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_1)_{\mathbb{C}} H_1^{(-)},\ \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Z}_\mu\right]
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_1^{(-)},\ \hat{Z}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ を }\alpha = (K_1)_{\mathbb{C}},\ \beta = (-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\text{ で}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(2\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_minus_and_hat_Z_Y}\text{ の }(A)\text{（準備の読み方で）}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl(\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)2\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(2\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl((-1)^{n/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{。}\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{((n+1)-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \tfrac{n}{2} = \tfrac{(n+1)-1}{2}\bigr)
\end{aligned}`),
      paragraph(["帰納段階（", math(String.raw`n`), " が奇数）。", math(String.raw`C_n = \bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu`), " を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
C_{n+1}
&= \left[(K_1)_{\mathbb{C}} H_1^{(-)},\ C_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{の再帰。}\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_1)_{\mathbb{C}} H_1^{(-)},\ \bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu\right]
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\left[H_1^{(-)},\ \hat{Y}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ を }\alpha = (K_1)_{\mathbb{C}},\ \beta = (-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\text{ で}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\bigl(-2\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_minus_and_hat_Z_Y}\text{ の }(B)\text{（準備の読み方で）}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigl(-2\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\bigl((-1)2\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 2)\text{。準備の読み方で}\bigr)\\
&= \bigl(\bigl(\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl((-1)2\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(\bigl((-1)2\bigr)\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl((-1)\bigl(2\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(\bigl((-1)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl((-1)\bigl((-1)^{(n-1)/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl(\bigl(\bigl((-1)(-1)^{(n-1)/2}\bigr)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(\bigl((-1)^{(n-1)/2}(-1)\bigr)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl((-1)^{(n-1)/2+1}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\bigl(\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{ を }-1\text{ と }2(K_1)_{\mathbb{C}}\text{ の二か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl(\bigl((-1)^{(n-1)/2+1}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)1_{\mathbb{C}}\bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{準備の }\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr) = 1_{\mathbb{C}}\bigr)\\
&= \bigl((-1)^{(n-1)/2+1}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Z}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ は }\mathbb{C}\text{ の積の単位元}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Z}_\mu
&&\bigl(\because\ \tfrac{n-1}{2}+1 = \tfrac{n+1}{2}\bigr)
\end{aligned}`),
      paragraph(["最後の行は、", math(String.raw`n+1`), " の偶奇に応じた主張の右辺である。以上で (h1.z) が成り立つ。"]),
      paragraph(["(h1.y) の証明。", math(String.raw`D_n := \underbrace{\left[(K_1)_{\mathbb{C}} H_1^{(-)},\dots,\left[(K_1)_{\mathbb{C}} H_1^{(-)}, \hat{Y}_\mu\right]\dots\right]}_{n}\in R`), "（", math(String.raw`n\in\mathbb{Z}_{\geq 0}`), "）とおき、", math(String.raw`n`), " についての帰納法で示す。基底段階（", math(String.raw`n = 0`), "）。"]),
      displayMath(String.raw`\begin{aligned}
D_0
&= \hat{Y}_\mu
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{。}\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,\hat{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(1_{\mathbb{C}}1_{\mathbb{C}}\bigr)\hat{Y}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ は }\mathbb{C}\text{ の積の単位元}\bigr)\\
&= \bigl((-1)^{0}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{0}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{0} := 1\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["帰納段階（", math(String.raw`n`), " が偶数）。", math(String.raw`D_n = \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Y}_\mu`), " を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
D_{n+1}
&= \left[(K_1)_{\mathbb{C}} H_1^{(-)},\ D_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{の再帰。}\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_1)_{\mathbb{C}} H_1^{(-)},\ \bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Y}_\mu\right]
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_1^{(-)},\ \hat{Y}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ を }\alpha = (K_1)_{\mathbb{C}},\ \beta = (-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\text{ で}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(-2\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_minus_and_hat_Z_Y}\text{ の }(B)\text{（準備の読み方で）}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(-2\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl((-1)2\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 2)\text{。準備の読み方で}\bigr)\\
&= \bigl(\bigl(\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl((-1)2\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(\bigl((-1)2\bigr)\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl((-1)\bigl(2\bigl((K_1)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl((-1)\bigl(\bigl((-1)^{n/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl((-1)\bigl((-1)^{n/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl(\bigl(\bigl((-1)(-1)^{n/2}\bigr)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(\bigl((-1)^{n/2}(-1)\bigr)\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl((-1)^{n/2+1}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{ を }-1\text{ と }2(K_1)_{\mathbb{C}}\text{ の二か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{((n+1)+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \tfrac{n}{2}+1 = \tfrac{(n+1)+1}{2}\bigr)
\end{aligned}`),
      paragraph(["帰納段階（", math(String.raw`n`), " が奇数）。", math(String.raw`D_n = \bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu`), " を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
D_{n+1}
&= \left[(K_1)_{\mathbb{C}} H_1^{(-)},\ D_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{の再帰。}\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_1)_{\mathbb{C}} H_1^{(-)},\ \bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu\right]
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\left[H_1^{(-)},\ \hat{Z}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ を }\alpha = (K_1)_{\mathbb{C}},\ \beta = (-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\text{ で}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\bigl(2\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_minus_and_hat_Z_Y}\text{ の }(A)\text{（準備の読み方で）}\bigr)\\
&= \bigl((K_1)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigl(2\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl(\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)2\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(2\bigl((K_1)_{\mathbb{C}}\bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl(\bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigl(\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_1)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigl(\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\bigl(\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{。}\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)1_{\mathbb{C}}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{準備の }\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr) = 1_{\mathbb{C}}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(2(K_1)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Y}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ は }\mathbb{C}\text{ の積の単位元}\bigr)
\end{aligned}`),
      paragraph(["最後の行は、", math(String.raw`n+1`), " の偶奇に応じた主張の右辺である。以上で (h1.y) が成り立つ。"]),
      paragraph(["(h2.z) の証明。", math(String.raw`E_n := \underbrace{\left[(K_2^*)_{\mathbb{C}} H_2,\dots,\left[(K_2^*)_{\mathbb{C}} H_2, \hat{Z}_\mu\right]\dots\right]}_{n}\in R`), "（", math(String.raw`n\in\mathbb{Z}_{\geq 0}`), "）とおき、", math(String.raw`n`), " についての帰納法で示す。基底段階（", math(String.raw`n = 0`), "）。"]),
      displayMath(String.raw`\begin{aligned}
E_0
&= \hat{Z}_\mu
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{。}\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,\hat{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(1_{\mathbb{C}}1_{\mathbb{C}}\bigr)\hat{Z}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ は }\mathbb{C}\text{ の積の単位元}\bigr)\\
&= \bigl((-1)^{0}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{0}\bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{0} := 1\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["帰納段階（", math(String.raw`n`), " が偶数）。", math(String.raw`E_n = \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Z}_\mu`), " を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
E_{n+1}
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ E_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{の再帰。}\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Z}_\mu\right]
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_2,\ \hat{Z}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ を }\alpha = (K_2^*)_{\mathbb{C}},\ \beta = (-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\text{ で}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(-2\bigr)\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_minus_and_hat_Z_Y}\text{ の }(C)\text{（準備の読み方で）}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(-2\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl((-1)2\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 2)\text{。準備の読み方で}\bigr)\\
&= \bigl(\bigl((-1)2\bigr)\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl((-1)\bigl(2\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl((-1)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl((-1)\bigl(\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl((-1)\bigl((-1)^{n/2}\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl(\bigl((-1)(-1)^{n/2}\bigr)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl((-1)^{n/2}(-1)\bigr)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl((-1)^{n/2+1}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{ を }-1\text{ と }2(K_2^*)_{\mathbb{C}}\text{ の二か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{((n+1)+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \tfrac{n}{2}+1 = \tfrac{(n+1)+1}{2}\bigr)
\end{aligned}`),
      paragraph(["帰納段階（", math(String.raw`n`), " が奇数）。", math(String.raw`E_n = \bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Y}_\mu`), " を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
E_{n+1}
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ E_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{の再帰。}\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ \bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Y}_\mu\right]
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_2,\ \hat{Y}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ を }\alpha = (K_2^*)_{\mathbb{C}},\ \beta = (-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\text{ で}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(2\bigr)\hat{Z}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_minus_and_hat_Z_Y}\text{ の }(D)\text{（準備の読み方で）}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(2\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{。}\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["最後の行は、", math(String.raw`n+1`), " の偶奇に応じた主張の右辺である。以上で (h2.z) が成り立つ。"]),
      paragraph(["(h2.y) の証明。", math(String.raw`F_n := \underbrace{\left[(K_2^*)_{\mathbb{C}} H_2,\dots,\left[(K_2^*)_{\mathbb{C}} H_2, \hat{Y}_\mu\right]\dots\right]}_{n}\in R`), "（", math(String.raw`n\in\mathbb{Z}_{\geq 0}`), "）とおき、", math(String.raw`n`), " についての帰納法で示す。基底段階（", math(String.raw`n = 0`), "）。"]),
      displayMath(String.raw`\begin{aligned}
F_0
&= \hat{Y}_\mu
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{。}\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,\hat{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(1_{\mathbb{C}}1_{\mathbb{C}}\bigr)\hat{Y}_\mu
&&\bigl(\because\ 1_{\mathbb{C}}\text{ は }\mathbb{C}\text{ の積の単位元}\bigr)\\
&= \bigl((-1)^{0}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{0}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{0} := 1\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["帰納段階（", math(String.raw`n`), " が偶数）。", math(String.raw`F_n = \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Y}_\mu`), " を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
F_{n+1}
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ F_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{の再帰。}\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Y}_\mu\right]
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_2,\ \hat{Y}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ を }\alpha = (K_2^*)_{\mathbb{C}},\ \beta = (-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\text{ で}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(2\bigr)\hat{Z}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_minus_and_hat_Z_Y}\text{ の }(D)\text{（準備の読み方で）}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(2\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl((-1)^{n/2}\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl((-1)^{n/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{。}\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{((n+1)-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Z}_\mu
&&\bigl(\because\ \tfrac{n}{2} = \tfrac{(n+1)-1}{2}\bigr)
\end{aligned}`),
      paragraph(["帰納段階（", math(String.raw`n`), " が奇数）。", math(String.raw`F_n = \bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Z}_\mu`), " を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
F_{n+1}
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ F_n\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\ \text{の再帰。}\blkref{def_ad_X_matrix}\bigr)\\
&= \left[(K_2^*)_{\mathbb{C}} H_2,\ \bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\hat{Z}_\mu\right]
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\left[H_2,\ \hat{Z}_\mu\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ を }\alpha = (K_2^*)_{\mathbb{C}},\ \beta = (-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\text{ で}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl(\bigl(-2\bigr)\hat{Y}_\mu\bigr)
&&\bigl(\because\ \blkref{commutator_of_H_minus_and_hat_Z_Y}\text{ の }(C)\text{（準備の読み方で）}\bigr)\\
&= \bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(-2\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \bigl(\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigl((-1)2\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 2)\text{。準備の読み方で}\bigr)\\
&= \bigl(\bigl((-1)2\bigr)\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl((-1)\bigl(2\bigl((K_2^*)_{\mathbb{C}}\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl((-1)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl((-1)\bigl(\bigl((-1)^{(n-1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigr)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl((-1)\bigl((-1)^{(n-1)/2}\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律}\bigr)\\
&= \bigl(\bigl((-1)(-1)^{(n-1)/2}\bigr)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の結合律を右辺から左辺へ}\bigr)\\
&= \bigl(\bigl((-1)^{(n-1)/2}(-1)\bigr)\bigl(\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律}\bigr)\\
&= \bigl((-1)^{(n-1)/2+1}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{ を }-1\text{ と }2(K_2^*)_{\mathbb{C}}\text{ の二か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl((-1)^{(n+1)/2}\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^{n+1}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \tfrac{n-1}{2}+1 = \tfrac{n+1}{2}\bigr)
\end{aligned}`),
      paragraph(["最後の行は、", math(String.raw`n+1`), " の偶奇に応じた主張の右辺である。以上で (h2.y) が成り立つ。"]),
    ],
    conversion: { status: "added", notes: [
        MOVED_FROM_INTEGER_NOTE + " (+) の側の nesting_of_commutator_of_H_and_check_Z と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。",
      ] },
  },
  {
    id: "minus_sector_claim_cosh_sinh_coefficient_conversion_for_hat",
    kind: "claim",
    title: { tex: String.raw`\hat{Z}, \hat{Y} \text{ についての } \cosh, \sinh \text{ の展開係数への変換}` },
    labels: ["cosh_sinh_coefficient_conversion_for_hat"],
    lean: ["Ising2D.conversion_H1_hatZ_even_integer", "Ising2D.conversion_H1_hatZ_odd_integer", "Ising2D.conversion_H1_hatY_even_integer", "Ising2D.conversion_H1_hatY_odd_integer", "Ising2D.conversion_H2_hatZMinus_even_integer", "Ising2D.conversion_H2_hatZMinus_odd_integer", "Ising2D.conversion_H2_hatY_even_integer", "Ising2D.conversion_H2_hatY_odd_integer"],
    statement: [
      paragraph([
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`), "（", ref("def_hat_index_set"), "）",
        " とし、",
        math(String.raw`\theta := \theta_\mu \in \mathbb{R}`),
        "（",
        ref("def_theta_integer_momentum"),
        "）と略記し、",
        math(String.raw`(\theta)_{\mathbb{C}} \in \mathbb{C}`),
        " をその ",
        ref("inclusion_rr_to_cc"),
        " による像とする。",
        math(String.raw`R := \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "、",
        math(String.raw`H_1^{(-)}, H_2, \hat{Z}_\mu, \hat{Y}_\mu \in R`),
        "、",
        math(String.raw`K_1, K_2^* \in \mathbb{R}`),
        " とその像 ",
        math(String.raw`(K_1)_{\mathbb{C}}, (K_2^*)_{\mathbb{C}} \in \mathbb{C}`),
        "、",
        math(String.raw`n`),
        " 重交換子の記法 ",
        math(String.raw`\underbrace{[X,\dots,[X, W]\dots]}_{n} := \mathrm{ad}^{n}_X(W)`),
        "（",
        ref("def_ad_X_matrix"),
        "）は ",
        ref("nesting_of_commutator_of_H_minus_and_hat_Z"),
        " のものとする。",
        math(String.raw`i \in \mathbb{C}`),
        " を ",
        ref("def_imaginary_unit"),
        " の虚数単位、",
        math(String.raw`-i := (-1_{\mathbb{C}})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）とし、",
        math(String.raw`2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}} = (2,0) \neq (0,0) = 0_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "。第 1 成分が ",
        math(String.raw`2\neq0`),
        "）なので ",
        math(String.raw`2_{\mathbb{C}}\in\mathbb{C}^{\times}`),
        "（",
        ref("def_nonzero_complex_numbers"),
        "）であり、",
        math(String.raw`\tfrac{i}{2} \in \mathbb{C}`),
        " は ",
        ref("def_complex_quotient"),
        " の商（",
        math(String.raw`z\to i,\ w\to2_{\mathbb{C}}`),
        "）",
        math(String.raw`\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1}`),
        " である。冪は ",
        ref("def_power_of_complex_number"),
        " の約束 ",
        math(String.raw`x^{0} := 1_{\mathbb{C}}`),
        "、",
        math(String.raw`x^{m+1} := x^{m}x`),
        " による。この主張の係数と、その証明の式（証明の (",
        math(String.raw`\dagger`),
        ") を含む）に現れる ",
        math(String.raw`2`),
        " は ",
        math(String.raw`2_{\mathbb{C}}`),
        " を表す。係数と行列の積はスカラー倍（",
        ref("def_matrix_scalar_multiple"),
        "）である。このとき次が成り立つ。",
      ]),
      paragraph(["(h1.z)"]),
      displayMath(
        String.raw`\underbrace{\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr),\dots,\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr),\hat{Z}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl(i\,(K_1)_{\mathbb{C}}^{\,n} \exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Y}_\mu & (n \text{ 奇数}) \\
(K_1)_{\mathbb{C}}^{\,n}\,\hat{Z}_\mu & (n \text{ 偶数})
\end{cases}`,
      ),
      paragraph(["(h1.y)"]),
      displayMath(
        String.raw`\underbrace{\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr),\dots,\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr),\hat{Y}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-i)\,(K_1)_{\mathbb{C}}^{\,n} \exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)\hat{Z}_\mu & (n \text{ 奇数}) \\
(K_1)_{\mathbb{C}}^{\,n}\,\hat{Y}_\mu & (n \text{ 偶数})
\end{cases}`,
      ),
      paragraph(["(h2.z)"]),
      displayMath(
        String.raw`\underbrace{\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\dots,\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\hat{Z}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl((-i)\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\hat{Y}_\mu & (n \text{ 奇数}) \\
\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\,\hat{Z}_\mu & (n \text{ 偶数})
\end{cases}`,
      ),
      paragraph(["(h2.y)"]),
      displayMath(
        String.raw`\underbrace{\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\dots,\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\hat{Y}_\mu\right]\dots\right]}_{n}
= \begin{cases}
\bigl(i\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\bigr)\hat{Z}_\mu & (n \text{ 奇数}) \\
\bigl(2(K_2^*)_{\mathbb{C}}\bigr)^n\,\hat{Y}_\mu & (n \text{ 偶数})
\end{cases}`,
      ),
    ],
    proof: [
      paragraph([
        "準備（生成子のスカラー倍）。",
        math(String.raw`\alpha \in \mathbb{C}`),
        "、",
        math(String.raw`X, W \in R`),
        " とし、",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        " についての帰納法で",
      ]),
      displayMath(String.raw`\mathrm{ad}^{m}_{\alpha X}(W) = \alpha^{m}\,\mathrm{ad}^{m}_{X}(W) \qquad (\star)`),
      paragraph(["を示す。基底段階（", math(String.raw`m = 0`), "）。"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{ad}^{0}_{\alpha X}(W)
&= W
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{。}\blkref{def_ad_X_matrix}\bigr)\\
&= 1_{\mathbb{C}}\,W
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \alpha^{0}\,W
&&\bigl(\because\ \text{冪の約束 }x^{0} := 1_{\mathbb{C}}\text{。}\blkref{def_power_of_complex_number}\bigr)\\
&= \alpha^{0}\,\mathrm{ad}^{0}_{X}(W)
&&\bigl(\because\ \mathrm{ad}^{0}_X(W) = W\text{。}\blkref{def_ad_X_matrix}\bigr)
\end{aligned}`),
      paragraph(["帰納段階。", math(String.raw`m`), " で (", math(String.raw`\star`), ") を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{ad}^{m+1}_{\alpha X}(W)
&= \left[\alpha X,\ \mathrm{ad}^{m}_{\alpha X}(W)\right]
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\text{ の再帰。}\blkref{def_ad_X_matrix}\bigr)\\
&= \left[\alpha X,\ \alpha^{m}\,\mathrm{ad}^{m}_{X}(W)\right]
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl(\alpha\,\alpha^{m}\bigr)\left[X,\ \mathrm{ad}^{m}_{X}(W)\right]
&&\bigl(\because\ \blkref{commutator_of_scalar_multiples}\text{ を }\beta = \alpha^{m},\ W \to \mathrm{ad}^{m}_{X}(W)\text{ で}\bigr)\\
&= \bigl(\alpha^{m}\,\alpha\bigr)\left[X,\ \mathrm{ad}^{m}_{X}(W)\right]
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \alpha^{m+1}\left[X,\ \mathrm{ad}^{m}_{X}(W)\right]
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{。}\blkref{def_power_of_complex_number}\bigr)\\
&= \alpha^{m+1}\,\mathrm{ad}^{m+1}_{X}(W)
&&\bigl(\because\ \mathrm{ad}^{m+1}_X(W) = [X,\mathrm{ad}^{m}_X(W)]\text{ の再帰。}\blkref{def_ad_X_matrix}\bigr)
\end{aligned}`),
      paragraph(["準備（", math(String.raw`i\,i`), " と ", math(String.raw`(-1_{\mathbb{C}})(-1_{\mathbb{C}})`), "）。"]),
      displayMath(String.raw`\begin{aligned}
i\,i
&= -1_{\mathbb{C}}
&&\bigl(\because\ \blkref{i_times_i_is_minus_one_in_cc}\text{。}(-1)_{\mathbb{C}} = (-1_{\mathbb{R}}, 0_{\mathbb{R}})\text{ は、}\blkref{inclusion_rr_to_cc}\text{ と }\blkref{real_negation_of_zero_is_zero}\text{ により }1_{\mathbb{C}}\text{ の加法の逆元である}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(-1_{\mathbb{C}})(-1_{\mathbb{C}})
&= (-1_{\mathbb{R}}, -0_{\mathbb{R}})(-1_{\mathbb{R}}, -0_{\mathbb{R}})
&&\bigl(\because\ 1_{\mathbb{C}} = (1_{\mathbb{R}}, 0_{\mathbb{R}})\ (\blkref{inclusion_rr_to_cc})\text{、成分ごとの和 }\blkref{definition_of_cc}\text{、加法の逆元 }\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb{R}}, 0_{\mathbb{R}})(-1_{\mathbb{R}}, 0_{\mathbb{R}})
&&\bigl(\because\ \blkref{real_negation_of_zero_is_zero}\text{ を二か所に}\bigr)\\
&= \bigl((-1_{\mathbb{R}})(-1_{\mathbb{R}}) - 0_{\mathbb{R}}0_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{definition_of_cc}\text{ の積}\bigr)\\
&= \bigl(1_{\mathbb{R}}1_{\mathbb{R}} - 0_{\mathbb{R}}0_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{real_negation_times_negation_is_product}\ (a\to 1_{\mathbb{R}},\ b\to 1_{\mathbb{R}})\bigr)\\
&= \bigl(1_{\mathbb{R}} - 0_{\mathbb{R}}0_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \mathbb{R}\text{ では }1\text{ は積の単位元}\bigr)\\
&= \bigl(1_{\mathbb{R}} - 0_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to 0_{\mathbb{R}})\bigr)\\
&= \bigl(1_{\mathbb{R}},\ (-1_{\mathbb{R}})0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a\to 1_{\mathbb{R}})\bigr)\\
&= \bigl(1_{\mathbb{R}},\ 0_{\mathbb{R}} + 0_{\mathbb{R}}(-1_{\mathbb{R}})\bigr)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ (x\to -1_{\mathbb{R}})\bigr)\\
&= \bigl(1_{\mathbb{R}},\ 0_{\mathbb{R}} + 0_{\mathbb{R}}\bigr)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x\to -1_{\mathbb{R}})\bigr)\\
&= (1_{\mathbb{R}}, 0_{\mathbb{R}})
&&\bigl(\because\ \mathbb{R}\text{ では }0\text{ は和の単位元}\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph([
        "準備（係数の冪その一）。",
        math(String.raw`k \in \mathbb{C}`),
        " とし、",
        math(String.raw`m \in \mathbb{Z}_{\geq 0}`),
        " についての帰納法で",
      ]),
      displayMath(String.raw`\left(\tfrac{i}{2}\right)^{m}(2k)^{m} = i^{m}k^{m} \qquad (\dagger)`),
      paragraph(["を示す。基底段階（", math(String.raw`m = 0`), "）。"]),
      displayMath(String.raw`\begin{aligned}
\left(\tfrac{i}{2}\right)^{0}(2k)^{0}
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \text{冪の約束 }x^{0} := 1_{\mathbb{C}}\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= i^{0}k^{0}
&&\bigl(\because\ \text{冪の約束 }x^{0} := 1_{\mathbb{C}}\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph(["帰納段階。", math(String.raw`m`), " で (", math(String.raw`\dagger`), ") を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
\left(\tfrac{i}{2}\right)^{m+1}(2k)^{m+1}
&= \Bigl(\left(\tfrac{i}{2}\right)^{m}\tfrac{i}{2}\Bigr)\bigl((2k)^{m}(2k)\bigr)
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\left(\tfrac{i}{2}\right)^{m}(2k)^{m}\Bigr)\Bigl(\tfrac{i}{2}(2k)\Bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)\Bigl(\tfrac{i}{2}(2k)\Bigr)
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)\Bigl(\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(2_{\mathbb{C}}k)\Bigr)
&&\bigl(\because\ \blkref{def_complex_quotient}\ (z\to i,\ w\to2_{\mathbb{C}})\text{。}2k\text{ の }2\text{ は主張の前置きのとおり }2_{\mathbb{C}}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)\Bigl(\bigl(i\,(2_{\mathbb{C}}^{-1}2_{\mathbb{C}})\bigr)k\Bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)\bigl((i\,1_{\mathbb{C}})k\bigr)
&&\bigl(\because\ 2_{\mathbb{C}}^{-1}\text{ は }2_{\mathbb{C}}\in\mathbb{C}^{\times}\text{ の逆元。}\blkref{multiplicative_group_of_cc}\bigr)\\
&= \bigl(i^{m}k^{m}\bigr)(ik)
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(i^{m}i\bigr)\bigl(k^{m}k\bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= i^{m+1}k^{m+1}
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)
\end{aligned}`),
      paragraph([
        "準備（係数の冪その二）。",
        math(String.raw`l \in \mathbb{Z}_{\geq 0}`),
        " についての帰納法で",
      ]),
      displayMath(String.raw`i^{2l}(-1_{\mathbb{C}})^{l} = 1_{\mathbb{C}} \qquad (\ddagger)`),
      paragraph(["を示す。基底段階（", math(String.raw`l = 0`), "）。"]),
      displayMath(String.raw`\begin{aligned}
i^{2\cdot 0}(-1_{\mathbb{C}})^{0}
&= i^{0}(-1_{\mathbb{C}})^{0}
&&\bigl(\because\ 2\cdot 0 = 0\ (\mathbb{Z})\bigr)\\
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \text{冪の約束 }x^{0} := 1_{\mathbb{C}}\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["帰納段階。", math(String.raw`l`), " で (", math(String.raw`\ddagger`), ") を仮定する。"]),
      displayMath(String.raw`\begin{aligned}
i^{2(l+1)}(-1_{\mathbb{C}})^{l+1}
&= i^{(2l+1)+1}(-1_{\mathbb{C}})^{l+1}
&&\bigl(\because\ 2(l+1) = (2l+1)+1\ (\mathbb{Z})\bigr)\\
&= \bigl(\bigl(i^{2l}\,i\bigr)i\bigr)\bigl((-1_{\mathbb{C}})^{l}(-1_{\mathbb{C}})\bigr)
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{ を三か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= \bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl((i\,i)(-1_{\mathbb{C}})\bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 1_{\mathbb{C}}\bigl((i\,i)(-1_{\mathbb{C}})\bigr)
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= 1_{\mathbb{C}}\bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)
&&\bigl(\because\ \text{準備の }i\,i = -1_{\mathbb{C}}\bigr)\\
&= 1_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \text{準備の }(-1_{\mathbb{C}})(-1_{\mathbb{C}}) = 1_{\mathbb{C}}\bigr)\\
&= 1_{\mathbb{C}}
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph([
        "以下、",
        math(String.raw`n`),
        " が奇数のときは ",
        math(String.raw`l := (n-1)/2 \in \mathbb{Z}_{\geq 0}`),
        "（このとき ",
        math(String.raw`n = 2l+1`),
        "、",
        math(String.raw`(n+1)/2 = l+1`),
        "）、偶数のときは ",
        math(String.raw`l := n/2 \in \mathbb{Z}_{\geq 0}`),
        "（このとき ",
        math(String.raw`n = 2l`),
        "）とし、",
        math(String.raw`k_1 := (K_1)_{\mathbb{C}}`),
        "、",
        math(String.raw`k_2 := (K_2^*)_{\mathbb{C}}`),
        "、",
        math(String.raw`e_{\mp} := \exp\bigl(\mp i(\theta)_{\mathbb{C}}\bigr) \in \mathbb{C}`),
        " と略記する。",
      ]),
      paragraph(["(h1.z)、", math(String.raw`n`), " が奇数のとき。"]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[\tfrac{i}{2}\bigl(k_1 H_1^{(-)}\bigr),\dots,\left[\tfrac{i}{2}\bigl(k_1 H_1^{(-)}\bigr),\hat{Z}_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{\frac{i}{2}(k_1 H_1^{(-)})}(\hat{Z}_\mu)
&&\bigl(\because\ n\text{ 重交換子の記法}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\mathrm{ad}^{n}_{k_1 H_1^{(-)}}(\hat{Z}_\mu)
&&\bigl(\because\ \text{準備の }(\star)\text{ を }\alpha = \tfrac{i}{2},\ X = k_1 H_1^{(-)},\ W = \hat{Z}_\mu,\ m = n\text{ で}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l}(2k_1)^{n}e_{-}\bigr)\hat{Y}_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_minus_and_hat_Z}\text{ (h1.z) の奇数の場合と }(n-1)/2 = l\bigr)\\
&= \Bigl(\left(\tfrac{i}{2}\right)^{n}\bigl((-1_{\mathbb{C}})^{l}(2k_1)^{n}e_{-}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(\Bigl(\left(\tfrac{i}{2}\right)^{n}(2k_1)^{n}\Bigr)\bigl((-1_{\mathbb{C}})^{l}e_{-}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(\bigl(i^{n}k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l}e_{-}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{準備の }(\dagger)\text{ を }k = k_1,\ m = n\text{ で}\bigr)\\
&= \Bigl(\bigl(i^{2l+1}k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l}e_{-}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ n = 2l+1\bigr)\\
&= \Bigl(\bigl(\bigl(i^{2l}\,i\bigr)k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l}e_{-}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{。}\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl(i\,k_1^{\,n}e_{-}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(1_{\mathbb{C}}\bigl(i\,k_1^{\,n}e_{-}\bigr)\bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{準備の }(\ddagger)\bigr)\\
&= \bigl(i\,k_1^{\,n}e_{-}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph([
        "(h1.z)・(h1.y)、",
        math(String.raw`n`),
        " が偶数のとき。",
        math(String.raw`W_\mu \in \{\hat{Z}_\mu, \hat{Y}_\mu\}`),
        " とする（",
        math(String.raw`W_\mu = \hat{Z}_\mu`),
        " が (h1.z)、",
        math(String.raw`W_\mu = \hat{Y}_\mu`),
        " が (h1.y) である）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[\tfrac{i}{2}\bigl(k_1 H_1^{(-)}\bigr),\dots,\left[\tfrac{i}{2}\bigl(k_1 H_1^{(-)}\bigr),W_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{\frac{i}{2}(k_1 H_1^{(-)})}(W_\mu)
&&\bigl(\because\ n\text{ 重交換子の記法}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\mathrm{ad}^{n}_{k_1 H_1^{(-)}}(W_\mu)
&&\bigl(\because\ \text{準備の }(\star)\text{ を }\alpha = \tfrac{i}{2},\ X = k_1 H_1^{(-)},\ W = W_\mu,\ m = n\text{ で}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l}(2k_1)^{n}\bigr)W_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_minus_and_hat_Z}\text{ (h1.z)・(h1.y) の偶数の場合と }n/2 = l\bigr)\\
&= \Bigl(\left(\tfrac{i}{2}\right)^{n}\bigl((-1_{\mathbb{C}})^{l}(2k_1)^{n}\bigr)\Bigr)W_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(\Bigl(\left(\tfrac{i}{2}\right)^{n}(2k_1)^{n}\Bigr)(-1_{\mathbb{C}})^{l}\Bigr)W_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(\bigl(i^{n}k_1^{\,n}\bigr)(-1_{\mathbb{C}})^{l}\Bigr)W_\mu
&&\bigl(\because\ \text{準備の }(\dagger)\text{ を }k = k_1,\ m = n\text{ で}\bigr)\\
&= \Bigl(\bigl(i^{2l}k_1^{\,n}\bigr)(-1_{\mathbb{C}})^{l}\Bigr)W_\mu
&&\bigl(\because\ n = 2l\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)k_1^{\,n}\Bigr)W_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(1_{\mathbb{C}}\,k_1^{\,n}\bigr)W_\mu
&&\bigl(\because\ \text{準備の }(\ddagger)\bigr)\\
&= k_1^{\,n}\,W_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["(h1.y)、", math(String.raw`n`), " が奇数のとき。"]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[\tfrac{i}{2}\bigl(k_1 H_1^{(-)}\bigr),\dots,\left[\tfrac{i}{2}\bigl(k_1 H_1^{(-)}\bigr),\hat{Y}_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{\frac{i}{2}(k_1 H_1^{(-)})}(\hat{Y}_\mu)
&&\bigl(\because\ n\text{ 重交換子の記法}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\mathrm{ad}^{n}_{k_1 H_1^{(-)}}(\hat{Y}_\mu)
&&\bigl(\because\ \text{準備の }(\star)\text{ を }\alpha = \tfrac{i}{2},\ X = k_1 H_1^{(-)},\ W = \hat{Y}_\mu,\ m = n\text{ で}\bigr)\\
&= \left(\tfrac{i}{2}\right)^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l+1}(2k_1)^{n}e_{+}\bigr)\hat{Z}_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_minus_and_hat_Z}\text{ (h1.y) の奇数の場合と }(n+1)/2 = l+1\bigr)\\
&= \Bigl(\left(\tfrac{i}{2}\right)^{n}\bigl((-1_{\mathbb{C}})^{l+1}(2k_1)^{n}e_{+}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(\Bigl(\left(\tfrac{i}{2}\right)^{n}(2k_1)^{n}\Bigr)\bigl((-1_{\mathbb{C}})^{l+1}e_{+}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(\bigl(i^{n}k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l+1}e_{+}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{準備の }(\dagger)\text{ を }k = k_1,\ m = n\text{ で}\bigr)\\
&= \Bigl(\bigl(i^{2l+1}k_1^{\,n}\bigr)\bigl((-1_{\mathbb{C}})^{l+1}e_{+}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ n = 2l+1\bigr)\\
&= \Bigl(\bigl(\bigl(i^{2l}\,i\bigr)k_1^{\,n}\bigr)\bigl(\bigl((-1_{\mathbb{C}})^{l}(-1_{\mathbb{C}})\bigr)e_{+}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl(\bigl((-1_{\mathbb{C}})\,i\bigr)k_1^{\,n}e_{+}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl(\bigl((-1_{\mathbb{C}})\,i\bigr)k_1^{\,n}e_{+}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{準備の }(\ddagger)\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl((-i)\,k_1^{\,n}e_{+}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ -i := (-1_{\mathbb{C}})\,i\text{。}\blkref{multiply_by_minus_one}\bigr)\\
&= \bigl((-i)\,k_1^{\,n}e_{+}\bigr)\hat{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["(h2.z)、", math(String.raw`n`), " が奇数のとき。"]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[i\bigl(k_2 H_2\bigr),\dots,\left[i\bigl(k_2 H_2\bigr),\hat{Z}_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{i(k_2 H_2)}(\hat{Z}_\mu)
&&\bigl(\because\ n\text{ 重交換子の記法}\bigr)\\
&= i^{n}\,\mathrm{ad}^{n}_{k_2 H_2}(\hat{Z}_\mu)
&&\bigl(\because\ \text{準備の }(\star)\text{ を }\alpha = i,\ X = k_2 H_2,\ W = \hat{Z}_\mu,\ m = n\text{ で}\bigr)\\
&= i^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l+1}(2k_2)^{n}\bigr)\hat{Y}_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_minus_and_hat_Z}\text{ (h2.z) の奇数の場合と }(n+1)/2 = l+1\bigr)\\
&= \Bigl(i^{n}\bigl((-1_{\mathbb{C}})^{l+1}(2k_2)^{n}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(i^{2l+1}\bigl((-1_{\mathbb{C}})^{l+1}(2k_2)^{n}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ n = 2l+1\bigr)\\
&= \Bigl(\bigl(i^{2l}\,i\bigr)\bigl(\bigl((-1_{\mathbb{C}})^{l}(-1_{\mathbb{C}})\bigr)(2k_2)^{n}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{ を二か所へ。}\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl(\bigl((-1_{\mathbb{C}})\,i\bigr)(2k_2)^{n}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl(\bigl((-1_{\mathbb{C}})\,i\bigr)(2k_2)^{n}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \text{準備の }(\ddagger)\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl((-i)(2k_2)^{n}\bigr)\Bigr)\hat{Y}_\mu
&&\bigl(\because\ -i := (-1_{\mathbb{C}})\,i\text{。}\blkref{multiply_by_minus_one}\bigr)\\
&= \bigl((-i)(2k_2)^{n}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph(["(h2.y)、", math(String.raw`n`), " が奇数のとき。"]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[i\bigl(k_2 H_2\bigr),\dots,\left[i\bigl(k_2 H_2\bigr),\hat{Y}_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{i(k_2 H_2)}(\hat{Y}_\mu)
&&\bigl(\because\ n\text{ 重交換子の記法}\bigr)\\
&= i^{n}\,\mathrm{ad}^{n}_{k_2 H_2}(\hat{Y}_\mu)
&&\bigl(\because\ \text{準備の }(\star)\text{ を }\alpha = i,\ X = k_2 H_2,\ W = \hat{Y}_\mu,\ m = n\text{ で}\bigr)\\
&= i^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\hat{Z}_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_minus_and_hat_Z}\text{ (h2.y) の奇数の場合と }(n-1)/2 = l\bigr)\\
&= \Bigl(i^{n}\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(i^{2l+1}\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ n = 2l+1\bigr)\\
&= \Bigl(\bigl(i^{2l}\,i\bigr)\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{冪の約束 }x^{m+1} := x^{m}x\text{。}\blkref{def_power_of_complex_number}\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)\bigl(i\,(2k_2)^{n}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の可換律・結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl(1_{\mathbb{C}}\bigl(i\,(2k_2)^{n}\bigr)\Bigr)\hat{Z}_\mu
&&\bigl(\because\ \text{準備の }(\ddagger)\bigr)\\
&= \bigl(i\,(2k_2)^{n}\bigr)\hat{Z}_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
      paragraph([
        "(h2.z)・(h2.y)、",
        math(String.raw`n`),
        " が偶数のとき。",
        math(String.raw`W_\mu \in \{\hat{Z}_\mu, \hat{Y}_\mu\}`),
        " とする（",
        math(String.raw`W_\mu = \hat{Z}_\mu`),
        " が (h2.z)、",
        math(String.raw`W_\mu = \hat{Y}_\mu`),
        " が (h2.y) である）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\underbrace{\left[i\bigl(k_2 H_2\bigr),\dots,\left[i\bigl(k_2 H_2\bigr),W_\mu\right]\dots\right]}_{n}
&= \mathrm{ad}^{n}_{i(k_2 H_2)}(W_\mu)
&&\bigl(\because\ n\text{ 重交換子の記法}\bigr)\\
&= i^{n}\,\mathrm{ad}^{n}_{k_2 H_2}(W_\mu)
&&\bigl(\because\ \text{準備の }(\star)\text{ を }\alpha = i,\ X = k_2 H_2,\ W = W_\mu,\ m = n\text{ で}\bigr)\\
&= i^{n}\Bigl(\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)W_\mu\Bigr)
&&\bigl(\because\ \blkref{nesting_of_commutator_of_H_minus_and_hat_Z}\text{ (h2.z)・(h2.y) の偶数の場合と }n/2 = l\bigr)\\
&= \Bigl(i^{n}\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)W_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= \Bigl(i^{2l}\bigl((-1_{\mathbb{C}})^{l}(2k_2)^{n}\bigr)\Bigr)W_\mu
&&\bigl(\because\ n = 2l\bigr)\\
&= \Bigl(\bigl(i^{2l}(-1_{\mathbb{C}})^{l}\bigr)(2k_2)^{n}\Bigr)W_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(1_{\mathbb{C}}(2k_2)^{n}\bigr)W_\mu
&&\bigl(\because\ \text{準備の }(\ddagger)\bigr)\\
&= (2k_2)^{n}\,W_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [
        MOVED_FROM_INTEGER_NOTE + " (+) の側の cosh_sinh_coefficient_conversion_for_check と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。",
      ] },
  },
  {
    id: "minus_sector_claim_extract_taylor_coefficient_of_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`\hat{Z}, \hat{Y} \text{ についてのテイラー係数の抽出}` },
    labels: ["extract_taylor_coefficient_of_hat_Z_Y"],
    lean: ["Ising2D.extract_taylor_H1_hatZ_integer", "Ising2D.extract_taylor_H1_hatY_integer", "Ising2D.extract_taylor_H2_hatZMinus_integer", "Ising2D.extract_taylor_H2_hatY_integer"],
    statement: [
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}`), "（", ref("def_hat_index_set"), "）",
        " とし、",
        math(String.raw`R = \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取ったもの）、",
        math(String.raw`\theta := \theta_\mu \in \mathbb{R}`),
        "（",
        ref("def_theta_integer_momentum"),
        "）とその ",
        ref("inclusion_rr_to_cc"),
        " による像 ",
        math(String.raw`(\theta)_{\mathbb{C}}`),
        "、",
        math(String.raw`-i = (-1_{\mathbb{C}})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）とする。",
        math(String.raw`H_1^{(-)}, H_2, \hat{Z}_\mu, \hat{Y}_\mu \in R`),
        "、",
        math(String.raw`K_1, K_2^* \in \mathbb{R}`),
        " とその像 ",
        math(String.raw`(K_1)_{\mathbb{C}}, (K_2^*)_{\mathbb{C}}`),
        "、",
        math(String.raw`i, \tfrac{i}{2} \in \mathbb{C}`),
        " は ",
        ref("cosh_sinh_coefficient_conversion_for_hat"),
        " のものとする。冪は ",
        ref("def_power_of_complex_number"),
        " の約束 ",
        math(String.raw`x^{0} := 1_{\mathbb{C}}`),
        "、",
        math(String.raw`x^{m+1} := x^{m}x`),
        " により、",
        math(String.raw`n`),
        " 重交換子の記法 ",
        math(String.raw`\underbrace{[X,\dots,[X, W]\dots]}_{n} := \mathrm{ad}^{n}_X(W)`),
        "（",
        ref("def_ad_X_matrix"),
        "）を用いる。",
        math(String.raw`2K_2^* \in \mathbb{R}`),
        " は実数の積、",
        math(String.raw`(1/n!)_{\mathbb{C}}`),
        " は ",
        math(String.raw`1/n! \in \mathbb{R}`),
        " の ",
        ref("inclusion_rr_to_cc"),
        " による像、",
        math(String.raw`\cosh, \sinh`),
        " は ",
        ref("def_cosh_sinh"),
        "、係数と行列の積はスカラー倍（",
        ref("def_matrix_scalar_multiple"),
        "）、級数の和は ",
        ref("def_matrix_norm"),
        " による。このとき次の 4 つの級数は ",
        math(String.raw`R`),
        " において収束し、それぞれ次に等しい（",
        math(String.raw`\mathbb{R}`),
        " への脱出: 実数の ",
        math(String.raw`\exp`),
        " の値と、部分和の極限）。",
      ]),
      paragraph(["(h1.z)"]),
      displayMath(
        String.raw`\sum_{n=0}^{\infty} \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}
\underbrace{\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr),\dots,\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr),\hat{Z}_\mu\right]\dots\right]}_{n}
= (\cosh K_1)_{\mathbb{C}}\,\hat{Z}_\mu
 + \Bigl(\bigl(i\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\hat{Y}_\mu`,
      ),
      paragraph(["(h1.y)"]),
      displayMath(
        String.raw`\sum_{n=0}^{\infty} \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}
\underbrace{\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr),\dots,\left[\tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr),\hat{Y}_\mu\right]\dots\right]}_{n}
= \Bigl(\bigl((-i)\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\hat{Z}_\mu
 + (\cosh K_1)_{\mathbb{C}}\,\hat{Y}_\mu`,
      ),
      paragraph(["(h2.z)"]),
      displayMath(
        String.raw`\sum_{n=0}^{\infty} \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}
\underbrace{\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\dots,\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\hat{Z}_\mu\right]\dots\right]}_{n}
= (\cosh 2K_2^*)_{\mathbb{C}}\,\hat{Z}_\mu + \bigl((-i)(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\hat{Y}_\mu`,
      ),
      paragraph(["(h2.y)"]),
      displayMath(
        String.raw`\sum_{n=0}^{\infty} \Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}
\underbrace{\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\dots,\left[i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr),\hat{Y}_\mu\right]\dots\right]}_{n}
= \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\hat{Z}_\mu + (\cosh 2K_2^*)_{\mathbb{C}}\,\hat{Y}_\mu`,
      ),
    ],
    proof: [
      paragraph([
        math(String.raw`G_1 := \tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr)`),
        "、",
        math(String.raw`G_2 := i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr)`),
        "、",
        math(String.raw`e_{\mp} := \exp\bigl(\mp i(\theta)_{\mathbb{C}}\bigr) \in \mathbb{C}`),
        "（",
        ref("def_scalar_exp"),
        " の複素数の exp）、",
        math(String.raw`d := 2^{M_{\mathrm{col}}}`),
        " とおき、",
        math(String.raw`n`),
        " 重交換子を ",
        math(String.raw`\mathrm{ad}^{n}_{G}(W)`),
        " と書く（",
        ref("def_ad_X_matrix"),
        "）。準備: ",
        math(String.raw`2K_2^*`),
        " の像は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2\,(K_2^*)_{\mathbb{C}}
&= (2_{\mathbb{R}})_{\mathbb{C}}\,(K_2^*)_{\mathbb{C}}
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_hat}\ \text{の式の}\ 2\ \text{は}\ 2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}}\ \text{（}\blkref{inclusion_rr_to_cc}\text{）を表す}) \\
&= (2K_2^*)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product})
\end{aligned}`,
      ),
      paragraph([
        "である。(h1.z): ",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " が偶数のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_1}(\hat{Z}_\mu)
&= (K_1)_{\mathbb{C}}^{\,n}\,\hat{Z}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_hat}\ \text{(h1.z) の偶数の場合})
\end{aligned}`,
      ),
      paragraph(["であり、奇数のとき"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_1}(\hat{Z}_\mu)
&= \bigl(i\,(K_1)_{\mathbb{C}}^{\,n}\,e_{-}\bigr)\hat{Y}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_hat}\ \text{(h1.z) の奇数の場合}) \\
&= \bigl(i\,\bigl((K_1)_{\mathbb{C}}^{\,n}\,e_{-}\bigr)\bigr)\hat{Y}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= \bigl(i\,\bigl(e_{-}\,(K_1)_{\mathbb{C}}^{\,n}\bigr)\bigr)\hat{Y}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}) \\
&= \bigl((i\,e_{-})\,(K_1)_{\mathbb{C}}^{\,n}\bigr)\hat{Y}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})
\end{aligned}`,
      ),
      paragraph([
        "である。ゆえに ",
        math(String.raw`T_n := \mathrm{ad}^{n}_{G_1}(\hat{Z}_\mu)`),
        " は ",
        ref("exponential_series_of_even_odd_power_terms"),
        " の仮定を ",
        math(String.raw`d`),
        "、",
        math(String.raw`x = K_1`),
        "、",
        math(String.raw`A = \hat{Z}_\mu`),
        "、",
        math(String.raw`B = \hat{Y}_\mu`),
        "、",
        math(String.raw`c = i\,e_{-}`),
        " で満たし、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_1}(\hat{Z}_\mu)
&= (\cosh K_1)_{\mathbb{C}}\,\hat{Z}_\mu + \bigl((i\,e_{-})(\sinh K_1)_{\mathbb{C}}\bigr)\hat{Y}_\mu
&&(\because \blkref{exponential_series_of_even_odd_power_terms})
\end{aligned}`,
      ),
      paragraph([
        "である。(h1.y): 偶数のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_1}(\hat{Y}_\mu)
&= (K_1)_{\mathbb{C}}^{\,n}\,\hat{Y}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_hat}\ \text{(h1.y) の偶数の場合})
\end{aligned}`,
      ),
      paragraph(["であり、奇数のとき"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_1}(\hat{Y}_\mu)
&= \bigl((-i)\,(K_1)_{\mathbb{C}}^{\,n}\,e_{+}\bigr)\hat{Z}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_hat}\ \text{(h1.y) の奇数の場合}) \\
&= \bigl((-i)\,\bigl((K_1)_{\mathbb{C}}^{\,n}\,e_{+}\bigr)\bigr)\hat{Z}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= \bigl((-i)\,\bigl(e_{+}\,(K_1)_{\mathbb{C}}^{\,n}\bigr)\bigr)\hat{Z}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}) \\
&= \bigl(((-i)\,e_{+})\,(K_1)_{\mathbb{C}}^{\,n}\bigr)\hat{Z}_\mu
&&(\because \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})
\end{aligned}`,
      ),
      paragraph([
        "であるから、",
        ref("exponential_series_of_even_odd_power_terms"),
        " を ",
        math(String.raw`d`),
        "、",
        math(String.raw`x = K_1`),
        "、",
        math(String.raw`A = \hat{Y}_\mu`),
        "、",
        math(String.raw`B = \hat{Z}_\mu`),
        "、",
        math(String.raw`c = (-i)\,e_{+}`),
        " で当てて",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_1}(\hat{Y}_\mu)
&= (\cosh K_1)_{\mathbb{C}}\,\hat{Y}_\mu + \bigl(((-i)\,e_{+})(\sinh K_1)_{\mathbb{C}}\bigr)\hat{Z}_\mu
&&(\because \blkref{exponential_series_of_even_odd_power_terms}) \\
&= \bigl(((-i)\,e_{+})(\sinh K_1)_{\mathbb{C}}\bigr)\hat{Z}_\mu + (\cosh K_1)_{\mathbb{C}}\,\hat{Y}_\mu
&&(\because \blkref{matrix_sum_is_commutative})
\end{aligned}`,
      ),
      paragraph([
        "である。(h2.z): 偶数のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_2}(\hat{Z}_\mu)
&= \bigl(2\,(K_2^*)_{\mathbb{C}}\bigr)^{n}\,\hat{Z}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_hat}\ \text{(h2.z) の偶数の場合}) \\
&= \bigl((2K_2^*)_{\mathbb{C}}\bigr)^{n}\,\hat{Z}_\mu
&&(\because \text{準備の}\ 2\,(K_2^*)_{\mathbb{C}} = (2K_2^*)_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph(["であり、奇数のとき"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_2}(\hat{Z}_\mu)
&= \Bigl((-i)\bigl(2\,(K_2^*)_{\mathbb{C}}\bigr)^{n}\Bigr)\hat{Y}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_hat}\ \text{(h2.z) の奇数の場合}) \\
&= \Bigl((-i)\bigl((2K_2^*)_{\mathbb{C}}\bigr)^{n}\Bigr)\hat{Y}_\mu
&&(\because \text{準備の}\ 2\,(K_2^*)_{\mathbb{C}} = (2K_2^*)_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph([
        "であるから、",
        ref("exponential_series_of_even_odd_power_terms"),
        " を ",
        math(String.raw`d`),
        "、",
        math(String.raw`x = 2K_2^*`),
        "、",
        math(String.raw`A = \hat{Z}_\mu`),
        "、",
        math(String.raw`B = \hat{Y}_\mu`),
        "、",
        math(String.raw`c = -i`),
        " で当てて",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_2}(\hat{Z}_\mu)
&= (\cosh 2K_2^*)_{\mathbb{C}}\,\hat{Z}_\mu + \bigl((-i)(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\hat{Y}_\mu
&&(\because \blkref{exponential_series_of_even_odd_power_terms})
\end{aligned}`,
      ),
      paragraph([
        "である。(h2.y): 偶数のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_2}(\hat{Y}_\mu)
&= \bigl(2\,(K_2^*)_{\mathbb{C}}\bigr)^{n}\,\hat{Y}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_hat}\ \text{(h2.y) の偶数の場合}) \\
&= \bigl((2K_2^*)_{\mathbb{C}}\bigr)^{n}\,\hat{Y}_\mu
&&(\because \text{準備の}\ 2\,(K_2^*)_{\mathbb{C}} = (2K_2^*)_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph(["であり、奇数のとき"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ad}^{n}_{G_2}(\hat{Y}_\mu)
&= \Bigl(i\bigl(2\,(K_2^*)_{\mathbb{C}}\bigr)^{n}\Bigr)\hat{Z}_\mu
&&(\because \blkref{cosh_sinh_coefficient_conversion_for_hat}\ \text{(h2.y) の奇数の場合}) \\
&= \Bigl(i\bigl((2K_2^*)_{\mathbb{C}}\bigr)^{n}\Bigr)\hat{Z}_\mu
&&(\because \text{準備の}\ 2\,(K_2^*)_{\mathbb{C}} = (2K_2^*)_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph([
        "であるから、",
        ref("exponential_series_of_even_odd_power_terms"),
        " を ",
        math(String.raw`d`),
        "、",
        math(String.raw`x = 2K_2^*`),
        "、",
        math(String.raw`A = \hat{Y}_\mu`),
        "、",
        math(String.raw`B = \hat{Z}_\mu`),
        "、",
        math(String.raw`c = i`),
        " で当てて",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_2}(\hat{Y}_\mu)
&= (\cosh 2K_2^*)_{\mathbb{C}}\,\hat{Y}_\mu + \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\hat{Z}_\mu
&&(\because \blkref{exponential_series_of_even_odd_power_terms}) \\
&= \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\hat{Z}_\mu + (\cosh 2K_2^*)_{\mathbb{C}}\,\hat{Y}_\mu
&&(\because \blkref{matrix_sum_is_commutative})
\end{aligned}`,
      ),
      paragraph(["である。"]),
    ],
    conversion: { status: "added", notes: [
        MOVED_FROM_INTEGER_NOTE + " (+) の側の extract_taylor_coefficient_of_check_Z_Y と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。",
      ] },
  },
  {
    id: "minus_sector_claim_T_actions_on_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`T_{\left(V_1^{(-)}\right)^{1/2}}, T_{V_2} \text{ の } \hat{Z}, \hat{Y} \text{ への作用}` },
    labels: ["T_actions_on_hat_Z_Y"],
    lean: ["Ising2D.TConj_V1minusHalf_integerHatZ", "Ising2D.TConj_V1minusHalf_integerHatY", "Ising2D.TConj_V2_integerHatZ", "Ising2D.TConj_V2_integerHatY"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取った ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いる。",
        math(String.raw`\mu \in \hat{\mathcal{M}}`), "（", ref("def_hat_index_set"), "）",
        "、",
        math(String.raw`\theta := \theta_\mu`),
        "、",
        math(String.raw`\hat{Z}_\mu, \hat{Y}_\mu \in R`),
        "（",
        ref("def_integer_momentum_hatZ"),
        "・",
        ref("def_integer_momentum_hatY"),
        "）、",
        math(String.raw`K_1, K_2^*`),
        "・",
        math(String.raw`2K_2^*`),
        " とそれらの像、",
        math(String.raw`(\theta)_{\mathbb{C}}`),
        "、",
        math(String.raw`\cosh, \sinh`),
        " は ",
        ref("extract_taylor_coefficient_of_hat_Z_Y"),
        " のものとする。",
        math(String.raw`\left(V_1^{(-)}\right)^{1/2}\in R^\times`),
        "（",
        ref("def_V1_minus_square_root"),
        "・",
        ref("V1_minus_half_invertible"),
        "）と ",
        math(String.raw`V_2\in R^\times`),
        "（",
        ref("V2_invertible"),
        "）による共役 ",
        math(String.raw`T_{\left(V_1^{(-)}\right)^{1/2}}, T_{V_2}: R\to R`),
        " は ",
        ref("def_T_g"),
        "、行列の組と数の列の積は ",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        " による。このとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{\left(V_1^{(-)}\right)^{1/2}}(\hat{Z}_\mu)
&= (\cosh K_1)_{\mathbb{C}}\,\hat{Z}_\mu + \Bigl(\bigl(i\,\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\hat{Y}_\mu
= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\begin{pmatrix}(\cosh K_1)_{\mathbb{C}} \\ \bigl(i\,\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\end{pmatrix} \\
T_{\left(V_1^{(-)}\right)^{1/2}}(\hat{Y}_\mu)
&= \Bigl(\bigl((-i)\,\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\hat{Z}_\mu + (\cosh K_1)_{\mathbb{C}}\,\hat{Y}_\mu
= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\begin{pmatrix}\bigl((-i)\,\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\ (\cosh K_1)_{\mathbb{C}}\end{pmatrix} \\
T_{V_2}(\hat{Z}_\mu)
&= (\cosh 2K_2^*)_{\mathbb{C}}\,\hat{Z}_\mu + \bigl((-i)(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\hat{Y}_\mu
= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\begin{pmatrix}(\cosh 2K_2^*)_{\mathbb{C}} \\ (-i)(\sinh 2K_2^*)_{\mathbb{C}}\end{pmatrix} \\
T_{V_2}(\hat{Y}_\mu)
&= \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\hat{Z}_\mu + (\cosh 2K_2^*)_{\mathbb{C}}\,\hat{Y}_\mu
= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\begin{pmatrix}i\,(\sinh 2K_2^*)_{\mathbb{C}} \\ (\cosh 2K_2^*)_{\mathbb{C}}\end{pmatrix}
\end{aligned}`,
      ),
      paragraph(["である。"]),
    ],
    proof: [
      paragraph([
        math(String.raw`S := \left(V_1^{(-)}\right)^{1/2}`),
        "、",
        math(String.raw`G_1 := \tfrac{i}{2}\bigl((K_1)_{\mathbb{C}} H_1^{(-)}\bigr)`),
        "、",
        math(String.raw`G_2 := i\bigl((K_2^*)_{\mathbb{C}} H_2\bigr)`),
        "、",
        math(String.raw`n`),
        " 重交換子を ",
        math(String.raw`\mathrm{ad}^{n}_{G}(W)`),
        "（",
        ref("def_ad_X_matrix"),
        "）と書き、",
        math(String.raw`X := \bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\bigr)H_1^{(-)}\in R`),
        " と置く（",
        ref("def_V1_minus_square_root"),
        " が ",
        math(String.raw`\mathbb{R}_{>0}\subset\mathbb{C}`),
        " と書いて掛けている ",
        math(String.raw`K_1`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " である）。",
        math(String.raw`a\in\mathbb{R}_{>0}`),
        " は ",
        ref("def_second_transfer_matrix_prefactor_abbreviation"),
        " のもの、",
        math(String.raw`a^{-1}\in\mathbb{R}`),
        " はその逆数、",
        math(String.raw`Y\in R`),
        " は ",
        ref("def_exponent_of_second_transfer_matrix"),
        " のものとする（",
        ref("V2_exponential_representation"),
        " が ",
        math(String.raw`\mathbb{R}_{>0}\subset\mathbb{C}`),
        " と書いて掛けている ",
        math(String.raw`K_2^*`),
        " と係数 ",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2}`),
        " は、それぞれ ",
        math(String.raw`(K_2^*)_{\mathbb{C}}`),
        " と ",
        math(String.raw`a_{\mathbb{C}}`),
        " である）。級数の係数 ",
        math(String.raw`1/n!\in\mathbb{R}`),
        " は ",
        ref("def_matrix_scalar_multiple"),
        " のスカラー倍として掛けるので、",
        ref("inclusion_rr_to_cc"),
        " による像を ",
        math(String.raw`(1/n!)_{\mathbb{C}}`),
        " と書く。準備: 指数の肩は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
X
&= \bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\bigr)H_1^{(-)}
&&(\because\ X\ \text{の置き方})\\
&= \tfrac{i}{2}\bigl((K_1)_{\mathbb{C}}H_1^{(-)}\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a\to\tfrac{i}{2},\ b\to(K_1)_{\mathbb{C}},\ A\to H_1^{(-)})\bigr)\\
&= G_1
&&(\because\ G_1\ \text{の置き方}),\\[2mm]
Y
&= \bigl(i(K_2^*)_{\mathbb{C}}\bigr)H_2
&&\bigl(\because\ \blkref{def_exponent_of_second_transfer_matrix}\ \text{の}\ Y\bigr)\\
&= i\bigl((K_2^*)_{\mathbb{C}}H_2\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a\to i,\ b\to(K_2^*)_{\mathbb{C}},\ A\to H_2)\bigr)\\
&= G_2
&&(\because\ G_2\ \text{の置き方})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`T_S(\hat{Z}_\mu)`),
        "・",
        math(String.raw`T_S(\hat{Y}_\mu)`),
        " は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{S}(\hat{Z}_\mu)
&= (S\hat{Z}_\mu)S^{-1}
&&\bigl(\because\ \blkref{def_T_g}\ (M\to M_{\mathrm{col}},\ g\to S,\ h\to \hat{Z}_\mu)\bigr)\\
&= \Bigl(\exp\!\left(\tfrac{i}{2}K_1H_1^{(-)}\right)\hat{Z}_\mu\Bigr)\Bigl(\exp\!\left(\tfrac{i}{2}K_1H_1^{(-)}\right)\Bigr)^{-1}
&&\bigl(\because\ \blkref{def_V1_minus_square_root}\ \text{を 2 か所へ同時適用}\bigr)\\
&= \bigl(\exp(X)\hat{Z}_\mu\bigr)\bigl(\exp(X)\bigr)^{-1}
&&\bigl(\because\ X\ \text{の置き方}\ (K_1\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の}\ (K_1)_{\mathbb{C}})\bigr)\\
&= \bigl(\exp(X)\hat{Z}_\mu\bigr)\exp(-X)
&&\bigl(\because\ \blkref{matrix_exp_conjugation}\ \text{(3)}\ (n\to 2^{M_{\mathrm{col}}},\ X\to X)\bigr)\\
&= \bigl(\exp(G_1)\hat{Z}_\mu\bigr)\exp(-G_1)
&&(\because\ \text{準備の}\ X = G_1)\\
&= \sum_{n=0}^{\infty}\frac{1}{n!}\,\mathrm{ad}^{n}_{G_1}(\hat{Z}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ (\text{同主張の}\ d,\ X,\ Y\ \text{を}\ 2^{M_{\mathrm{col}}},\ G_1,\ \hat{Z}_\mu\ \text{に})\bigr)\\
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_1}(\hat{Z}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ \text{が引く}\ \blkref{matrix_exp_conjugation}\ \text{の実数係数の包含は}\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= (\cosh K_1)_{\mathbb{C}}\,\hat{Z}_\mu + \Bigl(\bigl(i\,\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{extract_taylor_coefficient_of_hat_Z_Y}\ \text{(h1.z)}\bigr)\\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\begin{pmatrix}(\cosh K_1)_{\mathbb{C}} \\ \bigl(i\,\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\end{pmatrix}
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
T_{S}(\hat{Y}_\mu)
&= (S\hat{Y}_\mu)S^{-1}
&&\bigl(\because\ \blkref{def_T_g}\ (M\to M_{\mathrm{col}},\ g\to S,\ h\to \hat{Y}_\mu)\bigr)\\
&= \Bigl(\exp\!\left(\tfrac{i}{2}K_1H_1^{(-)}\right)\hat{Y}_\mu\Bigr)\Bigl(\exp\!\left(\tfrac{i}{2}K_1H_1^{(-)}\right)\Bigr)^{-1}
&&\bigl(\because\ \blkref{def_V1_minus_square_root}\ \text{を 2 か所へ同時適用}\bigr)\\
&= \bigl(\exp(X)\hat{Y}_\mu\bigr)\bigl(\exp(X)\bigr)^{-1}
&&\bigl(\because\ X\ \text{の置き方}\ (K_1\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の}\ (K_1)_{\mathbb{C}})\bigr)\\
&= \bigl(\exp(X)\hat{Y}_\mu\bigr)\exp(-X)
&&\bigl(\because\ \blkref{matrix_exp_conjugation}\ \text{(3)}\ (n\to 2^{M_{\mathrm{col}}},\ X\to X)\bigr)\\
&= \bigl(\exp(G_1)\hat{Y}_\mu\bigr)\exp(-G_1)
&&(\because\ \text{準備の}\ X = G_1)\\
&= \sum_{n=0}^{\infty}\frac{1}{n!}\,\mathrm{ad}^{n}_{G_1}(\hat{Y}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ (\text{同主張の}\ d,\ X,\ Y\ \text{を}\ 2^{M_{\mathrm{col}}},\ G_1,\ \hat{Y}_\mu\ \text{に})\bigr)\\
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_1}(\hat{Y}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ \text{が引く}\ \blkref{matrix_exp_conjugation}\ \text{の実数係数の包含は}\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= \Bigl(\bigl((-i)\,\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\hat{Z}_\mu + (\cosh K_1)_{\mathbb{C}}\,\hat{Y}_\mu
&&\bigl(\because\ \blkref{extract_taylor_coefficient_of_hat_Z_Y}\ \text{(h1.y)}\bigr)\\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\begin{pmatrix}\bigl((-i)\,\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\ (\cosh K_1)_{\mathbb{C}}\end{pmatrix}
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`T_{V_2}(\hat{Z}_\mu)`),
        "・",
        math(String.raw`T_{V_2}(\hat{Y}_\mu)`),
        " は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{V_2}(\hat{Z}_\mu)
&= (V_2\hat{Z}_\mu)V_2^{-1}
&&\bigl(\because\ \blkref{def_T_g}\ (M\to M_{\mathrm{col}},\ g\to V_2,\ h\to \hat{Z}_\mu)\bigr)\\
&= (V_2\hat{Z}_\mu)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{V2_invertible}\bigr)\\
&= \Bigl(\Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*H_2\right)\Bigr)\hat{Z}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{V2_exponential_representation}\bigr)\\
&= \Bigl(\Bigl(a_{\mathbb{C}}\exp\!\left(iK_2^*H_2\right)\Bigr)\hat{Z}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_second_transfer_matrix_prefactor_abbreviation}\ \text{の}\ a\ (\text{係数は}\ \blkref{inclusion_rr_to_cc}\ \text{の}\ a_{\mathbb{C}})\bigr)\\
&= \Bigl(\bigl(a_{\mathbb{C}}\exp(Y)\bigr)\hat{Z}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_exponent_of_second_transfer_matrix}\ \text{の}\ Y\ (K_2^*\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の}\ (K_2^*)_{\mathbb{C}})\bigr)\\
&= \Bigl(a_{\mathbb{C}}\bigl(\exp(Y)\hat{Z}_\mu\bigr)\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a\to a_{\mathbb{C}},\ A\to\exp(Y),\ B\to \hat{Z}_\mu)\bigr)\\
&= a_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Z}_\mu\bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a\to a_{\mathbb{C}},\ A\to\exp(Y)\hat{Z}_\mu,\ B\to(a^{-1})_{\mathbb{C}}\exp(-Y))\bigr)\\
&= a_{\mathbb{C}}\Bigl((a^{-1})_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Z}_\mu\bigr)\exp(-Y)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a\to (a^{-1})_{\mathbb{C}},\ B\to\exp(-Y))\bigr)\\
&= \bigl(a_{\mathbb{C}}(a^{-1})_{\mathbb{C}}\bigr)\Bigl(\bigl(\exp(Y)\hat{Z}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a\to a_{\mathbb{C}},\ b\to(a^{-1})_{\mathbb{C}})\bigr)\\
&= (aa^{-1})_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Z}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a\to a,\ b\to a^{-1})\bigr)\\
&= (1)_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Z}_\mu\bigr)\exp(-Y)\Bigr)
&&(\because\ \mathbb{R}\ \text{で}\ aa^{-1}=1)\\
&= 1_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Z}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ r_{\mathbb{C}}\ \text{の}\ r=1\bigr)\\
&= \bigl(\exp(Y)\hat{Z}_\mu\bigr)\exp(-Y)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(\exp(G_2)\hat{Z}_\mu\bigr)\exp(-G_2)
&&(\because\ \text{準備の}\ Y = G_2)\\
&= \sum_{n=0}^{\infty}\frac{1}{n!}\,\mathrm{ad}^{n}_{G_2}(\hat{Z}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ (\text{同主張の}\ d,\ X,\ Y\ \text{を}\ 2^{M_{\mathrm{col}}},\ G_2,\ \hat{Z}_\mu\ \text{に})\bigr)\\
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_2}(\hat{Z}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ \text{が引く}\ \blkref{matrix_exp_conjugation}\ \text{の実数係数の包含は}\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= (\cosh 2K_2^*)_{\mathbb{C}}\,\hat{Z}_\mu + \bigl((-i)(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\hat{Y}_\mu
&&\bigl(\because\ \blkref{extract_taylor_coefficient_of_hat_Z_Y}\ \text{(h2.z)}\bigr)\\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\begin{pmatrix}(\cosh 2K_2^*)_{\mathbb{C}} \\ (-i)(\sinh 2K_2^*)_{\mathbb{C}}\end{pmatrix}
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
T_{V_2}(\hat{Y}_\mu)
&= (V_2\hat{Y}_\mu)V_2^{-1}
&&\bigl(\because\ \blkref{def_T_g}\ (M\to M_{\mathrm{col}},\ g\to V_2,\ h\to \hat{Y}_\mu)\bigr)\\
&= (V_2\hat{Y}_\mu)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{V2_invertible}\bigr)\\
&= \Bigl(\Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*H_2\right)\Bigr)\hat{Y}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{V2_exponential_representation}\bigr)\\
&= \Bigl(\Bigl(a_{\mathbb{C}}\exp\!\left(iK_2^*H_2\right)\Bigr)\hat{Y}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_second_transfer_matrix_prefactor_abbreviation}\ \text{の}\ a\ (\text{係数は}\ \blkref{inclusion_rr_to_cc}\ \text{の}\ a_{\mathbb{C}})\bigr)\\
&= \Bigl(\bigl(a_{\mathbb{C}}\exp(Y)\bigr)\hat{Y}_\mu\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{def_exponent_of_second_transfer_matrix}\ \text{の}\ Y\ (K_2^*\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の}\ (K_2^*)_{\mathbb{C}})\bigr)\\
&= \Bigl(a_{\mathbb{C}}\bigl(\exp(Y)\hat{Y}_\mu\bigr)\Bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a\to a_{\mathbb{C}},\ A\to\exp(Y),\ B\to \hat{Y}_\mu)\bigr)\\
&= a_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Y}_\mu\bigr)\bigl((a^{-1})_{\mathbb{C}}\exp(-Y)\bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a\to a_{\mathbb{C}},\ A\to\exp(Y)\hat{Y}_\mu,\ B\to(a^{-1})_{\mathbb{C}}\exp(-Y))\bigr)\\
&= a_{\mathbb{C}}\Bigl((a^{-1})_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Y}_\mu\bigr)\exp(-Y)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a\to (a^{-1})_{\mathbb{C}},\ B\to\exp(-Y))\bigr)\\
&= \bigl(a_{\mathbb{C}}(a^{-1})_{\mathbb{C}}\bigr)\Bigl(\bigl(\exp(Y)\hat{Y}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (a\to a_{\mathbb{C}},\ b\to(a^{-1})_{\mathbb{C}})\bigr)\\
&= (aa^{-1})_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Y}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a\to a,\ b\to a^{-1})\bigr)\\
&= (1)_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Y}_\mu\bigr)\exp(-Y)\Bigr)
&&(\because\ \mathbb{R}\ \text{で}\ aa^{-1}=1)\\
&= 1_{\mathbb{C}}\Bigl(\bigl(\exp(Y)\hat{Y}_\mu\bigr)\exp(-Y)\Bigr)
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ r_{\mathbb{C}}\ \text{の}\ r=1\bigr)\\
&= \bigl(\exp(Y)\hat{Y}_\mu\bigr)\exp(-Y)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= \bigl(\exp(G_2)\hat{Y}_\mu\bigr)\exp(-G_2)
&&(\because\ \text{準備の}\ Y = G_2)\\
&= \sum_{n=0}^{\infty}\frac{1}{n!}\,\mathrm{ad}^{n}_{G_2}(\hat{Y}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ (\text{同主張の}\ d,\ X,\ Y\ \text{を}\ 2^{M_{\mathrm{col}}},\ G_2,\ \hat{Y}_\mu\ \text{に})\bigr)\\
&= \sum_{n=0}^{\infty}\Bigl(\frac{1}{n!}\Bigr)_{\mathbb{C}}\mathrm{ad}^{n}_{G_2}(\hat{Y}_\mu)
&&\bigl(\because\ \blkref{exp_X_Y_exp_-X}\ \text{が引く}\ \blkref{matrix_exp_conjugation}\ \text{の実数係数の包含は}\ \blkref{inclusion_rr_to_cc}\bigr)\\
&= \bigl(i\,(\sinh 2K_2^*)_{\mathbb{C}}\bigr)\hat{Z}_\mu + (\cosh 2K_2^*)_{\mathbb{C}}\,\hat{Y}_\mu
&&\bigl(\because\ \blkref{extract_taylor_coefficient_of_hat_Z_Y}\ \text{(h2.y)}\bigr)\\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\begin{pmatrix}i\,(\sinh 2K_2^*)_{\mathbb{C}} \\ (\cosh 2K_2^*)_{\mathbb{C}}\end{pmatrix}
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)
\end{aligned}`,
      ),
      paragraph(["である。"]),
    ],
    conversion: { status: "added", notes: [
        MOVED_FROM_INTEGER_NOTE + " (+) の側の T_actions_on_check_Z_Y と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。",
      ] },
  },
  {
    id: "minus_sector_claim_calc_of_TxT_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`T_{\left(V_1^{(-)}\right)^{1/2}}, T_{V_2} \text{ の } (\hat{Z}, \hat{Y}) \text{ への直積作用}` },
    labels: ["calc_of_TxT_hat_Z_Y"],
    lean: ["Ising2D.actsBy_TConj_V1minusHalf_integer", "Ising2D.actsBy_TConj_V2_integer"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取ったもの）、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`), "（", ref("def_hat_index_set"), "）",
        "、",
        math(String.raw`\theta := \theta_\mu \in \mathbb{R}`),
        "（",
        ref("def_theta_integer_momentum"),
        "）とその ",
        ref("inclusion_rr_to_cc"),
        " による像 ",
        math(String.raw`(\theta)_{\mathbb{C}}`),
        " とする。",
        math(String.raw`\hat{Z}_\mu, \hat{Y}_\mu \in R`),
        "、共役 ",
        math(String.raw`T_{\left(V_1^{(-)}\right)^{1/2}}, T_{V_2}: R\to R`),
        "、その主張の係数に現れる ",
        math(String.raw`K_1, K_2^*`),
        " の値の像は ",
        ref("T_actions_on_hat_Z_Y"),
        " のものとする。半指数の逆元は ",
        ref("V1_minus_half_invertible"),
        " により存在する。",
        math(String.raw`B_1(\theta), B_2 \in \mathrm{Mat}(2,\mathbb{C})`),
        " は ",
        ref("def_B1_theta_B2"),
        " の ",
        math(String.raw`\theta`),
        " を ",
        math(String.raw`\theta`),
        " に取ったもの、行列の組と ",
        math(String.raw`2\times 2`),
        " 行列の積は ",
        ref("def_pair_of_matrices_times_two_by_two_matrix"),
        " の ",
        math(String.raw`d`),
        " を ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " に取ったものとする。このとき",
      ]),
      displayMath(
        String.raw`\left(T_{\left(V_1^{(-)}\right)^{1/2}}(\hat{Z}_\mu),\
T_{\left(V_1^{(-)}\right)^{1/2}}(\hat{Y}_\mu)\right)
= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix} B_1(\theta)`,
      ),
      displayMath(
        String.raw`\left(T_{V_2}(\hat{Z}_\mu),\ T_{V_2}(\hat{Y}_\mu)\right)
= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix} B_2`,
      ),
      paragraph(["である（いずれも ", math(String.raw`R\times R`), " の元の等式）。"]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
&\left(T_{\left(V_1^{(-)}\right)^{1/2}}(\hat{Z}_\mu),\
T_{\left(V_1^{(-)}\right)^{1/2}}(\hat{Y}_\mu)\right) \\
&= \left(
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     (\cosh K_1)_{\mathbb{C}} \\
     \bigl(i\,\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}
   \end{pmatrix},\ \
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     \bigl((-i)\,\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\
     (\cosh K_1)_{\mathbb{C}}
   \end{pmatrix}
   \right)
   \quad (\because \blkref{T_actions_on_hat_Z_Y}\text{ の } T_{\left(V_1^{(-)}\right)^{1/2}}(\hat{Z}_\mu)\text{・}T_{\left(V_1^{(-)}\right)^{1/2}}(\hat{Y}_\mu)\text{ の式を 2 成分へ同時適用}) \\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     (\cosh K_1)_{\mathbb{C}} & \bigl((-i)\,\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\
     \bigl(i\,\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} & (\cosh K_1)_{\mathbb{C}}
   \end{pmatrix}
   \quad (\because \blkref{def_pair_of_matrices_times_two_by_two_matrix}) \\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix} B_1(\theta)
   \quad (\because \blkref{def_B1_theta_B2})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
&\left(T_{V_2}(\hat{Z}_\mu),\ T_{V_2}(\hat{Y}_\mu)\right) \\
&= \left(
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     (\cosh 2K_2^*)_{\mathbb{C}} \\
     (-i)(\sinh 2K_2^*)_{\mathbb{C}}
   \end{pmatrix},\ \
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     i\,(\sinh 2K_2^*)_{\mathbb{C}} \\
     (\cosh 2K_2^*)_{\mathbb{C}}
   \end{pmatrix}
   \right)
   \quad (\because \blkref{T_actions_on_hat_Z_Y}\text{ の } T_{V_2}(\hat{Z}_\mu)\text{・}T_{V_2}(\hat{Y}_\mu)\text{ の式を 2 成分へ同時適用}) \\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}
     (\cosh 2K_2^*)_{\mathbb{C}} & i\,(\sinh 2K_2^*)_{\mathbb{C}} \\
     (-i)(\sinh 2K_2^*)_{\mathbb{C}} & (\cosh 2K_2^*)_{\mathbb{C}}
   \end{pmatrix}
   \quad (\because \blkref{def_pair_of_matrices_times_two_by_two_matrix}) \\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix} B_2
   \quad (\because \blkref{def_B1_theta_B2})
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [
        MOVED_FROM_INTEGER_NOTE + " (+) の側の calc_of_TxT_check_Z_Y と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。",
      ] },
  },
  {
    id: "minus_sector_claim_T_V_minus_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`T_{(V^{(-)})} \text{ の } \hat{Z}, \hat{Y} \text{ への作用}` },
    labels: ["T_V_minus_hat_Z_Y"],
    lean: ["Ising2D.TVMinus_integerHatZ_integerHatY"],
    statement: [
      paragraph([math(String.raw`\mu \in \hat{\mathcal{M}}`), "（", ref("def_hat_index_set"), "）", " について、"]),
      displayMath(
        String.raw`\left(T_{(V^{(-)})}(\hat{Z}_\mu),\; T_{(V^{(-)})}(\hat{Y}_\mu)\right)
= \left(\hat{Z}_\mu,\; \hat{Y}_\mu\right) A\!\left(\theta_\mu\right)`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`T_{(V^{(-)})}`),
        " は ",
        ref("def_T_V_minus"),
        "、",
        math(String.raw`A(\theta)`),
        " は ",
        ref("def_A_theta"),
        "、",
        math(String.raw`\theta_\mu \in \mathbb{R}`),
        " は ",
        ref("def_theta_integer_momentum"),
        "）。",
      ]),
    ],
    proof: [
      paragraph([
        "以下 ",
        math(String.raw`\theta := \theta_\mu`),
        " と略記し、",
        math(String.raw`S := \left(V_1^{(-)}\right)^{1/2} \in R^\times`),
        "（",
        ref("def_V1_minus_square_root"),
        "・",
        ref("V1_minus_half_invertible"),
        "。",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "）と置く。",
        math(String.raw`V_2 \in R^\times`),
        " である（",
        ref("V2_invertible"),
        "）。",
        ref("def_B1_theta_B2"),
        " の ",
        math(String.raw`B_1(\theta), B_2 \in \mathrm{Mat}(2,\mathbb{C})`),
        " を用い、",
        math(String.raw`B_1(\theta)`),
        " の第 1 列・第 2 列を ",
        math(String.raw`\beta_1, \beta_2 \in \mathrm{Mat}(2,1,\mathbb{C})`),
        "、",
      ]),
      displayMath(String.raw`\beta_1 := \begin{pmatrix}
(\cosh K_1)_{\mathbb{C}} \\
\bigl(i\,\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}
\end{pmatrix},
\qquad
\beta_2 := \begin{pmatrix}
\bigl((-i)\,\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}} \\
(\cosh K_1)_{\mathbb{C}}
\end{pmatrix}`),
      paragraph([
        "と置く。",
        ref("def_B1_theta_B2"),
        " の ",
        math(String.raw`B_1(\theta)`),
        " の成分の式で ",
        math(String.raw`\theta`),
        " を ",
        math(String.raw`\theta`),
        " に取ると、",
        math(String.raw`l, j \in \{1, 2\}`),
        " について ",
        math(String.raw`(\beta_j)_{l1} = \bigl(B_1(\theta)\bigr)_{lj}`),
        " である。行列の組と数の列の積 ",
        math(String.raw`\begin{pmatrix}A, & B\end{pmatrix}w`),
        "（",
        math(String.raw`w \in \mathrm{Mat}(2,1,\mathbb{C})`),
        "）は ",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        " の数の列を ",
        math(String.raw`w`),
        " の成分 ",
        math(String.raw`w_{11}, w_{21}`),
        " に取ったもの、",
        math(String.raw`B_2\beta_1`),
        " などの ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の元と ",
        math(String.raw`\mathrm{Mat}(2,1,\mathbb{C})`),
        " の元の積は ",
        ref("mat_mult"),
        " の積である。",
      ]),
      paragraph([
        "(z) ",
        math(String.raw`T_{(V^{(-)})}(\hat{Z}_\mu)`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{(V^{(-)})}(\hat{Z}_\mu)
&= T_{S}\!\left(T_{V_2}\!\left(T_{S}(\hat{Z}_\mu)\right)\right)
   &&(\because\ \blkref{def_T_V_minus}) \\
&= T_{S}\!\left(T_{V_2}\!\left(
   (\cosh K_1)_{\mathbb{C}}\,\hat{Z}_\mu
   + \Bigl(\bigl(i\,\exp\bigl(-i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\hat{Y}_\mu\right)\right)
   &&(\because\ \blkref{T_actions_on_hat_Z_Y}\ \text{の}\ T_{S}(\hat{Z}_\mu)\ \text{の式の左の等号}) \\
&= T_{S}\!\left(T_{V_2}\!\left((\beta_1)_{11}\,\hat{Z}_\mu + (\beta_1)_{21}\,\hat{Y}_\mu\right)\right)
   &&(\because\ \beta_1\ \text{の置き方}) \\
&= T_{S}\!\left((\beta_1)_{11}\,T_{V_2}(\hat{Z}_\mu) + (\beta_1)_{21}\,T_{V_2}(\hat{Y}_\mu)\right)
   &&\bigl(\because\ \blkref{linearity_of_T}\ (M \to M_{\mathrm{col}},\ g \to V_2,\ X \to \hat{Z}_\mu,\ W \to \hat{Y}_\mu,\ a \to (\beta_1)_{11},\ b \to (\beta_1)_{21})\bigr) \\
&= T_{S}\!\left(\begin{pmatrix}T_{V_2}(\hat{Z}_\mu), & T_{V_2}(\hat{Y}_\mu)\end{pmatrix}\beta_1\right)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= T_{S}\!\left(\bigl(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}B_2\bigr)\beta_1\right)
   &&(\because\ \blkref{calc_of_TxT_hat_Z_Y}\ \text{の第 2 式}) \\
&= T_{S}\!\left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}(B_2\beta_1)\right)
   &&(\because\ \blkref{pair_of_matrices_times_matrix_times_column_associative}) \\
&= T_{S}\!\left((B_2\beta_1)_{11}\,\hat{Z}_\mu + (B_2\beta_1)_{21}\,\hat{Y}_\mu\right)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= (B_2\beta_1)_{11}\,T_{S}(\hat{Z}_\mu) + (B_2\beta_1)_{21}\,T_{S}(\hat{Y}_\mu)
   &&\bigl(\because\ \blkref{linearity_of_T}\ (M \to M_{\mathrm{col}},\ g \to S,\ X \to \hat{Z}_\mu,\ W \to \hat{Y}_\mu,\ a \to (B_2\beta_1)_{11},\ b \to (B_2\beta_1)_{21})\bigr) \\
&= \begin{pmatrix}T_{S}(\hat{Z}_\mu), & T_{S}(\hat{Y}_\mu)\end{pmatrix}(B_2\beta_1)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= \bigl(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}B_1(\theta)\bigr)(B_2\beta_1)
   &&(\because\ \blkref{calc_of_TxT_hat_Z_Y}\ \text{の第 1 式}) \\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\bigl(B_1(\theta)(B_2\beta_1)\bigr)
   &&(\because\ \blkref{pair_of_matrices_times_matrix_times_column_associative})
\end{aligned}`,
      ),
      paragraph([
        "(y) ",
        math(String.raw`T_{(V^{(-)})}(\hat{Y}_\mu)`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
T_{(V^{(-)})}(\hat{Y}_\mu)
&= T_{S}\!\left(T_{V_2}\!\left(T_{S}(\hat{Y}_\mu)\right)\right)
   &&(\because\ \blkref{def_T_V_minus}) \\
&= T_{S}\!\left(T_{V_2}\!\left(
   \Bigl(\bigl((-i)\,\exp\bigl(i(\theta)_{\mathbb{C}}\bigr)\bigr)(\sinh K_1)_{\mathbb{C}}\Bigr)\hat{Z}_\mu
   + (\cosh K_1)_{\mathbb{C}}\,\hat{Y}_\mu\right)\right)
   &&(\because\ \blkref{T_actions_on_hat_Z_Y}\ \text{の}\ T_{S}(\hat{Y}_\mu)\ \text{の式の左の等号}) \\
&= T_{S}\!\left(T_{V_2}\!\left((\beta_2)_{11}\,\hat{Z}_\mu + (\beta_2)_{21}\,\hat{Y}_\mu\right)\right)
   &&(\because\ \beta_2\ \text{の置き方}) \\
&= T_{S}\!\left((\beta_2)_{11}\,T_{V_2}(\hat{Z}_\mu) + (\beta_2)_{21}\,T_{V_2}(\hat{Y}_\mu)\right)
   &&\bigl(\because\ \blkref{linearity_of_T}\ (M \to M_{\mathrm{col}},\ g \to V_2,\ X \to \hat{Z}_\mu,\ W \to \hat{Y}_\mu,\ a \to (\beta_2)_{11},\ b \to (\beta_2)_{21})\bigr) \\
&= T_{S}\!\left(\begin{pmatrix}T_{V_2}(\hat{Z}_\mu), & T_{V_2}(\hat{Y}_\mu)\end{pmatrix}\beta_2\right)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= T_{S}\!\left(\bigl(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}B_2\bigr)\beta_2\right)
   &&(\because\ \blkref{calc_of_TxT_hat_Z_Y}\ \text{の第 2 式}) \\
&= T_{S}\!\left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}(B_2\beta_2)\right)
   &&(\because\ \blkref{pair_of_matrices_times_matrix_times_column_associative}) \\
&= T_{S}\!\left((B_2\beta_2)_{11}\,\hat{Z}_\mu + (B_2\beta_2)_{21}\,\hat{Y}_\mu\right)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= (B_2\beta_2)_{11}\,T_{S}(\hat{Z}_\mu) + (B_2\beta_2)_{21}\,T_{S}(\hat{Y}_\mu)
   &&\bigl(\because\ \blkref{linearity_of_T}\ (M \to M_{\mathrm{col}},\ g \to S,\ X \to \hat{Z}_\mu,\ W \to \hat{Y}_\mu,\ a \to (B_2\beta_2)_{11},\ b \to (B_2\beta_2)_{21})\bigr) \\
&= \begin{pmatrix}T_{S}(\hat{Z}_\mu), & T_{S}(\hat{Y}_\mu)\end{pmatrix}(B_2\beta_2)
   &&(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}) \\
&= \bigl(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}B_1(\theta)\bigr)(B_2\beta_2)
   &&(\because\ \blkref{calc_of_TxT_hat_Z_Y}\ \text{の第 1 式}) \\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\bigl(B_1(\theta)(B_2\beta_2)\bigr)
   &&(\because\ \blkref{pair_of_matrices_times_matrix_times_column_associative})
\end{aligned}`,
      ),
      paragraph([
        "(z)・(y) の鎖を並べ、主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\left(T_{(V^{(-)})}(\hat{Z}_\mu),\ T_{(V^{(-)})}(\hat{Y}_\mu)\right) \\
&= \Bigl(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\bigl(B_1(\theta)(B_2\beta_1)\bigr),\
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\bigl(B_1(\theta)(B_2\beta_2)\bigr)\Bigr)
   &&(\because\ \text{(z)・(y) の鎖}) \\
&= \Bigl(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\bigl(\bigl(B_1(\theta)B_2\bigr)\beta_1\bigr),\
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\bigl(\bigl(B_1(\theta)B_2\bigr)\beta_2\bigr)\Bigr)
   &&(\because\ \blkref{mat_mult_associative}\ \text{を 2 成分へ同時適用}) \\
&= \left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\bigl(\bigl(B_1(\theta)B_2\bigr)\beta_1\bigr)_{11} \\ \bigl(\bigl(B_1(\theta)B_2\bigr)\beta_1\bigr)_{21}\end{pmatrix},\
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\bigl(\bigl(B_1(\theta)B_2\bigr)\beta_2\bigr)_{11} \\ \bigl(\bigl(B_1(\theta)B_2\bigr)\beta_2\bigr)_{21}\end{pmatrix}\right)
   &&(\because\ \text{準備の}\ \begin{pmatrix}A, & B\end{pmatrix}w\ \text{の約束を 2 成分へ同時適用}) \\
&= \left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\sum_{l=1}^{2} \bigl(B_1(\theta)B_2\bigr)_{1l}(\beta_1)_{l1} \\ \sum_{l=1}^{2} \bigl(B_1(\theta)B_2\bigr)_{2l}(\beta_1)_{l1}\end{pmatrix},\
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\sum_{l=1}^{2} \bigl(B_1(\theta)B_2\bigr)_{1l}(\beta_2)_{l1} \\ \sum_{l=1}^{2} \bigl(B_1(\theta)B_2\bigr)_{2l}(\beta_2)_{l1}\end{pmatrix}\right)
   &&(\because\ \blkref{mat_mult}\ \text{を 4 成分へ同時適用}) \\
&= \left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\sum_{l=1}^{2} \bigl(B_1(\theta)B_2\bigr)_{1l}\bigl(B_1(\theta)\bigr)_{l1} \\ \sum_{l=1}^{2} \bigl(B_1(\theta)B_2\bigr)_{2l}\bigl(B_1(\theta)\bigr)_{l1}\end{pmatrix},\
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\sum_{l=1}^{2} \bigl(B_1(\theta)B_2\bigr)_{1l}\bigl(B_1(\theta)\bigr)_{l2} \\ \sum_{l=1}^{2} \bigl(B_1(\theta)B_2\bigr)_{2l}\bigl(B_1(\theta)\bigr)_{l2}\end{pmatrix}\right)
   &&\bigl(\because\ (\beta_j)_{l1} = \bigl(B_1(\theta)\bigr)_{lj}\bigr) \\
&= \left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\bigl(\bigl(B_1(\theta)B_2\bigr)B_1(\theta)\bigr)_{11} \\ \bigl(\bigl(B_1(\theta)B_2\bigr)B_1(\theta)\bigr)_{21}\end{pmatrix},\
   \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \begin{pmatrix}\bigl(\bigl(B_1(\theta)B_2\bigr)B_1(\theta)\bigr)_{12} \\ \bigl(\bigl(B_1(\theta)B_2\bigr)B_1(\theta)\bigr)_{22}\end{pmatrix}\right)
   &&(\because\ \blkref{mat_mult}\ \text{を 4 成分へ同時適用}) \\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\bigl(\bigl(B_1(\theta)B_2\bigr)B_1(\theta)\bigr)
   &&(\because\ \blkref{def_pair_of_matrices_times_two_by_two_matrix}) \\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}A(\theta_\mu)
   &&\bigl(\because\ \blkref{factorization_of_A_theta_general}\ (\theta \to \theta_\mu \in \mathbb{R})\bigr)
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [
        MOVED_FROM_INTEGER_NOTE + " (+) の側の T_V_plus_check_Z_Y と同じ筋で、H_1^{(+)}・Ž_μ・Y̌_μ・θ̃_μ を H_1^{(−)}・Ẑ_μ・Ŷ_μ・θ_μ に替えた。(+) の側が使う linearity_of_T_on_check_Z_Y・linearity_of_T_V2（linearity_of_T の当てはめだけの主張）に当たる主張は置かず、linearity_of_T を直接引いた。",
      ] },
  },
  {
    id: "minus_sector_claim_relation_of_gamma_2_general_theta",
    kind: "claim",
    title: {
      tex: String.raw`\gamma_2(-\theta) = -\overline{\gamma_2(\theta)} \text{ と } \gamma_2(\theta)\gamma_2(-\theta) = (-|\gamma_2(\theta)|^2)_{\mathbb{C}}\ (\theta \in \mathbb{R})`,
    },
    labels: ["relation_of_gamma_2_general_theta"],
    lean: ["Ising2D.relation_of_gamma_2_general_theta"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " を考える。このとき",
      ]),
      displayMath(
        String.raw`\text{(1)}\quad \gamma_2(-\theta) = -\overline{\gamma_2(\theta)},
\qquad
\text{(2)}\quad \gamma_2(\theta)\,\gamma_2(-\theta)
= \left(-\left|\gamma_2(\theta)\right|^2\right)_{\mathbb{C}}`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`\left|\gamma_2(\theta)\right| \in \mathbb{R}_{\geq 0}`),
        " は ",
        ref("def_complex_absolute_value"),
        " の絶対値、二乗は ",
        ref("def_power_of_real_number"),
        " の冪（",
        math(String.raw`m = 2`),
        "）、",
        math(String.raw`r_{\mathbb{C}}`),
        "（",
        math(String.raw`r \in \mathbb{R}`),
        "）は ",
        ref("inclusion_rr_to_cc"),
        " の像である）。この主張は ",
        math(String.raw`\gamma_2(\theta) = 0_{\mathbb{C}}`),
        " の場合も含む。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`\theta \in \mathbb{R}`),
        " であり、以下の共役の計算はこの実数性を使う。",
        math(String.raw`c_1, c_2, s_1, s_2^* \in \mathbb{R}`),
        " は ",
        ref("def_transfer_matrix_symbols"),
        "、",
        math(String.raw`\cos\theta, \sin\theta, \cos(-\theta), \sin(-\theta) \in \mathbb{R}`),
        " は ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の ",
        math(String.raw`\cos, \sin`),
        " の値である。これらの実数が ",
        math(String.raw`\mathbb{C}`),
        " の式に現れるときは、",
        ref("def_gamma1_gamma2_of_theta"),
        " の書き方に従い ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`r_{\mathbb{C}}`),
        " として読み、像の記号を省く。",
        math(String.raw`r, r' \in \mathbb{R}`),
        " について ",
        math(String.raw`r_{\mathbb{C}}r'_{\mathbb{C}} = (rr')_{\mathbb{C}}`),
        "（",
        ref("real_inclusion_preserves_product"),
        "）なので、",
        math(String.raw`c_1\cos\theta`),
        "・",
        math(String.raw`s_1c_2`),
        " も実数の像である。複素共役は ",
        ref("def_complex_conjugate"),
        "、",
        math(String.raw`-z`),
        " は ",
        ref("multiply_by_minus_one"),
        "、差は ",
        ref("def_complex_difference"),
        " のものとする。",
        math(String.raw`-i\theta`),
        " は ",
        math(String.raw`-(i\theta)`),
        " と読む。",
      ]),
      paragraph([
        "第一に、",
        math(String.raw`i = (0,1)`),
        "（",
        ref("def_imaginary_unit"),
        "）の複素共役と、",
        math(String.raw`\exp(i\theta)`),
        " の複素共役を求める。",
      ]),
      displayMath(String.raw`\begin{aligned}
\bar i
&= \overline{(0,1)}
&&(\because\ \blkref{def_imaginary_unit})\\
&= (0,-1)
&&(\because\ \blkref{def_complex_conjugate})\\
&= \bigl(0,\ (-1)\cdot 1\bigr)
&&\bigl(\because\ 1\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ x\cdot 1 = x\ (x \to -1)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&= \bigl(0,\ (-1)\cdot 1 + 0\bigr)
&&\bigl(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to (-1)\cdot 1)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&= \bigl(0 - 0,\ (-1)\cdot 1 + 0\bigr)
&&\bigl(\because\ \blkref{real_minus_zero_is_self}\ (a \to 0)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((-1)\cdot 0 - 0,\ (-1)\cdot 1 + 0\cdot 0\bigr)
&&\bigl(\because\ \blkref{real_times_zero_is_zero}\ \text{を 2 箇所へ}\ (x \to -1,\ x \to 0)\ \text{右辺から左辺へ}\bigr)\\
&= \bigl((-1)\cdot 0 - 0\cdot 1,\ (-1)\cdot 1 + 0\cdot 0\bigr)
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 1)\ \text{を右辺から左辺へ}\bigr)\\
&= (-1,0)(0,1)
&&(\because\ \blkref{definition_of_cc}\ \text{の積})\\
&= (-1_{\mathbb{C}})(0,1)
&&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の}\ (-1)_{\mathbb{C}} = (-1,0))\\
&= (-1_{\mathbb{C}})\,i
&&(\because\ \blkref{def_imaginary_unit})\\
&= -i
&&(\because\ \blkref{multiply_by_minus_one})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\overline{\exp(i\theta)}
&= \overline{\cos\theta + i\sin\theta}
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の Euler の公式})\\
&= \overline{\cos\theta} + \overline{i\sin\theta}
&&(\because\ \blkref{complex_conjugate_of_sum}\ \text{を}\ m = 2\ \text{で})\\
&= \overline{\cos\theta} + \bar i\;\overline{\sin\theta}
&&(\because\ \blkref{complex_conjugate_of_product})\\
&= \cos\theta + \bar i\sin\theta
&&(\because\ \blkref{complex_conjugate_of_real_inclusion}\ \text{を 2 箇所へ})\\
&= \cos\theta + (-i)\sin\theta
&&(\because\ \text{上の}\ \bar i = -i)\\
&= \cos\theta + \bigl(-(i\sin\theta)\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ (-x)y = -(xy)\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ x \to i,\ y \to \sin\theta\bigr)\\
&= \cos\theta - i\sin\theta
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ})\\
&= \exp(-i\theta)
&&(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "第二に、",
        math(String.raw`\gamma_2(-\theta)`),
        " を ",
        math(String.raw`\theta`),
        " の量で書く。",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(-\theta)
&= i\,\exp(i(-\theta))\,s_2^*\bigl(c_1\cos(-\theta) - i\sin(-\theta) - s_1c_2\bigr)
&&(\because\ \blkref{def_gamma1_gamma2_of_theta}\ \text{を}\ -\theta \in \mathbb{R}\ \text{に適用})\\
&= i\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos(-\theta) - i\sin(-\theta) - s_1c_2\bigr)
&&(\because\ \blkref{i_times_negated_real_is_negation_of_i_times})\\
&= i\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos\theta - i\sin(-\theta) - s_1c_2\bigr)
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の偶奇性の}\ \cos(-\theta) = \cos\theta\ \text{の両辺の}\ \blkref{inclusion_rr_to_cc}\ \text{の像}\bigr)\\
&= i\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos\theta - i(-\sin\theta) - s_1c_2\bigr)
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の偶奇性の}\ \sin(-\theta) = -\sin\theta\ \text{の両辺の}\ \blkref{inclusion_rr_to_cc}\ \text{の像}\bigr)\\
&= i\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos\theta - \bigl(-(i\sin\theta)\bigr) - s_1c_2\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ (\theta \to \sin\theta)\bigr)\\
&= i\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos\theta + i\sin\theta - s_1c_2\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ a - (-b) = a + b\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ a \to c_1\cos\theta,\ b \to i\sin\theta\bigr)
\end{aligned}`),
      paragraph([
        "第三に、",
        math(String.raw`\overline{\gamma_2(\theta)}`),
        " を 1 段ずつ計算する。",
      ]),
      displayMath(String.raw`\begin{aligned}
\overline{\gamma_2(\theta)}
&= \overline{i\,\exp(i\theta)\,s_2^*\bigl(c_1\cos\theta - i\sin\theta - s_1c_2\bigr)}
&&(\because\ \blkref{def_gamma1_gamma2_of_theta})\\
&= \overline{i\,\exp(i\theta)\,s_2^*}\;\overline{\bigl(c_1\cos\theta - i\sin\theta - s_1c_2\bigr)}
&&(\because\ \blkref{complex_conjugate_of_product})\\
&= \overline{i\,\exp(i\theta)}\;\overline{s_2^*}\;\overline{\bigl(c_1\cos\theta - i\sin\theta - s_1c_2\bigr)}
&&(\because\ \blkref{complex_conjugate_of_product})\\
&= \bar i\;\overline{\exp(i\theta)}\;\overline{s_2^*}\;\overline{\bigl(c_1\cos\theta - i\sin\theta - s_1c_2\bigr)}
&&(\because\ \blkref{complex_conjugate_of_product})\\
&= (-i)\;\overline{\exp(i\theta)}\;\overline{s_2^*}\;\overline{\bigl(c_1\cos\theta - i\sin\theta - s_1c_2\bigr)}
&&(\because\ \text{上の}\ \bar i = -i)\\
&= (-i)\,\exp(-i\theta)\;\overline{s_2^*}\;\overline{\bigl(c_1\cos\theta - i\sin\theta - s_1c_2\bigr)}
&&(\because\ \text{上の}\ \overline{\exp(i\theta)} = \exp(-i\theta))\\
&= (-i)\,\exp(-i\theta)\,s_2^*\;\overline{\bigl(c_1\cos\theta - i\sin\theta - s_1c_2\bigr)}
&&(\because\ \blkref{complex_conjugate_of_real_inclusion})\\
&= (-i)\,\exp(-i\theta)\,s_2^*\bigl(\overline{c_1\cos\theta - i\sin\theta} - \overline{s_1c_2}\bigr)
&&(\because\ \blkref{complex_conjugate_of_difference})\\
&= (-i)\,\exp(-i\theta)\,s_2^*\bigl(\overline{c_1\cos\theta} - \overline{i\sin\theta} - \overline{s_1c_2}\bigr)
&&(\because\ \blkref{complex_conjugate_of_difference})\\
&= (-i)\,\exp(-i\theta)\,s_2^*\bigl(\overline{c_1\cos\theta} - \bar i\;\overline{\sin\theta} - \overline{s_1c_2}\bigr)
&&(\because\ \blkref{complex_conjugate_of_product})\\
&= (-i)\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos\theta - \bar i\sin\theta - s_1c_2\bigr)
&&(\because\ \blkref{complex_conjugate_of_real_inclusion}\ \text{を 3 箇所へ})\\
&= (-i)\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos\theta - (-i)\sin\theta - s_1c_2\bigr)
&&(\because\ \text{上の}\ \bar i = -i)\\
&= (-i)\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos\theta - \bigl(-(i\sin\theta)\bigr) - s_1c_2\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ (-x)y = -(xy)\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ x \to i,\ y \to \sin\theta\bigr)\\
&= (-i)\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos\theta + i\sin\theta - s_1c_2\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ a - (-b) = a + b\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ a \to c_1\cos\theta,\ b \to i\sin\theta\bigr)\\
&= \bigl(-(i\,\exp(-i\theta))\bigr)\,s_2^*\bigl(c_1\cos\theta + i\sin\theta - s_1c_2\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ (-x)y = -(xy)\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ x \to i,\ y \to \exp(-i\theta)\bigr)\\
&= \bigl(-(i\,\exp(-i\theta)\,s_2^*)\bigr)\bigl(c_1\cos\theta + i\sin\theta - s_1c_2\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ (-x)y = -(xy)\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ x \to i\,\exp(-i\theta),\ y \to s_2^*\bigr)\\
&= -\Bigl(i\,\exp(-i\theta)\,s_2^*\bigl(c_1\cos\theta + i\sin\theta - s_1c_2\bigr)\Bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ (-x)y = -(xy)\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ x \to i\,\exp(-i\theta)\,s_2^*,\ y \to c_1\cos\theta + i\sin\theta - s_1c_2\bigr)\\
&= -\gamma_2(-\theta)
&&(\because\ \text{上の}\ \gamma_2(-\theta)\ \text{の表示})
\end{aligned}`),
      paragraph([
        "(1) 主張 (1) の左辺から始める。",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(-\theta)
&= -\bigl(-\gamma_2(-\theta)\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{で}\ -(-z) = z\ \text{（}\mathbb{C}\ \text{は体 }\blkref{complex_numbers_form_a_field}\text{）}\text{の}\ z \to \gamma_2(-\theta)\ \text{を右辺から左辺へ}\bigr)\\
&= -\overline{\gamma_2(\theta)}
&&(\because\ \text{上の}\ \overline{\gamma_2(\theta)} = -\gamma_2(-\theta))
\end{aligned}`),
      paragraph([
        "(2) 主張 (2) の左辺から始める。",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta)\gamma_2(-\theta)
&= \gamma_2(\theta)\left(-\overline{\gamma_2(\theta)}\right)
&&(\because\ (1))\\
&= \gamma_2(\theta)\left((-1_{\mathbb{C}})\,\overline{\gamma_2(\theta)}\right)
&&(\because\ \blkref{multiply_by_minus_one})\\
&= \left(\gamma_2(\theta)(-1_{\mathbb{C}})\right)\overline{\gamma_2(\theta)}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \left((-1_{\mathbb{C}})\,\gamma_2(\theta)\right)\overline{\gamma_2(\theta)}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (-1_{\mathbb{C}})\left(\gamma_2(\theta)\,\overline{\gamma_2(\theta)}\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (-1_{\mathbb{C}})\left(\overline{\gamma_2(\theta)}\,\gamma_2(\theta)\right)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (-1_{\mathbb{C}})\left(\left|\gamma_2(\theta)\right|^2\right)_{\mathbb{C}}
&&(\because\ \blkref{complex_conjugate_times_self})\\
&= \left((-1)\left|\gamma_2(\theta)\right|^2\right)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= \left(-\left|\gamma_2(\theta)\right|^2\right)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{で}\ (-1)a = -a\ \text{（}\mathbb{R}\ \text{は体 }\blkref{set_and_algebra_notation}\text{）}\text{の}\ a \to \left|\gamma_2(\theta)\right|^2\bigr)
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の relation_of_gamma_2_theta_tilde の証明は θ̃_μ の実数性だけを使い、(1)・(2) の等式は γ_2 の非零性を使わない。零モードで γ_2(θ_M) = 0 となる場合も扱うため、その部分を一般の θ ∈ ℝ について切り出した。ノートの relation_of_gamma_2（記録）の (1)・(2) にあたる。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: cos θ + i sin θ = exp(iθ) を euler_formula_cos_sin から逆算していた最初の段を除き、real_cos_sin_and_pi_used_without_proof の Euler の公式を直接引いた。cos_of_negated_real・sin_of_negated_real の参照を同じ定理の偶奇性の両辺の inclusion_rr_to_cc の像に替えた。段の番号を詰めた。", "2026-12-13: 第一の exp(iθ) の共役の鎖の最後の行 = exp(−iθ) は exp_of_negative_i_real_as_cos_minus_i_sin を右辺から左辺へ使っているので、(+) の側と同じくそう書いた。"] },
  },
  {
    id: "minus_sector_claim_relation_of_gamma_2_nonzero_general_theta",
    kind: "claim",
    title: {
      tex: String.raw`\gamma_2(\theta) \neq 0 \text{ のときの } |\gamma_2(\theta)| > 0 \text{ と } \gamma_2(-\theta) \neq 0`,
    },
    labels: ["relation_of_gamma_2_nonzero_general_theta"],
    lean: ["Ising2D.relation_of_gamma_2_nonzero_general_theta"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。このとき",
      ]),
      displayMath(String.raw`\text{(1)}\quad \left|\gamma_2(\theta)\right| > 0`),
      paragraph([
        "が成り立つ（",
        math(String.raw`\left|\gamma_2(\theta)\right| \in \mathbb{R}_{\geq 0}`),
        " は ",
        ref("def_complex_absolute_value"),
        " の絶対値）。また (2) ",
        math(String.raw`\gamma_2(-\theta) \neq 0_{\mathbb{C}}`),
        "。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        ref("relation_of_gamma_2_general_theta"),
        " (1) の両辺の符号を反転すると、",
        math(String.raw`\mathbb{C}`),
        " で ",
        math(String.raw`-(-z) = z`),
        "（",
        ref("complex_numbers_form_a_field"),
        "）により ",
        math(String.raw`\overline{\gamma_2(\theta)} = -\gamma_2(-\theta)`),
        " を得る。以下「上の ",
        math(String.raw`\overline{\gamma_2(\theta)} = -\gamma_2(-\theta)`),
        "」はこれを指す。",
      ]),
      paragraph([
        "(1) ",
        ref("def_complex_absolute_value"),
        " より ",
        math(String.raw`|\gamma_2(\theta)| \in \mathbb{R}_{\geq 0}`),
        "、",
        "仮定の ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " と ",
        ref("abs_basic_properties"),
        " (2) より ",
        math(String.raw`|\gamma_2(\theta)| \neq 0`),
        " なので、",
        math(String.raw`|\gamma_2(\theta)| > 0`),
        " である。",
      ]),
      paragraph([
        "(2) ",
        math(String.raw`\gamma_2(-\theta) \neq 0_{\mathbb{C}}`),
        " を背理法で示す。",
        math(String.raw`\gamma_2(-\theta) = 0_{\mathbb{C}}`),
        " と仮定すると、",
        math(String.raw`\gamma_2(\theta) = (x,y)`),
        " と成分で書いて",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta)
&= (x,y)
&&(\because\ \text{成分の置き方})\\
&= \bigl(x,-(-y)\bigr)
&&\bigl(\because\ \mathbb{R}\ \text{で}\ -(-a) = a\ \text{（}\mathbb{R}\ \text{は体 }\blkref{set_and_algebra_notation}\text{）}\text{の}\ a \to y\ \text{を右辺から左辺へ}\bigr)\\
&= \overline{(x,-y)}
&&(\because\ \blkref{def_complex_conjugate})\\
&= \overline{\overline{(x,y)}}
&&(\because\ \blkref{def_complex_conjugate})\\
&= \overline{\overline{\gamma_2(\theta)}}
&&(\because\ \text{成分の置き方})\\
&= \overline{-\gamma_2(-\theta)}
&&(\because\ \text{上の}\ \overline{\gamma_2(\theta)} = -\gamma_2(-\theta))\\
&= \overline{-0_{\mathbb{C}}}
&&(\because\ \text{仮定}\ \gamma_2(-\theta) = 0_{\mathbb{C}})\\
&= \overline{(-1_{\mathbb{C}})\,0_{\mathbb{C}}}
&&(\because\ \blkref{multiply_by_minus_one})\\
&= \overline{0_{\mathbb{C}}}
&&(\because\ \blkref{complex_times_zero_is_zero})\\
&= 0_{\mathbb{C}}
&&(\because\ \blkref{complex_conjugate_of_real_inclusion}\ \text{を}\ r = 0\ \text{で})
\end{aligned}`),
      paragraph([
        "となり、仮定 ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " に反する。よって ",
        math(String.raw`\gamma_2(-\theta) \neq 0_{\mathbb{C}}`),
        " である。",
      ]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の relation_of_gamma_2_theta_tilde の不等式と (3)〜(5)、γ_2(−θ̃_μ) ≠ 0 の証明は、γ_2(θ̃_μ) ≠ 0（gamma_2_theta_tilde_nonzero）だけを使う。その部分を、非零性を仮定とする一般の θ ∈ ℝ の主張として切り出した。", "2026-12-13: どのブロックも使わない (3)（arg^{[0,2π)}(γ_2(θ)γ_2(−θ)) = π）と、その証明の段（角度 π の整数の文と (3) の主の鎖）を、参照用ノート note_minus_sector_relation_of_gamma_2_nonzero_general_theta_unused_item_arg_pi へ移した（ゴール台帳の本文の段のルール「本文に置くもの」）。r の置き方と φ_polar((−r)_C) の鎖は (4)(5) が使うので残し、段の見出しを「(4)(5) の準備」にした。(4)(5) の番号は変えていない。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: 複素数の平方根（def_sqrt_cc・sqrt_expansion_via_polar・偏角）を本文から外したので、(4) を |γ_2(θ)| > 0（abs_basic_properties (2) から）にし、(5)（√(−ab) = r 等）と −|γ_2(θ)|² < 0 の主張とその証明を除いた。γ_2(−θ) ≠ 0 は残した。除いた経路は参照用ノートへ移す必要がある（呼び出し元へ報告）。", "2026-12-13: 項目が (4) だけだったので、|γ_2(θ)| > 0 を (1)、γ_2(−θ) ≠ 0 を (2) と番号を付け直した。(4) を引く箇所を (1) に直した。"] },
  },
  {
    id: "minus_sector_claim_det_A_general_theta",
    kind: "claim",
    title: { tex: String.raw`\gamma_1(\theta)^2 + \gamma_2(\theta)\gamma_2(-\theta) = 1` },
    labels: ["det_A_general_theta"],
    lean: ["Ising2D.det_A_general_theta", "Ising2D.DetAGeneralTheta.complex_I_mul_I_chain", "Ising2D.DetAGeneralTheta.complex_cos_add_I_mul_sin_chain", "Ising2D.DetAGeneralTheta.complex_neg_neg_chain", "Ising2D.DetAGeneralTheta.complex_sub_I_mul_mul_add_I_mul", "Ising2D.DetAGeneralTheta.complex_sub_sq_chain", "Ising2D.DetAGeneralTheta.cos_sq_add_sin_sq_complex_chain", "Ising2D.DetAGeneralTheta.exp_I_mul_exp_neg_I_mul", "Ising2D.DetAGeneralTheta.gamma2_a0_form", "Ising2D.DetAGeneralTheta.gamma2_mul_gamma2_neg_sin_form", "Ising2D.DetAGeneralTheta.gamma2_neg_a0_form"],
    statement: [
      paragraph([ref("def_transfer_matrix_symbols"), " の記号のもと ", math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`), "、", math(String.raw`\theta \in \mathbb{R}`), " について（", math(String.raw`\gamma_2(\theta) = 0_{\mathbb{C}}`), " の場合も含む）、"]),
      displayMath(String.raw`\gamma_1(\theta)^2 + \gamma_2(\theta)\gamma_2(-\theta) = 1`),
      paragraph(["が成り立つ（", math(String.raw`\mathbb{C}`), " の等式。実数の値は ", ref("inclusion_rr_to_cc"), " の像として読む）。", ref("relation_of_gamma_2_general_theta"), " (2) と合わせて"]),
      displayMath(String.raw`\gamma_1(\theta)^2 = 1 + \left|\gamma_2(\theta)\right|^2`),
      paragraph(["を得る（", math(String.raw`\mathbb{R}`), " の等式）。絶対値は ", ref("def_complex_absolute_value"), "、二乗は ", ref("def_power_of_real_number"), " の冪である。"]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`\theta \in \mathbb{R}`),
        " である。",
        math(String.raw`c_1, s_1, c_2, c_2^*, s_2^* \in \mathbb{R}`),
        " は ",
        ref("def_indexed_hyperbolic_abbreviations"),
        " の略記、",
        math(String.raw`u := \cos\theta \in \mathbb{R}`),
        "・",
        math(String.raw`v := \sin\theta \in \mathbb{R}`),
        " は ",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の ",
        math(String.raw`\cos, \sin`),
        " の値、",
        math(String.raw`a_0 := c_1u - s_1c_2 \in \mathbb{R}`),
        "、",
        math(String.raw`r := \left|\gamma_2(\theta)\right| \in \mathbb{R}`),
        "（",
        ref("def_complex_absolute_value"),
        "）とおく。",
        math(String.raw`i = (0_{\mathbb{R}}, 1_{\mathbb{R}})`),
        " は ",
        ref("def_imaginary_unit"),
        " の虚数単位、",
        math(String.raw`e_+ := \exp(i\theta) \in \mathbb{C}`),
        "・",
        math(String.raw`e_- := \exp(-i\theta) \in \mathbb{C}`),
        " とする。",
        math(String.raw`e_-`),
        " の ",
        math(String.raw`-i\theta`),
        " は、",
        ref("exp_of_negative_i_real_as_cos_minus_i_sin"),
        "・",
        ref("def_A_theta"),
        " の読みのとおり ",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`-(i\theta)`),
        " である。実数が ",
        math(String.raw`\mathbb{C}`),
        " の式に現れるときは、",
        ref("def_gamma1_gamma2_of_theta"),
        " の書き方に従い ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`x_{\mathbb{C}}`),
        " として読み、像の記号を省く。",
        math(String.raw`x, y \in \mathbb{R}`),
        " について ",
        math(String.raw`x_{\mathbb{C}}y_{\mathbb{C}} = (xy)_{\mathbb{C}}`),
        "（",
        ref("real_inclusion_preserves_product"),
        "）、",
        math(String.raw`x_{\mathbb{C}} + y_{\mathbb{C}} = (x+y)_{\mathbb{C}}`),
        "（",
        ref("real_inclusion_preserves_sum"),
        "）、",
        math(String.raw`x_{\mathbb{C}} - y_{\mathbb{C}} = (x-y)_{\mathbb{C}}`),
        "（",
        ref("real_inclusion_preserves_difference"),
        "）なので、実数の和・差・積の像は像の和・差・積である。",
        math(String.raw`\mathbb{C}`),
        " の和と積の結合律・可換律・分配律・単位元・零元・加法逆元・乗法の逆元は ",
        ref("complex_numbers_form_a_field"),
        " による。",
        math(String.raw`w \neq 0_{\mathbb{C}}`),
        " について ",
        math(String.raw`w^{-1}`),
        " はその乗法の逆元であり、商は ",
        ref("def_complex_quotient"),
        " の ",
        math(String.raw`z/w = z\,w^{-1}`),
        " である。",
        math(String.raw`2_{\mathbb{C}} = (2,0)`),
        "、",
        math(String.raw`i = (0,1)`),
        "、",
        math(String.raw`2_{\mathbb{C}}\,i = (2\cdot 0 - 0\cdot 1,\ 2\cdot 1 + 0\cdot 0) = (0,2)`),
        "（",
        ref("definition_of_cc"),
        " の積）は、いずれも成分の一つが ",
        math(String.raw`0`),
        " でないので ",
        math(String.raw`0_{\mathbb{C}} = (0,0)`),
        " と異なり、逆元を持つ。",
      ]),
      paragraph([
        "第一に、",
        math(String.raw`-(-z) = z`),
        "（",
        math(String.raw`z \in \mathbb{C}`),
        "）、",
        math(String.raw`ii = -1_{\mathbb{C}}`),
        "、",
        math(String.raw`e_+e_- = 1_{\mathbb{C}}`),
        "、",
        math(String.raw`x, y \in \mathbb{C}`),
        " についての ",
        math(String.raw`(x - iy)(x + iy) = x^2 + y^2`),
        " と ",
        math(String.raw`(x - y)^2 = x^2 - 2_{\mathbb{C}}(xy) + y^2`),
        "、",
        math(String.raw`u^2 + v^2 = 1_{\mathbb{C}}`),
        " を示す。",
      ]),
      displayMath(String.raw`\begin{aligned}
-(-z)
&= (-1_{\mathbb{C}})\bigl((-1_{\mathbb{C}})z\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ})\\
&= \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)z
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \bigl((-1)(-1)\bigr)_{\mathbb{C}}\,z
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= 1_{\mathbb{C}}\,z
&&(\because\ \blkref{real_negation_times_negation_is_product}\ \text{と}\ 1\cdot 1 = 1)\\
&= z
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
ii
&= -1_{\mathbb{C}}
&&(\because\ \blkref{i_times_i_is_minus_one_in_cc})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
e_+e_-
&= \exp(i\theta)\exp(-i\theta)
&&(\because\ e_\pm\ \text{の定義})\\
&= \exp\bigl(i\theta + (-i\theta)\bigr)
&&(\because\ \blkref{scalar_exp_product}\ \text{を}\ K = \mathbb{C}\ \text{で})\\
&= \exp(0_{\mathbb{C}})
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法逆元})\\
&= 1_{\mathbb{C}}
&&(\because\ \blkref{scalar_exp_zero}\ \text{を}\ K = \mathbb{C}\ \text{で})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(x - iy)(x + iy)
&= \bigl(x + (-(iy))\bigr)(x + iy)
&&(\because\ \blkref{def_complex_difference})\\
&= \bigl(x + (-1_{\mathbb{C}})(iy)\bigr)(x + iy)
&&(\because\ \blkref{multiply_by_minus_one})\\
&= x(x + iy) + \bigl((-1_{\mathbb{C}})(iy)\bigr)(x + iy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律（外側の積へ）})\\
&= \bigl(xx + x(iy)\bigr) + \Bigl(\bigl((-1_{\mathbb{C}})(iy)\bigr)x + \bigl((-1_{\mathbb{C}})(iy)\bigr)(iy)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を 2 箇所へ（内側の積へ）})\\
&= xx + x(iy) + \bigl((-1_{\mathbb{C}})(iy)\bigr)x + \bigl((-1_{\mathbb{C}})(iy)\bigr)(iy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ})\\
&= xx + (iy)x + (-1_{\mathbb{C}})\bigl((iy)x\bigr) + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= xx + \Bigl((iy)x + (-1_{\mathbb{C}})\bigl((iy)x\bigr)\Bigr) + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&= xx + \Bigl((iy)x + \bigl(-((iy)x)\bigr)\Bigr) + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})\\
&= xx + 0_{\mathbb{C}} + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法逆元})\\
&= xx + (-1_{\mathbb{C}})\bigl((iy)(iy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})\\
&= xx + (-1_{\mathbb{C}})\bigl((ii)(yy)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= xx + (-1_{\mathbb{C}})\bigl((-1_{\mathbb{C}})(yy)\bigr)
&&(\because\ \text{上の}\ ii = -1_{\mathbb{C}})\\
&= xx + \bigl(-(-(yy))\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ右辺から左辺へ})\\
&= xx + yy
&&(\because\ \text{上の}\ -(-z) = z)\\
&= x^2 + y^2
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 2 箇所へ右辺から左辺へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(x - y)^2
&= (x - y)(x - y)
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz)\\
&= \bigl(x + (-y)\bigr)\bigl(x + (-y)\bigr)
&&(\because\ \blkref{def_complex_difference}\ \text{を 2 箇所へ})\\
&= \bigl(x + (-1_{\mathbb{C}})y\bigr)\bigl(x + (-1_{\mathbb{C}})y\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ})\\
&= x\bigl(x + (-1_{\mathbb{C}})y\bigr) + \bigl((-1_{\mathbb{C}})y\bigr)\bigl(x + (-1_{\mathbb{C}})y\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律（外側の積へ）})\\
&= \Bigl(xx + x\bigl((-1_{\mathbb{C}})y\bigr)\Bigr) + \Bigl(\bigl((-1_{\mathbb{C}})y\bigr)x + \bigl((-1_{\mathbb{C}})y\bigr)\bigl((-1_{\mathbb{C}})y\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を 2 箇所へ（内側の積へ）})\\
&= xx + x\bigl((-1_{\mathbb{C}})y\bigr) + \bigl((-1_{\mathbb{C}})y\bigr)x + \bigl((-1_{\mathbb{C}})y\bigr)\bigl((-1_{\mathbb{C}})y\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ})\\
&= xx + (-1_{\mathbb{C}})(xy) + (-1_{\mathbb{C}})(xy) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)(yy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= xx + \bigl((-1_{\mathbb{C}})(xy) + (-1_{\mathbb{C}})(xy)\bigr) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)(yy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&= xx + \bigl((-1_{\mathbb{C}}) + (-1_{\mathbb{C}})\bigr)(xy) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)(yy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を右辺から左辺へ})\\
&= xx + \bigl((-1) + (-1)\bigr)_{\mathbb{C}}(xy) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)(yy)
&&(\because\ \blkref{real_inclusion_preserves_finite_sum}\ \text{を}\ m = 2\ \text{で})\\
&= xx + \bigl((-1) + (-1)\bigr)_{\mathbb{C}}(xy) + \bigl((-1)(-1)\bigr)_{\mathbb{C}}(yy)
&&(\because\ \blkref{real_inclusion_preserves_product})\\
&= xx + \bigl((-1)\cdot 2\bigr)_{\mathbb{C}}(xy) + 1_{\mathbb{C}}(yy)
&&(\because\ \mathbb{R}\ \text{の四則と、}\blkref{real_negation_times_negation_is_product}\ \text{と}\ 1\cdot 1 = 1)\\
&= xx + \bigl((-1_{\mathbb{C}})\,2_{\mathbb{C}}\bigr)(xy) + 1_{\mathbb{C}}(yy)
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ})\\
&= xx + (-1_{\mathbb{C}})\bigl(2_{\mathbb{C}}(xy)\bigr) + 1_{\mathbb{C}}(yy)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= xx + (-1_{\mathbb{C}})\bigl(2_{\mathbb{C}}(xy)\bigr) + yy
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= xx + \bigl(-\bigl(2_{\mathbb{C}}(xy)\bigr)\bigr) + yy
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})\\
&= xx - 2_{\mathbb{C}}(xy) + yy
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ})\\
&= x^2 - 2_{\mathbb{C}}(xy) + y^2
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 2 箇所へ右辺から左辺へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
u^2 + v^2
&= (u - iv)(u + iv)
&&(\because\ \text{上の}\ (x - iy)(x + iy) = x^2 + y^2\ \text{を}\ x = u,\ y = v\ \text{で右辺から左辺へ})\\
&= e_-\,(u + iv)
&&(\because\ \blkref{exp_of_negative_i_real_as_cos_minus_i_sin}\ \text{を右辺から左辺へ})\\
&= e_-\,e_+
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の Euler の公式を右辺から左辺へ})\\
&= e_+e_-
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= 1_{\mathbb{C}}
&&(\because\ \text{上の}\ e_+e_- = 1_{\mathbb{C}})
\end{aligned}`),
      paragraph([
        "第二に、",
        math(String.raw`\gamma_2(\theta)`),
        "・",
        math(String.raw`\gamma_2(-\theta)`),
        " とその積を ",
        math(String.raw`a_0, v`),
        " で書く。",
        math(String.raw`\gamma_2(-\theta)`),
        " は ",
        ref("def_gamma1_gamma2_of_theta"),
        " が述べる ",
        math(String.raw`A(\theta)`),
        " の ",
        math(String.raw`(2,1)`),
        " 成分 ",
        math(String.raw`-\gamma_2(-\theta)`),
        " と ",
        ref("def_A_theta"),
        " の ",
        math(String.raw`(2,1)`),
        " 成分を比べて得る（",
        ref("def_A_theta"),
        " の ",
        math(String.raw`(2,1)`),
        " 成分は、その定義に書いた読みのとおり、先頭の ",
        math(String.raw`-i`),
        " を ",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`-i`),
        " とし、四つの因子の積を左から順に括ったものである）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta)
&= i\,e_+\,s_2^*\bigl(c_1u - iv - s_1c_2\bigr)
&&(\because\ \blkref{def_gamma1_gamma2_of_theta})\\
&= i\,e_+\,s_2^*\bigl((c_1u - s_1c_2) - iv\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・可換律})\\
&= i\,e_+\,s_2^*\bigl(a_0 - iv\bigr)
&&(\because\ a_0\ \text{の定義})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma_2(-\theta)
&= -\bigl(-\gamma_2(-\theta)\bigr)
&&(\because\ \text{上の}\ -(-z) = z)\\
&= -A(\theta)_{2,1}
&&(\because\ \blkref{def_gamma1_gamma2_of_theta}\ \text{の}\ (2,1)\ \text{成分})\\
&= -\Bigl(\Bigl(\bigl((-i)e_-\bigr)s_2^*\Bigr)(c_1u + iv - s_1c_2)\Bigr)
&&(\because\ \blkref{def_A_theta}\ \text{の}\ (2,1)\ \text{成分})\\
&= -\Bigl(\Bigl(\bigl(-(i\,e_-)\bigr)s_2^*\Bigr)(c_1u + iv - s_1c_2)\Bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to e_-)\bigr)\\
&= -\Bigl(\Bigl(-\bigl((i\,e_-)s_2^*\bigr)\Bigr)(c_1u + iv - s_1c_2)\Bigr)
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to i\,e_-,\ w \to s_2^*)\bigr)\\
&= -\Bigl(-\Bigl(\bigl((i\,e_-)s_2^*\bigr)(c_1u + iv - s_1c_2)\Bigr)\Bigr)
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to (i\,e_-)s_2^*,\ w \to c_1u + iv - s_1c_2)\bigr)\\
&= i\,e_-\,s_2^*\bigl(c_1u + iv - s_1c_2\bigr)
&&(\because\ \text{上の}\ -(-z) = z)\\
&= i\,e_-\,s_2^*\bigl((c_1u - s_1c_2) + iv\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・可換律})\\
&= i\,e_-\,s_2^*\bigl(a_0 + iv\bigr)
&&(\because\ a_0\ \text{の定義})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta)\gamma_2(-\theta)
&= \bigl(i\,e_+\,s_2^*(a_0 - iv)\bigr)\gamma_2(-\theta)
&&(\because\ \text{上の}\ \gamma_2(\theta)\ \text{の表示})\\
&= \bigl(i\,e_+\,s_2^*(a_0 - iv)\bigr)\bigl(i\,e_-\,s_2^*(a_0 + iv)\bigr)
&&(\because\ \text{上の}\ \gamma_2(-\theta)\ \text{の表示})\\
&= (ii)(e_+e_-)(s_2^*s_2^*)\bigl((a_0 - iv)(a_0 + iv)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&= (-1_{\mathbb{C}})(e_+e_-)(s_2^*s_2^*)\bigl((a_0 - iv)(a_0 + iv)\bigr)
&&(\because\ \text{上の}\ ii = -1_{\mathbb{C}})\\
&= (-1_{\mathbb{C}})\,1_{\mathbb{C}}\,(s_2^*s_2^*)\bigl((a_0 - iv)(a_0 + iv)\bigr)
&&(\because\ \text{上の}\ e_+e_- = 1_{\mathbb{C}})\\
&= (-1_{\mathbb{C}})(s_2^*s_2^*)\bigl((a_0 - iv)(a_0 + iv)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= (-1_{\mathbb{C}})(s_2^*s_2^*)\bigl(a_0^2 + v^2\bigr)
&&(\because\ \text{上の}\ (x - iy)(x + iy) = x^2 + y^2\ \text{を}\ x = a_0,\ y = v\ \text{で})\\
&= (-1_{\mathbb{C}})\Bigl((s_2^*s_2^*)\bigl(a_0^2 + v^2\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl(a_0^2 + v^2\bigr)\Bigr)
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を右辺から左辺へ})\\
&= -\Bigl((s_2^*)^2\bigl(a_0^2 + v^2\bigr)\Bigr)
&&(\because\ \blkref{multiply_by_minus_one})
\end{aligned}`),
      paragraph([
        "第三に、",
        ref("cosh_sinh_basic_properties"),
        " (2) と ",
        ref("duality_c2_star_eq_s2_star_c2"),
        " から ",
        math(String.raw`c_1, s_1, c_2, c_2^*, s_2^*`),
        " の間の ",
        math(String.raw`\mathbb{R}`),
        " の関係を三つ作る（",
        math(String.raw`2K_1, 2K_2^* \in \mathbb{R}`),
        " は ",
        ref("def_transfer_matrix_symbols"),
        " の結合定数と第二の双対結合定数の 2 倍である）。",
      ]),
      displayMath(String.raw`\begin{aligned}
c_1^2 - s_1^2
&= (\cosh 2K_1)^2 - (\sinh 2K_1)^2
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})\\
&= 1
&&(\because\ \blkref{cosh_sinh_basic_properties}\ (2)\ \text{を}\ x = 2K_1\ \text{で})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
(c_2^*)^2 - (s_2^*)^2
&= (\cosh 2K_2^*)^2 - (\sinh 2K_2^*)^2
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})\\
&= 1
&&(\because\ \blkref{cosh_sinh_basic_properties}\ (2)\ \text{を}\ x = 2K_2^*\ \text{で})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
c_2s_2^*
&= s_2^*c_2
&&(\because\ \mathbb{R}\ \text{の積の可換律})\\
&= c_2^*
&&(\because\ \blkref{duality_c2_star_eq_s2_star_c2})
\end{aligned}`),
      paragraph([
        "第 1 の等式は、主張の左辺から次のとおりである（",
        math(String.raw`\mathbb{C}`),
        " の等式）。",
      ]),
      displayMath(String.raw`\begin{aligned}
&\gamma_1(\theta)^2 + \gamma_2(\theta)\gamma_2(-\theta) \\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 + \gamma_2(\theta)\gamma_2(-\theta)
&&(\because\ \blkref{def_gamma1_gamma2_of_theta})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 + \Bigl(-\bigl((s_2^*)^2(a_0^2 + v^2)\bigr)\Bigr)
&&(\because\ \text{上の}\ \gamma_2(\theta)\gamma_2(-\theta)\ \text{の鎖})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl(a_0^2 + v^2\bigr)
&&(\because\ \blkref{def_complex_difference})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl(a_0^2 + (1 - u^2)\bigr)
&&(\because\ \text{上の}\ u^2 + v^2 = 1_{\mathbb{C}}\ \text{を移項した}\ v^2 = 1 - u^2)\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\Bigl(a_0^2 + \bigl(1 + (-u^2)\bigr)\Bigr)
&&(\because\ \blkref{def_complex_difference})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl(a_0^2 + 1 + (-u^2)\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl(a_0^2 + 1 - u^2\bigr)
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ})\\
&\quad= \bigl(c_1c_2^* - s_1s_2^*u\bigr)^2 - (s_2^*)^2\bigl((c_1u - s_1c_2)^2 + 1 - u^2\bigr)
&&(\because\ a_0\ \text{の定義})\\
&\quad= (c_1c_2^*)^2 - 2_{\mathbb{C}}\bigl((c_1c_2^*)(s_1s_2^*u)\bigr) + (s_1s_2^*u)^2 \\
&\qquad\quad - (s_2^*)^2\Bigl((c_1u)^2 - 2_{\mathbb{C}}\bigl((c_1u)(s_1c_2)\bigr) + (s_1c_2)^2 + 1 - u^2\Bigr)
&&(\because\ \text{上の}\ (x - y)^2 = x^2 - 2_{\mathbb{C}}(xy) + y^2\ \text{を 2 箇所へ})\\
&\quad= (c_1c_2^*)(c_1c_2^*) - 2_{\mathbb{C}}\bigl((c_1c_2^*)(s_1s_2^*u)\bigr) + (s_1s_2^*u)(s_1s_2^*u) \\
&\qquad\quad - (s_2^*s_2^*)\Bigl((c_1u)(c_1u) - 2_{\mathbb{C}}\bigl((c_1u)(s_1c_2)\bigr) + (s_1c_2)(s_1c_2) + 1 - uu\Bigr)
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 6 箇所へ})\\
&\quad= (c_1c_1)(c_2^*c_2^*) - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + (s_1s_1)(s_2^*s_2^*)(uu) \\
&\qquad\quad - (s_2^*s_2^*)\bigl((c_1c_1)(uu) - 2_{\mathbb{C}}c_1s_1c_2u + (s_1s_1)(c_2c_2) + 1 - uu\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - (s_2^*)^2\bigl(c_1^2u^2 - 2_{\mathbb{C}}c_1s_1c_2u + s_1^2c_2^2 + 1 - u^2\bigr)
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 11 箇所へ右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad + \Bigl(-\bigl((s_2^*)^2(c_1^2u^2 - 2_{\mathbb{C}}c_1s_1c_2u + s_1^2c_2^2 + 1 - u^2)\bigr)\Bigr)
&&(\because\ \blkref{def_complex_difference})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad + \Bigl(-\Bigl((s_2^*)^2\bigl(c_1^2u^2 + (-(2_{\mathbb{C}}c_1s_1c_2u)) + s_1^2c_2^2 + 1 + (-u^2)\bigr)\Bigr)\Bigr)
&&(\because\ \blkref{def_complex_difference}\ \text{を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl(c_1^2u^2 + (-1_{\mathbb{C}})(2_{\mathbb{C}}c_1s_1c_2u) + s_1^2c_2^2 + 1 + (-1_{\mathbb{C}})u^2\bigr)\Bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 3 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad + \Bigl((-1_{\mathbb{C}})\bigl((s_2^*)^2(c_1^2u^2)\bigr) + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl((-1_{\mathbb{C}})(2_{\mathbb{C}}c_1s_1c_2u)\bigr)\Bigr) \\
&\qquad\qquad + (-1_{\mathbb{C}})\bigl((s_2^*)^2(s_1^2c_2^2)\bigr) + (-1_{\mathbb{C}})\bigl((s_2^*)^2\cdot 1\bigr) + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl((-1_{\mathbb{C}})u^2\bigr)\Bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl((s_2^*)^2(c_1^2u^2)\bigr) + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl((-1_{\mathbb{C}})(2_{\mathbb{C}}c_1s_1c_2u)\bigr)\Bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl((s_2^*)^2(s_1^2c_2^2)\bigr) + (-1_{\mathbb{C}})\bigl((s_2^*)^2\cdot 1\bigr) + (-1_{\mathbb{C}})\Bigl((s_2^*)^2\bigl((-1_{\mathbb{C}})u^2\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl(2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})\bigl((s_2^*)^2\cdot 1\bigr) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl(2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + \bigl((-1)(-1)\bigr)_{\mathbb{C}}\bigl(2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1)(-1)\bigr)_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + 1_{\mathbb{C}}\bigl(2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + 1_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{real_negation_times_negation_is_product}\ \text{と}\ 1\cdot 1 = 1\ \text{を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + 2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2c_2^2(s_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 + \bigl(-(c_1^2(s_2^*)^2u^2)\bigr) + 2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u + \bigl(-(s_1^2c_2^2(s_2^*)^2)\bigr) + \bigl(-(s_2^*)^2\bigr) + (s_2^*)^2u^2
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 3 箇所へ右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1c_2(s_2^*)^2u - s_1^2c_2^2(s_2^*)^2 - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{def_complex_difference}\ \text{を 3 箇所へ右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1c_2(s_2^*s_2^*)u - s_1^2(c_2c_2)(s_2^*s_2^*) - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を 3 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1(c_2s_2^*)s_2^*u - s_1^2\bigl((c_2s_2^*)(c_2s_2^*)\bigr) - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1(c_2s_2^*)s_2^*u - s_1^2(c_2s_2^*)^2 - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1s_1c_2^*s_2^*u - s_1^2(c_2^*)^2 - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \text{上の}\ c_2s_2^* = c_2^*\ \text{を 2 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 - 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u + s_1^2(s_2^*)^2u^2 \\
&\qquad\quad - c_1^2(s_2^*)^2u^2 + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u - s_1^2(c_2^*)^2 - (s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 + \bigl(-(2_{\mathbb{C}}c_1c_2^*s_1s_2^*u)\bigr) + s_1^2(s_2^*)^2u^2 + \bigl(-(c_1^2(s_2^*)^2u^2)\bigr) + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u \\
&\qquad\quad + \bigl(-(s_1^2(c_2^*)^2)\bigr) + \bigl(-(s_2^*)^2\bigr) + (s_2^*)^2u^2
&&(\because\ \blkref{def_complex_difference}\ \text{を 4 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 + (-1_{\mathbb{C}})(2_{\mathbb{C}}c_1c_2^*s_1s_2^*u) + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 4 箇所へ})\\
&\quad= c_1^2(c_2^*)^2 + \bigl((-1_{\mathbb{C}})(2_{\mathbb{C}}c_1c_2^*s_1s_2^*u) + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u\bigr) + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 + \bigl(-(2_{\mathbb{C}}c_1c_2^*s_1s_2^*u) + 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u\bigr) + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) \\
&\qquad\quad + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 + 0_{\mathbb{C}} + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr)
 + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to 2_{\mathbb{C}}c_1c_2^*s_1s_2^*u))\\
&\quad= c_1^2(c_2^*)^2 + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr)
 + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2 + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})\\
&\quad= c_1^2(c_2^*)^2 + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2
 + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + (s_2^*)^2u^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律・可換律})\\
&\quad= c_1^2(c_2^*)^2 + (-1_{\mathbb{C}})\bigl(s_1^2(c_2^*)^2\bigr) + (-1_{\mathbb{C}})(s_2^*)^2
 + s_1^2(s_2^*)^2u^2 + (-1_{\mathbb{C}})\bigl(c_1^2(s_2^*)^2u^2\bigr) + 1_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&\quad= c_1^2(c_2^*)^2 + \bigl((-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + s_1^2\bigl((s_2^*)^2u^2\bigr) + \bigl((-1_{\mathbb{C}})c_1^2\bigr)\bigl((s_2^*)^2u^2\bigr) + 1_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を 3 箇所へ}\ (c_1^2(s_2^*)^2u^2\ \text{の項には 2 回}))\\
&\quad= c_1^2(c_2^*)^2 + \bigl((-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl(s_1^2\bigl((s_2^*)^2u^2\bigr) + \bigl((-1_{\mathbb{C}})c_1^2\bigr)\bigl((s_2^*)^2u^2\bigr) + 1_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)\Bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl(s_1^2 + (-1_{\mathbb{C}})c_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を右辺から左辺へ}\ ((c_2^*)^2\ \text{の 2 項に 1 回}、(s_2^*)^2u^2\ \text{の 3 項に 2 回}))\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl((-1_{\mathbb{C}})c_1^2 + s_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の可換律})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl((-1_{\mathbb{C}})c_1^2 + 1_{\mathbb{C}}s_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl((-1_{\mathbb{C}})c_1^2 + \bigl((-1)(-1)\bigr)_{\mathbb{C}}s_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ 1\cdot 1 = 1\ \text{と}\ \blkref{real_negation_times_negation_is_product}\ \text{を右辺から左辺へ。}1 = (-1)(-1))\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \bigl((-1_{\mathbb{C}})c_1^2 + \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)s_1^2 + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl((-1_{\mathbb{C}})c_1^2 + (-1_{\mathbb{C}})\bigl((-1_{\mathbb{C}})s_1^2\bigr) + 1_{\mathbb{C}}\Bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&\quad= \bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl((-1_{\mathbb{C}})\bigl(c_1^2 + (-1_{\mathbb{C}})s_1^2\bigr) + 1_{\mathbb{C}}\Bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律を右辺から左辺へ})\\
&\quad= \bigl(c_1^2 + (-s_1^2)\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl((-1_{\mathbb{C}})\bigl(c_1^2 + (-s_1^2)\bigr) + 1_{\mathbb{C}}\Bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を 2 箇所へ右辺から左辺へ})\\
&\quad= \bigl(c_1^2 - s_1^2\bigr)(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
 + \Bigl((-1_{\mathbb{C}})\bigl(c_1^2 - s_1^2\bigr) + 1_{\mathbb{C}}\Bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{def_complex_difference}\ \text{を 2 箇所へ右辺から左辺へ})\\
&\quad= 1_{\mathbb{C}}(c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1_{\mathbb{C}})1_{\mathbb{C}} + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \text{上の}\ c_1^2 - s_1^2 = 1\ \text{を 2 箇所へ})\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1_{\mathbb{C}}) + 1_{\mathbb{C}}\bigr)\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を 2 箇所へ})\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + \bigl((-1) + 1\bigr)_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to -1,\ b \to 1))\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + 0_{\mathbb{C}}\bigl((s_2^*)^2u^2\bigr)
&&(\because\ \mathbb{R}\ \text{の四則}\ (-1) + 1 = 0)\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2 + 0_{\mathbb{C}}
&&(\because\ \blkref{complex_zero_times_is_zero})\\
&\quad= (c_2^*)^2 + (-1_{\mathbb{C}})(s_2^*)^2
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})\\
&\quad= (c_2^*)^2 + \bigl(-(s_2^*)^2\bigr)
&&(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})\\
&\quad= (c_2^*)^2 - (s_2^*)^2
&&(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ})\\
&\quad= 1
&&(\because\ \text{上の}\ (c_2^*)^2 - (s_2^*)^2 = 1)
\end{aligned}`),
      paragraph(["第 2 の等式。まず ", math(String.raw`\mathbb{C}`), " の中で"]),
      displayMath(String.raw`\begin{aligned}
\bigl(\gamma_1(\theta)^2\bigr)_{\mathbb{C}}
&= \bigl(\gamma_1(\theta)\gamma_1(\theta)\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \gamma_1(\theta))\bigr)\\
&= \gamma_1(\theta)_{\mathbb{C}}\,\gamma_1(\theta)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_product}\ \text{を右辺から左辺へ})\\
&= \bigl(\gamma_1(\theta)_{\mathbb{C}}\bigr)^2
&&(\because\ \blkref{square_of_complex_number_is_product}\ \text{の}\ z^2 = zz\ \text{を右辺から左辺へ})\\
&= \gamma_1(\theta)^2 + 0_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元を右辺から左辺へ。以下この鎖では}\ \gamma_1(\theta)\ \text{の像の記号を省き、}\gamma_1(\theta)^2\ \text{は}\ \bigl(\gamma_1(\theta)_{\mathbb{C}}\bigr)^2\ \text{の略記とする})\\
&= \gamma_1(\theta)^2 + (0)_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 0_{\mathbb{C}} = (0)_{\mathbb{C}}\bigr)\\
&= \gamma_1(\theta)^2 + \bigl(-r^2 + r^2\bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{の加法の逆元}\ (-x) + x = 0\ (x \to r^2)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&= \gamma_1(\theta)^2 + \bigl((-r^2)_{\mathbb{C}} + (r^2)_{\mathbb{C}}\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to -r^2,\ b \to r^2)\ \text{を右辺から左辺へ}\bigr)\\
&= \gamma_1(\theta)^2 + \bigl(\gamma_2(\theta)\gamma_2(-\theta) + (r^2)_{\mathbb{C}}\bigr)
&&(\because\ \blkref{relation_of_gamma_2_general_theta}\ (2)\ \text{を右辺から左辺へ})\\
&= \bigl(\gamma_1(\theta)^2 + \gamma_2(\theta)\gamma_2(-\theta)\bigr) + (r^2)_{\mathbb{C}}
&&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ})\\
&= 1_{\mathbb{C}} + (r^2)_{\mathbb{C}}
&&(\because\ \text{上の第 1 の等式の鎖})\\
&= \bigl(1 + r^2\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to 1,\ b \to r^2)\text{。}1_{\mathbb{C}}\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ (1)_{\mathbb{C}}\bigr)
\end{aligned}`),
      paragraph([
        "であり、 ",
        ref("inclusion_rr_to_cc"),
        " の対の第 1 成分を比べて ",
        math(String.raw`\gamma_1(\theta)^2 = 1 + r^2 = 1 + \left|\gamma_2(\theta)\right|^2`),
        "（",
        math(String.raw`\mathbb{R}`),
        " の等式）を得る。",
      ]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の det_A_theta_tilde の証明は θ̃_μ の実数性だけを使い、γ_2 の非零性を使わないので、一般の θ ∈ ℝ について述べ直した。零モードで γ_2(θ_M) = 0 となる場合にも使う。ノートの det_A_theta（記録）にあたる。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: u, v を real_cos_sin_and_pi_used_without_proof の cos, sin の値と書き、u + iv = e_+ の鎖を除いて、u² + v² の鎖で e_-(u+iv) = e_-e_+ を同じ定理の Euler の公式で書いた。"] },
  },
  {
    id: "minus_sector_definition_lambda_pm_general_theta",
    kind: "definition",
    title: { tex: String.raw`\gamma_2(\theta) \neq 0 \text{ のときの } \lambda_{\pm}(\theta) \text{ の定義}` },
    labels: ["def_lambda_pm_general_theta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。",
      ]),
      displayMath(
        String.raw`\lambda_{\pm}(\theta)
:= \gamma_1(\theta) \pm \left|\gamma_2(\theta)\right| \in \mathbb{R}`,
      ),
      paragraph([
        "と定める。",
        math(String.raw`\left|\gamma_2(\theta)\right| \in \mathbb{R}_{\geq 0}`),
        " は ",
        ref("def_complex_absolute_value"),
        " の絶対値である。",
      ]),
    ],
    proof: [],
    lean: ["Ising2D.lambdaPlusGeneralTheta", "Ising2D.lambdaMinusGeneralTheta"],
    conversion: { status: "added", notes: ["2026-12-13: 主張 eigenvector_of_A_general_theta の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: 複素数の平方根を外したので λ_± := γ_1(θ) ± |γ_2(θ)| ∈ ℝ と定め直した（|·| は def_complex_absolute_value）。"] },
  },
  {
    id: "minus_sector_definition_v_pm_general_theta",
    kind: "definition",
    title: { tex: String.raw`\gamma_2(\theta) \neq 0 \text{ のときの } v_{\pm}(\theta) \text{ の定義}` },
    labels: ["def_v_pm_general_theta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。",
        math(String.raw`c \in \mathbb{C}^\times`),
        " について",
      ]),
      displayMath(
        String.raw`v_{\pm}(\theta)
:= c\begin{pmatrix} \mp\left|\gamma_2(\theta)\right| \\ \gamma_2(-\theta) \end{pmatrix}`,
      ),
      paragraph([
        "と定める。",
        math(String.raw`\left|\gamma_2(\theta)\right| \in \mathbb{R}_{\geq 0}`),
        " は ",
        ref("def_complex_absolute_value"),
        " の絶対値で、成分の中では ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`\left|\gamma_2(\theta)\right|_{\mathbb{C}}`),
        " として読む。",
        math(String.raw`-\left|\gamma_2(\theta)\right|`),
        " は ",
        ref("multiply_by_minus_one"),
        " の ",
        math(String.raw`-\bigl(\left|\gamma_2(\theta)\right|_{\mathbb{C}}\bigr)`),
        " である。",
      ]),
    ],
    proof: [],
    lean: ["Ising2D.vPlusGeneralTheta", "Ising2D.vMinusGeneralTheta"],
    conversion: { status: "added", notes: ["2026-12-13: 主張 eigenvector_of_A_general_theta の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: 複素数の平方根を外したので v_± := c(∓|γ_2(θ)|, γ_2(−θ))^T と定め直した。"] },
  },
  {
    id: "minus_sector_claim_eigenvector_of_A_general_theta",
    kind: "claim",
    title: { tex: String.raw`\gamma_2(\theta) \neq 0 \text{ のときの } A(\theta) \text{ の固有値と固有ベクトル}` },
    labels: ["eigenvector_of_A_general_theta"],
    lean: ["Ising2D.eigenvector_of_A_general_theta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。",
        ref("def_lambda_pm_general_theta"),
        " の ",
        math(String.raw`\lambda_{\pm}(\theta)`),
        " は ",
        math(String.raw`A(\theta)`),
        " の固有値（",
        ref("def_eigenvalue"),
        "）である。",
        math(String.raw`c \in \mathbb{C}^\times`),
        " について ",
        ref("def_v_pm_general_theta"),
        " の ",
        math(String.raw`v_{\pm}(\theta)`),
        " は ",
        math(String.raw`A(\theta)`),
        " の ",
        math(String.raw`\lambda_{\pm}(\theta)`),
        " に属する固有ベクトル（",
        ref("def_eigenvector"),
        "）である。",
      ]),
    ],
    proof: [
      paragraph([
        "以下 ",
        math(String.raw`\theta := \theta`),
        "、",
        math(String.raw`g_1 := \gamma_1(\theta) \in \mathbb{R}`),
        "、",
        math(String.raw`a := \gamma_2(\theta) \in \mathbb{C}`),
        "、",
        math(String.raw`b := \gamma_2(-\theta) \in \mathbb{C}`),
        "、",
        math(String.raw`r := |a| \in \mathbb{R}_{\geq 0}`),
        " と略記する（非負性は ",
        ref("def_complex_absolute_value"),
        "）。",
        ref("relation_of_gamma_2_general_theta"),
        " (1) より ",
        math(String.raw`b = -\bar a`),
        " である。",
        math(String.raw`\mathbb{C}`),
        " の式の中に現れる実数 ",
        math(String.raw`g_1, r`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`(g_1)_{\mathbb{C}}, r_{\mathbb{C}} \in \mathbb{C}`),
        " として読み、",
        ref("def_gamma1_gamma2_of_theta"),
        " の読みと同じく像の記号を省く。",
        "ただし ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " の括弧の中の式は ",
        math(String.raw`\mathbb{R}`),
        " の式として読む（例えば ",
        math(String.raw`(r\,r)_{\mathbb{C}}`),
        " は実数 ",
        math(String.raw`r\,r`),
        " の像である）。",
      ]),
      paragraph([
        math(String.raw`(\lambda_+(\theta))_{\mathbb{C}}=(g_1)_{\mathbb{C}}+r_{\mathbb{C}}`),
        " は ", ref("real_inclusion_preserves_sum"), " による。",
      ]),
      paragraph([
        math(String.raw`(\lambda_-(\theta))_{\mathbb{C}}=(g_1)_{\mathbb{C}}-r_{\mathbb{C}}`),
        " は ", ref("real_inclusion_preserves_difference"), " による。",
      ]),
      paragraph([
        "固有ベクトルの計算（",
        math(String.raw`v_{\pm}(\theta)`),
        " が固有ベクトルであること）。",
        ref("def_v_pm_general_theta"),
        " で ",
        math(String.raw`c = 1`),
        " とした ",
        math(String.raw`v_\pm := (\mp r,\ b)^{\mathsf{T}}`),
        " を代入する。",
      ]),
      paragraph(["第 1 成分の最後に使う積を、上の符号について計算すると"]),
      displayMath(
        String.raw`\begin{aligned}
(g_1+r)(-r)
&=g_1(-r)+r(-r)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の分配律}) \\
&=-(g_1r)+r(-r)
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z\to g_1,\ w\to r)) \\
&=-(g_1r)+-(rr)
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z\to r,\ w\to r)) \\
&=-(g_1r)-rr
   \quad (\because \blkref{def_complex_difference})
\end{aligned}`,
      ),
      paragraph(["下の符号については"]),
      displayMath(
        String.raw`\begin{aligned}
(g_1-r)r
&=(g_1+(-r))r
   \quad (\because \blkref{def_complex_difference}) \\
&=g_1r+(-r)r
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の分配律}) \\
&=g_1r+-(rr)
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z\to r,\ w\to r)) \\
&=g_1r-rr
   \quad (\because \blkref{def_complex_difference})
\end{aligned}`,
      ),
      paragraph(["この二つの等式を使うと、第 1 成分は"]),
      displayMath(
        String.raw`\begin{aligned}
\left(A(\theta)v_\pm\right)_1
&= g_1(\mp r) + a\,b
   \quad (\because \blkref{def_gamma1_gamma2_of_theta}\text{ と行列とベクトルの積の定義}) \\
&= g_1(\mp r) + a\left(-\bar a\right)
   \quad (\because \blkref{relation_of_gamma_2_general_theta}\ (b = -\bar a)) \\
&= \mp g_1 r + a\left(-\bar a\right)
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to g_1,\ w \to r)\ \text{を上の符号に。下の符号では両辺は同じ}) \\
&= \mp g_1 r + \bigl(-(a\bar a)\bigr)
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to a,\ w \to \bar a)) \\
&= \mp g_1 r + \bigl(-(\bar a a)\bigr)
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= \mp g_1 r + \bigl(-(|a|^2)_{\mathbb{C}}\bigr)
   \quad (\because \blkref{complex_conjugate_times_self}\ (z \to a)) \\
&= \mp g_1 r + \bigl(-(r^2)_{\mathbb{C}}\bigr)
   \quad (\because r = |a|\text{ の代入}) \\
&= \mp g_1 r + \bigl(-(r\,r)_{\mathbb{C}}\bigr)
   \quad (\because \blkref{square_of_real_number_is_product}\ (r \to r)) \\
&= \mp g_1 r + \bigl(-(r_{\mathbb{C}}\,r_{\mathbb{C}})\bigr)
   \quad (\because \blkref{real_inclusion_preserves_product}\ (a \to r,\ b \to r)\text{ を右辺から左辺へ}) \\
&= \mp g_1 r - r\,r
   \quad (\because \blkref{def_complex_difference}\text{ を右辺から左辺へ}) \\
&= \left(g_1 \pm r\right)\left(\mp r\right)
   \quad (\because \text{上の符号と下の符号について示した積の等式を右辺から左辺へ}) \\
&= \lambda_{\pm}(\theta)\,\left(v_\pm\right)_1
   \quad (\because \blkref{def_lambda_pm_general_theta}\ (\lambda_{\pm}(\theta) = g_1 \pm r),\ \left(v_\pm\right)_1 = \mp r)
\end{aligned}`,
      ),
      paragraph(["第 2 成分に現れる符号の積は、上の符号では次のとおりである。"]),
      displayMath(
        String.raw`\begin{aligned}
(-b)(-r)
&= -(b(-r))
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to b,\ w \to -r)) \\
&= -(-(br))
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to b,\ w \to r)) \\
&= br
   \quad (\because \blkref{double_negation_in_cc}\ (z \to br))
\end{aligned}`,
      ),
      paragraph(["下の符号では次のとおりである。"]),
      displayMath(
        String.raw`\begin{aligned}
(-b)r
&= -(br)
   \quad (\because \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to b,\ w \to r)) \\
&= b(-r)
   \quad (\because \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to b,\ w \to r)\text{ を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph(["したがって、第 2 成分は"]),
      displayMath(
        String.raw`\begin{aligned}
\left(A(\theta)v_\pm\right)_2
&= (-b)(\mp r) + g_1 b
   \quad (\because \blkref{def_gamma1_gamma2_of_theta}\text{ と行列とベクトルの積の定義}) \\
&= b(\pm r) + g_1 b
   \quad (\because \text{上の符号と下の符号について示した積の等式}) \\
&= (\pm r)\,b + g_1 b
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の乗法の可換律}) \\
&= \left(\pm r + g_1\right)b
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の分配律を右辺から左辺へ}) \\
&= \left(g_1 \pm r\right)b
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の加法の交換律（下の符号では } g_1 + (-r) = g_1 - r \text{ と書く）}) \\
&= \lambda_{\pm}(\theta)\,\left(v_\pm\right)_2
   \quad (\because \blkref{def_lambda_pm_general_theta}\ (\lambda_{\pm}(\theta) = g_1 \pm r),\ \left(v_\pm\right)_2 = b)
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`A(\theta)v_\pm = \lambda_{\pm}(\theta)v_\pm`),
        "。",
        math(String.raw`b \neq 0`),
        "（",
        ref("relation_of_gamma_2_nonzero_general_theta"),
        "）より ",
        math(String.raw`v_\pm \neq 0`),
        " であり、これは固有ベクトルである。",
        math(String.raw`c \in \mathbb{C}^\times`),
        " 倍しても固有ベクトルであることは次による。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A(\theta)(cv)
&= c\,A(\theta)v
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}\text{ を }2\times1\text{ の列行列へ}) \\
&= c(\lambda v)
   \quad (\because \text{上で示した } A(\theta)v = \lambda v \text{ の代入}) \\
&= (c\lambda)v
   \quad (\because \blkref{scalar_multiple_is_associative}\text{ を }2\times1\text{ の列行列へ}) \\
&= (\lambda c)v
   \quad (\because \blkref{complex_numbers_form_a_field}\text{ の積の可換律}) \\
&= \lambda(cv)
   \quad (\because \blkref{scalar_multiple_is_associative}\text{ を }2\times1\text{ の列行列へ})
\end{aligned}`,
      ),
      paragraph([
        "また ",
        math(String.raw`v \neq 0`),
        " なので ",
        math(String.raw`v_k \neq 0`),
        " となる成分 ",
        math(String.raw`k \in \{1, 2\}`),
        " があり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(cv)_k
&= c\,v_k
   \quad (\because \text{ベクトルのスカラー倍は成分ごとの積}) \\
&\neq 0
   \quad (\because c \neq 0,\ v_k \neq 0 \text{ と、}\mathbb{C}\text{ は体ゆえ零因子を持たないこと（}\blkref{complex_numbers_form_a_field}\text{）})
\end{aligned}`,
      ),
      paragraph([
        "であるから ",
        math(String.raw`cv \neq 0`),
        "。よって ",
        math(String.raw`cv`),
        " も ",
        math(String.raw`\lambda`),
        " に属する固有ベクトル（",
        ref("def_eigenvector"),
        "）である。",
      ]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の eigenvector_of_A_theta_tilde の証明は θ̃_μ の実数性と γ_2(θ̃_μ) ≠ 0 だけを使うので、非零性を仮定とする一般の θ ∈ ℝ の主張として述べ直した。ノートの eigenvector_of_A_theta（記録）にあたる。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: relation_of_gamma_2_nonzero_general_theta の √(−ab) = r・√(ab) = ir を使う段を除き、def_v_pm_general_theta の c = 1 の v_± = (∓r, b)^T を直接代入する計算にした。", "2026-12-13: 第 1 成分の鎖の「aā = |a|^2 = r^2（∵ abs_basic_properties）」の行が abs_basic_properties に無い事実を引いていたので、a(−ā) = −(aā)（complex_times_negation_is_negation_of_product_in_cc）、積の可換律、āa = (|a|^2)_ℂ（complex_conjugate_times_self）、r = |a| の代入、r^2 = rr（square_of_real_number_is_product）、(rr)_ℂ = r_ℂ r_ℂ（real_inclusion_preserves_product）、差の定義の 1 行 1 根拠に分けた。略記の段落の r > 0 に abs_basic_properties (2) と def_complex_absolute_value の根拠を書き、使っていなかった ab = (−r^2)_ℂ の文を除いて b = −ā を (1) の引用にした。", "2026-12-13: 第 1 成分の鎖で b = −ā の代入と g_1(∓r) = ∓g_1 r の書き換えを一行で行っていたので、b = −ā の代入の行と、complex_times_negation_is_negation_of_product_in_cc（z → g_1、w → r。上の符号）の行に分けた。"] },
  },
  {
    id: "minus_sector_definition_P_A_general_theta",
    kind: "definition",
    title: { tex: String.raw`P_A(\theta) \text{（}A(\theta)\text{ の固有ベクトルを列に並べた行列）}` },
    labels: ["def_P_A_general_theta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。",
        math(String.raw`P_A(\theta) \in \mathrm{Mat}(2,\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`P_A(\theta)
:= \begin{pmatrix}
\dfrac{-\left|\gamma_2(\theta)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\theta)}
& \dfrac{+\left|\gamma_2(\theta)\right|}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\theta)} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}`,
      ),
      paragraph([
        "と定める。成分の分数は ",
        ref("def_complex_quotient"),
        " の商 ",
        math(String.raw`z/w = z\,w^{-1}`),
        " である。分母の ",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\theta)`),
        "・",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}`),
        " は ",
        math(String.raw`\bigl(2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}\bigr)\,\gamma_2(-\theta)`),
        "・",
        math(String.raw`2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}`),
        "（",
        math(String.raw`\sqrt{M_{\mathrm{col}}} \in \mathbb{R}`),
        " は ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}) \in \mathbb{R}_{\geq 0}`),
        "（",
        ref("inclusion_zz_to_rr"),
        "。",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        " より ",
        math(String.raw`\geq 1`),
        "）の ",
        ref("definition_of_sqrt_r_positive"),
        " の平方根（",
        ref("sqrt_nonnegative_existence_uniqueness"),
        "）、",
        math(String.raw`x_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記、",
        math(String.raw`2_{\mathbb{C}} = (2_{\mathbb{R}})_{\mathbb{C}}`),
        "）、分子の ",
        math(String.raw`-\left|\gamma_2(\theta)\right|`),
        "・",
        math(String.raw`+\left|\gamma_2(\theta)\right|`),
        "・",
        math(String.raw`1`),
        " は ",
        math(String.raw`-\left(\left|\gamma_2(\theta)\right|_{\mathbb{C}}\right)`),
        "（",
        ref("multiply_by_minus_one"),
        "）・",
        math(String.raw`\left|\gamma_2(\theta)\right|_{\mathbb{C}}`),
        "・",
        math(String.raw`1_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        "分母は ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属する。",
        ref("relation_of_gamma_2_nonzero_general_theta"),
        " より ",
        math(String.raw`\gamma_2(-\theta) \neq 0_{\mathbb{C}}`),
        " である。",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        "（",
        math(String.raw`n \to M_{\mathrm{col}}`),
        "）より ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}) \geq 1_{\mathbb{R}} > 0`),
        " なので、",
        ref("sqrt_of_positive_real_is_positive"),
        " より ",
        math(String.raw`\sqrt{M_{\mathrm{col}}} > 0`),
        " であり、",
        ref("inclusion_rr_to_cc"),
        " の像として ",
        math(String.raw`(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}} = (\sqrt{M_{\mathrm{col}}},\,0) \neq 0_{\mathbb{C}}`),
        "、",
        math(String.raw`2_{\mathbb{C}} = (2,0) \neq 0_{\mathbb{C}}`),
        " である（どちらも第 1 成分が 0 でない）。よって ",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}} \in \mathbb{C}^{\times}`),
        "、",
        math(String.raw`\bigl(2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}\bigr)\,\gamma_2(-\theta) \in \mathbb{C}^{\times}`),
        " であり、",
        math(String.raw`P_A(\theta)`),
        " の成分の分数はこれにより定まる。",
      ]),
    ],
    proof: [],
    lean: ["Ising2D.pAGeneral", "Ising2D.pAGeneral_eq_aGeneralPmat"],
    conversion: { status: "added", notes: ["2026-12-13: 主張 diagonalization_P_D_general_theta の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_definition_D_A_general_theta",
    kind: "definition",
    title: { tex: String.raw`D_A(\theta) \text{（}A(\theta)\text{ の固有値を並べた対角行列）}` },
    labels: ["def_D_A_general_theta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。",
        ref("def_lambda_pm_general_theta"),
        " の ",
        math(String.raw`\lambda_{\pm}(\theta) \in \mathbb{R}`),
        " を用いて ",
        math(String.raw`D_A(\theta) \in \mathrm{Mat}(2,\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`D_A(\theta) := \begin{pmatrix} \lambda_{+}(\theta) & 0 \\ 0 & \lambda_{-}(\theta)\end{pmatrix}`,
      ),
      paragraph([
        "と定める。対角成分は ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`(\lambda_{\pm}(\theta))_{\mathbb{C}}`),
        "、非対角の ",
        math(String.raw`0`),
        " は ",
        math(String.raw`0_{\mathbb{C}}`),
        " である。",
      ]),
    ],
    proof: [],
    lean: ["Ising2D.dAGeneral", "Ising2D.dAGeneral_eq_aGeneralDmat"],
    conversion: { status: "added", notes: ["2026-12-13: 主張 diagonalization_P_D_general_theta の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_claim_diagonalization_P_D_general_theta",
    kind: "claim",
    title: { tex: String.raw`A(\theta) \text{ の対角化 } (P_A(\theta),\, D_A(\theta))` },
    labels: ["diagonalization_P_D_general_theta"],
    lean: ["Ising2D.diagonalization_P_D_general_theta", "Ising2D.diagonalization_P_D_general_theta_in_existing_coordinates"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。",
        math(String.raw`M_{\mathrm{col}}`),
        " は正規化の定数にだけ現れる。",
        ref("def_v_pm_general_theta"),
        " の任意定数を ",
        math(String.raw`c = \dfrac{1}{2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\theta)}`),
        " と選ぶ。",
        math(String.raw`c`),
        " の分数は ",
        ref("def_complex_quotient"),
        " の商 ",
        math(String.raw`z/w = z\,w^{-1}`),
        " で、分母の ",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\theta)`),
        " は ",
        ref("def_P_A_general_theta"),
        " の第 1 行の成分の分母と同じ ",
        math(String.raw`\bigl(2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}\bigr)\,\gamma_2(-\theta) \in \mathbb{C}^{\times}`),
        " である。",
        ref("def_P_A_general_theta"),
        " の ",
        math(String.raw`P_A(\theta)`),
        " と ",
        ref("def_D_A_general_theta"),
        " の ",
        math(String.raw`D_A(\theta)`),
        " について、このとき",
      ]),
      displayMath(
        String.raw`\det P_A(\theta)
= \frac{-\left|\gamma_2(\theta)\right|}{2M_{\mathrm{col}}\,\gamma_2(-\theta)} \neq 0_{\mathbb{C}},
\qquad
A(\theta) = P_A(\theta)\,D_A(\theta)\,P_A(\theta)^{-1}`,
      ),
      paragraph([
        "が成り立つ。行列式の右辺の分数も ",
        ref("def_complex_quotient"),
        " の商で、分母の ",
        math(String.raw`2M_{\mathrm{col}}\,\gamma_2(-\theta)`),
        " は ",
        math(String.raw`\bigl(2_{\mathbb{C}}\,\ell\bigr)\,\gamma_2(-\theta)`),
        "（",
        math(String.raw`\ell := \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\bigr)_{\mathbb{C}} \in \mathbb{C}`),
        "）、分子は ",
        math(String.raw`-\left(\left|\gamma_2(\theta)\right|_{\mathbb{C}}\right)`),
        "（",
        ref("multiply_by_minus_one"),
        "）である。この分母が ",
        math(String.raw`\mathbb{C}^{\times}`),
        " に属することは証明の Step 3 で示す。",
      ]),
      paragraph([
        "右の等式の ",
        math(String.raw`P_A(\theta)^{-1}`),
        " は、",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C}) = \mathrm{Mat}(2^{1},\mathbb{C})`),
        " を ",
        ref("def_invertible_elements_of_R"),
        "（",
        math(String.raw`M \to 1`),
        "）の ",
        math(String.raw`R`),
        " と読んだときの ",
        math(String.raw`P_A(\theta) \in R^{\times}`),
        " の逆元であり、右辺の ",
        math(String.raw`P_A(\theta)\,D_A(\theta)\,P_A(\theta)^{-1}`),
        " は ",
        math(String.raw`\bigl(P_A(\theta)D_A(\theta)\bigr)P_A(\theta)^{-1}`),
        " と読む（",
        ref("def_matrix_conjugation"),
        " の ",
        math(String.raw`BAB^{-1}`),
        " と同じ読み方）。",
      ]),
    ],
    proof: [
      paragraph([
        "略記 ",
        math(String.raw`a := \gamma_2(\theta)`),
        "、",
        math(String.raw`b := \gamma_2(-\theta)`),
        "、",
        math(String.raw`r := |a|`),
        " を使う（",
        math(String.raw`P_A(\theta)`),
        " の成分の分子の ",
        math(String.raw`\mp r`),
        " は ",
        math(String.raw`\mp r_{\mathbb{C}}`),
        " である）。また ",
        math(String.raw`s := (\sqrt{M_{\mathrm{col}}})_{\mathbb{C}} \in \mathbb{C}`),
        "、",
        math(String.raw`u := 2_{\mathbb{C}}\,s \in \mathbb{C}`),
        "、",
        math(String.raw`d := u\,b \in \mathbb{C}`),
        " とおく。",
        ref("def_P_A_general_theta"),
        " の ",
        math(String.raw`P_A(\theta)`),
        " の成分と statement の ",
        math(String.raw`c`),
        " の分母 ",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}`),
        "・",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}\,\gamma_2(-\theta)`),
        " は ",
        math(String.raw`u`),
        "・",
        math(String.raw`d`),
        " である。",
      ]),
      paragraph([
        "Step 1（各成分が定まること）。",
        "仮定と ",
        ref("relation_of_gamma_2_nonzero_general_theta"),
        " より ",
        math(String.raw`a \neq 0_{\mathbb{C}}`),
        " かつ ",
        math(String.raw`b \neq 0_{\mathbb{C}}`),
        "。また ",
        math(String.raw`M_{\mathrm{col}} \geq 2 \geq 1`),
        "（",
        math(String.raw`\mathbb{Z}`),
        " の順序）なので ",
        math(String.raw`\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}) \geq 1_{\mathbb{R}} > 0`),
        "（",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        "（",
        math(String.raw`n \to M_{\mathrm{col}}`),
        "）と ",
        ref("real_zero_less_than_one"),
        "）であり、",
        ref("sqrt_of_positive_real_is_positive"),
        "（",
        math(String.raw`x \to \iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})`),
        "）より ",
        math(String.raw`\sqrt{M_{\mathrm{col}}} > 0`),
        " である。このとき ",
        math(String.raw`s = (\sqrt{M_{\mathrm{col}}},\,0) \neq (0,0)`),
        "、",
        math(String.raw`2_{\mathbb{C}} = (2,0) \neq (0,0)`),
        "（",
        ref("inclusion_rr_to_cc"),
        "。どちらも第 1 成分が ",
        math(String.raw`0`),
        " でない。",
        math(String.raw`2\neq0`),
        " は ",
        ref("real_two_is_nonzero"),
        "）。よって ",
        math(String.raw`2_{\mathbb{C}},\ s,\ b \in \mathbb{C}^{\times}`),
        " であり、",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`u = 2_{\mathbb{C}}\,s \in \mathbb{C}^{\times}`),
        "、",
        math(String.raw`d = u\,b \in \mathbb{C}^{\times}`),
        "。したがって ",
        ref("def_complex_quotient"),
        " の商 ",
        math(String.raw`c := 1_{\mathbb{C}}/d = 1_{\mathbb{C}}\,d^{-1}`),
        " と ",
        math(String.raw`P_A(\theta)`),
        " の 4 成分 ",
        math(String.raw`(-r_{\mathbb{C}})/d`),
        "、",
        math(String.raw`r_{\mathbb{C}}/d`),
        "、",
        math(String.raw`1_{\mathbb{C}}/u`),
        "、",
        math(String.raw`1_{\mathbb{C}}/u`),
        " はすべて定まる。",
        math(String.raw`c`),
        " は次の鎖で ",
        ref("multiplicative_group_of_cc"),
        " の逆元 ",
        math(String.raw`d^{-1} \in \mathbb{C}^{\times}`),
        " に等しいので、",
        math(String.raw`c \in \mathbb{C}^{\times}`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c
&= \frac{1_{\mathbb{C}}}{d}
   &&(\because\ c\ \text{の定義})\\
&= 1_{\mathbb{C}}\,d^{-1}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to 1_{\mathbb{C}},\ w \to d)\bigr)\\
&= d^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`,
      ),
      paragraph([
        "Step 2（2 つの列が固有ベクトルであること）。",
        ref("def_v_pm_general_theta"),
        " の ",
        math(String.raw`v_{\pm}(\theta) = c(\mp r,\ b)^{\mathsf{T}}`),
        " の ",
        math(String.raw`\mp r`),
        " は ",
        math(String.raw`\mp r_{\mathbb{C}}`),
        "（",
        math(String.raw`-r_{\mathbb{C}}`),
        " は ",
        ref("multiply_by_minus_one"),
        "）であり、",
        math(String.raw`c(\mp r_{\mathbb{C}},\ b)^{\mathsf{T}} \in \mathrm{Mat}(2,1,\mathbb{C})`),
        " の成分は ",
        math(String.raw`c(\mp r_{\mathbb{C}})`),
        "・",
        math(String.raw`cb`),
        " である（",
        ref("def_matrix_scalar_multiple"),
        " の ",
        math(String.raw`(aA)_{ij} := a\,A_{ij}`),
        " を ",
        math(String.raw`m \to 2,\ n \to 1,\ a \to c`),
        " で）。第 1 成分は、",
        math(String.raw`x \in \mathbb{C}`),
        " についての次の鎖を ",
        math(String.raw`x \to -r_{\mathbb{C}}`),
        "・",
        math(String.raw`x \to r_{\mathbb{C}}`),
        " に当てて定まる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c\,x
&= \frac{1_{\mathbb{C}}}{d}\,x
   &&(\because\ c\ \text{の定義})\\
&= \bigl(1_{\mathbb{C}}\,d^{-1}\bigr)\,x
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to 1_{\mathbb{C}},\ w \to d)\bigr)\\
&= d^{-1}\,x
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= x\,d^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= \frac{x}{d}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to x,\ w \to d)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "第 2 成分は次の鎖で定まる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c\,b
&= \frac{1_{\mathbb{C}}}{d}\,b
   &&(\because\ c\ \text{の定義})\\
&= \bigl(1_{\mathbb{C}}\,d^{-1}\bigr)\,b
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to 1_{\mathbb{C}},\ w \to d)\bigr)\\
&= d^{-1}\,b
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= 1_{\mathbb{C}}\bigl(d^{-1}\,b\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&= \bigl(u^{-1}u\bigr)\bigl(d^{-1}\,b\bigr)
   &&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (u \in \mathbb{C}^{\times})\ \text{を右辺から左辺へ}\bigr)\\
&= u^{-1}\Bigl(u\bigl(d^{-1}\,b\bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= u^{-1}\Bigl(\bigl(u\,d^{-1}\bigr)b\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&= u^{-1}\Bigl(\bigl(d^{-1}u\bigr)b\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= u^{-1}\Bigl(d^{-1}\bigl(u\,b\bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= u^{-1}\bigl(d^{-1}d\bigr)
   &&(\because\ d\ \text{の定義を右辺から左辺へ})\\
&= u^{-1}\,1_{\mathbb{C}}
   &&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (d \in \mathbb{C}^{\times})\bigr)\\
&= 1_{\mathbb{C}}\,u^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= \frac{1_{\mathbb{C}}}{u}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to 1_{\mathbb{C}},\ w \to u)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`v_{+}(\theta), v_{-}(\theta)`),
        " はそれぞれ ",
        ref("def_P_A_general_theta"),
        " の ",
        math(String.raw`P_A(\theta)`),
        " の第 1 列・第 2 列に一致する。すなわち ",
        ref("mat_columnwise"),
        " の列に並べた行列の記法で ",
        math(String.raw`P_A(\theta) = \left[\,v_{+}(\theta)\ \ v_{-}(\theta)\,\right]`),
        " である（両辺の ",
        math(String.raw`(j,k)`),
        " 成分が上の 2 つの鎖で一致する）。また ",
        ref("def_D_A_general_theta"),
        " の ",
        math(String.raw`D_A(\theta)`),
        " は対角行列（",
        ref("def_diagonal_matrix"),
        "。非対角成分が ",
        math(String.raw`0_{\mathbb{C}}`),
        "）で、対角成分は ",
        math(String.raw`(D_A(\theta))_{11} = \lambda_{+}(\theta)`),
        "・",
        math(String.raw`(D_A(\theta))_{22} = \lambda_{-}(\theta)`),
        " である（",
        math(String.raw`\lambda_{\pm}(\theta) \in \mathbb{R}`),
        " を ",
        math(String.raw`\mathbb{C}`),
        " の元として書くのは ",
        ref("inclusion_rr_to_cc"),
        " の略記 ",
        math(String.raw`(\lambda_{\pm}(\theta))_{\mathbb{C}}`),
        " である。鎖の ",
        math(String.raw`\lambda_{\pm}(\theta)v_{\pm}(\theta)`),
        " も同じ）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A(\theta)\,P_A(\theta)
&= A(\theta)\left[\,v_{+}(\theta)\ \ v_{-}(\theta)\,\right]
   &&(\because\ P_A(\theta) = \left[\,v_{+}(\theta)\ \ v_{-}(\theta)\,\right])\\
&= \left[\,A(\theta)v_{+}(\theta)\ \ A(\theta)v_{-}(\theta)\,\right]
   &&\bigl(\because\ \blkref{mat_columnwise}\ (m, n, p \to 2,\ A \to A(\theta),\ b_1 \to v_{+}(\theta),\ b_2 \to v_{-}(\theta))\bigr)\\
&= \left[\,\lambda_{+}(\theta)v_{+}(\theta)\ \ \lambda_{-}(\theta)v_{-}(\theta)\,\right]
   &&(\because\ \blkref{eigenvector_of_A_general_theta}\ \text{を 2 列へ同時適用})\\
&= \left[\,(D_A(\theta))_{11}\,v_{+}(\theta)\ \ (D_A(\theta))_{22}\,v_{-}(\theta)\,\right]
   &&\bigl(\because\ \blkref{def_D_A_general_theta}\ \text{を右辺から左辺へ 2 か所へ同時適用}\bigr)\\
&= \left[\,v_{+}(\theta)\ \ v_{-}(\theta)\,\right]D_A(\theta)
   &&\bigl(\because\ \blkref{column_matrix_times_diagonal_matrix_scales_columns}\ (n, p \to 2,\ b_1 \to v_{+}(\theta),\ b_2 \to v_{-}(\theta),\ D \to D_A(\theta))\ \text{を右辺から左辺へ}\bigr)\\
&= P_A(\theta)\,D_A(\theta)
   &&(\because\ P_A(\theta) = \left[\,v_{+}(\theta)\ \ v_{-}(\theta)\,\right]\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "Step 3（",
        math(String.raw`\det P_A(\theta)`),
        "）。記号 ",
        math(String.raw`\rho := r_{\mathbb{C}} \in \mathbb{C}`),
        "、",
        math(String.raw`\ell := \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\bigr)_{\mathbb{C}} \in \mathbb{C}`),
        "、",
        math(String.raw`q := \bigl(2_{\mathbb{C}}\,\ell\bigr)\,b \in \mathbb{C}`),
        " を置く。statement の行列式の右辺の分子は ",
        math(String.raw`-\rho`),
        "、分母は ",
        math(String.raw`q`),
        " である。先に次の 4 つを作る。",
      ]),
      paragraph([
        "(a) ",
        math(String.raw`s\,s = \ell`),
        "。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s\,s
&= \bigl(\sqrt{M_{\mathrm{col}}}\bigr)_{\mathbb{C}}\bigl(\sqrt{M_{\mathrm{col}}}\bigr)_{\mathbb{C}}
   &&(\because\ s\ \text{の定義})\\
&= \bigl(\sqrt{M_{\mathrm{col}}}\,\sqrt{M_{\mathrm{col}}}\bigr)_{\mathbb{C}}
   &&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \sqrt{M_{\mathrm{col}}},\ b \to \sqrt{M_{\mathrm{col}}})\bigr)\\
&= \Bigl(\bigl(\sqrt{M_{\mathrm{col}}}\bigr)^2\Bigr)_{\mathbb{C}}
   &&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \sqrt{M_{\mathrm{col}}})\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}})\bigr)_{\mathbb{C}}
   &&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\ (x \to \iota_{\mathbb{Z}\to\mathbb{R}}(M_{\mathrm{col}}))\ \text{の}\ y^2 = x\bigr)\\
&= \ell
   &&(\because\ \ell\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "(b) ",
        math(String.raw`\ell,\ 2_{\mathbb{C}}\,\ell,\ q \in \mathbb{C}^{\times}`),
        "。Step 1 の ",
        math(String.raw`s,\ 2_{\mathbb{C}},\ b \in \mathbb{C}^{\times}`),
        " と ",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`s\,s \in \mathbb{C}^{\times}`),
        "、(a) より ",
        math(String.raw`\ell = s\,s \in \mathbb{C}^{\times}`),
        "、同じ群の積で ",
        math(String.raw`2_{\mathbb{C}}\,\ell \in \mathbb{C}^{\times}`),
        "、",
        math(String.raw`q = \bigl(2_{\mathbb{C}}\,\ell\bigr)\,b \in \mathbb{C}^{\times}`),
        "。",
      ]),
      paragraph([
        "(c) ",
        math(String.raw`1_{\mathbb{C}} + 1_{\mathbb{C}} = 2_{\mathbb{C}}`),
        "。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
1_{\mathbb{C}} + 1_{\mathbb{C}}
&= (1)_{\mathbb{C}} + (1)_{\mathbb{C}}
   &&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}}\ \text{を 2 か所へ})\\
&= (1 + 1)_{\mathbb{C}}
   &&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to 1,\ b \to 1)\bigr)\\
&= (2)_{\mathbb{C}}
   &&(\because\ \blkref{def_real_two}\ \text{を右辺から左辺へ})\\
&= 2_{\mathbb{C}}
   &&(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 2_{\mathbb{C}} = (2_{\mathbb{R}})_{\mathbb{C}})
\end{aligned}`,
      ),
      paragraph([
        "(d) ",
        math(String.raw`d\,u = 2_{\mathbb{C}}\,q`),
        "。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
d\,u
&= (u\,b)\,u
   &&(\because\ d\ \text{の定義})\\
&= u\,(b\,u)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= u\,(u\,b)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (u\,u)\,b
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&= \bigl((2_{\mathbb{C}}\,s)(2_{\mathbb{C}}\,s)\bigr)\,b
   &&(\because\ u\ \text{の定義を 2 か所へ})\\
&= \Bigl(2_{\mathbb{C}}\bigl(s\,(2_{\mathbb{C}}\,s)\bigr)\Bigr)\,b
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \Bigl(2_{\mathbb{C}}\bigl((s\,2_{\mathbb{C}})\,s\bigr)\Bigr)\,b
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&= \Bigl(2_{\mathbb{C}}\bigl((2_{\mathbb{C}}\,s)\,s\bigr)\Bigr)\,b
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= \Bigl(2_{\mathbb{C}}\bigl(2_{\mathbb{C}}\,(s\,s)\bigr)\Bigr)\,b
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= \bigl(2_{\mathbb{C}}\,(2_{\mathbb{C}}\,\ell)\bigr)\,b
   &&(\because\ \text{(a)})\\
&= 2_{\mathbb{C}}\bigl((2_{\mathbb{C}}\,\ell)\,b\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= 2_{\mathbb{C}}\,q
   &&(\because\ q\ \text{の定義を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        ref("def_det_two_by_two"),
        " から始めて、",
        math(String.raw`P_A(\theta)`),
        " の成分 ",
        math(String.raw`\check{P}_{11} = (-\rho)/d`),
        "、",
        math(String.raw`\check{P}_{12} = \rho/d`),
        "、",
        math(String.raw`\check{P}_{21} = \check{P}_{22} = 1_{\mathbb{C}}/u`),
        " について次の鎖を得る。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\det P_A(\theta)
&= \frac{-\rho}{d}\,\frac{1_{\mathbb{C}}}{u} - \frac{\rho}{d}\,\frac{1_{\mathbb{C}}}{u}
   &&\bigl(\because\ \blkref{def_det_two_by_two}\ (B \to P_A(\theta))\bigr)\\
&= \bigl((-\rho)\,d^{-1}\bigr)\bigl(1_{\mathbb{C}}\,u^{-1}\bigr) - \bigl(\rho\,d^{-1}\bigr)\bigl(1_{\mathbb{C}}\,u^{-1}\bigr)
   &&(\because\ \blkref{def_complex_quotient}\ \text{を 4 か所へ})\\
&= \bigl((-\rho)\,d^{-1}\bigr)\,u^{-1} - \bigl(\rho\,d^{-1}\bigr)\,u^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を 2 か所へ})\\
&= (-\rho)\bigl(d^{-1}u^{-1}\bigr) - \rho\bigl(d^{-1}u^{-1}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を 2 か所へ})\\
&= (-\rho)\bigl(d^{-1}u^{-1}\bigr) + \Bigl(-\bigl(\rho\,(d^{-1}u^{-1})\bigr)\Bigr)
   &&(\because\ \blkref{def_complex_difference})\\
&= (-\rho)\bigl(d^{-1}u^{-1}\bigr) + (-1_{\mathbb{C}})\bigl(\rho\,(d^{-1}u^{-1})\bigr)
   &&(\because\ \blkref{multiply_by_minus_one})\\
&= (-\rho)\bigl(d^{-1}u^{-1}\bigr) + \bigl((-1_{\mathbb{C}})\,\rho\bigr)\bigl(d^{-1}u^{-1}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&= (-\rho)\bigl(d^{-1}u^{-1}\bigr) + (-\rho)\bigl(d^{-1}u^{-1}\bigr)
   &&(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ})\\
&= 1_{\mathbb{C}}\Bigl((-\rho)\bigl(d^{-1}u^{-1}\bigr)\Bigr) + 1_{\mathbb{C}}\Bigl((-\rho)\bigl(d^{-1}u^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ 2 か所へ})\\
&= \bigl(1_{\mathbb{C}} + 1_{\mathbb{C}}\bigr)\Bigl((-\rho)\bigl(d^{-1}u^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の右からの分配律を右辺から左辺へ})\\
&= 2_{\mathbb{C}}\Bigl((-\rho)\bigl(d^{-1}u^{-1}\bigr)\Bigr)
   &&(\because\ \text{(c)})\\
&= \bigl(2_{\mathbb{C}}\,(-\rho)\bigr)\bigl(d^{-1}u^{-1}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&= \bigl((-\rho)\,2_{\mathbb{C}}\bigr)\bigl(d^{-1}u^{-1}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (-\rho)\Bigl(2_{\mathbb{C}}\bigl(d^{-1}u^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (-\rho)\Bigl(1_{\mathbb{C}}\Bigl(2_{\mathbb{C}}\bigl(d^{-1}u^{-1}\bigr)\Bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ})\\
&= (-\rho)\Bigl(\bigl(q^{-1}q\bigr)\Bigl(2_{\mathbb{C}}\bigl(d^{-1}u^{-1}\bigr)\Bigr)\Bigr)
   &&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (q \in \mathbb{C}^{\times}\text{。(b)})\ \text{を右辺から左辺へ}\bigr)\\
&= (-\rho)\Bigl(q^{-1}\Bigl(q\Bigl(2_{\mathbb{C}}\bigl(d^{-1}u^{-1}\bigr)\Bigr)\Bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (-\rho)\Bigl(q^{-1}\Bigl(\bigl(q\,2_{\mathbb{C}}\bigr)\bigl(d^{-1}u^{-1}\bigr)\Bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&= (-\rho)\Bigl(q^{-1}\Bigl(\bigl(2_{\mathbb{C}}\,q\bigr)\bigl(d^{-1}u^{-1}\bigr)\Bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (-\rho)\Bigl(q^{-1}\Bigl(\bigl(d\,u\bigr)\bigl(d^{-1}u^{-1}\bigr)\Bigr)\Bigr)
   &&(\because\ \text{(d) を右辺から左辺へ})\\
&= (-\rho)\Bigl(q^{-1}\Bigl(d\Bigl(u\bigl(d^{-1}u^{-1}\bigr)\Bigr)\Bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (-\rho)\Bigl(q^{-1}\Bigl(d\Bigl(\bigl(u\,d^{-1}\bigr)u^{-1}\Bigr)\Bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ})\\
&= (-\rho)\Bigl(q^{-1}\Bigl(d\Bigl(\bigl(d^{-1}u\bigr)u^{-1}\Bigr)\Bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律})\\
&= (-\rho)\Bigl(q^{-1}\Bigl(d\Bigl(d^{-1}\bigl(u\,u^{-1}\bigr)\Bigr)\Bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})\\
&= (-\rho)\Bigl(q^{-1}\Bigl(d\bigl(d^{-1}\,1_{\mathbb{C}}\bigr)\Bigr)\Bigr)
   &&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (u \in \mathbb{C}^{\times})\bigr)\\
&= (-\rho)\Bigl(q^{-1}\bigl(d\,d^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= (-\rho)\bigl(q^{-1}\,1_{\mathbb{C}}\bigr)
   &&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\ (d \in \mathbb{C}^{\times})\bigr)\\
&= (-\rho)\,q^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})\\
&= \frac{-\rho}{q}
   &&\bigl(\because\ \blkref{def_complex_quotient}\ (z \to -\rho,\ w \to q)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        ref("relation_of_gamma_2_nonzero_general_theta"),
        " (1) の ",
        math(String.raw`r = \left|\gamma_2(\theta)\right| > 0`),
        " より ",
        math(String.raw`\rho = (r,0) \neq (0,0)`),
        "、また ",
        math(String.raw`-1_{\mathbb{C}} = (-1,0) \neq (0,0)`),
        "（",
        ref("inclusion_rr_to_cc"),
        "。どちらも第 1 成分が ",
        math(String.raw`0`),
        " でない）。よって ",
        math(String.raw`\rho,\ -1_{\mathbb{C}} \in \mathbb{C}^{\times}`),
        " であり、",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`-\rho = (-1_{\mathbb{C}})\,\rho \in \mathbb{C}^{\times}`),
        "（",
        ref("multiply_by_minus_one"),
        "）、同じ群の逆元で ",
        math(String.raw`q^{-1} \in \mathbb{C}^{\times}`),
        "（(b)）、群の積で ",
        math(String.raw`\det P_A(\theta) = (-\rho)\,q^{-1} \in \mathbb{C}^{\times}`),
        "（上の鎖の最後から 2 行目）。すなわち ",
        math(String.raw`\det P_A(\theta) \neq 0_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        "Step 4（対角化）。Step 3 の ",
        math(String.raw`\det P_A(\theta) \neq 0_{\mathbb{C}}`),
        " と ",
        ref("two_sided_inverse_of_two_by_two_with_nonzero_det"),
        "（",
        math(String.raw`B \to P_A(\theta)`),
        "）より、",
        math(String.raw`h := (\det P_A(\theta))^{-1}\,(\operatorname{adj}P_A(\theta))`),
        "（",
        ref("def_adjugate_two_by_two"),
        "）は ",
        math(String.raw`P_A(\theta) h = I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " かつ ",
        math(String.raw`hP_A(\theta) = I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " を満たす。よって ",
        ref("def_invertible_elements_of_R"),
        " を ",
        math(String.raw`M \to 1`),
        " で読んだ ",
        math(String.raw`R`),
        "・",
        math(String.raw`R^{\times}`),
        " について、その可逆の定義（",
        math(String.raw`g \to P_A(\theta)`),
        "）から ",
        math(String.raw`P_A(\theta) \in R^{\times}`),
        " である。逆行列との一致は次の鎖で示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
P_A(\theta)^{-1}
&= P_A(\theta)^{-1}I_{\mathrm{Mat}(2,\mathbb{C})}
   &&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を右辺から左辺へ})\\
&= P_A(\theta)^{-1}(P_A(\theta)h)
   &&(\because\ \blkref{two_sided_inverse_of_two_by_two_with_nonzero_det}\ (B\to P_A(\theta))\text{: }P_A(\theta)h=I_{\mathrm{Mat}(2,\mathbb{C})})\\
&= (P_A(\theta)^{-1}P_A(\theta))h
   &&(\because\ \blkref{mat_mult_associative}\ \text{を右辺から左辺へ})\\
&= I_{\mathrm{Mat}(2,\mathbb{C})}h
   &&(\because\ \blkref{def_invertible_elements_of_R}\ \text{の逆元の性質})\\
&= h
   &&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph([
        "したがって ",
        math(String.raw`P_A(\theta)^{-1} = h`),
        "、特に ",
        math(String.raw`P_A(\theta)P_A(\theta)^{-1} = I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " である。主張の左辺から始めて、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A(\theta)
&= A(\theta)\,I_{\mathrm{Mat}(2,\mathbb{C})}
   &&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m \to 2,\ n \to 2,\ A \to A(\theta))\ \text{を右辺から左辺へ}\bigr) \\
&= A(\theta)\left(P_A(\theta)P_A(\theta)^{-1}\right)
   &&\bigl(\because\ \blkref{def_invertible_elements_of_R}\ (M \to 1,\ g \to P_A(\theta))\ \text{の}\ gg^{-1} = I\ \text{を右辺から左辺へ}\bigr) \\
&= \left(A(\theta)P_A(\theta)\right)P_A(\theta)^{-1}
   &&\bigl(\because\ \blkref{mat_mult_associative}\ (m, n, p, q \to 2,\ A \to A(\theta),\ B \to P_A(\theta),\ C \to P_A(\theta)^{-1})\ \text{を右辺から左辺へ}\bigr) \\
&= \left(P_A(\theta)D_A(\theta)\right)P_A(\theta)^{-1}
   &&\bigl(\because\ \text{Step 2 の}\ A(\theta)P_A(\theta) = P_A(\theta)D_A(\theta)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "であり、最後の辺は主張の右辺 ",
        math(String.raw`P_A(\theta)\,D_A(\theta)\,P_A(\theta)^{-1}`),
        " の読み方そのものである。",
      ]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の diagonalization_check_P_D の証明は θ̃_μ の実数性と γ_2(θ̃_μ) ≠ 0 だけを使うので、非零性を仮定とする一般の θ ∈ ℝ の主張として述べ直した。正規化の定数 1/(2√M γ_2(−θ)) は (+) の側に合わせた。ノートの diagonalization_P_D（記録）にあたる。", "2026-12-13: relation_of_gamma_2_nonzero_general_theta の項目の番号を (1)(2) に付け直したので、(4) の引用を (1) にした。"] },
  },
  {
    id: "minus_sector_claim_gamma1_gt_1_general_theta",
    kind: "claim",
    title: { tex: String.raw`\gamma_2(\theta) \neq 0 \text{ のとき } \gamma_1(\theta) > 1` },
    labels: ["gamma1_gt_1_general_theta"],
    lean: ["Ising2D.gamma1_gt_1_general_theta"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_1(\theta) \in \mathbb{R}`),
        " について",
      ]),
      displayMath(String.raw`\gamma_1(\theta) \geq 1, \qquad \text{さらに} \qquad \gamma_1(\theta) > 1`),
      paragraph([
        "が成り立つ。狭義の不等号は仮定 ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " による。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",

        math(String.raw`g := \gamma_1(\theta) \in \mathbb{R}`),
        "（",
        ref("def_gamma1_gamma2_of_theta"),
        "）、",
        math(String.raw`r := \left|\gamma_2(\theta)\right| \in \mathbb{R}_{\geq 0}`),
        "（",
        ref("def_complex_absolute_value"),
        "）と置く。二乗 ",
        math(String.raw`g^2`),
        "・",
        math(String.raw`r^2`),
        " は ",
        ref("def_power_of_real_number"),
        " の冪（",
        math(String.raw`m = 2`),
        "）である。現れる量はすべて ",
        math(String.raw`\mathbb{R}`),
        " の元で、不等号は ",
        math(String.raw`\mathbb{R}`),
        " の順序である（",
        math(String.raw`\theta`),
        " は ",
        math(String.raw`\pi`),
        " を含み、",
        math(String.raw`g`),
        " は実数の exp と ",
        math(String.raw`\cos`),
        " の値から、",
        math(String.raw`r`),
        " は非負の平方根から作るので、いずれも ",
        math(String.raw`\mathbb{R}`),
        " の完備性に依る）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&g \geq \cosh\left(2K_1 - 2K_2^*\right)
&&(\because\ \blkref{gamma1_lower_bound_all_theta}\ \text{の第一の不等式を}\ \theta\ \text{に適用})\\
&\cosh\left(2K_1 - 2K_2^*\right) \geq 1
&&(\because\ \blkref{cosh_at_least_one})\\
&\Longrightarrow\ g \geq 1
&&(\because\ \mathbb{R}\ \text{の順序の推移律})\\
&\Longrightarrow\ g > 0
&&(\because\ g \geq 1\ \text{と}\ 1 > 0\ (\blkref{real_zero_less_than_one})\ \text{に}\ \mathbb{R}\ \text{の順序の推移律})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
&\gamma_2(\theta) \neq 0_{\mathbb{C}}
&&(\because\ \text{仮定})\\
&\Longrightarrow\ r \neq 0
&&(\because\ \blkref{abs_basic_properties}\ (2)\ \text{の対偶})\\
&\Longrightarrow\ r > 0
&&(\because\ \blkref{def_complex_absolute_value}\ \text{の}\ r \geq 0\ \text{かつ}\ r \neq 0)\\
&\Longrightarrow\ r \cdot r > 0 \cdot r
&&(\because\ r > 0\ \text{の両辺に}\ 0 < r\ \text{を掛ける})\\
&\Longrightarrow\ r \cdot r > 0
&&(\because\ \blkref{real_zero_times_is_zero}\ (x \to r))\\
&\Longrightarrow\ r^2 > 0
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to \left|\gamma_2(\theta)\right|)\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "第 1 の不等式 ",
        math(String.raw`\gamma_1(\theta) \geq 1`),
        " は準備の ",
        math(String.raw`g \geq 1`),
        " である。第 2 の不等式のために ",
        math(String.raw`g^2`),
        " を評価する。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
g^2
&= 1 + r^2
&&(\because\ \blkref{det_A_general_theta}\ (\gamma_1(\theta)^2 = 1 + |\gamma_2(\theta)|^2))\\
&> 1 + 0
&&(\because\ \text{準備の}\ r^2 > 0\ \text{の両辺に}\ 1\ \text{を加える})\\
&= 1
&&(\because\ 0\ \text{は加法の単位元})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`g \leq 1`),
        " と仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
g^2
&= g \cdot g
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to g)\bigr)\\
&\leq 1 \cdot g
&&(\because\ g \leq 1\ \text{の両辺に準備の}\ 0 < g\ \text{を掛ける})\\
&\leq 1 \cdot 1
&&(\because\ g \leq 1\ \text{の両辺に}\ 0 < 1\ \text{を掛ける})\\
&= 1
&&(\because\ 1\ \text{は乗法の単位元})
\end{aligned}`,
      ),
      paragraph([
        "となり、上の ",
        math(String.raw`g^2 > 1`),
        " と合わせて ",
        math(String.raw`1 < g^2 \leq 1`),
        "、すなわち ",
        math(String.raw`1 < 1`),
        " となって ",
        math(String.raw`\mathbb{R}`),
        " の順序に矛盾する。したがって ",
        math(String.raw`g \leq 1`),
        " ではなく、",
        math(String.raw`\mathbb{R}`),
        " の順序は全順序なので ",
        math(String.raw`g > 1`),
        "、すなわち ",
        math(String.raw`\gamma_1(\theta) > 1`),
        " である。",
      ]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の gamma1_gt_1_theta_tilde の証明は γ_2(θ̃_μ) ≠ 0 だけを使うので、非零性を仮定とする一般の θ ∈ ℝ の主張として述べ直した。ノートの γ_1 ≥ 1 の主張にあたる。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: cos θ ≤ 1 を前提とする主張の文を除き、「全実数上の cos」を「cos」にした。"] },
  },
  {
    id: "minus_sector_claim_gamma_positive_general_theta",
    kind: "claim",
    title: { tex: String.raw`\gamma_2(\theta) \neq 0 \text{ のとき } \gamma(\theta) > 0` },
    labels: ["gamma_positive_general_theta"],
    lean: ["Ising2D.gamma_positive_general_theta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma`),
        " の ",
        math(String.raw`\theta`),
        " での値 ",
        math(String.raw`\gamma(\theta) \in \mathbb{R}_{\geq 0}`),
        " について",
      ]),
      displayMath(String.raw`\gamma(\theta) > 0`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`g := \gamma_1(\theta) \in \mathbb{R}`),
        "、",
        math(String.raw`t := \gamma(\theta) \in \mathbb{R}`),
        " と置く。",
        ref("gamma1_gt_1_general_theta"),
        " より ",
        math(String.raw`g > 1`),
        "、とくに ",
        math(String.raw`g \geq 1`),
        " であり、",
        ref("def_gamma_theta"),
        " より ",
        math(String.raw`t = \mathrm{arccosh}(g)`),
        " である。したがって ",
        ref("arccosh_properties"),
        " (1)・(2) を ",
        math(String.raw`y = g`),
        " に適用して ",
        math(String.raw`t \geq 0`),
        "、",
        math(String.raw`\cosh t = g`),
        " である。以下の exp は ",
        ref("def_cosh_sinh"),
        " のとおり実数の exp である。",
      ]),
      paragraph([
        math(String.raw`t = 0`),
        " と仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
g
&= \cosh t
&&(\because\ \text{準備の}\ \cosh t = g\ (\blkref{arccosh_properties}\ (2)))\\
&= \cosh 0
&&(\because\ \text{仮定}\ t = 0)\\
&= \frac{\exp 0 + \exp(-0)}{2}
&&(\because\ \blkref{def_cosh_sinh})\\
&= \frac{\exp 0 + \exp 0}{2}
&&(\because\ \blkref{real_negation_of_zero_is_zero})\\
&= \frac{1 + 1}{2}
&&(\because\ \blkref{scalar_exp_zero}\ (K = \mathbb{R}))\\
&= 1
&&(\because\ \mathbb{R}\ \text{の四則})
\end{aligned}`,
      ),
      paragraph([
        "となり、準備の ",
        math(String.raw`g > 1`),
        " と合わせて ",
        math(String.raw`1 > 1`),
        " となって ",
        math(String.raw`\mathbb{R}`),
        " の順序に矛盾する。よって ",
        math(String.raw`t \neq 0`),
        " であり、準備の ",
        math(String.raw`t \geq 0`),
        " と合わせて ",
        math(String.raw`t > 0`),
        "、すなわち ",
        math(String.raw`\gamma(\theta) > 0`),
        " である。",
      ]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の gamma_theta_tilde_mu_positive を、非零性を仮定とする一般の θ ∈ ℝ の主張として述べ直した。"] },
  },
  {
    id: "minus_sector_claim_lambda_eq_exp_gamma_general_theta",
    kind: "claim",
    title: { tex: String.raw`\gamma_2(\theta) \neq 0 \text{ のとき } \lambda_{\pm}(\theta) = \exp(\pm\gamma(\theta))` },
    labels: ["lambda_eq_exp_gamma_general_theta"],
    lean: ["Ising2D.lambda_eq_exp_gamma_general_theta"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\theta \in \mathbb{R}`),
        " とし、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " が ",
        math(String.raw`\gamma_2(\theta) \neq 0_{\mathbb{C}}`),
        " を満たすとする。",
      ]),
      displayMath(
        String.raw`\lambda_{+}(\theta) = \exp(+\gamma(\theta)), \qquad
\lambda_{-}(\theta) = \exp(-\gamma(\theta))`,
      ),
      paragraph([
        "が成り立つ。ここで ",
        math(String.raw`\lambda_{\pm}(\theta)`),
        " は ",
        ref("def_lambda_pm_general_theta"),
        " の実数、",
        math(String.raw`\gamma`),
        " は ",
        ref("def_gamma_theta"),
        " の関数で、exp は実数の exp である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`g := \gamma_1(\theta) \in \mathbb{R}`),
        "（",
        ref("def_gamma1_gamma2_of_theta"),
        "。実数の exp で作る結合定数と ",
        math(String.raw`\cos\theta`),
        " の値なので ",
        math(String.raw`\mathbb{R}`),
        " に住む）、",
        math(String.raw`r := \left|\gamma_2(\theta)\right| \in \mathbb{R}_{\geq 0}`),
        "（",
        ref("def_complex_absolute_value"),
        "。非負の平方根の値）、",
        math(String.raw`t := \gamma(\theta) \in \mathbb{R}`),
        "（",
        ref("def_gamma_theta"),
        "。",
        ref("def_arccosh"),
        " の実対数の値なので ",
        math(String.raw`\mathbb{R}`),
        " に住む）と置く（関数 ",
        math(String.raw`\gamma`),
        " とその値を区別するため、値に別の文字を使う）。以下の exp は ",
        ref("def_cosh_sinh"),
        " のとおり実数の exp である。準備で使う事実は次の五つである。",
      ]),
      list([
        [
          "(a) ",
          ref("gamma1_gt_1_general_theta"),
          " より ",
          math(String.raw`g > 1`),
          "、とくに ",
          math(String.raw`g \geq 1`),
          " であり、",
          ref("def_gamma_theta"),
          " より ",
          math(String.raw`t = \mathrm{arccosh}(g)`),
          " である。",
          ref("arccosh_properties"),
          " (2) を ",
          math(String.raw`y = g`),
          " に適用して ",
          math(String.raw`\cosh t = g`),
          "。",
        ],
        [
          "(b) ",
          ref("gamma_positive_general_theta"),
          " より ",
          math(String.raw`t > 0`),
          "。",
        ],
        [
          "(c) ",
          math(String.raw`r > 0`),
          "（下の鎖）。",
        ],
        [
          "(d) ",
          ref("det_A_general_theta"),
          " より ",
          math(String.raw`g^2 = 1 + r^2`),
          "。",
        ],
        [
          "(e) ",
          ref("def_lambda_pm_general_theta"),
          " より ",
          math(String.raw`\lambda_{+}(\theta) = g + r`),
          "、",
          math(String.raw`\lambda_{-}(\theta) = g - r`),
          "。",
        ],
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\gamma_2(\theta) \neq 0_{\mathbb{C}}
&&(\because\ \text{仮定})\\
&\Longrightarrow\ r \neq 0
&&(\because\ \blkref{abs_basic_properties}\ (2)\ \text{の対偶})\\
&\Longrightarrow\ r > 0
&&(\because\ \blkref{def_complex_absolute_value}\ \text{の}\ r \geq 0\ \text{かつ}\ r \neq 0)
\end{aligned}`,
      ),
      paragraph([
        "Step 1（",
        math(String.raw`\sinh t = r`),
        "）。まず両辺の平方が等しいことを示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sinh t\right)^2
&= \left(\cosh t\right)^2 - 1
&&(\because\ \blkref{cosh_sinh_basic_properties}\ (2)\ \text{を}\ x = t\ \text{に適用})\\
&= g^2 - 1
&&(\because\ \text{準備 (a) の}\ \cosh t = g)\\
&= \left(1 + r^2\right) - 1
&&(\because\ \text{準備 (d) の}\ g^2 = 1 + r^2)\\
&= r^2
&&(\because\ \mathbb{R}\ \text{の四則})
\end{aligned}`,
      ),
      paragraph(["次に両者が正であることを示す。"]),
      displayMath(
        String.raw`\begin{aligned}
&t > 0
&&(\because\ \text{準備 (b)})\\
&\Longrightarrow\ \cosh t > \sinh t\ \text{かつ}\ \sinh t > 0
&&(\because\ \blkref{cosh_sinh_basic_properties}\ (3)\ \text{を}\ x = t\ \text{に適用})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`r > 0`),
        " は準備 (c) である。",
        math(String.raw`a = \sinh t \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`b = r \in \mathbb{R}_{>0}`),
        " は ",
        math(String.raw`a^2 = b^2`),
        " を満たすので、",
        ref("positive_real_square_injective"),
        " より ",
        math(String.raw`\sinh t = r`),
        " である。",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`\lambda_{\pm}(\theta) = \exp(\pm t)`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\lambda_{+}(\theta)
&= g + r
&&(\because\ \text{準備 (e)})\\
&= \cosh t + r
&&(\because\ \text{準備 (a) の}\ \cosh t = g)\\
&= \cosh t + \sinh t
&&(\because\ \text{Step 1 の}\ \sinh t = r)\\
&= \exp(t)
&&(\because\ \blkref{cosh_sinh_basic_properties}\ (1)\ \text{を}\ x = t\ \text{に適用})\\
&= \exp(+t)
&&(\because\ +t = t)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\lambda_{-}(\theta)
&= g - r
&&(\because\ \text{準備 (e)})\\
&= \cosh t - r
&&(\because\ \text{準備 (a) の}\ \cosh t = g)\\
&= \cosh t - \sinh t
&&(\because\ \text{Step 1 の}\ \sinh t = r)\\
&= \exp(-t)
&&(\because\ \blkref{cosh_sinh_basic_properties}\ (1)\ \text{を}\ x = t\ \text{に適用})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`t = \gamma(\theta)`),
        " なので、これで主張の等式を得た。",
      ]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の lambda_eq_exp_gamma_theta_tilde を、非零性を仮定とする一般の θ ∈ ℝ の主張として述べ直した。ノートの lambda_eq_exp_gamma（記録）にあたる。"] },
  },
  {
    id: "minus_sector_claim_gamma_2_theta_integer_momentum_nonzero",
    kind: "claim",
    title: { tex: String.raw`\gamma_2(\theta_\mu) \neq 0\ (\mu \in \hat{\mathcal{M}}^{\circ})` },
    labels: ["gamma_2_theta_integer_momentum_nonzero"],
    lean: ["Ising2D.cos_thetaInteger_eq_neg_one_of_sin_eq_zero", "Ising2D.gamma2_thetaInteger_ne_zero", "Ising2D.gamma2_integer_step1_a_mul_b", "Ising2D.gamma2_integer_step1_first_equation_iff", "Ising2D.gamma2_integer_step1_zero"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu = \dfrac{2\pi\mu}{M_{\mathrm{col}}}`),
        " について、**零モードを除くすべての ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ} = \{1, \dots, M_{\mathrm{col}}-1\}`), "（", ref("def_hat_index_set"), "）",
        " と、すべての ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "（臨界点 ",
        math(String.raw`\sinh 2K_1 \sinh 2K_2 = 1`),
        " を含む）について**",
      ]),
      displayMath(String.raw`\gamma_2(\theta_\mu) \neq 0_{\mathbb{C}}`),
      paragraph([
        "が成り立つ。",
      ]),
    ],
    proof: [
      paragraph([
        "Step 0（正値性）。",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " から、",
        ref("def_first_dual_coupling_constant"),
        "・",
        ref("def_second_dual_coupling_constant"),
        "・",
        ref("indexed_hyperbolic_abbreviations_positive"),
        " により次が従う。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&K_1^* \in \mathbb{R}_{>0}
   \quad (\because\ \blkref{def_first_dual_coupling_constant}\text{ と }K_1 \in \mathbb{R}_{>0}) \\
&K_2^* \in \mathbb{R}_{>0}
   \quad (\because\ \blkref{def_second_dual_coupling_constant}\text{ と }K_2 \in \mathbb{R}_{>0}) \\
&c_1 > 0
   \quad (\because\ \blkref{indexed_hyperbolic_abbreviations_positive}\text{ を }i=1\text{ に適用。}K_1 \in \mathbb{R}_{>0}) \\
&s_1 > 0
   \quad (\because\ \blkref{indexed_hyperbolic_abbreviations_positive}\text{ を }i=1\text{ に適用。}K_1 \in \mathbb{R}_{>0}) \\
&c_2 > 0
   \quad (\because\ \blkref{indexed_hyperbolic_abbreviations_positive}\text{ を }i=2\text{ に適用。}K_2 \in \mathbb{R}_{>0}) \\
&s_2^* > 0
   \quad (\because\ \blkref{indexed_hyperbolic_abbreviations_positive}\text{ を }i=2\text{ に適用。}K_2^* \in \mathbb{R}_{>0})
\end{aligned}`,
      ),
      paragraph([
        "Step 1（零点の必要条件）。",
        math(String.raw`\theta \in \mathbb{R}`),
        " について、",
        ref("def_gamma1_gamma2_of_theta"),
        " の定義式の実数 ",
        math(String.raw`c_1, s_1, c_2, s_2^*, \cos\theta, \sin\theta`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " の像として読み、次の三つの複素数を置く。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a(\theta) &:= i\,\exp(i\theta)\,(s_2^*)_{\mathbb{C}} \in \mathbb{C}, \\
b(\theta) &:= (-i)\,\exp(-i\theta)\,\bigl((s_2^*)^{-1}\bigr)_{\mathbb{C}} \in \mathbb{C}, \\
w(\theta) &:= (c_1)_{\mathbb{C}}(\cos\theta)_{\mathbb{C}} - i\,(\sin\theta)_{\mathbb{C}} - (s_1)_{\mathbb{C}}(c_2)_{\mathbb{C}} \in \mathbb{C}
\end{aligned}`,
      ),
      paragraph([
        "（",
        math(String.raw`(s_2^*)^{-1} \in \mathbb{R}`),
        " は Step 0 の ",
        math(String.raw`s_2^* > 0`),
        " から定まる。）まず ",
        math(String.raw`w(\theta)`),
        " の成分を求めておく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
w(\theta)
&= (c_1,0)(\cos\theta,0) + (-1,0)\bigl((0,1)(\sin\theta,0)\bigr) + (-1,0)\bigl((s_1,0)(c_2,0)\bigr)
   \quad (\because w(\theta)\text{ の定義、}\blkref{inclusion_rr_to_cc}\text{、}\blkref{def_imaginary_unit}\ (i = (0,1))\text{、}\blkref{def_complex_difference}\text{、}\blkref{multiply_by_minus_one}) \\
&= (c_1\cos\theta, 0) + (-1,0)(0, \sin\theta) + (-1,0)(s_1c_2, 0)
   \quad (\because \blkref{definition_of_cc}\text{ の積を三か所に}\text{。成分は }\blkref{real_times_zero_is_zero}\text{、}\blkref{real_zero_times_is_zero}\text{、}\blkref{real_minus_zero_is_self}) \\
&= (c_1\cos\theta, 0) + (0, -\sin\theta) + (-s_1c_2, 0)
   \quad (\because \blkref{definition_of_cc}\text{ の積を二か所に}\text{。成分は }\blkref{real_times_zero_is_zero}\text{、}\blkref{real_zero_times_is_zero}\text{、}\blkref{real_minus_zero_is_self}\text{、}\blkref{real_minus_one_times_is_negation}) \\
&= (c_1\cos\theta - s_1c_2,\ -\sin\theta)
   \quad (\because \blkref{definition_of_cc}\text{ の和})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`b(\theta)`),
        " は ",
        math(String.raw`a(\theta)`),
        " の逆元である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a(\theta)\,b(\theta)
&= \bigl(i\,\exp(i\theta)\,(s_2^*)_{\mathbb{C}}\bigr)\bigl((-i)\,\exp(-i\theta)\,((s_2^*)^{-1})_{\mathbb{C}}\bigr)
   \quad (\because a(\theta), b(\theta) \text{ の定義}) \\
&= \bigl(i(-i)\bigr)\bigl(\exp(i\theta)\exp(-i\theta)\bigr)\bigl((s_2^*)_{\mathbb{C}}((s_2^*)^{-1})_{\mathbb{C}}\bigr)
   \quad (\because \mathbb{C} \text{ の積の結合律と可換律。}\blkref{complex_numbers_form_a_field}) \\
&= \bigl(i\,((-1_{\mathbb{C}})\,i)\bigr)\bigl(\exp(i\theta)\exp(-i\theta)\bigr)\bigl((s_2^*)_{\mathbb{C}}((s_2^*)^{-1})_{\mathbb{C}}\bigr)
   \quad (\because \blkref{multiply_by_minus_one}\text{ の } -i := (-1_{\mathbb{C}})\,i) \\
&= \bigl((-1_{\mathbb{C}})(i\,i)\bigr)\bigl(\exp(i\theta)\exp(-i\theta)\bigr)\bigl((s_2^*)_{\mathbb{C}}((s_2^*)^{-1})_{\mathbb{C}}\bigr)
   \quad (\because \mathbb{C} \text{ の積の結合律と可換律。}\blkref{complex_numbers_form_a_field}) \\
&= \bigl((-1_{\mathbb{C}})(-1_{\mathbb{C}})\bigr)\bigl(\exp(i\theta)\exp(-i\theta)\bigr)\bigl((s_2^*)_{\mathbb{C}}((s_2^*)^{-1})_{\mathbb{C}}\bigr)
   \quad (\because \blkref{i_times_i_is_minus_one_in_cc}) \\
&= 1_{\mathbb{C}}\bigl(\exp(i\theta)\exp(-i\theta)\bigr)\bigl((s_2^*)_{\mathbb{C}}((s_2^*)^{-1})_{\mathbb{C}}\bigr)
   \quad (\because \blkref{minus_one_times_minus_one_is_one_in_cc}) \\
&= 1_{\mathbb{C}}\exp\bigl(i\theta + (-i\theta)\bigr)\bigl((s_2^*)_{\mathbb{C}}((s_2^*)^{-1})_{\mathbb{C}}\bigr)
   \quad (\because \blkref{scalar_exp_product}\text{ を }K = \mathbb{C}\text{ で}) \\
&= 1_{\mathbb{C}}\exp(0_{\mathbb{C}})\bigl((s_2^*)_{\mathbb{C}}((s_2^*)^{-1})_{\mathbb{C}}\bigr)
   \quad (\because i\theta + (-i\theta) = 0_{\mathbb{C}}) \\
&= 1_{\mathbb{C}}1_{\mathbb{C}}\bigl((s_2^*)_{\mathbb{C}}((s_2^*)^{-1})_{\mathbb{C}}\bigr)
   \quad (\because \blkref{scalar_exp_zero}\text{ を }K = \mathbb{C}\text{ で}) \\
&= 1_{\mathbb{C}}1_{\mathbb{C}}\bigl(s_2^*(s_2^*)^{-1}\bigr)_{\mathbb{C}}
   \quad (\because \blkref{real_inclusion_preserves_product}) \\
&= 1_{\mathbb{C}}1_{\mathbb{C}}(1)_{\mathbb{C}}
   \quad (\because s_2^*(s_2^*)^{-1} = 1) \\
&= 1_{\mathbb{C}}1_{\mathbb{C}}1_{\mathbb{C}}
   \quad (\because \blkref{inclusion_rr_to_cc}\text{ の略記 } 1_{\mathbb{C}} = (1)_{\mathbb{C}}) \\
&= 1_{\mathbb{C}}
   \quad (\because 1_{\mathbb{C}} \text{ は積の単位元。}\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`a(\theta)\,w(\theta) = 0_{\mathbb{C}}`),
        " と ",
        math(String.raw`w(\theta) = 0_{\mathbb{C}}`),
        " は同値である。前者を仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
w(\theta)
&= 1_{\mathbb{C}}\,w(\theta)
   \quad (\because 1_{\mathbb{C}} \text{ は積の単位元。}\blkref{complex_numbers_form_a_field}) \\
&= \bigl(b(\theta)\,a(\theta)\bigr)\,w(\theta)
   \quad (\because \text{逆元の鎖と積の可換律。}\blkref{complex_numbers_form_a_field}) \\
&= b(\theta)\,\bigl(a(\theta)\,w(\theta)\bigr)
   \quad (\because \text{積の結合律。}\blkref{complex_numbers_form_a_field}) \\
&= b(\theta)\,0_{\mathbb{C}}
   \quad (\because \text{仮定 } a(\theta)\,w(\theta) = 0_{\mathbb{C}}) \\
&= 0_{\mathbb{C}}\,b(\theta)
   \quad (\because \text{積の可換律。}\blkref{complex_numbers_form_a_field}) \\
&= 0_{\mathbb{C}}
   \quad (\because \blkref{complex_zero_times_is_zero})
\end{aligned}`,
      ),
      paragraph(["であり、後者を仮定すると"]),
      displayMath(
        String.raw`\begin{aligned}
a(\theta)\,w(\theta)
&= a(\theta)\,0_{\mathbb{C}}
   \quad (\because \text{仮定 } w(\theta) = 0_{\mathbb{C}}) \\
&= 0_{\mathbb{C}}\,a(\theta)
   \quad (\because \text{積の可換律。}\blkref{complex_numbers_form_a_field}) \\
&= 0_{\mathbb{C}}
   \quad (\because \blkref{complex_zero_times_is_zero})
\end{aligned}`,
      ),
      paragraph([
        "である。また、",
        math(String.raw`c_1\cos\theta - s_1c_2 = 0`),
        " と ",
        math(String.raw`c_1\cos\theta = s_1c_2`),
        " は同値である。前者を仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c_1\cos\theta
&= c_1\cos\theta + 0
   \quad (\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to c_1\cos\theta)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}) \\
&= c_1\cos\theta + \bigl(s_1c_2 + (-(s_1c_2))\bigr)
   \quad (\because\ \mathbb{R}\ \text{の加法の逆元}\ x + (-x) = 0\ (x \to s_1c_2)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}) \\
&= c_1\cos\theta + \bigl((-(s_1c_2)) + s_1c_2\bigr)
   \quad (\because\ \mathbb{R}\ \text{の加法の交換律}\ x + y = y + x\ (x \to s_1c_2,\ y \to -(s_1c_2))\ \text{（}\blkref{set_and_algebra_notation}\text{）}) \\
&= \bigl(c_1\cos\theta + (-(s_1c_2))\bigr) + s_1c_2
   \quad (\because\ \mathbb{R}\ \text{の加法の結合律}\ (x + y) + t = x + (y + t)\ (x \to c_1\cos\theta,\ y \to -(s_1c_2),\ t \to s_1c_2)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}) \\
&= (c_1\cos\theta - s_1c_2) + s_1c_2
   \quad (\because\ \blkref{def_real_difference}\ (y \to c_1\cos\theta,\ z \to s_1c_2)\ \text{を右辺から左辺へ}) \\
&= 0 + s_1c_2
   \quad (\because \text{仮定 } c_1\cos\theta - s_1c_2 = 0) \\
&= s_1c_2 + 0
   \quad (\because\ \mathbb{R}\ \text{の加法の交換律}\ x + y = y + x\ (x \to 0,\ y \to s_1c_2)\ \text{（}\blkref{set_and_algebra_notation}\text{）}) \\
&= s_1c_2
   \quad (\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元}\ x + 0 = x\ (x \to s_1c_2)\ \text{（}\blkref{set_and_algebra_notation}\text{）})
\end{aligned}`,
      ),
      paragraph(["であり、後者を仮定すると"]),
      displayMath(
        String.raw`\begin{aligned}
c_1\cos\theta - s_1c_2
&= c_1\cos\theta + (-(s_1c_2))
   \quad (\because\ \blkref{def_real_difference}\ (y \to c_1\cos\theta,\ z \to s_1c_2)) \\
&= s_1c_2 + (-(s_1c_2))
   \quad (\because \text{仮定 } c_1\cos\theta = s_1c_2) \\
&= 0
   \quad (\because\ \mathbb{R}\ \text{の加法の逆元}\ x + (-x) = 0\ (x \to s_1c_2)\ \text{（}\blkref{set_and_algebra_notation}\text{）})
\end{aligned}`,
      ),
      paragraph([
        "である。また、",
        math(String.raw`-\sin\theta = 0`),
        " と ",
        math(String.raw`\sin\theta = 0`),
        " は同値である。前者を仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sin\theta
&= -(-\sin\theta)
   \quad (\because \blkref{real_double_negation}\ (a \to \sin\theta)\ \text{を右辺から左辺へ}) \\
&= -0
   \quad (\because \text{仮定 } -\sin\theta = 0) \\
&= 0
   \quad (\because \blkref{real_negation_of_zero_is_zero})
\end{aligned}`,
      ),
      paragraph(["であり、後者を仮定すると"]),
      displayMath(
        String.raw`\begin{aligned}
-\sin\theta
&= -0
   \quad (\because \text{仮定 } \sin\theta = 0) \\
&= 0
   \quad (\because \blkref{real_negation_of_zero_is_zero})
\end{aligned}`,
      ),
      paragraph(["である。したがって"]),
      displayMath(
        String.raw`\begin{aligned}
\gamma_2(\theta) = 0_{\mathbb{C}}
&\iff a(\theta)\,w(\theta) = 0_{\mathbb{C}}
   \quad (\because \blkref{def_gamma1_gamma2_of_theta}\text{ の定義式を積の結合律で括り直す}) \\
&\iff w(\theta) = 0_{\mathbb{C}}
   \quad (\because a(\theta)\,w(\theta) = 0_{\mathbb{C}} \text{ と } w(\theta) = 0_{\mathbb{C}} \text{ の同値を示した二つの鎖}) \\
&\iff \bigl(c_1\cos\theta - s_1c_2,\ -\sin\theta\bigr) = (0, 0)
   \quad (\because \text{準備の } w(\theta) \text{ の成分の鎖と、}\blkref{inclusion_rr_to_cc}\text{ の } 0_{\mathbb{C}} = (0,0)) \\
&\iff \begin{cases} c_1\cos\theta - s_1c_2 = 0 \\ -\sin\theta = 0 \end{cases}
   \quad (\because \mathbf{R}^2 \text{ の元の相等は成分ごと}) \\
&\iff \begin{cases} c_1\cos\theta = s_1c_2 \\ -\sin\theta = 0 \end{cases}
   \quad (\because c_1\cos\theta - s_1c_2 = 0 \text{ と } c_1\cos\theta = s_1c_2 \text{ の同値を示した二つの鎖を第 1 式に}) \\
&\iff \begin{cases} c_1\cos\theta = s_1c_2 \\ \sin\theta = 0 \end{cases}
   \quad (\because -\sin\theta = 0 \text{ と } \sin\theta = 0 \text{ の同値を示した二つの鎖を第 2 式に})
\end{aligned}`,
      ),
      paragraph([
        "Step 2（",
        math(String.raw`\sin\theta_\mu = 0`),
        " が要求すること）。",
        math(String.raw`\theta = \theta_\mu`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        "）とする。",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の正弦が 0 になる点と ",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu = \dfrac{2\pi\mu}{M_{\mathrm{col}}}`),
        " より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sin\theta_\mu = 0
&\Longrightarrow \exists k \in \mathbb{Z}:\ \theta_\mu = k\pi
   \quad (\because \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の正弦が 0 になる点（}k\pi\ \text{は}\ \iota_{\mathbb{Z}\to\mathbb{R}}(k)\,\pi\text{）}) \\
&\Longrightarrow \exists k \in \mathbb{Z}:\ \frac{2\pi\mu}{M_{\mathrm{col}}} = k\pi
   \quad (\because \blkref{def_theta_integer_momentum}\text{ の定義}) \\
&\Longrightarrow \exists k \in \mathbb{Z}:\ \frac{2\mu}{M_{\mathrm{col}}} = k
   \quad (\because \text{両辺を } \pi > 0\ (\blkref{pi_is_positive}) \text{ で割る}) \\
&\Longrightarrow \exists k \in \mathbb{Z}:\ 2\mu = kM_{\mathrm{col}}
   \quad (\because \text{両辺を } M_{\mathrm{col}} \neq 0 \text{ 倍する})
\end{aligned}`,
      ),
      paragraph([
        "このとき ",
        math(String.raw`k`),
        " は奇数である。実際、",
        math(String.raw`k`),
        " が偶数 ",
        math(String.raw`k = 2l`),
        "（",
        math(String.raw`l \in \mathbb{Z}`),
        "）だと仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&2\mu = kM_{\mathrm{col}} \\
&\Longrightarrow 2\mu = 2(lM_{\mathrm{col}})
   \quad (\because k = 2l \text{ の代入と } \mathbb{Z} \text{ の積の結合律}) \\
&\Longrightarrow \mu = lM_{\mathrm{col}}
   \quad (\because \mathbb{Z} \text{ は零因子を持たず } 2 \neq 0) \\
&\Longrightarrow \mu \leq 0 \ \text{または}\ \mu \geq M_{\mathrm{col}}
   \quad (\because l \leq 0 \text{ なら } lM_{\mathrm{col}} \leq 0\text{、}l \geq 1 \text{ なら } lM_{\mathrm{col}} \geq M_{\mathrm{col}}\text{。}M_{\mathrm{col}} > 0) \\
&\Longrightarrow \mu \notin \hat{\mathcal{M}}^{\circ}
   \quad (\because \blkref{def_hat_index_set}\ \text{の}\ \hat{\mathcal{M}}^{\circ} = \{1, \dots, M_{\mathrm{col}}-1\})
\end{aligned}`,
      ),
      paragraph([
        "となり ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " に反する。整数は偶数か奇数のどちらか一方なので、",
        math(String.raw`k`),
        " は奇数である。",
      ]),
      paragraph([
        "Step 3（そのとき ",
        math(String.raw`\cos\theta_\mu = -1`),
        "）。Step 2 の ",
        math(String.raw`\theta_\mu = k\pi`),
        " と ",
        math(String.raw`k`),
        " が奇数であることから、",
        math(String.raw`k = 2l + 1`),
        " となる ",
        math(String.raw`l \in \mathbb{Z}`),
        " を取って",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\cos\theta_\mu
&= \cos(k\pi)
   \quad (\because \text{Step 2 の } \theta_\mu = k\pi) \\
&= \cos\bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(2l + 1)\,\pi\bigr)
   \quad (\because k = 2l + 1\text{。}k\pi\text{ は }\iota_{\mathbb{Z}\to\mathbb{R}}(k)\,\pi) \\
&= \cos\bigl((\iota_{\mathbb{Z}\to\mathbb{R}}(2l) + \iota_{\mathbb{Z}\to\mathbb{R}}(1))\,\pi\bigr)
   \quad (\because \blkref{inclusion_zz_to_rr_preserves_sum}\ (a \to 2l,\ b \to 1)) \\
&= \cos\bigl((\iota_{\mathbb{Z}\to\mathbb{R}}(2)\,\iota_{\mathbb{Z}\to\mathbb{R}}(l) + \iota_{\mathbb{Z}\to\mathbb{R}}(1))\,\pi\bigr)
   \quad (\because \blkref{inclusion_zz_to_rr_preserves_product}\ (a \to 2,\ b \to l)) \\
&= \cos\bigl((\iota_{\mathbb{Z}\to\mathbb{R}}(2)\,\iota_{\mathbb{Z}\to\mathbb{R}}(l) + 1)\,\pi\bigr)
   \quad (\because \blkref{inclusion_zz_to_rr_of_one}) \\
&= \cos\bigl((\iota_{\mathbb{Z}\to\mathbb{R}}(1 + 1)\,\iota_{\mathbb{Z}\to\mathbb{R}}(l) + 1)\,\pi\bigr)
   \quad (\because \mathbb{Z}\ \text{で}\ 2 = 1 + 1) \\
&= \cos\bigl(((\iota_{\mathbb{Z}\to\mathbb{R}}(1) + \iota_{\mathbb{Z}\to\mathbb{R}}(1))\,\iota_{\mathbb{Z}\to\mathbb{R}}(l) + 1)\,\pi\bigr)
   \quad (\because \blkref{inclusion_zz_to_rr_preserves_sum}\ (a \to 1,\ b \to 1)) \\
&= \cos\bigl(((1 + 1)\,\iota_{\mathbb{Z}\to\mathbb{R}}(l) + 1)\,\pi\bigr)
   \quad (\because \blkref{inclusion_zz_to_rr_of_one}\ \text{を 2 箇所へ}) \\
&= \cos\bigl((2\,\iota_{\mathbb{Z}\to\mathbb{R}}(l) + 1)\,\pi\bigr)
   \quad (\because \blkref{def_real_two}\ \text{を右辺から左辺へ}) \\
&= \cos\bigl(\pi + 2\pi\,\iota_{\mathbb{Z}\to\mathbb{R}}(l)\bigr)
   \quad (\because \mathbb{R}\ \text{の分配律・交換律・乗法の単位元。}\ \blkref{set_and_algebra_notation}) \\
&= \cos\pi
   \quad (\because \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の}\ 2\pi\ \text{周期性}\ (\theta \to \pi,\ k \to l)) \\
&= -1
   \quad (\because \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の 0 と}\ \pi\ \text{での値})
\end{aligned}`,
      ),
      paragraph([
        "Step 4（矛盾）。Step 1 の連立条件の第 1 式に Step 3 を代入すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
s_1c_2
&= c_1\cos\theta_\mu
   \quad (\because \text{Step 1 の連立条件の第 1 式}) \\
&= c_1\cdot(-1)
   \quad (\because \text{Step 3 の } \cos\theta_\mu = -1) \\
&= (-1)\cdot c_1
   \quad (\because \mathbb{R}\ \text{の乗法の可換律}\ p\cdot q = q\cdot p\ (p \to c_1,\ q \to -1)\ \text{（}\blkref{set_and_algebra_notation}\text{）}) \\
&= -c_1
   \quad (\because \blkref{real_minus_one_times_is_negation}\ (a \to c_1))
\end{aligned}`,
      ),
      paragraph([
        "が要求される。これは Step 0 に反する。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
0
&< s_1c_2
   \quad (\because \text{Step 0 の } s_1 > 0,\ c_2 > 0 \text{ と }\blkref{real_product_of_positives_is_positive}\ (a \to s_1,\ b \to c_2)) \\
&= -c_1
   \quad (\because \text{直前の鎖}) \\
&< 0
   \quad (\because \text{Step 0 の } c_1 > 0\text{ と }\blkref{real_negation_of_positive_is_negative})
\end{aligned}`,
      ),
      paragraph([
        "は ",
        math(String.raw`0 < 0`),
        " を導き、矛盾である。よって Step 1 の連立条件は ",
        math(String.raw`\theta = \theta_\mu`),
        " で成り立たず、",
        math(String.raw`\gamma_2(\theta_\mu) \neq 0_{\mathbb{C}}`),
        "。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの gamma_2_theta_is_0（記録）の γ_2(θ) = 0 の必要十分条件 sin θ = 0 かつ c_1 cos θ = s_1 c_2 から、零モードを除く整数運動量で γ_2(θ_μ) ≠ 0 となることを、(+) の側の gamma_2_theta_tilde_nonzero と同じ筋（Step 0・Step 1 は同じ、Step 2 だけ θ_μ = 2πμ/M に合わせて替えた）で示した。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: Step 2 を real_cos_sin_and_pi_used_without_proof の「正弦が 0 になる点」で、Step 3 を k = 2l+1 と置いて cos(kπ) = cos(π + 2πι(l)) = cos π = −1（2π 周期性と 0 と π での値）で示した。", "2026-12-13: Step 3 の鎖で、inclusion_zz_to_rr_preserves_product と inclusion_zz_to_rr_of_one を一行で引いていた行と、ι_{ℤ→ℝ}(1+1) = 2 を三つのブロックで一行に引いていた行を、1 行 1 根拠に分けた。"] },
  },
  {
    id: "minus_sector_claim_gamma_theta_integer_momentum_positive",
    kind: "claim",
    title: { tex: String.raw`\gamma(\theta_\mu) > 0\ (\mu \in \hat{\mathcal{M}}^{\circ})` },
    labels: ["gamma_theta_integer_momentum_positive"],
    lean: ["Ising2D.gammaFn_thetaInteger_pos"],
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
        "）での値は",
      ]),
      displayMath(String.raw`\gamma(\theta_\mu) > 0`),
      paragraph(["を満たす。"]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
&\gamma_2(\theta_\mu) \neq 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{gamma_2_theta_integer_momentum_nonzero}\ (\mu \in \hat{\mathcal{M}}^{\circ})\bigr)\\
&\Longrightarrow\ \gamma(\theta_\mu) > 0
&&\bigl(\because\ \blkref{gamma_positive_general_theta}\ (\theta \to \theta_\mu \in \mathbb{R})\bigr)
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の gamma_theta_tilde_mu_positive にあたる。(−) の側では零モードだけが除かれる。"] },
  },
  {
    id: "minus_sector_definition_zero_mode_energy",
    kind: "definition",
    title: { tex: String.raw`\text{零モードの符号つきエネルギー } e(0) := 2(K_2^* - K_1)` },
    labels: ["def_zero_mode_energy"],
    lean: ["Ising2D.zeroModeEnergy"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とし、",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        " を ",
        ref("def_second_dual_coupling_constant"),
        " の第二の双対結合定数とする。",
      ]),
      displayMath(String.raw`e(0) := 2\left(K_2^* - K_1\right) \in \mathbb{R}`),
      paragraph([
        "と定め、**零モードの符号つきエネルギー**と呼ぶ。右辺は ",
        math(String.raw`\mathbb{R}`),
        " の差（",
        ref("def_real_difference"),
        "）と積である。",
        math(String.raw`e(0)`),
        " は一つの実数を表す記号で、",
        math(String.raw`e`),
        " という関数を定めてはいない（",
        math(String.raw`(0)`),
        " は、零モードの位相が ",
        math(String.raw`\theta = 0`),
        " の位相と同じであることを示す印である。",
        ref("integer_momentum_special_values"),
        " (3)）。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの零モードのエネルギー（ノートでは γ(θ_M) の符号を K_1 と K_2^* の大小で選んだ値）を、符号つきの実数 e(0) として定義した。γ(0) = |e(0)| は次の主張で示す。"] },
  },
  {
    id: "minus_sector_claim_gamma_at_zero_is_abs_zero_mode_energy",
    kind: "claim",
    title: { tex: String.raw`\gamma_1(0) = \cosh e(0) \text{ と } \gamma(0) = |e(0)|` },
    labels: ["gamma_at_zero_is_abs_zero_mode_energy"],
    lean: ["Ising2D.gamma1R_zero_eq_cosh_zeroModeEnergy", "Ising2D.gammaFn_zero_eq_abs_zeroModeEnergy"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " とする。",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_1`),
        "、",
        ref("def_gamma_theta"),
        " の ",
        math(String.raw`\gamma`),
        "、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " について",
      ]),
      displayMath(String.raw`\gamma_1(0) = \cosh e(0), \qquad \gamma(0) = |e(0)|`),
      paragraph([
        "が成り立つ。",
        math(String.raw`|\cdot|`),
        " は ",
        ref("def_real_absolute_value"),
        " の実数の絶対値、",
        math(String.raw`\cosh`),
        " は ",
        ref("def_cosh_sinh"),
        " のものである。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        ref("def_second_dual_coupling_constant"),
        " より ",
        math(String.raw`K_2^* \in \mathbb{R}`),
        "、",
        ref("def_indexed_hyperbolic_abbreviations"),
        " より ",
        math(String.raw`c_1 = \cosh 2K_1`),
        "・",
        math(String.raw`s_1 = \sinh 2K_1`),
        "・",
        math(String.raw`c_2^* = \cosh 2K_2^*`),
        "・",
        math(String.raw`s_2^* = \sinh 2K_2^*`),
        " である。",
        math(String.raw`\theta = 0 \in \mathbb{R}`),
        " で ",
        math(String.raw`\cos 0 = 1`),
        "（",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の 0 と ",
        math(String.raw`\pi`),
        " での値）である。",
        math(String.raw`t := |e(0)| \in \mathbb{R}_{\geq 0}`),
        "（",
        ref("def_real_absolute_value"),
        "）と置く。",
      ]),
      paragraph(["第一の等式。"]),
      displayMath(String.raw`\begin{aligned}
\gamma_1(0)
&= c_1c_2^* - s_1s_2^*\cos 0
&&(\because\ \blkref{def_gamma1_gamma2_of_theta}\ (\theta \to 0))\\
&= c_1c_2^* - s_1s_2^*\cdot 1
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の 0 と}\ \pi\ \text{での値})\\
&= c_1c_2^* - s_1s_2^*
&&(\because\ \mathbb{R}\ \text{では}\ 1\ \text{は積の単位元。}\blkref{set_and_algebra_notation})\\
&= \cosh 2K_1\cosh 2K_2^* - \sinh 2K_1\sinh 2K_2^*
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})\\
&= \cosh\left(2K_1-2K_2^*\right)
&&(\because\ \blkref{cosh_addition_formula}\ \text{の複号}\ -\ (x \to 2K_1,\ y \to 2K_2^*)\ \text{を右辺から左辺へ})\\
&= \cosh\left(-\left(2K_1-2K_2^*\right)\right)
&&\bigl(\because\ \blkref{cosh_is_even}\ (x \to 2K_1-2K_2^*)\ \text{を右辺から左辺へ}\bigr)\\
&= \cosh\left(2K_2^*-2K_1\right)
&&(\because\ \mathbb{R}\ \text{で}\ -(a-b) = b-a\ \text{。}\blkref{set_and_algebra_notation})\\
&= \cosh\left(2\left(K_2^*-K_1\right)\right)
&&(\because\ \mathbb{R}\ \text{の分配律。}\blkref{set_and_algebra_notation})\\
&= \cosh e(0)
&&(\because\ \blkref{def_zero_mode_energy})
\end{aligned}`),
      paragraph([
        "第二の等式。まず ",
        math(String.raw`\cosh t = \cosh e(0)`),
        " を ",
        ref("def_real_absolute_value"),
        " の二つの場合に分けて示す。",
        math(String.raw`e(0) \geq 0`),
        " の場合。",
      ]),
      displayMath(String.raw`\begin{aligned}
\cosh t
&= \cosh e(0)
&&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{の}\ q \geq 0\ \text{の場合}\ (q \to e(0))\ \text{の}\ t = e(0)\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`e(0) < 0`),
        " の場合。",
      ]),
      displayMath(String.raw`\begin{aligned}
\cosh t
&= \cosh\left(-e(0)\right)
&&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{の}\ q < 0\ \text{の場合}\ (q \to e(0))\bigr)\\
&= \cosh e(0)
&&\bigl(\because\ \blkref{cosh_is_even}\ (x \to e(0))\bigr)
\end{aligned}`),
      paragraph([
        ref("gamma1_lower_bound_all_theta"),
        " より ",
        math(String.raw`\gamma_1(0) \geq 1`),
        " なので、",
        ref("arccosh_properties"),
        " (3) を ",
        math(String.raw`y \to \gamma_1(0)`),
        " で使える。",
      ]),
      displayMath(String.raw`\begin{aligned}
&t \geq 0\ \land\ \cosh t = \gamma_1(0)
&&(\because\ \blkref{def_real_absolute_value}\ \text{の}\ |q| \in \mathbb{R}_{\geq 0}\ \text{と、上の}\ \cosh t = \cosh e(0)\ \text{と第一の等式})\\
&\Longrightarrow\ t = \mathrm{arccosh}\left(\gamma_1(0)\right)
&&\bigl(\because\ \blkref{arccosh_properties}\ (3)\ (y \to \gamma_1(0))\bigr)\\
&\Longrightarrow\ t = \gamma(0)
&&\bigl(\because\ \blkref{def_gamma_theta}\ (\theta \to 0)\ \text{を右辺から左辺へ}\bigr)\\
&\Longrightarrow\ \gamma(0) = |e(0)|
&&(\because\ t := |e(0)|)
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートで零モードのエネルギーを |2K_1 − 2K_2^*| と書いていたところを、gamma1_lower_bound_all_theta の鎖（θ = 0 で等号）と cosh の偶性から γ(0) = |e(0)| として示した。", "2026-12-08（本文2 のレビューの直し）: cosh_addition_formula の行に、主張の右辺から左辺へ使う向きを書いた。e(0) ≥ 0 の場合を「明らか」で済ませていたのを鎖の行にし、二つの場合と含意の鎖を「第二の等式」の下にまとめ、t の置き方を準備に移した。鎖の最後に γ(0) = |e(0)| の行を足した。主張は変えていない。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: cosine_zero の参照を real_cos_sin_and_pi_used_without_proof の 0 と π での値に替えた。"] },
  },
  {
    id: "minus_sector_claim_gamma_at_zero_mode",
    kind: "claim",
    title: { tex: String.raw`\gamma_1(\theta_{M_{\mathrm{col}}}) = \gamma_1(0) \text{ と } \gamma(\theta_{M_{\mathrm{col}}}) = |e(0)|` },
    labels: ["gamma_at_zero_mode"],
    lean: ["Ising2D.gamma1R_integer_zero_mode", "Ising2D.gamma_integer_zero_mode"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。零モードの整数運動量 ",
        math(String.raw`\theta_{M_{\mathrm{col}}}`),
        "（",
        ref("def_theta_integer_momentum"),
        "）について",
      ]),
      displayMath(String.raw`\gamma_1(\theta_{M_{\mathrm{col}}}) = \gamma_1(0) = \cosh e(0), \qquad \gamma(\theta_{M_{\mathrm{col}}}) = \gamma(0) = |e(0)|`),
      paragraph([
        "が成り立つ（",
        ref("def_gamma1_gamma2_of_theta"),
        "・",
        ref("def_gamma_theta"),
        "・",
        ref("def_zero_mode_energy"),
        "）。",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
\gamma_1(\theta_{M_{\mathrm{col}}})
&= \gamma_1(2\pi)
&&\bigl(\because\ \blkref{integer_momentum_special_values}\ (1)\bigr)\\
&= c_1c_2^* - s_1s_2^*\cos 2\pi
&&(\because\ \blkref{def_gamma1_gamma2_of_theta}\ (\theta \to 2\pi))\\
&= c_1c_2^* - s_1s_2^*\cos\bigl(0 + 2\pi\,\iota_{\mathbb{Z}\to\mathbb{R}}(1)\bigr)
&&(\because\ \blkref{inclusion_zz_to_rr_of_one}\ \text{と}\ \mathbb{R}\ \text{の加法・乗法の単位元。}\blkref{set_and_algebra_notation})\\
&= c_1c_2^* - s_1s_2^*\cos 0
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の}\ 2\pi\ \text{周期性}\ (\theta \to 0,\ k \to 1))\\
&= \gamma_1(0)
&&(\because\ \blkref{def_gamma1_gamma2_of_theta}\ (\theta \to 0)\ \text{を右辺から左辺へ})\\
&= \cosh e(0)
&&(\because\ \blkref{gamma_at_zero_is_abs_zero_mode_energy})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma(\theta_{M_{\mathrm{col}}})
&= \mathrm{arccosh}\left(\gamma_1(\theta_{M_{\mathrm{col}}})\right)
&&(\because\ \blkref{def_gamma_theta})\\
&= \mathrm{arccosh}\left(\gamma_1(0)\right)
&&(\because\ \text{直前の鎖})\\
&= \gamma(0)
&&(\because\ \blkref{def_gamma_theta}\ \text{を右辺から左辺へ})\\
&= |e(0)|
&&(\because\ \blkref{gamma_at_zero_is_abs_zero_mode_energy})
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの「γ_2 の周期性」（γ_1・γ_2 は θ について 2π 周期的）のうち、零モード θ_M = 2π の γ_1・γ を θ = 0 の値に戻す部分だけを本文に置いた。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: 全実数上の cos 2π = 1 を前提とする文を除き、cos 2π = cos(0 + 2πι(1)) = cos 0（inclusion_zz_to_rr_of_one と 2π 周期性）で示した。"] },
  },
  {
    id: "minus_sector_claim_gamma_2_at_zero_mode_nonzero_iff",
    kind: "claim",
    title: { tex: String.raw`\gamma_2(\theta_{M_{\mathrm{col}}}) \neq 0 \iff e(0) \neq 0` },
    labels: ["gamma_2_at_zero_mode_nonzero_iff"],
    lean: ["Ising2D.gamma2_integer_zero_mode_ne_zero_iff"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。零モードの整数運動量 ",
        math(String.raw`\theta_{M_{\mathrm{col}}}`),
        "（",
        ref("def_theta_integer_momentum"),
        "）と ",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " について",
      ]),
      displayMath(String.raw`\gamma_2(\theta_{M_{\mathrm{col}}}) \neq 0_{\mathbb{C}} \iff e(0) \neq 0`),
      paragraph([
        "が成り立つ（",
        ref("def_gamma1_gamma2_of_theta"),
        "）。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`g := \gamma_1(\theta_{M_{\mathrm{col}}}) \in \mathbb{R}`),
        "、",
        math(String.raw`r := |\gamma_2(\theta_{M_{\mathrm{col}}})| \in \mathbb{R}_{\geq 0}`),
        "（",
        ref("def_complex_absolute_value"),
        "）と置く。",
        ref("det_A_general_theta"),
        " を ",
        math(String.raw`\theta \to \theta_{M_{\mathrm{col}}}`),
        " で使うと ",
        math(String.raw`g^2 = 1 + r^2`),
        "、",
        ref("gamma_at_zero_mode"),
        " より ",
        math(String.raw`g = \cosh e(0)`),
        "、",
        ref("gamma1_lower_bound_all_theta"),
        " より ",
        math(String.raw`g \geq 1 > 0`),
        " である。示すのは同値な対偶 ",
        math(String.raw`\gamma_2(\theta_{M_{\mathrm{col}}}) = 0_{\mathbb{C}} \iff e(0) = 0`),
        " である。",
      ]),
      paragraph([
        math(String.raw`(\Leftarrow)`),
        " ",
        math(String.raw`e(0) = 0`),
        " とする。",
      ]),
      displayMath(String.raw`\begin{aligned}
1 + r^2
&= g^2
&&(\because\ \blkref{det_A_general_theta}\ \text{を右辺から左辺へ})\\
&= \left(\cosh e(0)\right)^2
&&(\because\ \blkref{gamma_at_zero_mode})\\
&= \left(\cosh 0\right)^2
&&(\because\ \text{仮定}\ e(0) = 0)\\
&= \left(\cosh 0\right)^2 - 0
&&(\because\ \blkref{real_minus_zero_is_self}\ (a \to (\cosh 0)^2)\ \text{を右辺から左辺へ})\\
&= \left(\cosh 0\right)^2 - 0\cdot 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\cosh 0\right)^2 - 0^2
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to 0)\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\cosh 0\right)^2 - \left(\sinh 0\right)^2
&&\bigl(\because\ \blkref{sinh_zero}\ \text{を右辺から左辺へ}\bigr)\\
&= 1
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ (2)\ (x \to 0)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
&1 + r^2 = 1
&&(\because\ \text{直前の鎖})\\
&\Longrightarrow\ r^2 = 0
&&(\because\ \mathbb{R}\ \text{で両辺から}\ 1\ \text{を引く})\\
&\Longrightarrow\ r = 0
&&(\because\ \mathbb{R}\ \text{は体で零因子を持たない。}r\,r = 0\ \text{から}\ r = 0\text{。}\blkref{set_and_algebra_notation})\\
&\Longrightarrow\ \gamma_2(\theta_{M_{\mathrm{col}}}) = 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{abs_basic_properties}\ (2)\ (z \to \gamma_2(\theta_{M_{\mathrm{col}}}))\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`(\Rightarrow)`),
        " ",
        math(String.raw`\gamma_2(\theta_{M_{\mathrm{col}}}) = 0_{\mathbb{C}}`),
        " とする。",
      ]),
      displayMath(String.raw`\begin{aligned}
&\gamma_2(\theta_{M_{\mathrm{col}}}) = 0_{\mathbb{C}}
&&(\because\ \text{仮定})\\
&\Longrightarrow\ r = 0
&&\bigl(\because\ \blkref{abs_basic_properties}\ (2)\ (z \to \gamma_2(\theta_{M_{\mathrm{col}}}))\bigr)\\
&\Longrightarrow\ g^2 = 1 + 0^2
&&\bigl(\because\ \text{準備の}\ g^2 = 1 + r^2\ (\blkref{det_A_general_theta})\bigr)\\
&\Longrightarrow\ g^2 = 1 + 0\cdot 0
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to 0)\bigr)\\
&\Longrightarrow\ g^2 = 1 + 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)\\
&\Longrightarrow\ g^2 = 1
&&(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元。}\blkref{set_and_algebra_notation})\\
&\Longrightarrow\ g^2 = 1^2
&&(\because\ \blkref{power_of_real_one_is_one}\ (m\to 2)\ \text{を右辺から左辺へ})\\
&\Longrightarrow\ g = 1
&&\bigl(\because\ \blkref{positive_real_square_injective}\ (a \to g,\ b \to 1)\text{。準備の}\ g > 0\ \text{と}\ 1 > 0\ (\blkref{real_zero_less_than_one})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
|e(0)|
&= \gamma(\theta_{M_{\mathrm{col}}})
&&(\because\ \blkref{gamma_at_zero_mode}\ \text{を右辺から左辺へ})\\
&= \mathrm{arccosh}(g)
&&(\because\ \blkref{def_gamma_theta})\\
&= \mathrm{arccosh}(1)
&&(\because\ \text{直前の含意の}\ g = 1)\\
&= 0
&&\bigl(\because\ \blkref{arccosh_properties}\ (4)\bigr)
\end{aligned}`),
      paragraph([
        ref("def_real_absolute_value"),
        " の二つの場合に分ける。",
        math(String.raw`e(0) \geq 0`),
        " の場合。",
      ]),
      displayMath(String.raw`\begin{aligned}
e(0)
&= |e(0)|
&&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{の}\ q \geq 0\ \text{の場合}\ (q \to e(0))\ \text{を右辺から左辺へ}\bigr)\\
&= 0
&&(\because\ \text{直前の鎖})
\end{aligned}`),
      paragraph([
        math(String.raw`e(0) < 0`),
        " の場合。",
      ]),
      displayMath(String.raw`\begin{aligned}
e(0)
&= -\left(-e(0)\right)
&&\bigl(\because\ \blkref{real_double_negation}\ (a \to e(0))\ \text{を右辺から左辺へ}\bigr)\\
&= -|e(0)|
&&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{の}\ q < 0\ \text{の場合}\ (q \to e(0))\ \text{を右辺から左辺へ}\bigr)\\
&= -0
&&(\because\ |e(0)| = 0\ \text{の鎖})\\
&= 0
&&\bigl(\because\ \blkref{real_negation_of_zero_is_zero}\bigr)
\end{aligned}`),
      paragraph([
        "どちらの場合も ",
        math(String.raw`e(0) = 0`),
        " である（後者の場合は ",
        math(String.raw`e(0) < 0`),
        " と両立しないので、実際には起こらない）。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの「臨界条件」（γ_2(θ_M) = 0 となるのは臨界点に限る）を、det_A_general_theta と gamma_at_zero_mode から e(0) = 0 との同値として示した。", "2026-12-08（本文2 のレビューの直し）: 主張の末尾の「すなわち零モードの A(θ_M) の非対角成分が消えるのは K_1 = K_2^* のときに限る」は証明が無く、後の証明も使わないので、参照用ノート note_gamma_2_at_zero_mode_nonzero_iff_off_diagonal へ証明を付けて移した。(⇐)(⇒) の文で書いていた導出（r^2 = 0 ⇒ r = 0、g^2 = 1 ⇒ g = 1）を含意の鎖にし、(cosh 0)^2 = (cosh 0)^2 − (sinh 0)^2 の行を 3 行に割り、e(0) の符号の場合分けを場合ごとの鎖にした。主張と証明の筋は変えていない。"] },
  },
  {
    id: "minus_sector_claim_A_theta_zero_mode_identity_when_zero_mode_energy_vanishes",
    kind: "claim",
    title: { tex: String.raw`e(0) = 0 \text{ のとき } A(\theta_{M_{\mathrm{col}}}) = I_2` },
    labels: ["A_theta_zero_mode_identity_when_zero_mode_energy_vanishes"],
    lean: ["Ising2D.AMat_integer_zero_mode_eq_identity_of_energy_zero"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0)`),
        " が ",
        math(String.raw`e(0) = 0`),
        " を満たすとする。このとき零モードの ",
        ref("def_A_theta"),
        " の ",
        math(String.raw`A(\theta_{M_{\mathrm{col}}})`),
        " は",
      ]),
      displayMath(String.raw`A(\theta_{M_{\mathrm{col}}}) = \begin{pmatrix} 1_{\mathbb{C}} & 0_{\mathbb{C}} \\ 0_{\mathbb{C}} & 1_{\mathbb{C}} \end{pmatrix} = I_2`),
      paragraph([
        "であり、",
        math(String.raw`\gamma(\theta_{M_{\mathrm{col}}}) = 0`),
        " である（",
        math(String.raw`I_2`),
        " は ",
        math(String.raw`2`),
        " 行 ",
        math(String.raw`2`),
        " 列の単位行列）。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`\theta := \theta_{M_{\mathrm{col}}} \in \mathbb{R}`),
        " と略記する。",
      ]),
      displayMath(String.raw`\begin{aligned}
&e(0) = 0
&&(\because\ \text{仮定})\\
&\Longrightarrow\ \gamma_2(\theta) = 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{gamma_2_at_zero_mode_nonzero_iff}\ \text{の対偶}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma(\theta)
&= |e(0)|
&&\bigl(\because\ \blkref{gamma_at_zero_mode}\bigr)\\
&= |0|
&&(\because\ \text{仮定}\ e(0) = 0)\\
&= 0
&&\bigl(\because\ \blkref{def_real_absolute_value}\ \text{の}\ q \geq 0\ \text{の場合}\ (q \to 0)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\left(\cosh 0\right)^2
&= \left(\left(\cosh 0\right)^2 - \left(\sinh 0\right)^2\right) + \left(\sinh 0\right)^2
&&(\because\ \mathbb{R}\ \text{で}\ a = (a - b) + b\ (a \to (\cosh 0)^2,\ b \to (\sinh 0)^2)\text{。}\blkref{set_and_algebra_notation})\\
&= 1 + \left(\sinh 0\right)^2
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ (2)\ (x \to 0)\bigr)\\
&= 1 + 0^2
&&\bigl(\because\ \blkref{sinh_zero}\bigr)\\
&= 1 + 0\cdot 0
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to 0)\bigr)\\
&= 1 + 0
&&\bigl(\because\ \blkref{real_zero_times_is_zero}\ (x \to 0)\bigr)\\
&= 1
&&(\because\ 0\ \text{は}\ \mathbb{R}\ \text{の加法の単位元。}\blkref{set_and_algebra_notation})\\
&= 1^2
&&(\because\ \blkref{power_of_real_one_is_one}\ (m\to 2)\ \text{を右辺から左辺へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
&\left(\cosh 0\right)^2 = 1^2\ \land\ \cosh 0 > 0\ \land\ 1 > 0
&&\bigl(\because\ \text{直前の鎖と}\ \blkref{cosh_sinh_basic_properties}\ (1)\ (x \to 0)\bigr)\\
&\Longrightarrow\ \cosh 0 = 1
&&\bigl(\because\ \blkref{positive_real_square_injective}\ (a \to \cosh 0,\ b \to 1)\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma_2(-\theta)
&= -\overline{\gamma_2(\theta)}
&&\bigl(\because\ \blkref{relation_of_gamma_2_general_theta}\ (1)\bigr)\\
&= -\overline{0_{\mathbb{C}}}
&&(\because\ \gamma_2(\theta) = 0_{\mathbb{C}})\\
&= -0_{\mathbb{C}}
&&(\because\ \blkref{complex_conjugate_of_real_inclusion}\ \text{を}\ r = 0\ \text{で})\\
&= (-1_{\mathbb{C}})\,0_{\mathbb{C}}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to 0_{\mathbb{C}})\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to -1_{\mathbb{C}})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma_1(\theta)
&= \cosh\gamma(\theta)
&&\bigl(\because\ \blkref{def_gamma_theta}\ \text{の}\ \cosh\gamma(\theta) = \gamma_1(\theta)\ \text{を右辺から左辺へ}\bigr)\\
&= \cosh 0
&&(\because\ \gamma(\theta) = 0)\\
&= 1
&&(\because\ \text{上の含意の}\ \cosh 0 = 1)
\end{aligned}`),
      paragraph(["主張の左辺から"]),
      displayMath(String.raw`\begin{aligned}
A(\theta)
&= \begin{pmatrix} \gamma_1(\theta) & \gamma_2(\theta) \\ -\gamma_2(-\theta) & \gamma_1(\theta) \end{pmatrix}
&&(\because\ \blkref{def_gamma1_gamma2_of_theta})\\
&= \begin{pmatrix} (1)_{\mathbb{C}} & \gamma_2(\theta) \\ -\gamma_2(-\theta) & (1)_{\mathbb{C}} \end{pmatrix}
&&(\because\ \gamma_1(\theta) = 1\ \text{を対角の 2 か所へ同時適用})\\
&= \begin{pmatrix} (1)_{\mathbb{C}} & 0_{\mathbb{C}} \\ -\gamma_2(-\theta) & (1)_{\mathbb{C}} \end{pmatrix}
&&(\because\ \gamma_2(\theta) = 0_{\mathbb{C}})\\
&= \begin{pmatrix} (1)_{\mathbb{C}} & 0_{\mathbb{C}} \\ -0_{\mathbb{C}} & (1)_{\mathbb{C}} \end{pmatrix}
&&(\because\ \gamma_2(-\theta) = 0_{\mathbb{C}})\\
&= \begin{pmatrix} (1)_{\mathbb{C}} & 0_{\mathbb{C}} \\ 0_{\mathbb{C}} & (1)_{\mathbb{C}} \end{pmatrix}
&&\bigl(\because\ \gamma_2(-\theta)\ \text{の鎖の第 3 式から最後の式まで}\ -0_{\mathbb{C}} = 0_{\mathbb{C}}\bigr)\\
&= \begin{pmatrix} 1_{\mathbb{C}} & 0_{\mathbb{C}} \\ 0_{\mathbb{C}} & 1_{\mathbb{C}} \end{pmatrix}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ 1_{\mathbb{C}} = (1)_{\mathbb{C}}\ \text{を 2 か所へ同時適用}\bigr)
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの A_theta_is_identity_when_gamma2_zero（記録）を、零モードで e(0) = 0 のときの主張として書き直した。", "2026-12-08（本文2 のレビューの直し）: γ_1(θ) の鎖の cosh 0 = 1 の行が二つの根拠を一行で引き、その導出を鎖の後の文で補っていたので、cosh 0 = 1 を準備の鎖と含意の鎖で示して引く形にした。準備の γ_2(θ) = 0 と γ(θ) = 0 も文から鎖にし、A(θ) の鎖の「上の三つの値」の行を値ごとの行に割り、−0_ℂ = 0_ℂ と 1_ℂ = (1)_ℂ の行を分けた。γ_2(−θ) の鎖の最後の行（multiply_by_minus_one と complex_times_zero_is_zero）を 2 行に割った。主張は変えていない。"] },
  },
  {
    id: "minus_sector_definition_Q_mu_integer_momentum",
    kind: "definition",
    title: { tex: String.raw`Q_\mu \text{（}A(\theta_\mu)\text{ を対角化する行列）}` },
    labels: ["def_Q_mu_integer_momentum"],
    lean: ["Ising2D.integerDiagonalP"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）とする。",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        " と ",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu`),
        " について、",
        math(String.raw`Q_\mu \in \mathrm{Mat}(2,\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`Q_\mu := \begin{cases}
P_A(\theta_\mu) & (\gamma_2(\theta_\mu) \neq 0_{\mathbb{C}}) \\
I_2 & (\gamma_2(\theta_\mu) = 0_{\mathbb{C}})
\end{cases}`,
      ),
      paragraph([
        "と定める（",
        math(String.raw`P_A(\theta_\mu)`),
        " は ",
        ref("def_P_A_general_theta"),
        " を ",
        math(String.raw`\theta \to \theta_\mu`),
        " で読んだもので、",
        math(String.raw`\gamma_2(\theta_\mu) \neq 0_{\mathbb{C}}`),
        " のときその仮定が満たされる。",
        math(String.raw`I_2`),
        " は 2 行 2 列の単位行列である）。",
      ]),
    ],
    proof: [],
    conversion: { status: "added", notes: ["2026-12-13: 主張 diagonalization_of_A_theta_integer_momentum の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_claim_diagonalization_of_A_theta_integer_momentum",
    kind: "claim",
    title: { tex: String.raw`\text{すべての }\mu \in \hat{\mathcal{M}}\text{ での }A(\theta_\mu)\text{ の対角化}` },
    labels: ["diagonalization_of_A_theta_integer_momentum"],
    lean: ["Ising2D.diagonalization_of_A_integer_momentum", "Ising2D.gamma2_thetaInteger_eq_zero_iff_zero_mode"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）とする。",
        ref("def_Q_mu_integer_momentum"),
        " の ",
        math(String.raw`Q_\mu`),
        " は ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の可逆元であり、",
      ]),
      displayMath(String.raw`A(\theta_\mu) = Q_\mu\begin{pmatrix} \exp\gamma(\theta_\mu) & 0 \\ 0 & \exp(-\gamma(\theta_\mu)) \end{pmatrix}Q_\mu^{-1}`),
      paragraph([
        "が成り立つ（",
        math(String.raw`\exp`),
        " は実数の exp で、成分は ",
        ref("inclusion_rr_to_cc"),
        " の像として読む。右辺の読みは ",
        ref("diagonalization_P_D_general_theta"),
        " と同じ）。",
        math(String.raw`\gamma_2(\theta_\mu) = 0_{\mathbb{C}}`),
        " となるのは、",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " かつ ",
        math(String.raw`e(0) = 0`),
        "（",
        ref("def_zero_mode_energy"),
        "）のときに限る。",
      ]),
    ],
    proof: [
      paragraph([
        "最後の文から示す。",
        math(String.raw`\gamma_2(\theta_\mu) = 0_{\mathbb{C}}`),
        " とすると、",
        ref("gamma_2_theta_integer_momentum_nonzero"),
        " より ",
        math(String.raw`\mu \notin \hat{\mathcal{M}}^{\circ}`),
        "、すなわち ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " であり、",
        ref("gamma_2_at_zero_mode_nonzero_iff"),
        " より ",
        math(String.raw`e(0) = 0`),
        " である。逆に ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " かつ ",
        math(String.raw`e(0) = 0`),
        " なら、同じ主張から ",
        math(String.raw`\gamma_2(\theta_\mu) = 0_{\mathbb{C}}`),
        " である。",
      ]),
      paragraph([
        math(String.raw`\gamma_2(\theta_\mu) \neq 0_{\mathbb{C}}`),
        " の場合。",
        ref("diagonalization_P_D_general_theta"),
        " を ",
        math(String.raw`\theta \to \theta_\mu`),
        " で使うと、",
        math(String.raw`\det P_A(\theta_\mu) \neq 0_{\mathbb{C}}`),
        " で ",
        math(String.raw`Q_\mu = P_A(\theta_\mu)`),
        "（",
        ref("def_Q_mu_integer_momentum"),
        "）は可逆であり、",
      ]),
      displayMath(String.raw`\begin{aligned}
A(\theta_\mu)
&= P_A(\theta_\mu)\,D_A(\theta_\mu)\,P_A(\theta_\mu)^{-1}
&&\bigl(\because\ \blkref{diagonalization_P_D_general_theta}\ (\theta \to \theta_\mu)\bigr)\\
&= P_A(\theta_\mu)\begin{pmatrix} \lambda_{+}(\theta_\mu) & 0 \\ 0 & \lambda_{-}(\theta_\mu) \end{pmatrix}P_A(\theta_\mu)^{-1}
&&\bigl(\because\ \blkref{def_D_A_general_theta}\ (\theta \to \theta_\mu)\bigr)\\
&= Q_\mu\begin{pmatrix} \exp\gamma(\theta_\mu) & 0 \\ 0 & \exp(-\gamma(\theta_\mu)) \end{pmatrix}Q_\mu^{-1}
&&\bigl(\because\ \blkref{lambda_eq_exp_gamma_general_theta}\ (\theta \to \theta_\mu)\ \text{と}\ \blkref{def_Q_mu_integer_momentum}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`\gamma_2(\theta_\mu) = 0_{\mathbb{C}}`),
        " の場合。上で示したとおり ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " かつ ",
        math(String.raw`e(0) = 0`),
        " なので、",
        ref("A_theta_zero_mode_identity_when_zero_mode_energy_vanishes"),
        " より ",
        math(String.raw`A(\theta_\mu) = I_2`),
        "、",
        math(String.raw`\gamma(\theta_\mu) = 0`),
        " である。",
        math(String.raw`Q_\mu = I_2`),
        "（",
        ref("def_Q_mu_integer_momentum"),
        "）は ",
        math(String.raw`I_2I_2 = I_2`),
        " により自分自身を逆元とする可逆元である。",
      ]),
      displayMath(String.raw`\begin{aligned}
Q_\mu\begin{pmatrix} \exp\gamma(\theta_\mu) & 0 \\ 0 & \exp(-\gamma(\theta_\mu)) \end{pmatrix}Q_\mu^{-1}
&= I_2\begin{pmatrix} \exp 0 & 0 \\ 0 & \exp(-0) \end{pmatrix}I_2
&&(\because\ Q_\mu = Q_\mu^{-1} = I_2,\ \gamma(\theta_\mu) = 0)\\
&= I_2\begin{pmatrix} \exp 0 & 0 \\ 0 & \exp 0 \end{pmatrix}I_2
&&(\because\ \blkref{real_negation_of_zero_is_zero})\\
&= I_2\begin{pmatrix} 1 & 0 \\ 0 & 1 \end{pmatrix}I_2
&&\bigl(\because\ \blkref{scalar_exp_zero}\ \text{を}\ K = \mathbb{R}\ \text{で}\bigr)\\
&= I_2\,I_2\,I_2
&&(\because\ \text{単位行列の定義})\\
&= I_2
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を 2 回})\\
&= A(\theta_\mu)
&&\bigl(\because\ \blkref{A_theta_zero_mode_identity_when_zero_mode_energy_vanishes}\bigr)
\end{aligned}`),
      paragraph(["よってどちらの場合も主張が成り立つ。"]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートで P_μ D_μ P_μ^{-1} の対角化を μ ≠ M に限り、零モードを臨界点で別扱いにしていたところを、整数運動量の全ての添字について一つの主張にまとめた。固有値が e^{±γ(θ_μ)} であることは、零モードの臨界点でも γ(θ_M) = 0 として含まれる。"] },
  },
  {
    id: "minus_sector_claim_anticommutator_of_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`\hat{Z}, \hat{Y} \text{ の反交換関係}` },
    labels: ["anticommutator_of_hat_Z_Y"],
    lean: ["Ising2D.acomm_integerHatZ_integerHatZ_of_mem", "Ising2D.acomm_integerHatZ_integerHatY", "Ising2D.acomm_integerHatY_integerHatY_of_mem"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        " とし、",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb N}\in\mathbb N_{\geq2}`),
        " と像の記号 ",
        math(String.raw`a_{\mathbb R}, a_{\mathbb C}`),
        "、",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu`),
        "、",
        ref("def_integer_momentum_hatZ"),
        " の ",
        math(String.raw`\hat Z_\mu`),
        "、",
        ref("def_integer_momentum_hatY"),
        " の ",
        math(String.raw`\hat Y_\mu`),
        " を用いる。",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）について",
      ]),
      displayMath(
        String.raw`\left[\hat{Z}_\mu, \hat{Z}_\nu\right]_+ = 2M_{\mathrm{col}}\,\delta_{\nu,\,\bar\mu}\,I,
\qquad
\left[\hat{Z}_\mu, \hat{Y}_\nu\right]_+ = 0,
\qquad
\left[\hat{Y}_\mu, \hat{Y}_\nu\right]_+ = 2M_{\mathrm{col}}\,\delta_{\nu,\,\bar\mu}\,I`,
      ),
      paragraph([
        "が成り立つ。反交換子は ",
        ref("def_matrix_anticommutator"),
        " のもの、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb{C})}`),
        " は単位行列、",
        math(String.raw`\bar\mu`),
        " は ",
        ref("def_hat_index_set"),
        " の共役添字である。",
        ref("def_hat_index_set"),
        " の共役添字の閉性により ",
        math(String.raw`\nu,\ \bar\mu \in \hat{\mathcal M} = \{1,\dots,M_{\mathrm{col}}\}`),
        " なので、",
        math(String.raw`\delta_{\nu,\,\bar\mu}\in\mathbb C`),
        " は ",
        ref("def_kronecker_delta"),
        " のクロネッカーのデルタ（",
        math(String.raw`\nu = \bar\mu`),
        " のとき ",
        math(String.raw`1_{\mathbb C}`),
        "、そうでないとき ",
        math(String.raw`0_{\mathbb C}`),
        "）である。",
        math(String.raw`2M_{\mathrm{col}}\,\delta_{\nu,\,\bar\mu}\,I`),
        " は、",
        math(String.raw`2_{\mathbb C} := (2_{\mathbb R})_{\mathbb C}`),
        " と ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb C}`),
        " による複素数 ",
        math(String.raw`(2_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C})\,\delta_{\nu,\,\bar\mu}`),
        " による ",
        math(String.raw`I`),
        " のスカラー倍（",
        ref("def_matrix_scalar_multiple"),
        "）を表し、",
        math(String.raw`0`),
        " は零行列 ",
        math(String.raw`O \in \mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb{C})`),
        "（",
        ref("def_zero_matrix"),
        "）を表す。",
      ]),
      paragraph([
        "**対になる添字に合同式が現れない**のは、添字の範囲を ",
        math(String.raw`\hat{\mathcal{M}}`),
        " に絞ったからである：",
        ref("def_hat_index_set"),
        " の対の判定により ",
        math(String.raw`\mu,\nu \in \hat{\mathcal{M}}`),
        " では ",
        math(String.raw`\mu+\nu \equiv 0 \pmod M_{\mathrm{col}}`),
        " と ",
        math(String.raw`\nu = \bar\mu`),
        " が同値である。零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " と、",
        math(String.raw`M_{\mathrm{col}}`),
        " が偶数のときの ",
        math(String.raw`\mu = M_{\mathrm{col}}/2`),
        " では ",
        math(String.raw`\bar\mu = \mu`),
        " なので、",
        math(String.raw`\left[\hat Z_\mu,\hat Z_\mu\right]_+ = 2M_{\mathrm{col}}\,I`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`N := (M_{\mathrm{col}})_{\mathbb N}`),
        " と置き、",
        math(String.raw`j \in \{1,\dots,N\}`),
        "、",
        math(String.raw`\lambda \in \mathbb Z`),
        " について ",
        math(String.raw`e_{j,\lambda} := \exp(-i(j_{\mathbb R}\theta_\lambda)_{\mathbb C}) \in \mathbb C`),
        " と置く（",
        ref("def_integer_momentum_hatZ"),
        " の仮定により ",
        math(String.raw`\mathbb C`),
        " の元）。",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）であり、",
        math(String.raw`-i(x)_{\mathbb C}`),
        " は積 ",
        math(String.raw`(-i)(x)_{\mathbb C}`),
        " を表す。周期デルタ ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}`),
        "（",
        ref("def_delta_M"),
        "）の法は ",
        math(String.raw`N`),
        " である（",
        ref("def_theta_tilde"),
        "）。",
      ]),
      paragraph([
        "準備 1（添字の対角）。",
        math(String.raw`j, k \in \{1,\dots,N\}`),
        " なら ",
        math(String.raw`j_{\mathbb Z}, k_{\mathbb Z} \in \{1,\dots,M_{\mathrm{col}}\}`),
        " である。",
        math(String.raw`j = k`),
        " なら ",
        math(String.raw`j_{\mathbb Z} - k_{\mathbb Z} = 0 = 0\cdot M_{\mathrm{col}}`),
        " なので ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})} = 1_{\mathbb C}`),
        "。",
        math(String.raw`j \neq k`),
        " なら、標準包含 ",
        math(String.raw`\iota_{\mathbb N\to\mathbb Z}`),
        " は単射なので ",
        math(String.raw`j_{\mathbb Z} \neq k_{\mathbb Z}`),
        "、さらに ",
        math(String.raw`0 < |j_{\mathbb Z} - k_{\mathbb Z}| \leq M_{\mathrm{col}} - 1 < M_{\mathrm{col}}`),
        " なので ",
        math(String.raw`M_{\mathrm{col}}`),
        " は ",
        math(String.raw`j_{\mathbb Z} - k_{\mathbb Z}`),
        " を割り切らず、",
        math(String.raw`\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})} = 0_{\mathbb C}`),
        "（",
        ref("def_delta_M"),
        "）。したがって ",
        math(String.raw`\lambda, \lambda' \in \mathbb Z`),
        "、",
        math(String.raw`j \neq k`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(e_{j,\lambda}e_{k,\lambda'})\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})}
&= (e_{j,\lambda}e_{k,\lambda'})\,0_{\mathbb C}
&&(\because\ \text{準備 1}) \\
&= 0_{\mathbb C}
&&(\because\ \blkref{complex_times_zero_is_zero})
\end{aligned}`,
      ),
      paragraph([
        "準備 2（指数）。",
        math(String.raw`\kappa := -(\mu+\nu) \in \mathbb Z`),
        " と置く。",
        ref("def_theta_tilde"),
        " より ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        " である。",
        math(String.raw`j \in \{1,\dots,N\}`),
        " について、実数の側で",
      ]),
      displayMath(
        String.raw`\begin{aligned}
j_{\mathbb R}\theta_\mu + j_{\mathbb R}\theta_\nu
&= j_{\mathbb R}\left(\theta_\mu + \theta_\nu\right)
&&(\because\ \mathbb R\text{ の分配法則}) \\
&= j_{\mathbb R}\left(\frac{2\pi\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}} + \frac{2\pi\nu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}\right)
&&\bigl(\because\ \theta\text{ の定義を 2 箇所へ同時適用。}\blkref{def_theta_integer_momentum}\bigr) \\
&= j_{\mathbb R}\cdot\frac{2\pi\mu_{\mathbb R} + 2\pi\nu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ (M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}\text{ を分母とする分数の和}) \\
&= j_{\mathbb R}\cdot\frac{2\pi\left(\mu_{\mathbb R} + \nu_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \mathbb R\text{ の分配法則}) \\
&= j_{\mathbb R}\cdot\frac{2\pi\left(-\left(-\left(\mu_{\mathbb R}+\nu_{\mathbb R}\right)\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \blkref{real_double_negation}\ (a \to \mu_{\mathbb R}+\nu_{\mathbb R})) \\
&= j_{\mathbb R}\cdot\frac{2\pi\left(-\kappa_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_difference}\text{ を }0-(\mu+\nu)\text{ に、}\blkref{inclusion_zz_to_rr_preserves_sum}\text{ を }\mu+\nu\text{ に当てて }\kappa_{\mathbb R}=-\left(\mu_{\mathbb R}+\nu_{\mathbb R}\right)\text{。}\blkref{def_theta_tilde}\bigr) \\
&= \frac{j_{\mathbb R}\left(2\pi\left(-\kappa_{\mathbb R}\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \mathbb R\text{ で }a\cdot\tfrac{b}{c}=\tfrac{ab}{c}) \\
&= \frac{j_{\mathbb R}\left(-\left(2\pi\kappa_{\mathbb R}\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to 2\pi,\ t \to \kappa_{\mathbb R})) \\
&= \frac{-\left(j_{\mathbb R}\left(2\pi\kappa_{\mathbb R}\right)\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to j_{\mathbb R},\ t \to 2\pi\kappa_{\mathbb R})) \\
&= \frac{-\left(\left(j_{\mathbb R}\,2\pi\right)\kappa_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \mathbb R\text{ の積の結合律}) \\
&= \frac{-\left(\left(2\pi j_{\mathbb R}\right)\kappa_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \mathbb R\text{ の積の交換律}) \\
&= -\frac{2\pi j_{\mathbb R}\kappa_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \mathbb R\text{ で }\tfrac{-a}{c}=-\tfrac{a}{c}\text{。}2\pi j_{\mathbb R}\kappa_{\mathbb R}:=\left(2\pi j_{\mathbb R}\right)\kappa_{\mathbb R})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`y_j := \frac{2\pi j_{\mathbb R}\kappa_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}} \in \mathbb R`),
        " と置くと、複素数の側で",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-i)(j_{\mathbb R}\theta_\mu)_{\mathbb C} + (-i)(j_{\mathbb R}\theta_\nu)_{\mathbb C}
&= (-i)\left((j_{\mathbb R}\theta_\mu)_{\mathbb C} + (j_{\mathbb R}\theta_\nu)_{\mathbb C}\right)
&&(\because\ \mathbb C\text{ の分配法則。}\blkref{complex_numbers_form_a_field}) \\
&= (-i)\left(j_{\mathbb R}\theta_\mu + j_{\mathbb R}\theta_\nu\right)_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_finite_sum}\text{ を }m=2\text{ で。二項の有限和は }\blkref{def_finite_sum_of_complex_numbers}\text{ と }\mathbb R\text{ の有限和の定義で二項の和の形に開く}\bigr) \\
&= (-i)\left(-y_j\right)_{\mathbb C}
&&(\because\ \text{直前の実数の鎖}) \\
&= -\left(i\left(-y_j\right)_{\mathbb C}\right)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to (-y_j)_{\mathbb C})\bigr) \\
&= i\,(y_j)_{\mathbb C}
&&\bigl(\because\ \blkref{negation_of_i_times_negated_real_is_i_times}\ (\theta \to y_j)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。",
        ref("exp_sum"),
        " は包含の像を書いていないが、その ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb N_{\geq1}`),
        " を ",
        math(String.raw`N`),
        "、",
        math(String.raw`k\in\mathbb Z`),
        " を ",
        math(String.raw`\kappa`),
        " に取ったとき、左辺の指数 ",
        math(String.raw`\frac{2\pi i j \kappa}{N}`),
        " は ",
        math(String.raw`i\,(y_j)_{\mathbb C}`),
        "、右辺の係数 ",
        math(String.raw`N`),
        " は ",
        math(String.raw`N_{\mathbb C} = (M_{\mathrm{col}})_{\mathbb C}`),
        "（",
        math(String.raw`(N)_{\mathbb Z} = M_{\mathrm{col}}`),
        "。",
        ref("def_theta_tilde"),
        "）であり、右辺の積は ",
        math(String.raw`\mathbb C`),
        " の積である。",
      ]),
      paragraph([
        "第 1 式。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[\hat{Z}_\mu, \hat{Z}_\nu\right]_+
&= \left[\sum_{j=1}^{N} e_{j,\mu}Z_{j_{\mathbb Z}},\ \sum_{k=1}^{N} e_{k,\nu}Z_{k_{\mathbb Z}}\right]_+
   &&\bigl(\because \blkref{def_integer_momentum_hatZ}\text{ を 2 箇所へ同時適用}\bigr) \\
&= \sum_{j=1}^{N}\sum_{k=1}^{N} (e_{j,\mu}e_{k,\nu})\left[Z_{j_{\mathbb Z}}, Z_{k_{\mathbb Z}}\right]_+
   &&\bigl(\because \blkref{anticommutator_of_finite_sums_of_scalar_multiples}\ (n = 2^{N},\ r = s = N)\bigr) \\
&= \sum_{j=1}^{N}\sum_{k=1}^{N} (e_{j,\mu}e_{k,\nu})\left(\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})}\left(2_{\mathbb C}I\right)\right)
   &&\bigl(\because \blkref{anticommutator_of_Z_and_Y}\text{ を }N^2\text{ 個の項へ同時適用。右辺の }2I\delta\text{ を、}2_{\mathbb C}I\text{ の }\delta\text{ 倍と書いた}\bigr) \\
&= \sum_{j=1}^{N}\sum_{k=1}^{N} \left((e_{j,\mu}e_{k,\nu})\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{scalar_multiple_is_associative}\text{ を }N^2\text{ 個の項へ同時適用}\bigr) \\
&= \sum_{j=1}^{N}\left(\left(\sum_{k=1}^{N}(e_{j,\mu}e_{k,\nu})\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})}\right)\left(2_{\mathbb C}I\right)\right)
   &&\bigl(\because \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\text{ を各 }j\text{ へ同時適用}\bigr) \\
&= \left(\sum_{j=1}^{N}\sum_{k=1}^{N}(e_{j,\mu}e_{k,\nu})\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\bigr) \\
&= \left(\sum_{j=1}^{N}(e_{j,\mu}e_{j,\nu})\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},j_{\mathbb Z})}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{finite_sum_with_single_nonzero_term}\text{ を各 }j\text{ へ }n = j\text{ で同時適用。}k\neq j\text{ の項は準備 1 の鎖で }0_{\mathbb C}\bigr) \\
&= \left(\sum_{j=1}^{N}(e_{j,\mu}e_{j,\nu})\,1_{\mathbb C}\right)\left(2_{\mathbb C}I\right)
   &&(\because \text{準備 1 を各 }j\text{ へ同時適用}) \\
&= \left(\sum_{j=1}^{N}e_{j,\mu}e_{j,\nu}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because 1_{\mathbb C}\text{ は積の単位元}\ (\blkref{complex_numbers_form_a_field})\bigr) \\
&= \left(\sum_{j=1}^{N}\exp\!\left((-i)(j_{\mathbb R}\theta_\mu)_{\mathbb C} + (-i)(j_{\mathbb R}\theta_\nu)_{\mathbb C}\right)\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{scalar_exp_product}\text{ を }K=\mathbb C\text{ で各 }j\text{ へ同時適用}\bigr) \\
&= \left(\sum_{j=1}^{N}\exp\!\left(i\,(y_j)_{\mathbb C}\right)\right)\left(2_{\mathbb C}I\right)
   &&(\because \text{準備 2 の複素数の鎖を各 }j\text{ へ同時適用}) \\
&= \left((M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(\kappa,\,0)}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{exp_sum}\text{ を }N\text{ と }\kappa\text{ で。準備 2 の読み}\bigr) \\
&= \left((M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(\mu+\nu,\,0)}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \kappa - 0 = -(\mu+\nu)\text{ なので }\kappa\equiv0 \iff \mu+\nu\equiv0 \pmod{M_{\mathrm{col}}}\text{。}\blkref{def_delta_M}\bigr) \\
&= \left((M_{\mathrm{col}})_{\mathbb C}\,\delta_{\nu,\,\bar\mu}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{def_hat_index_set}\text{ の対の判定}\ (\mu,\nu \in \hat{\mathcal{M}})\bigr) \\
&= \left(\left((M_{\mathrm{col}})_{\mathbb C}\,\delta_{\nu,\,\bar\mu}\right)2_{\mathbb C}\right)I
   &&\bigl(\because \blkref{scalar_multiple_is_associative}\bigr) \\
&= \left(\left(2_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}\right)\delta_{\nu,\,\bar\mu}\right)I
   &&\bigl(\because \mathbb C\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となり、最後の行は主張の右辺 ",
        math(String.raw`2M_{\mathrm{col}}\,\delta_{\nu,\,\bar\mu}\,I`),
        " である。",
      ]),
      paragraph(["第 2 式。主張の左辺から"]),
      displayMath(
        String.raw`\begin{aligned}
\left[\hat{Z}_\mu,\hat{Y}_\nu\right]_+
&= \left[\sum_{j=1}^{N} e_{j,\mu}Z_{j_{\mathbb Z}},\ \sum_{k=1}^{N} e_{k,\nu}Y_{k_{\mathbb Z}}\right]_+
   &&\bigl(\because \blkref{def_integer_momentum_hatZ},\ \blkref{def_integer_momentum_hatY}\bigr) \\
&= \sum_{j=1}^{N}\sum_{k=1}^{N}(e_{j,\mu}e_{k,\nu})\left[Z_{j_{\mathbb Z}},Y_{k_{\mathbb Z}}\right]_+
   &&\bigl(\because \blkref{anticommutator_of_finite_sums_of_scalar_multiples}\ (n = 2^{N},\ r = s = N)\bigr) \\
&= \sum_{j=1}^{N}\sum_{k=1}^{N}(e_{j,\mu}e_{k,\nu})\,O
   &&\bigl(\because \blkref{anticommutator_of_Z_and_Y}\text{ を }N^2\text{ 個の項へ同時適用。右辺の }0\text{ は零行列 }O\bigr) \\
&= \sum_{j=1}^{N}\sum_{k=1}^{N}O
   &&\bigl(\because \blkref{scalar_multiple_of_zero_matrix}\text{ を }N^2\text{ 個の項へ同時適用}\bigr) \\
&= \sum_{j=1}^{N}O
   &&\bigl(\because \blkref{finite_sum_of_zero_matrices}\text{ を各 }j\text{ へ同時適用}\bigr) \\
&= O
   &&\bigl(\because \blkref{finite_sum_of_zero_matrices}\bigr)
\end{aligned}`,
      ),
      paragraph(["第 3 式。主張の左辺から"]),
      displayMath(
        String.raw`\begin{aligned}
\left[\hat{Y}_\mu,\hat{Y}_\nu\right]_+
&= \left[\sum_{j=1}^{N} e_{j,\mu}Y_{j_{\mathbb Z}},\ \sum_{k=1}^{N} e_{k,\nu}Y_{k_{\mathbb Z}}\right]_+
   &&\bigl(\because \blkref{def_integer_momentum_hatY}\text{ を 2 箇所へ同時適用}\bigr) \\
&= \sum_{j=1}^{N}\sum_{k=1}^{N}(e_{j,\mu}e_{k,\nu})\left[Y_{j_{\mathbb Z}},Y_{k_{\mathbb Z}}\right]_+
   &&\bigl(\because \blkref{anticommutator_of_finite_sums_of_scalar_multiples}\ (n = 2^{N},\ r = s = N)\bigr) \\
&= \sum_{j=1}^{N}\sum_{k=1}^{N}(e_{j,\mu}e_{k,\nu})\left(\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})}\left(2_{\mathbb C}I\right)\right)
   &&\bigl(\because \blkref{anticommutator_of_Z_and_Y}\text{ を }N^2\text{ 個の項へ同時適用。右辺の }2I\delta\text{ を、}2_{\mathbb C}I\text{ の }\delta\text{ 倍と書いた}\bigr) \\
&= \sum_{j=1}^{N}\sum_{k=1}^{N} \left((e_{j,\mu}e_{k,\nu})\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{scalar_multiple_is_associative}\text{ を }N^2\text{ 個の項へ同時適用}\bigr) \\
&= \sum_{j=1}^{N}\left(\left(\sum_{k=1}^{N}(e_{j,\mu}e_{k,\nu})\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})}\right)\left(2_{\mathbb C}I\right)\right)
   &&\bigl(\because \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\text{ を各 }j\text{ へ同時適用}\bigr) \\
&= \left(\sum_{j=1}^{N}\sum_{k=1}^{N}(e_{j,\mu}e_{k,\nu})\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},k_{\mathbb Z})}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\bigr) \\
&= \left(\sum_{j=1}^{N}(e_{j,\mu}e_{j,\nu})\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z},j_{\mathbb Z})}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{finite_sum_with_single_nonzero_term}\text{ を各 }j\text{ へ }n = j\text{ で同時適用。}k\neq j\text{ の項は準備 1 の鎖で }0_{\mathbb C}\bigr) \\
&= \left(\sum_{j=1}^{N}(e_{j,\mu}e_{j,\nu})\,1_{\mathbb C}\right)\left(2_{\mathbb C}I\right)
   &&(\because \text{準備 1 を各 }j\text{ へ同時適用}) \\
&= \left(\sum_{j=1}^{N}e_{j,\mu}e_{j,\nu}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because 1_{\mathbb C}\text{ は積の単位元}\ (\blkref{complex_numbers_form_a_field})\bigr) \\
&= \left(\sum_{j=1}^{N}\exp\!\left((-i)(j_{\mathbb R}\theta_\mu)_{\mathbb C} + (-i)(j_{\mathbb R}\theta_\nu)_{\mathbb C}\right)\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{scalar_exp_product}\text{ を }K=\mathbb C\text{ で各 }j\text{ へ同時適用}\bigr) \\
&= \left(\sum_{j=1}^{N}\exp\!\left(i\,(y_j)_{\mathbb C}\right)\right)\left(2_{\mathbb C}I\right)
   &&(\because \text{準備 2 の複素数の鎖を各 }j\text{ へ同時適用}) \\
&= \left((M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(\kappa,\,0)}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{exp_sum}\text{ を }N\text{ と }\kappa\text{ で。準備 2 の読み}\bigr) \\
&= \left((M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(\mu+\nu,\,0)}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \kappa - 0 = -(\mu+\nu)\text{ なので }\kappa\equiv0 \iff \mu+\nu\equiv0 \pmod{M_{\mathrm{col}}}\text{。}\blkref{def_delta_M}\bigr) \\
&= \left((M_{\mathrm{col}})_{\mathbb C}\,\delta_{\nu,\,\bar\mu}\right)\left(2_{\mathbb C}I\right)
   &&\bigl(\because \blkref{def_hat_index_set}\text{ の対の判定}\ (\mu,\nu \in \hat{\mathcal{M}})\bigr) \\
&= \left(\left((M_{\mathrm{col}})_{\mathbb C}\,\delta_{\nu,\,\bar\mu}\right)2_{\mathbb C}\right)I
   &&\bigl(\because \blkref{scalar_multiple_is_associative}\bigr) \\
&= \left(\left(2_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}\right)\delta_{\nu,\,\bar\mu}\right)I
   &&\bigl(\because \mathbb C\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となり、最後の行は主張の右辺 ",
        math(String.raw`2M_{\mathrm{col}}\,\delta_{\nu,\,\bar\mu}\,I`),
        " である。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " ノートの「Ẑ と Ŷ の反交換関係」（もとのラベル anticommutator_of_hat_Z_and_hat_Y）を、(+) の側の anticommutator_of_check_Z_Y と同じ項目・同じ並び・同じ証明の筋で書いた。" +
          "ノートは添字を 𝓜 = {−M,…,−1,1,…,M} で動かし Ẑ^{(±)} の二つの記号と δ^M_{μ+ν,0} で述べていたが、いまの本文は Ẑ_μ が一つで添字が 𝓜̂ = {1,…,M} なので、" +
          "δ^{(M)}_{(μ+ν,0)} を def_hat_index_set の対の判定で δ_{ν,μ̄} にした。準備 2 の κ は (+) の側の −(μ+ν−1) が −(μ+ν) になる。ノートの Ẑ^{(±)} と Ẑ^{(∓)} の反交換関係は、記号が一つになったので要らない。",
      ],
    },
  },
  {
    id: "minus_sector_claim_recover_Z_Y_from_hat_Z_Y",
    kind: "claim",
    title: { tex: String.raw`\hat{Z}, \hat{Y} \text{ から } Z_j, Y_j \text{ を復元する}` },
    labels: ["recover_Z_Y_from_hat_Z_Y"],
    lean: ["Ising2D.Z_eq_inverse_dft_integer", "Ising2D.Y_eq_inverse_dft_integer", "Ising2D.recover_integerHatZ", "Ising2D.recover_integerHatY"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}}\in\mathbb Z_{\geq2}`),
        " とし、",
        ref("def_theta_tilde"),
        " の ",
        math(String.raw`N := (M_{\mathrm{col}})_{\mathbb N}\in\mathbb N_{\geq2}`),
        "、像の記号 ",
        math(String.raw`n_{\mathbb Z}, n_{\mathbb R}, a_{\mathbb R}, a_{\mathbb C}`),
        "、",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu\in\mathbb R`),
        "、",
        ref("def_integer_momentum_hatZ"),
        " の ",
        math(String.raw`\hat Z_\mu`),
        "、",
        ref("def_integer_momentum_hatY"),
        " の ",
        math(String.raw`\hat Y_\mu`),
        " を用いる。",
        ref("def_theta_tilde"),
        " より ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}\neq0_{\mathbb R}`),
        " なので ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb C}=((M_{\mathrm{col}})_{\mathbb R},0_{\mathbb R})\neq(0_{\mathbb R},0_{\mathbb R})=0_{\mathbb C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）であり、その逆元 ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb C}^{-1}\in\mathbb C`),
        " がある（",
        ref("complex_numbers_form_a_field"),
        "）。",
        math(String.raw`j \in \{1,\dots,N\}`),
        " について",
      ]),
      displayMath(
        String.raw`(M_{\mathrm{col}})_{\mathbb C}^{-1}\sum_{\mu=1}^{N} \exp\!\left(i\,(j_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\hat{Z}_{\mu_{\mathbb Z}} = Z_{j_{\mathbb Z}},
\qquad
(M_{\mathrm{col}})_{\mathbb C}^{-1}\sum_{\mu=1}^{N} \exp\!\left(i\,(j_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\hat{Y}_{\mu_{\mathbb Z}} = Y_{j_{\mathbb Z}}`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の ",
        math(String.raw`K=\mathbb C`),
        " のもの、",
        math(String.raw`i\,(x)_{\mathbb C}`),
        " は ",
        math(String.raw`\mathbb C`),
        " の積、スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "、行列の有限和は ",
        ref("def_finite_sum_of_matrices"),
        " のものであり、両辺は ",
        math(String.raw`\mathrm{Mat}(2^{N},\mathbb{C})`),
        " の元である。和の添字 ",
        math(String.raw`\mu_{\mathbb Z}`),
        " は ",
        ref("def_hat_index_set"),
        " の ",
        math(String.raw`\hat{\mathcal M}=\{1,\dots,M_{\mathrm{col}}\}`),
        " を一度ずつ走る。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`j, k, \mu \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`f_{j,\mu} := \exp(i\,(j_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}) \in \mathbb C`),
        "、",
        math(String.raw`e_{k,\mu} := \exp(-i(k_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}) \in \mathbb C`),
        "（",
        ref("def_scalar_exp"),
        "）と置き、",
        math(String.raw`c := (M_{\mathrm{col}})_{\mathbb C}^{-1} \in \mathbb C`),
        " と置く。",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）であり、",
        math(String.raw`-i(x)_{\mathbb C}`),
        " は積 ",
        math(String.raw`(-i)(x)_{\mathbb C}`),
        " を表す。",
        ref("def_integer_momentum_hatZ"),
        "・",
        ref("def_integer_momentum_hatY"),
        " を ",
        math(String.raw`\mu_{\mathbb Z}\in\mathbb Z`),
        " で読むと、",
        math(String.raw`\hat{Z}_{\mu_{\mathbb Z}} = \sum_{k=1}^{N} e_{k,\mu}Z_{k_{\mathbb Z}}`),
        "、",
        math(String.raw`\hat{Y}_{\mu_{\mathbb Z}} = \sum_{k=1}^{N} e_{k,\mu}Y_{k_{\mathbb Z}}`),
        " である。周期デルタ ",
        math(String.raw`\delta^{(M_{\mathrm{col}})}`),
        "（",
        ref("def_delta_M"),
        "）の法は ",
        math(String.raw`N`),
        " である（",
        ref("def_theta_tilde"),
        "）。",
      ]),
      paragraph([
        "準備 1（指数和）。",
        math(String.raw`l \in \mathbb Z`),
        "、",
        math(String.raw`\mu \in \{1,\dots,N\}`),
        " について、実数の側で",
      ]),
      displayMath(
        String.raw`\begin{aligned}
l_{\mathbb R}\,\theta_{\mu_{\mathbb Z}}
&= l_{\mathbb R}\cdot\frac{2\pi\,\mu_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&\bigl(\because\ \blkref{def_theta_integer_momentum}\text{ を }\mu_{\mathbb Z}\text{ で。}(\mu_{\mathbb Z})_{\mathbb R}=\mu_{\mathbb R}\ (\blkref{def_theta_tilde})\bigr) \\
&= \frac{l_{\mathbb R}\left(2\pi\,\mu_{\mathbb R}\right)}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \mathbb R\text{ で }a\cdot\tfrac{b}{c}=\tfrac{ab}{c}) \\
&= \frac{\left(2\pi\,\mu_{\mathbb R}\right)l_{\mathbb R}}{(M_{\mathrm{col}})_{\mathbb R}}
&&(\because\ \mathbb R\text{ の積の交換律。}2\pi\mu_{\mathbb R}l_{\mathbb R}:=\left(2\pi\mu_{\mathbb R}\right)l_{\mathbb R})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        ref("exp_sum"),
        " は包含の像を書いていないが、その ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb N_{\geq1}`),
        " を ",
        math(String.raw`N`),
        "、和の変数 ",
        math(String.raw`j`),
        " を ",
        math(String.raw`\mu`),
        "、",
        math(String.raw`k\in\mathbb Z`),
        " を ",
        math(String.raw`l`),
        " に取ったとき、左辺の指数 ",
        math(String.raw`\frac{2\pi i \mu l}{N}`),
        " は ",
        math(String.raw`i\,(l_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}`),
        "（直前の鎖）、右辺の係数 ",
        math(String.raw`N`),
        " は ",
        math(String.raw`N_{\mathbb C} = (M_{\mathrm{col}})_{\mathbb C}`),
        "（",
        math(String.raw`(N)_{\mathbb Z} = M_{\mathrm{col}}`),
        "。",
        ref("def_theta_tilde"),
        "）であり、右辺の積は ",
        math(String.raw`\mathbb C`),
        " の積である。これを「準備 1 の読み」と呼ぶ。",
      ]),
      paragraph([
        "準備 2（",
        math(String.raw`k \neq j`),
        " の項）。",
        math(String.raw`j, k \in \{1,\dots,N\}`),
        " なら ",
        math(String.raw`j_{\mathbb Z}, k_{\mathbb Z} \in \{1,\dots,M_{\mathrm{col}}\}`),
        " である。",
        math(String.raw`k \neq j`),
        " なら、標準包含 ",
        math(String.raw`\iota_{\mathbb N\to\mathbb Z}`),
        " は単射なので ",
        math(String.raw`j_{\mathbb Z} - k_{\mathbb Z} \neq 0`),
        "、さらに ",
        math(String.raw`|j_{\mathbb Z} - k_{\mathbb Z}| \leq M_{\mathrm{col}} - 1 < M_{\mathrm{col}}`),
        " なので ",
        math(String.raw`M_{\mathrm{col}}`),
        " は ",
        math(String.raw`j_{\mathbb Z} - k_{\mathbb Z}`),
        " を割り切らない。したがって ",
        math(String.raw`A \in \mathrm{Mat}(2^{N},\mathbb{C})`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sum_{\mu=1}^{N}\exp\!\left(i\,((j_{\mathbb Z}-k_{\mathbb Z})_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\right)A
&= \left((M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(j_{\mathbb Z}-k_{\mathbb Z},\,0)}\right)A
&&\bigl(\because\ \blkref{exp_sum}\text{ を }N\text{ と }l = j_{\mathbb Z}-k_{\mathbb Z}\text{ で。準備 1 の読み}\bigr) \\
&= \left((M_{\mathrm{col}})_{\mathbb C}\,0_{\mathbb C}\right)A
&&\bigl(\because\ M_{\mathrm{col}}\text{ は }j_{\mathbb Z}-k_{\mathbb Z}\text{ を割り切らない。}\blkref{def_delta_M}\bigr) \\
&= 0_{\mathbb C}\,A
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\bigr) \\
&= O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である（",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列）。",
      ]),
      paragraph([
        "準備 3（指数）。",
        math(String.raw`j, k, \mu \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`x := \theta_{\mu_{\mathbb Z}} \in \mathbb R`),
        " と置く。実数の側で",
      ]),
      displayMath(
        String.raw`\begin{aligned}
j_{\mathbb R}x + \left(-(k_{\mathbb R}x)\right)
&= j_{\mathbb R}x + \left(-k_{\mathbb R}\right)x
&&(\because\ \blkref{real_negation_times_is_negation_of_product}\ \text{の}\ (-x)t = -(xt)\ \text{を文字を}\ p, q\ \text{に替えた}\ (-p)q = -(pq)\ (p \to k_{\mathbb R},\ q \to x)\ \text{を右辺から左辺へ}) \\
&= \left(j_{\mathbb R} + \left(-k_{\mathbb R}\right)\right)x
&&(\because\ \mathbb R\text{ の分配法則}) \\
&= \left(j_{\mathbb R} - k_{\mathbb R}\right)x
&&(\because\ \mathbb R\text{ の差は加法の逆元の和}) \\
&= (j_{\mathbb Z} - k_{\mathbb Z})_{\mathbb R}\,x
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_preserves_difference}\ (a \to j_{\mathbb Z},\ b \to k_{\mathbb Z})\ \text{を右辺から左辺へ。}j_{\mathbb R}=(j_{\mathbb Z})_{\mathbb R},\ k_{\mathbb R}=(k_{\mathbb Z})_{\mathbb R}\ (\blkref{def_theta_tilde})\bigr)
\end{aligned}`,
      ),
      paragraph(["であり、複素数の側で"]),
      displayMath(
        String.raw`\begin{aligned}
i\,(j_{\mathbb R}x)_{\mathbb C} + (-i)(k_{\mathbb R}x)_{\mathbb C}
&= i\,(j_{\mathbb R}x)_{\mathbb C} + \left(-\left(i\,(k_{\mathbb R}x)_{\mathbb C}\right)\right)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to (k_{\mathbb R}x)_{\mathbb C})\bigr) \\
&= i\,(j_{\mathbb R}x)_{\mathbb C} + i\left(-(k_{\mathbb R}x)\right)_{\mathbb C}
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ (\theta \to k_{\mathbb R}x)\text{ を右辺から左辺へ}\bigr) \\
&= i\left((j_{\mathbb R}x)_{\mathbb C} + \left(-(k_{\mathbb R}x)\right)_{\mathbb C}\right)
&&(\because\ \mathbb C\text{ の分配法則。}\blkref{complex_numbers_form_a_field}) \\
&= i\left(j_{\mathbb R}x + \left(-(k_{\mathbb R}x)\right)\right)_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\ (a \to j_{\mathbb R}x,\ b \to -(k_{\mathbb R}x))\bigr) \\
&= i\left((j_{\mathbb Z} - k_{\mathbb Z})_{\mathbb R}\,x\right)_{\mathbb C}
&&(\because\ \text{直前の実数の鎖})
\end{aligned}`,
      ),
      paragraph(["である。"]),
      paragraph(["第 1 式。主張の左辺から"]),
      displayMath(
        String.raw`\begin{aligned}
c\sum_{\mu=1}^{N} f_{j,\mu}\hat{Z}_{\mu_{\mathbb Z}}
&= c\sum_{\mu=1}^{N} f_{j,\mu}\left(\sum_{k=1}^{N} e_{k,\mu}Z_{k_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{def_integer_momentum_hatZ}\text{ を }N\text{ 個の項へ同時適用}\bigr) \\
&= c\sum_{\mu=1}^{N}\sum_{k=1}^{N} f_{j,\mu}\left(e_{k,\mu}Z_{k_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples}\text{ を右辺から左辺へ、各 }\mu\text{ へ同時適用}\bigr) \\
&= c\sum_{\mu=1}^{N}\sum_{k=1}^{N} \left(f_{j,\mu}e_{k,\mu}\right)Z_{k_{\mathbb Z}}
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\text{ を }N^2\text{ 個の項へ同時適用}\bigr) \\
&= c\sum_{k=1}^{N}\sum_{\mu=1}^{N} \left(f_{j,\mu}e_{k,\mu}\right)Z_{k_{\mathbb Z}}
&&\bigl(\because\ \blkref{finite_double_sum_of_matrices_interchange}\ (r=s=N)\bigr) \\
&= c\sum_{k=1}^{N}\left(\sum_{\mu=1}^{N} f_{j,\mu}e_{k,\mu}\right)Z_{k_{\mathbb Z}}
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\text{ を各 }k\text{ へ同時適用}\bigr) \\
&= c\sum_{k=1}^{N}\left(\sum_{\mu=1}^{N} \exp\!\left(i\,(j_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C} + (-i)(k_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\right)Z_{k_{\mathbb Z}}
&&\bigl(\because\ \blkref{scalar_exp_product}\text{ を }K=\mathbb C\text{ で }N^2\text{ 個の項へ同時適用}\bigr) \\
&= c\sum_{k=1}^{N}\left(\sum_{\mu=1}^{N} \exp\!\left(i\,((j_{\mathbb Z}-k_{\mathbb Z})_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\right)Z_{k_{\mathbb Z}}
&&(\because\ \text{準備 3 の複素数の鎖を全ての }(k,\mu)\text{ へ同時適用}) \\
&= c\left(\left(\sum_{\mu=1}^{N} \exp\!\left(i\,((j_{\mathbb Z}-j_{\mathbb Z})_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\right)Z_{j_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\ (q=j)\text{。}k\neq j\text{ の項は準備 2 の鎖（}A=Z_{k_{\mathbb Z}}\text{）で }O\bigr) \\
&= c\left(\left(\sum_{\mu=1}^{N} \exp\!\left(i\,((0)_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\right)Z_{j_{\mathbb Z}}\right)
&&(\because\ \mathbb Z\text{ で }j_{\mathbb Z}-j_{\mathbb Z}=0) \\
&= c\left(\left((M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(0,\,0)}\right)Z_{j_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{exp_sum}\text{ を }N\text{ と }l = 0\text{ で。準備 1 の読み}\bigr) \\
&= c\left(\left((M_{\mathrm{col}})_{\mathbb C}\,1_{\mathbb C}\right)Z_{j_{\mathbb Z}}\right)
&&\bigl(\because\ 0 - 0 = 0\cdot M_{\mathrm{col}}\text{ なので }0\equiv0 \pmod{M_{\mathrm{col}}}\text{。}\blkref{def_delta_M}\bigr) \\
&= c\left((M_{\mathrm{col}})_{\mathbb C}\,Z_{j_{\mathbb Z}}\right)
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元}\ (\blkref{complex_numbers_form_a_field})\bigr) \\
&= \left(c\,(M_{\mathrm{col}})_{\mathbb C}\right)Z_{j_{\mathbb Z}}
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr) \\
&= 1_{\mathbb C}\,Z_{j_{\mathbb Z}}
&&\bigl(\because\ c\text{ は }(M_{\mathrm{col}})_{\mathbb C}\text{ の逆元。}\blkref{complex_numbers_form_a_field}\bigr) \\
&= Z_{j_{\mathbb Z}}
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)
\end{aligned}`,
      ),
      paragraph(["第 2 式。主張の左辺から"]),
      displayMath(
        String.raw`\begin{aligned}
c\sum_{\mu=1}^{N} f_{j,\mu}\hat{Y}_{\mu_{\mathbb Z}}
&= c\sum_{\mu=1}^{N} f_{j,\mu}\left(\sum_{k=1}^{N} e_{k,\mu}Y_{k_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{def_integer_momentum_hatY}\text{ を }N\text{ 個の項へ同時適用}\bigr) \\
&= c\sum_{\mu=1}^{N}\sum_{k=1}^{N} f_{j,\mu}\left(e_{k,\mu}Y_{k_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples}\text{ を右辺から左辺へ、各 }\mu\text{ へ同時適用}\bigr) \\
&= c\sum_{\mu=1}^{N}\sum_{k=1}^{N} \left(f_{j,\mu}e_{k,\mu}\right)Y_{k_{\mathbb Z}}
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\text{ を }N^2\text{ 個の項へ同時適用}\bigr) \\
&= c\sum_{k=1}^{N}\sum_{\mu=1}^{N} \left(f_{j,\mu}e_{k,\mu}\right)Y_{k_{\mathbb Z}}
&&\bigl(\because\ \blkref{finite_double_sum_of_matrices_interchange}\ (r=s=N)\bigr) \\
&= c\sum_{k=1}^{N}\left(\sum_{\mu=1}^{N} f_{j,\mu}e_{k,\mu}\right)Y_{k_{\mathbb Z}}
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\text{ を各 }k\text{ へ同時適用}\bigr) \\
&= c\sum_{k=1}^{N}\left(\sum_{\mu=1}^{N} \exp\!\left(i\,(j_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C} + (-i)(k_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\right)Y_{k_{\mathbb Z}}
&&\bigl(\because\ \blkref{scalar_exp_product}\text{ を }K=\mathbb C\text{ で }N^2\text{ 個の項へ同時適用}\bigr) \\
&= c\sum_{k=1}^{N}\left(\sum_{\mu=1}^{N} \exp\!\left(i\,((j_{\mathbb Z}-k_{\mathbb Z})_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\right)Y_{k_{\mathbb Z}}
&&(\because\ \text{準備 3 の複素数の鎖を全ての }(k,\mu)\text{ へ同時適用}) \\
&= c\left(\left(\sum_{\mu=1}^{N} \exp\!\left(i\,((j_{\mathbb Z}-j_{\mathbb Z})_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\right)Y_{j_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\ (q=j)\text{。}k\neq j\text{ の項は準備 2 の鎖（}A=Y_{k_{\mathbb Z}}\text{）で }O\bigr) \\
&= c\left(\left(\sum_{\mu=1}^{N} \exp\!\left(i\,((0)_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right)\right)Y_{j_{\mathbb Z}}\right)
&&(\because\ \mathbb Z\text{ で }j_{\mathbb Z}-j_{\mathbb Z}=0) \\
&= c\left(\left((M_{\mathrm{col}})_{\mathbb C}\,\delta^{(M_{\mathrm{col}})}_{(0,\,0)}\right)Y_{j_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{exp_sum}\text{ を }N\text{ と }l = 0\text{ で。準備 1 の読み}\bigr) \\
&= c\left(\left((M_{\mathrm{col}})_{\mathbb C}\,1_{\mathbb C}\right)Y_{j_{\mathbb Z}}\right)
&&\bigl(\because\ 0 - 0 = 0\cdot M_{\mathrm{col}}\text{ なので }0\equiv0 \pmod{M_{\mathrm{col}}}\text{。}\blkref{def_delta_M}\bigr) \\
&= c\left((M_{\mathrm{col}})_{\mathbb C}\,Y_{j_{\mathbb Z}}\right)
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元}\ (\blkref{complex_numbers_form_a_field})\bigr) \\
&= \left(c\,(M_{\mathrm{col}})_{\mathbb C}\right)Y_{j_{\mathbb Z}}
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr) \\
&= 1_{\mathbb C}\,Y_{j_{\mathbb Z}}
&&\bigl(\because\ c\text{ は }(M_{\mathrm{col}})_{\mathbb C}\text{ の逆元。}\blkref{complex_numbers_form_a_field}\bigr) \\
&= Y_{j_{\mathbb Z}}
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " ノートの「Ẑ, Ŷ から Z, Y の復元」（もとのラベル recover_Z_Y_from_hatZ_hatY）を、(+) の側の recover_Z_Y_from_check_Z_Y と同じ主張の形（(M_col)_C^{-1} を左から掛け、係数 exp(i(j_R θ_μ)_C) を左に置く形と、生成の「とくに」）と同じ証明の筋で書いた。" +
          "(+) の側が指数和に antiperiodic_exp_sum の「とくに」を引くところは、整数運動量では位相が 1 の M_col 乗根そのものなので exp_sum を引き、その読みを準備 1 に置いた。そのため j = k の項の値を出す段が 2 行増えた（δ^{(M)}_{(0,0)} = 1_C と 1_C を外す行）。",
        "2026-12-13: どのブロックも使わない生成の「とくに」の文（Ẑ・Ŷ が Mat(2^N, C) を生成すること）と、その証明の段「生成について」を、参照用ノート note_minus_sector_claim_recover_Z_Y_from_hat_Z_Y_unused_generation へ移した。T_V_minus_eq_T_hat_Vprime が使うのは復元の二式だけで、生成は Z_Y_generate_algebra から得ている。",
      ],
    },
  },
  {
    id: "minus_sector_claim_gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy",
    kind: "claim",
    title: { tex: String.raw`\gamma_2(\pm\theta_{M_{\mathrm{col}}}) = i\,(\sinh e(0))_{\mathbb{C}}` },
    labels: ["gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy"],
    lean: ["Ising2D.gamma2_integer_zero_mode_eq_I_sinh", "Ising2D.gamma2_neg_integer_zero_mode_eq_I_sinh", "Ising2D.gamma2_zero_mode_tail_eq_I_sinh_zeroModeEnergy"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。零モードの整数運動量 ",
        math(String.raw`\theta_{M_{\mathrm{col}}} \in \mathbb{R}`),
        "（",
        ref("def_theta_integer_momentum"),
        "）、",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`\gamma_2`),
        "、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0) \in \mathbb{R}`),
        " について",
      ]),
      displayMath(
        String.raw`\text{(1)}\quad \gamma_2(\theta_{M_{\mathrm{col}}}) = i\,\bigl(\sinh e(0)\bigr)_{\mathbb{C}},
\qquad
\text{(2)}\quad \gamma_2(-\theta_{M_{\mathrm{col}}}) = i\,\bigl(\sinh e(0)\bigr)_{\mathbb{C}}`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`\sinh`),
        " は ",
        ref("def_cosh_sinh"),
        " のもの、",
        math(String.raw`r_{\mathbb{C}}`),
        "（",
        math(String.raw`r \in \mathbb{R}`),
        "）は ",
        ref("inclusion_rr_to_cc"),
        " の像である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`c_1, s_1, c_2, c_2^*, s_2^* \in \mathbb{R}`),
        " は ",
        ref("def_transfer_matrix_symbols"),
        " の値で、",
        ref("def_indexed_hyperbolic_abbreviations"),
        " より ",
        math(String.raw`c_1 = \cosh 2K_1`),
        "・",
        math(String.raw`s_1 = \sinh 2K_1`),
        "・",
        math(String.raw`c_2^* = \cosh 2K_2^*`),
        "・",
        math(String.raw`s_2^* = \sinh 2K_2^*`),
        " である。",
        math(String.raw`\mathbb{C}`),
        " の式の中の実数は、",
        ref("def_gamma1_gamma2_of_theta"),
        " の読みのとおり ",
        ref("inclusion_rr_to_cc"),
        " の像として読み、像の記号を省く。",
        ref("integer_momentum_special_values"),
        " (1) より ",
        math(String.raw`\theta_{M_{\mathrm{col}}} = 2\pi`),
        " である。余弦と正弦の値は、",
        ref("real_cos_sin_and_pi_used_without_proof"),
        " の性質から",
      ]),
      displayMath(String.raw`\begin{aligned}
\cos\theta_{M_{\mathrm{col}}}
&= \cos\bigl(0 + 2\pi\,\iota_{\mathbb{Z}\to\mathbb{R}}(1)\bigr)
&&(\because\ \text{上の}\ \theta_{M_{\mathrm{col}}} = 2\pi\ \text{と}\ \blkref{inclusion_zz_to_rr_of_one}\ \text{と}\ \mathbb{R}\ \text{の加法・乗法の単位元。}\blkref{set_and_algebra_notation})\\
&= \cos 0
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の}\ 2\pi\ \text{周期性}\ (\theta \to 0,\ k \to 1))\\
&= 1
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の 0 と}\ \pi\ \text{での値}),\\[4pt]
\sin\theta_{M_{\mathrm{col}}}
&= \sin\bigl(0 + 2\pi\,\iota_{\mathbb{Z}\to\mathbb{R}}(1)\bigr)
&&(\because\ \text{上の}\ \theta_{M_{\mathrm{col}}} = 2\pi\ \text{と}\ \blkref{inclusion_zz_to_rr_of_one}\ \text{と}\ \mathbb{R}\ \text{の加法・乗法の単位元。}\blkref{set_and_algebra_notation})\\
&= \sin 0
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の}\ 2\pi\ \text{周期性}\ (\theta \to 0,\ k \to 1))\\
&= 0
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の 0 と}\ \pi\ \text{での値}),\\[4pt]
\cos(-\theta_{M_{\mathrm{col}}})
&= \cos\theta_{M_{\mathrm{col}}}
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の偶奇性}\ (\theta \to \theta_{M_{\mathrm{col}}}))\\
&= 1
&&(\because\ \text{第一の鎖}),\\[4pt]
\sin(-\theta_{M_{\mathrm{col}}})
&= -\sin\theta_{M_{\mathrm{col}}}
&&(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の偶奇性}\ (\theta \to \theta_{M_{\mathrm{col}}}))\\
&= -0
&&(\because\ \text{第二の鎖})\\
&= 0
&&(\because\ \blkref{real_negation_of_zero_is_zero})
\end{aligned}`),
      paragraph([
        "である。位相は",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp\bigl(i(\theta_{M_{\mathrm{col}}})_{\mathbb C}\bigr)
&= \exp\bigl(i(1_{\mathbb R}\,\theta_{M_{\mathrm{col}}})_{\mathbb C}\bigr)
&&(\because\ \mathbb{R}\ \text{の乗法の単位元を右辺から左辺へ。}\blkref{set_and_algebra_notation})\\
&= 1_{\mathbb C}
&&\bigl(\because\ \blkref{integer_momentum_special_values}\ (3)\ \text{の第二の式を}\ j = 1\ \text{で}\bigr),\\[4pt]
\exp\bigl(-i(\theta_{M_{\mathrm{col}}})_{\mathbb C}\bigr)
&= \exp\bigl(-i(1_{\mathbb R}\,\theta_{M_{\mathrm{col}}})_{\mathbb C}\bigr)
&&(\because\ \mathbb{R}\ \text{の乗法の単位元を右辺から左辺へ。}\blkref{set_and_algebra_notation})\\
&= 1_{\mathbb C}
&&\bigl(\because\ \blkref{integer_momentum_special_values}\ (3)\ \text{の第一の式を}\ j = 1\ \text{で}\bigr)
\end{aligned}`),
      paragraph([
        "である。実数の等式を先に作る。",
      ]),
      displayMath(String.raw`\begin{aligned}
s_2^*\left(c_1 - s_1c_2\right)
&= s_2^*c_1 - s_2^*\left(s_1c_2\right)
&&(\because\ \mathbb{R}\ \text{の分配法則。}\blkref{set_and_algebra_notation})\\
&= s_2^*c_1 - s_1\left(s_2^*c_2\right)
&&(\because\ \mathbb{R}\ \text{の積の結合律と交換律。}\blkref{set_and_algebra_notation})\\
&= s_2^*c_1 - s_1c_2^*
&&\bigl(\because\ \blkref{duality_c2_star_eq_s2_star_c2}\ \text{の}\ c_2^* = s_2^*c_2\ \text{を右辺から左辺へ}\bigr)\\
&= s_2^*c_1 - c_2^*s_1
&&(\because\ \mathbb{R}\ \text{の積の交換律。}\blkref{set_and_algebra_notation})\\
&= \sinh 2K_2^*\cosh 2K_1 - \cosh 2K_2^*\sinh 2K_1
&&(\because\ \blkref{def_indexed_hyperbolic_abbreviations})\\
&= \sinh\left(2K_2^* - 2K_1\right)
&&\bigl(\because\ \blkref{sinh_addition_formula}\ \text{の複号}\ -\ \text{を}\ x = 2K_2^*,\ y = 2K_1\ \text{で右辺から左辺へ}\bigr)\\
&= \sinh\left(2\left(K_2^* - K_1\right)\right)
&&(\because\ \mathbb{R}\ \text{の分配法則。}\blkref{set_and_algebra_notation})\\
&= \sinh e(0)
&&(\because\ \blkref{def_zero_mode_energy})
\end{aligned}`),
      paragraph(["(1) 主張の左辺から"]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta_{M_{\mathrm{col}}})
&= i\,\exp(i\theta_{M_{\mathrm{col}}})\,s_2^*\bigl(c_1\cos\theta_{M_{\mathrm{col}}} - i\sin\theta_{M_{\mathrm{col}}} - s_1c_2\bigr)
&&\bigl(\because\ \blkref{def_gamma1_gamma2_of_theta}\ (\theta \to \theta_{M_{\mathrm{col}}})\bigr)\\
&= i\,1_{\mathbb C}\,s_2^*\bigl(c_1\cos\theta_{M_{\mathrm{col}}} - i\sin\theta_{M_{\mathrm{col}}} - s_1c_2\bigr)
&&(\because\ \text{準備の}\ \exp(i(\theta_{M_{\mathrm{col}}})_{\mathbb C}) = 1_{\mathbb C})\\
&= i\,1_{\mathbb C}\,s_2^*\bigl(c_1\cdot 1_{\mathbb C} - i\sin\theta_{M_{\mathrm{col}}} - s_1c_2\bigr)
&&\bigl(\because\ \text{準備の}\ \cos\theta_{M_{\mathrm{col}}} = 1\ \text{と}\ 1_{\mathbb C} = (1)_{\mathbb C}\ (\blkref{inclusion_rr_to_cc})\bigr)\\
&= i\,1_{\mathbb C}\,s_2^*\bigl(c_1\cdot 1_{\mathbb C} - i\,0_{\mathbb C} - s_1c_2\bigr)
&&\bigl(\because\ \text{準備の}\ \sin\theta_{M_{\mathrm{col}}} = 0\ \text{と}\ 0_{\mathbb C} = (0)_{\mathbb C}\ (\blkref{inclusion_rr_to_cc})\bigr)\\
&= i\,s_2^*\bigl(c_1 - i\,0_{\mathbb C} - s_1c_2\bigr)
&&(\because\ 1_{\mathbb C}\ \text{は積の単位元を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field})\\
&= i\,s_2^*\bigl(c_1 - 0_{\mathbb C} - s_1c_2\bigr)
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to i)\bigr)\\
&= i\,s_2^*\bigl(c_1 - s_1c_2\bigr)
&&\bigl(\because\ \blkref{complex_minus_zero_is_self}\ (z \to c_1)\bigr)\\
&= i\,(s_2^*)_{\mathbb C}\bigl((c_1)_{\mathbb C} - (s_1)_{\mathbb C}(c_2)_{\mathbb C}\bigr)
&&(\because\ \text{省いた像の記号を書き出す})\\
&= i\,(s_2^*)_{\mathbb C}\bigl((c_1)_{\mathbb C} - (s_1c_2)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (s_1, c_2)\bigr)\\
&= i\,(s_2^*)_{\mathbb C}\bigl(c_1 - s_1c_2\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_difference}\ (y \to c_1,\ z \to s_1c_2)\bigr)\\
&= i\,\bigl((s_2^*)_{\mathbb C}\bigl(c_1 - s_1c_2\bigr)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{complex_multiplication_is_associative}\bigr)\\
&= i\,\bigl(s_2^*(c_1 - s_1c_2)\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (s_2^*, c_1 - s_1c_2)\bigr)\\
&= i\,\bigl(\sinh e(0)\bigr)_{\mathbb C}
&&(\because\ \text{準備の実数の鎖})
\end{aligned}`),
      paragraph([
        "(2) ",
        math(String.raw`-\theta_{M_{\mathrm{col}}} \in \mathbb{R}`),
        " なので ",
        ref("def_gamma1_gamma2_of_theta"),
        " をこの点に適用できる。主張の左辺から",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(-\theta_{M_{\mathrm{col}}})
&= i\,\exp\bigl(i(-\theta_{M_{\mathrm{col}}})\bigr)\,s_2^*\bigl(c_1\cos(-\theta_{M_{\mathrm{col}}}) - i\sin(-\theta_{M_{\mathrm{col}}}) - s_1c_2\bigr)
&&\bigl(\because\ \blkref{def_gamma1_gamma2_of_theta}\ (\theta \to -\theta_{M_{\mathrm{col}}})\bigr)\\
&= i\,\exp\bigl(-\bigl(i(\theta_{M_{\mathrm{col}}})_{\mathbb C}\bigr)\bigr)\,s_2^*\bigl(c_1\cos(-\theta_{M_{\mathrm{col}}}) - i\sin(-\theta_{M_{\mathrm{col}}}) - s_1c_2\bigr)
&&\bigl(\because\ \blkref{i_times_negated_real_is_negation_of_i_times}\ (\theta \to \theta_{M_{\mathrm{col}}})\bigr)\\
&= i\,\exp\bigl((-i)(\theta_{M_{\mathrm{col}}})_{\mathbb C}\bigr)\,s_2^*\bigl(c_1\cos(-\theta_{M_{\mathrm{col}}}) - i\sin(-\theta_{M_{\mathrm{col}}}) - s_1c_2\bigr)
&&\bigl(\because\ \blkref{negative_i_times_complex_is_negation_of_i_times}\ (z \to (\theta_{M_{\mathrm{col}}})_{\mathbb C})\ \text{を右辺から左辺へ}\bigr)\\
&= i\,1_{\mathbb C}\,s_2^*\bigl(c_1\cos(-\theta_{M_{\mathrm{col}}}) - i\sin(-\theta_{M_{\mathrm{col}}}) - s_1c_2\bigr)
&&(\because\ \text{準備の}\ \exp(-i(\theta_{M_{\mathrm{col}}})_{\mathbb C}) = 1_{\mathbb C})\\
&= i\,1_{\mathbb C}\,s_2^*\bigl(c_1\cdot 1_{\mathbb C} - i\,0_{\mathbb C} - s_1c_2\bigr)
&&\bigl(\because\ \text{準備の}\ \cos(-\theta_{M_{\mathrm{col}}}) = 1,\ \sin(-\theta_{M_{\mathrm{col}}}) = 0\ \text{と}\ 1_{\mathbb C} = (1)_{\mathbb C},\ 0_{\mathbb C} = (0)_{\mathbb C}\ (\blkref{inclusion_rr_to_cc})\bigr)\\
&= i\,\bigl(\sinh e(0)\bigr)_{\mathbb C}
&&(\because\ \text{(1) の鎖の第 4 式から最後の式までの等号})
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " 零モードのフェルミオンを e(0) の符号に依らない Ẑ_M, Ŷ_M の一次結合で定めるために、A(θ_M) の非対角成分を符号つきの e(0) で書いた。gamma_2_at_zero_mode_nonzero_iff は γ_2(θ_M) が 0 かどうかだけを述べる。", "2026-12-08（本文3a・本文3b のレビューの直し）: (2) の鎖の 2 行目が exp(i(−θ_M)) を exp(−iθ_M) に一行で書き換え、i(−θ)_ℂ = −(iθ_ℂ) と (−i)z = −(iz) の二つを使っていたので、i_times_negated_real_is_negation_of_i_times の行と negative_i_times_complex_is_negation_of_i_times を右辺から左辺へ使う行の 2 行に割った。", "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: 全実数上の cos 2π = 1・sin 2π = 0 を前提とする文を除き、準備で cos θ_M = 1・sin θ_M = 0・cos(−θ_M) = 1・sin(−θ_M) = 0 を 2π 周期性・0 と π での値・偶奇性・real_negation_of_zero_is_zero から示した。(2) の鎖の cos_of_negated_real・sin_of_negated_real の段を、準備の値の代入 1 段にまとめた。"] },
  },
  {
    id: "minus_sector_definition_zero_mode_P0",
    kind: "definition",
    title: { tex: String.raw`P_0 \text{（零モードの }A(\theta_{M_{\mathrm{col}}})\text{ を対角化する行列）}` },
    labels: ["def_zero_mode_P0"],
    lean: ["Ising2D.zeroModeSignedP"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        math(String.raw`i \in \mathbb{C}`),
        " を ",
        ref("def_imaginary_unit"),
        " の虚数単位とする。",
        math(String.raw`P_0 \in \mathrm{Mat}(2,\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`P_0
:= \begin{pmatrix}
\dfrac{i}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{-i}{2\sqrt{M_{\mathrm{col}}}} \\[8pt]
\dfrac{1}{2\sqrt{M_{\mathrm{col}}}} & \dfrac{1}{2\sqrt{M_{\mathrm{col}}}}
\end{pmatrix}`,
      ),
      paragraph([
        "と定める（",
        math(String.raw`\sqrt{M_{\mathrm{col}}} \in \mathbb{R}`),
        " は実数の平方根、分数は ",
        ref("def_complex_quotient"),
        " の商、",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）、",
        math(String.raw`1`),
        " は ",
        math(String.raw`1_{\mathbb C}`),
        "）。分母の ",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}`),
        " は ",
        math(String.raw`2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}`),
        " である。",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        "（",
        math(String.raw`n \to M_{\mathrm{col}}`),
        "）と ",
        ref("sqrt_of_positive_real_is_positive"),
        " より ",
        math(String.raw`\sqrt{M_{\mathrm{col}}} > 0`),
        " であり、",
        ref("inclusion_rr_to_cc"),
        " の像として ",
        math(String.raw`(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}} = (\sqrt{M_{\mathrm{col}}},\,0) \neq 0_{\mathbb{C}}`),
        "、",
        math(String.raw`2_{\mathbb{C}} = (2,0) \neq 0_{\mathbb{C}}`),
        " なので、",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}} \in \mathbb{C}^{\times}`),
        " である。",
        math(String.raw`P_0`),
        " の成分の分数はこれにより定まる。",
      ]),
    ],
    proof: [],
    conversion: { status: "added", notes: ["2026-12-13: 主張 diagonalization_of_A_theta_zero_mode_signed の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_definition_zero_mode_R0",
    kind: "definition",
    title: { tex: String.raw`R_0 \text{（}P_0\text{ の逆元になる行列）}` },
    labels: ["def_zero_mode_R0"],
    lean: ["Ising2D.zeroModeSignedR"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        math(String.raw`i \in \mathbb{C}`),
        " を ",
        ref("def_imaginary_unit"),
        " の虚数単位とする。",
        math(String.raw`R_0 \in \mathrm{Mat}(2,\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`R_0
:= \begin{pmatrix}
-i\sqrt{M_{\mathrm{col}}} & \sqrt{M_{\mathrm{col}}} \\
i\sqrt{M_{\mathrm{col}}} & \sqrt{M_{\mathrm{col}}}
\end{pmatrix}`,
      ),
      paragraph([
        "と定める（",
        math(String.raw`\sqrt{M_{\mathrm{col}}} \in \mathbb{R}`),
        " は実数の平方根で、成分では ",
        ref("inclusion_rr_to_cc"),
        " の像 ",
        math(String.raw`(\sqrt{M_{\mathrm{col}}})_{\mathbb C}`),
        " として使う。",
        math(String.raw`-i := (-1_{\mathbb C})\,i`),
        "（",
        ref("multiply_by_minus_one"),
        "）、成分の積は ",
        math(String.raw`(-i)(\sqrt{M_{\mathrm{col}}})_{\mathbb C}`),
        " などの ",
        math(String.raw`\mathbb C`),
        " の積である）。",
      ]),
    ],
    proof: [],
    conversion: { status: "added", notes: ["2026-12-13: 主張 diagonalization_of_A_theta_zero_mode_signed の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_definition_zero_mode_D0",
    kind: "definition",
    title: { tex: String.raw`D_0 \text{（零モードの }A(\theta_{M_{\mathrm{col}}})\text{ の固有値を並べた対角行列）}` },
    labels: ["def_zero_mode_D0"],
    lean: ["Ising2D.zeroModeSignedD"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0) \in \mathbb{R}`),
        " を用いて ",
        math(String.raw`D_0 \in \mathrm{Mat}(2,\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`D_0 := \begin{pmatrix} \bigl(\exp e(0)\bigr)_{\mathbb{C}} & 0 \\ 0 & \bigl(\exp(-e(0))\bigr)_{\mathbb{C}}\end{pmatrix}`,
      ),
      paragraph([
        "と定める（",
        math(String.raw`\exp`),
        " は実数の exp で ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像、非対角の ",
        math(String.raw`0`),
        " は ",
        math(String.raw`0_{\mathbb C}`),
        "）。",
      ]),
    ],
    proof: [],
    conversion: { status: "added", notes: ["2026-12-13: 主張 diagonalization_of_A_theta_zero_mode_signed の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_claim_diagonalization_of_A_theta_zero_mode_signed",
    kind: "claim",
    title: { tex: String.raw`\text{零モードの }A(\theta_{M_{\mathrm{col}}})\text{ の符号つきの対角化 } (P_0,\, D_0)` },
    labels: ["diagonalization_of_A_theta_zero_mode_signed"],
    lean: ["Ising2D.diagonalization_A_zero_mode_signed", "Ising2D.zeroModeSignedP_inv"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_A_theta"),
        " の ",
        math(String.raw`A(\theta)`),
        " を零モードの整数運動量 ",
        math(String.raw`\theta_{M_{\mathrm{col}}}`),
        "（",
        ref("def_theta_integer_momentum"),
        "）で考える。",
        ref("def_zero_mode_P0"),
        " の ",
        math(String.raw`P_0`),
        "、",
        ref("def_zero_mode_R0"),
        " の ",
        math(String.raw`R_0`),
        "、",
        ref("def_zero_mode_D0"),
        " の ",
        math(String.raw`D_0`),
        " について、",
        ref("def_zero_mode_energy"),
        " の ",
        math(String.raw`e(0) \in \mathbb{R}`),
        " の符号にも ",
        math(String.raw`e(0) = 0`),
        " かどうかにも依らず",
      ]),
      displayMath(String.raw`P_0R_0 = R_0P_0 = I_2,
\qquad
A(\theta_{M_{\mathrm{col}}}) = P_0\,D_0\,P_0^{-1}`),
      paragraph([
        "が成り立つ。すなわち ",
        math(String.raw`P_0`),
        " は ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C}) = \mathrm{Mat}(2^{1},\mathbb{C})`),
        " を ",
        ref("def_invertible_elements_of_R"),
        "（",
        math(String.raw`M \to 1`),
        "）の ",
        math(String.raw`R`),
        " と読んだときの ",
        math(String.raw`R^{\times}`),
        " の元で、その逆元は ",
        math(String.raw`P_0^{-1} = R_0`),
        " である。",
        math(String.raw`I_2`),
        " は ",
        math(String.raw`2`),
        " 行 ",
        math(String.raw`2`),
        " 列の単位行列である。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        ref("inclusion_zz_to_rr_of_positive_is_at_least_one"),
        "（",
        math(String.raw`n \to M_{\mathrm{col}}`),
        "）と ",
        ref("real_zero_less_than_one"),
        " と ",
        ref("sqrt_of_positive_real_is_positive"),
        " より ",
        math(String.raw`\sqrt{M_{\mathrm{col}}} > 0`),
        " である（",
        math(String.raw`\mathbb{R}_{\geq 0}`),
        " の平方根の存在は ",
        math(String.raw`\mathbb{R}`),
        " の完備性に頼るので、ここで ",
        math(String.raw`\mathbb{R}`),
        " へ脱出している）。",
        math(String.raw`\sigma := (\sqrt{M_{\mathrm{col}}})_{\mathbb{C}} = (\sqrt{M_{\mathrm{col}}},\,0) \neq 0_{\mathbb{C}}`),
        "、",
        math(String.raw`2_{\mathbb{C}} = (2,0) \neq 0_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）なので、",
        ref("multiplicative_group_of_cc"),
        " の群の積で ",
        math(String.raw`t := 2_{\mathbb{C}}\,\sigma \in \mathbb{C}^{\times}`),
        " である。",
        math(String.raw`h := t^{-1}`),
        "（",
        ref("multiplicative_group_of_cc"),
        " の逆元）と置く。",
        ref("def_zero_mode_P0"),
        " の ",
        math(String.raw`P_0`),
        " の成分の分母 ",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}`),
        " は ",
        math(String.raw`t`),
        " で、",
        ref("def_complex_quotient"),
        " と ",
        math(String.raw`1_{\mathbb C}`),
        " が積の単位元であること（",
        ref("complex_numbers_form_a_field"),
        "）から ",
        math(String.raw`\frac{i}{t} = i\,h`),
        "、",
        math(String.raw`\frac{-i}{t} = (-i)\,h`),
        "、",
        math(String.raw`\frac{1}{t} = 1_{\mathbb C}\,h = h`),
        " である。したがって ",
        ref("def_zero_mode_P0"),
        "・",
        ref("def_zero_mode_R0"),
        " より",
      ]),
      displayMath(String.raw`P_0 = \begin{pmatrix} i\,h & (-i)\,h \\ h & h \end{pmatrix},
\qquad
R_0 = \begin{pmatrix} (-i)\,\sigma & \sigma \\ i\,\sigma & \sigma \end{pmatrix}`),
      paragraph([
        "である。",
        math(String.raw`C := (\cosh e(0))_{\mathbb C}`),
        "、",
        math(String.raw`S := (\sinh e(0))_{\mathbb C}`),
        "、",
        math(String.raw`E_{+} := (\exp e(0))_{\mathbb C}`),
        "、",
        math(String.raw`E_{-} := (\exp(-e(0)))_{\mathbb C}`),
        " と置く。次の等式を先に並べる。",
      ]),
      displayMath(String.raw`\begin{aligned}
&\text{(f1)}\quad i(-i)
= -(i\,i)
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to i,\ w \to i)\bigr)\\
&\phantom{\text{(f1)}\quad i(-i)}
= -(-1_{\mathbb C})
&&\bigl(\because\ \blkref{i_times_i_is_minus_one_in_cc}\bigr)\\
&\phantom{\text{(f1)}\quad i(-i)}
= 1_{\mathbb C}
&&\bigl(\because\ \blkref{double_negation_in_cc}\ (z \to 1_{\mathbb C})\bigr),\\[4pt]
&\text{(f2)}\quad (-i)\,i
= -(i\,i)
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to i,\ w \to i)\bigr)\\
&\phantom{\text{(f2)}\quad (-i)\,i}
= 1_{\mathbb C}
&&(\because\ \text{(f1) の第 2 式から第 3 式までの等号}),\\[4pt]
&\text{(f3)}\quad (-i)(-i)
= -\bigl(i(-i)\bigr)
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to i,\ w \to -i)\bigr)\\
&\phantom{\text{(f3)}\quad (-i)(-i)}
= -1_{\mathbb C}
&&(\because\ \text{(f1)}),\\[4pt]
&\text{(f4)}\quad i + (-i) = 0_{\mathbb C},\quad (-i) + i = 0_{\mathbb C},\quad (-1_{\mathbb C}) + 1_{\mathbb C} = 0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の逆元と}\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to i),\ (x \to 1_{\mathbb C})\bigr),\\[4pt]
&\text{(f5)}\quad 1_{\mathbb C} + 1_{\mathbb C} = 2_{\mathbb C}
&&\bigl(\because\ \blkref{definition_of_cc}\ \text{の和：}(1_{\mathbb R} + 1_{\mathbb R}, 0_{\mathbb R}) = (2_{\mathbb R}, 0_{\mathbb R})\bigr),\\[4pt]
&\text{(f6)}\quad 2_{\mathbb C}\,(h\,\sigma)
= (2_{\mathbb C}\,\sigma)\,h
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&\phantom{\text{(f6)}\quad 2_{\mathbb C}\,(h\,\sigma)}
= t\,t^{-1}
&&(\because\ t,\ h\ \text{の定義})\\
&\phantom{\text{(f6)}\quad 2_{\mathbb C}\,(h\,\sigma)}
= 1_{\mathbb C}
&&\bigl(\because\ \blkref{multiplicative_group_of_cc}\ \text{の逆元}\bigr),\\[4pt]
&\text{(f7)}\quad C + S
= (\cosh e(0) + \sinh e(0))_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum}\bigr)\\
&\phantom{\text{(f7)}\quad C + S}
= E_{+}
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ (1)\ (x \to e(0))\bigr),\\[4pt]
&\text{(f8)}\quad C + (-S)
= C - S
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ}\bigr)\\
&\phantom{\text{(f8)}\quad C + (-S)}
= (\cosh e(0) - \sinh e(0))_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_difference}\bigr)\\
&\phantom{\text{(f8)}\quad C + (-S)}
= E_{-}
&&\bigl(\because\ \blkref{cosh_sinh_basic_properties}\ (1)\ (x \to e(0))\bigr)
\end{aligned}`),
      paragraph([
        "また ",
        ref("def_gamma1_gamma2_of_theta"),
        " の ",
        math(String.raw`A(\theta)`),
        " の表示に ",
        ref("gamma_at_zero_mode"),
        " の ",
        math(String.raw`\gamma_1(\theta_{M_{\mathrm{col}}}) = \cosh e(0)`),
        " と ",
        ref("gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy"),
        " の (1)(2) を入れて",
      ]),
      displayMath(String.raw`A(\theta_{M_{\mathrm{col}}}) = \begin{pmatrix} C & i\,S \\ -(i\,S) & C \end{pmatrix}`),
      paragraph(["である。"]),
      paragraph([
        "Step 1（",
        math(String.raw`P_0R_0 = R_0P_0 = I_2`),
        "）。",
        ref("mat_mult"),
        " の成分の式で ",
        math(String.raw`P_0R_0`),
        " の 4 成分を求める。",
      ]),
      displayMath(String.raw`\begin{aligned}
(P_0R_0)_{11}
&= (i\,h)\bigl((-i)\,\sigma\bigr) + \bigl((-i)\,h\bigr)(i\,\sigma)
&&(\because\ \blkref{mat_mult})\\
&= \bigl(i(-i)\bigr)(h\,\sigma) + \bigl((-i)\,i\bigr)(h\,\sigma)
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 1_{\mathbb C}(h\,\sigma) + 1_{\mathbb C}(h\,\sigma)
&&(\because\ \text{(f1)・(f2)})\\
&= (1_{\mathbb C} + 1_{\mathbb C})(h\,\sigma)
&&\bigl(\because\ \mathbb{C}\ \text{の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 2_{\mathbb C}(h\,\sigma)
&&(\because\ \text{(f5)})\\
&= 1_{\mathbb C}
&&(\because\ \text{(f6)}),\\[4pt]
(P_0R_0)_{12}
&= (i\,h)\,\sigma + \bigl((-i)\,h\bigr)\sigma
&&(\because\ \blkref{mat_mult})\\
&= i\,(h\,\sigma) + (-i)(h\,\sigma)
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(i + (-i)\bigr)(h\,\sigma)
&&\bigl(\because\ \mathbb{C}\ \text{の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 0_{\mathbb C}(h\,\sigma)
&&(\because\ \text{(f4)})\\
&= 0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\bigr),\\[4pt]
(P_0R_0)_{21}
&= h\bigl((-i)\,\sigma\bigr) + h\,(i\,\sigma)
&&(\because\ \blkref{mat_mult})\\
&= (-i)(h\,\sigma) + i\,(h\,\sigma)
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((-i) + i\bigr)(h\,\sigma)
&&\bigl(\because\ \mathbb{C}\ \text{の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 0_{\mathbb C}(h\,\sigma)
&&(\because\ \text{(f4)})\\
&= 0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\bigr),\\[4pt]
(P_0R_0)_{22}
&= h\,\sigma + h\,\sigma
&&(\because\ \blkref{mat_mult})\\
&= 1_{\mathbb C}(h\,\sigma) + 1_{\mathbb C}(h\,\sigma)
&&\bigl(\because\ 1_{\mathbb C}\ \text{は積の単位元を 2 か所へ右辺から左辺へ。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (1_{\mathbb C} + 1_{\mathbb C})(h\,\sigma)
&&\bigl(\because\ \mathbb{C}\ \text{の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 2_{\mathbb C}(h\,\sigma)
&&(\because\ \text{(f5)})\\
&= 1_{\mathbb C}
&&(\because\ \text{(f6)})
\end{aligned}`),
      paragraph(["同じく ", math(String.raw`R_0P_0`), " の 4 成分を求める。"]),
      displayMath(String.raw`\begin{aligned}
(R_0P_0)_{11}
&= \bigl((-i)\,\sigma\bigr)(i\,h) + \sigma\,h
&&(\because\ \blkref{mat_mult})\\
&= \bigl((-i)\,i\bigr)(h\,\sigma) + h\,\sigma
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 1_{\mathbb C}(h\,\sigma) + h\,\sigma
&&(\because\ \text{(f2)})\\
&= 1_{\mathbb C}(h\,\sigma) + 1_{\mathbb C}(h\,\sigma)
&&\bigl(\because\ 1_{\mathbb C}\ \text{は積の単位元を右辺から左辺へ。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 1_{\mathbb C}
&&(\because\ (P_0R_0)_{22}\ \text{の鎖の第 2 式から最後の式までの等号}),\\[4pt]
(R_0P_0)_{12}
&= \bigl((-i)\,\sigma\bigr)\bigl((-i)\,h\bigr) + \sigma\,h
&&(\because\ \blkref{mat_mult})\\
&= \bigl((-i)(-i)\bigr)(h\,\sigma) + h\,\sigma
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb C})(h\,\sigma) + h\,\sigma
&&(\because\ \text{(f3)})\\
&= (-1_{\mathbb C})(h\,\sigma) + 1_{\mathbb C}(h\,\sigma)
&&\bigl(\because\ 1_{\mathbb C}\ \text{は積の単位元を右辺から左辺へ。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((-1_{\mathbb C}) + 1_{\mathbb C}\bigr)(h\,\sigma)
&&\bigl(\because\ \mathbb{C}\ \text{の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 0_{\mathbb C}(h\,\sigma)
&&(\because\ \text{(f4)})\\
&= 0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\bigr),\\[4pt]
(R_0P_0)_{21}
&= (i\,\sigma)(i\,h) + \sigma\,h
&&(\because\ \blkref{mat_mult})\\
&= (i\,i)(h\,\sigma) + h\,\sigma
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb C})(h\,\sigma) + h\,\sigma
&&\bigl(\because\ \blkref{i_times_i_is_minus_one_in_cc}\bigr)\\
&= 0_{\mathbb C}
&&(\because\ (R_0P_0)_{12}\ \text{の鎖の第 3 式から最後の式までの等号}),\\[4pt]
(R_0P_0)_{22}
&= (i\,\sigma)\bigl((-i)\,h\bigr) + \sigma\,h
&&(\because\ \blkref{mat_mult})\\
&= \bigl(i(-i)\bigr)(h\,\sigma) + h\,\sigma
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= 1_{\mathbb C}(h\,\sigma) + h\,\sigma
&&(\because\ \text{(f1)})\\
&= 1_{\mathbb C}
&&(\because\ (R_0P_0)_{11}\ \text{の鎖の第 3 式から最後の式までの等号})
\end{aligned}`),
      paragraph([
        "よって ",
        math(String.raw`P_0R_0 = R_0P_0 = I_2`),
        "（4 成分ずつ単位行列の成分に一致する）であり、",
        ref("def_invertible_elements_of_R"),
        "（",
        math(String.raw`M \to 1`),
        "）により ",
        math(String.raw`P_0 \in R^{\times}`),
        "、逆元の一意性 ",
        ref("inverse_of_matrix_is_unique"),
        " により ",
        math(String.raw`P_0^{-1} = R_0`),
        " である。",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`A(\theta_{M_{\mathrm{col}}})P_0 = P_0D_0`),
        "）。",
        math(String.raw`A := A(\theta_{M_{\mathrm{col}}})`),
        " と略記する。",
        ref("mat_mult"),
        " の成分の式で両辺の 4 成分を比べる。",
      ]),
      displayMath(String.raw`\begin{aligned}
(AP_0)_{11}
&= C\,(i\,h) + (i\,S)\,h
&&(\because\ \blkref{mat_mult}\ \text{と準備の}\ A\ \text{の表示})\\
&= (i\,h)\,C + (i\,h)\,S
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (i\,h)\,(C + S)
&&\bigl(\because\ \mathbb{C}\ \text{の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (i\,h)\,E_{+}
&&(\because\ \text{(f7)})\\
&= (i\,h)\,E_{+} + 0_{\mathbb C}
&&\bigl(\because\ 0_{\mathbb C}\ \text{は和の単位元を右辺から左辺へ。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (i\,h)\,E_{+} + \bigl((-i)\,h\bigr)0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を右辺から左辺へ}\bigr)\\
&= (P_0D_0)_{11}
&&(\because\ \blkref{mat_mult}\ \text{と}\ \blkref{def_zero_mode_D0}),\\[4pt]
(AP_0)_{21}
&= \bigl(-(i\,S)\bigr)(i\,h) + C\,h
&&(\because\ \blkref{mat_mult}\ \text{と準備の}\ A\ \text{の表示})\\
&= -\bigl((i\,S)(i\,h)\bigr) + C\,h
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to i\,S,\ w \to i\,h)\bigr)\\
&= -\bigl((i\,i)(S\,h)\bigr) + C\,h
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= -\bigl((-1_{\mathbb C})(S\,h)\bigr) + C\,h
&&\bigl(\because\ \blkref{i_times_i_is_minus_one_in_cc}\bigr)\\
&= -\bigl(-(S\,h)\bigr) + C\,h
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ (z \to S\,h)\ \text{を右辺から左辺へ}\bigr)\\
&= S\,h + C\,h
&&\bigl(\because\ \blkref{double_negation_in_cc}\ (z \to S\,h)\bigr)\\
&= C\,h + S\,h
&&\bigl(\because\ \mathbb{C}\ \text{の和の交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= h\,C + h\,S
&&\bigl(\because\ \mathbb{C}\ \text{の積の交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= h\,(C + S)
&&\bigl(\because\ \mathbb{C}\ \text{の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= h\,E_{+}
&&(\because\ \text{(f7)})\\
&= h\,E_{+} + 0_{\mathbb C}
&&\bigl(\because\ 0_{\mathbb C}\ \text{は和の単位元を右辺から左辺へ。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= h\,E_{+} + h\,0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を右辺から左辺へ}\bigr)\\
&= (P_0D_0)_{21}
&&(\because\ \blkref{mat_mult}\ \text{と}\ \blkref{def_zero_mode_D0}),\\[4pt]
(AP_0)_{12}
&= C\,\bigl((-i)\,h\bigr) + (i\,S)\,h
&&(\because\ \blkref{mat_mult}\ \text{と準備の}\ A\ \text{の表示})\\
&= \bigl((-i)\,h\bigr)C + (i\,h)\,S
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((-i)\,h\bigr)C + \bigl((-(-i))\,h\bigr)S
&&\bigl(\because\ \blkref{double_negation_in_cc}\ (z \to i)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((-i)\,h\bigr)C + \bigl(-((-i)\,h)\bigr)S
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to -i,\ w \to h)\bigr)\\
&= \bigl((-i)\,h\bigr)C + \Bigl(-\bigl(((-i)\,h)\,S\bigr)\Bigr)
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to (-i)\,h,\ w \to S)\bigr)\\
&= \bigl((-i)\,h\bigr)C + \bigl((-i)\,h\bigr)(-S)
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to (-i)\,h,\ w \to S)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl((-i)\,h\bigr)\bigl(C + (-S)\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((-i)\,h\bigr)E_{-}
&&(\because\ \text{(f8)})\\
&= 0_{\mathbb C} + \bigl((-i)\,h\bigr)E_{-}
&&\bigl(\because\ 0_{\mathbb C}\ \text{は和の単位元を右辺から左辺へ。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (i\,h)\,0_{\mathbb C} + \bigl((-i)\,h\bigr)E_{-}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を右辺から左辺へ}\bigr)\\
&= (P_0D_0)_{12}
&&(\because\ \blkref{mat_mult}\ \text{と}\ \blkref{def_zero_mode_D0}),\\[4pt]
(AP_0)_{22}
&= \bigl(-(i\,S)\bigr)\bigl((-i)\,h\bigr) + C\,h
&&(\because\ \blkref{mat_mult}\ \text{と準備の}\ A\ \text{の表示})\\
&= -\bigl((i\,S)((-i)\,h)\bigr) + C\,h
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to i\,S,\ w \to (-i)\,h)\bigr)\\
&= -\bigl((i(-i))(S\,h)\bigr) + C\,h
&&\bigl(\because\ \mathbb{C}\ \text{の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= -\bigl(1_{\mathbb C}(S\,h)\bigr) + C\,h
&&(\because\ \text{(f1)})\\
&= -(S\,h) + C\,h
&&\bigl(\because\ 1_{\mathbb C}\ \text{は積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= C\,h + \bigl(-(S\,h)\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{の和の交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= h\,C + \bigl(-(h\,S)\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{の積の交換律を 2 か所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= h\,C + h\,(-S)
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to h,\ w \to S)\ \text{を右辺から左辺へ}\bigr)\\
&= h\,\bigl(C + (-S)\bigr)
&&\bigl(\because\ \mathbb{C}\ \text{の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= h\,E_{-}
&&(\because\ \text{(f8)})\\
&= 0_{\mathbb C} + h\,E_{-}
&&\bigl(\because\ 0_{\mathbb C}\ \text{は和の単位元を右辺から左辺へ。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= h\,0_{\mathbb C} + h\,E_{-}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ \text{を右辺から左辺へ}\bigr)\\
&= (P_0D_0)_{22}
&&(\because\ \blkref{mat_mult}\ \text{と}\ \blkref{def_zero_mode_D0})
\end{aligned}`),
      paragraph(["Step 3（主張の右の等式）。Step 1・Step 2 から、主張の左辺から"]),
      displayMath(String.raw`\begin{aligned}
A(\theta_{M_{\mathrm{col}}})
&= A(\theta_{M_{\mathrm{col}}})\,I_2
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2)\ \text{を右辺から左辺へ}\bigr)\\
&= A(\theta_{M_{\mathrm{col}}})\bigl(P_0R_0\bigr)
&&(\because\ \text{Step 1})\\
&= \bigl(A(\theta_{M_{\mathrm{col}}})P_0\bigr)R_0
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m, n, p, q \to 2)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(P_0D_0\bigr)R_0
&&(\because\ \text{Step 2})\\
&= \bigl(P_0D_0\bigr)P_0^{-1}
&&(\because\ \text{Step 1 の}\ P_0^{-1} = R_0)
\end{aligned}`),
      paragraph([
        math(String.raw`\mathbb{R}`),
        " を使うのは、",
        math(String.raw`\sqrt{M_{\mathrm{col}}}`),
        " と、",
        math(String.raw`\cosh e(0),\ \sinh e(0),\ \exp(\pm e(0))`),
        "（実数の exp の値）のところだけで、どれも ",
        ref("inclusion_rr_to_cc"),
        " の像として ",
        math(String.raw`\mathbb{C}`),
        " の計算に入る。",
      ]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " 零モードのフェルミオンを、e(0) の符号に依らない Ẑ_M, Ŷ_M の一次結合（列 (i, 1)/(2√M_col) と (−i, 1)/(2√M_col)）で定め、T_{(V^{(−)})} の固有値を e^{±e(0)} と符号つきで持つ（SML (3.36) の ε_0）ために置いた。diagonalization_of_A_theta_integer_momentum の零モードの Q_M = P_A(θ_M) は固有値を e^{±|e(0)|} の順に並べるので、e(0) < 0 では列が入れ替わり、e(0) = 0 では I_2 に替わる。P_0 はどの場合も同じ行列である。"] },
  },
  {
    id: "minus_sector_definition_hat_P",
    kind: "definition",
    title: { tex: String.raw`\hat{P}_\mu \text{（}A(\theta_\mu)\text{ を対角化する } 2\times 2 \text{ 行列）}` },
    labels: ["def_hat_P"],
    lean: ["Ising2D.hatPmat", "Ising2D.hatPmat_of_nonzero", "Ising2D.hatPmat_zero_mode", "Ising2D.hatPmat_zero_mode_entries", "Ising2D.hatPmat_diagonalizes_of_nonzero", "Ising2D.hatPmat_diagonalizes_zero_mode"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）とする。",
        math(String.raw`\hat{P}_\mu \in \mathrm{Mat}(2,\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`\hat{P}_\mu := \begin{cases}
P_A(\theta_\mu) & (\mu \in \hat{\mathcal{M}}^{\circ}) \\
P_0 & (\mu = M_{\mathrm{col}})
\end{cases}`,
      ),
      paragraph([
        "と定める（",
        math(String.raw`P_A(\theta)`),
        " は ",
        ref("def_P_A_general_theta"),
        " を ",
        math(String.raw`\theta \to \theta_\mu`),
        " で読んだもの、",
        math(String.raw`P_0`),
        " は ",
        ref("def_zero_mode_P0"),
        " のもの）。",
        "**この定義は ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " のすべてについて意味をもつ。** ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " では ",
        ref("gamma_2_theta_integer_momentum_nonzero"),
        " により ",
        math(String.raw`\gamma_2(\theta_\mu) \neq 0_{\mathbb{C}}`),
        " なので ",
        ref("def_P_A_general_theta"),
        " の仮定が満たされる。",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " の ",
        math(String.raw`P_0`),
        " には仮定が無く、",
        math(String.raw`e(0)`),
        "（",
        ref("def_zero_mode_energy"),
        "）の符号にも ",
        math(String.raw`e(0) = 0`),
        " かどうかにも依らない。",
      ]),
    ],
    proof: [],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08（本文3a・本文3b のレビューの直し）: def_hat_fermi が P̂_μ の定義と ψ̂ の定義の二つを持っていたので、P̂_μ を独立の定義にした。P̂_μ だけを引いていた箇所（commutation_V_minus_hat_psi の準備 4、T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y の準備）はこの定義を引く。",
      ],
    },
  },
  {
    id: "minus_sector_definition_hat_fermi",
    kind: "definition",
    title: { tex: String.raw`\hat\psi_\mu, \hat\psi_\mu^\dagger \text{（}\hat{Z}_\mu, \hat{Y}_\mu\text{ の一次結合）}` },
    labels: ["def_hat_fermi"],
    lean: ["Ising2D.hatPsiDag", "Ising2D.hatPsi", "Ising2D.hatPsiDag_of_nonzero", "Ising2D.hatPsi_of_nonzero", "Ising2D.hatPsiDag_zero_mode", "Ising2D.hatPsi_zero_mode", "Ising2D.hatPmat_entries_of_nonzero", "Ising2D.hatFermi_r_pos", "Ising2D.hatFermi_two_sqrt_ne_zero", "Ising2D.hatFermi_two_sqrt_mul_b_ne_zero"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）とし、",
        ref("def_hat_P"),
        " の ",
        math(String.raw`\hat{P}_\mu \in \mathrm{Mat}(2,\mathbb{C})`),
        " を用いる。",
        ref("def_integer_momentum_hatZ"),
        "・",
        ref("def_integer_momentum_hatY"),
        " の ",
        math(String.raw`\hat{Z}_\mu, \hat{Y}_\mu`),
        " を用いて ",
        math(String.raw`\hat\psi_\mu^\dagger, \hat\psi_\mu \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`\begin{pmatrix}\hat\psi_\mu^\dagger, & \hat\psi_\mu\end{pmatrix}
:= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\hat{P}_\mu`,
      ),
      paragraph([
        "と定める（行ベクトルと ",
        math(String.raw`2\times 2`),
        " 行列の積は ",
        ref("def_pair_of_matrices_times_two_by_two_matrix"),
        "・",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        " を続けて展開した ",
        math(String.raw`\begin{pmatrix}A, & B\end{pmatrix}\begin{pmatrix}p & q \\ r & s\end{pmatrix} = (pA + rB,\ qA + sB)`),
        "）。すなわち ",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " では（",
        math(String.raw`a := \gamma_2(\theta_\mu)`),
        "、",
        math(String.raw`b := \gamma_2(-\theta_\mu)`),
        "、",
        math(String.raw`r := |a| \in \mathbb{R}_{>0}`),
        " と略記して）",
      ]),
      displayMath(
        String.raw`\hat\psi_\mu^\dagger = \frac{-r}{2\sqrt{M_{\mathrm{col}}}\,b}\,\hat{Z}_\mu + \frac{1}{2\sqrt{M_{\mathrm{col}}}}\,\hat{Y}_\mu,
\qquad
\hat\psi_\mu = \frac{+r}{2\sqrt{M_{\mathrm{col}}}\,b}\,\hat{Z}_\mu + \frac{1}{2\sqrt{M_{\mathrm{col}}}}\,\hat{Y}_\mu`,
      ),
      paragraph(["であり、零モード ", math(String.raw`\mu = M_{\mathrm{col}}`), " では"]),
      displayMath(
        String.raw`\hat\psi_{M_{\mathrm{col}}}^\dagger = \frac{i}{2\sqrt{M_{\mathrm{col}}}}\,\hat{Z}_{M_{\mathrm{col}}} + \frac{1}{2\sqrt{M_{\mathrm{col}}}}\,\hat{Y}_{M_{\mathrm{col}}},
\qquad
\hat\psi_{M_{\mathrm{col}}} = \frac{-i}{2\sqrt{M_{\mathrm{col}}}}\,\hat{Z}_{M_{\mathrm{col}}} + \frac{1}{2\sqrt{M_{\mathrm{col}}}}\,\hat{Y}_{M_{\mathrm{col}}}`,
      ),
      paragraph([
        "である。零モードの係数は ",
        math(String.raw`e(0)`),
        "（",
        ref("def_zero_mode_energy"),
        "）の符号にも ",
        math(String.raw`e(0) = 0`),
        " かどうかにも依らない。",
      ]),
      paragraph([
        "**この定義は ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " のすべてについて意味をもつ。** ",
        ref("def_hat_P"),
        " により ",
        math(String.raw`\hat{P}_\mu`),
        " はすべての ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " で定まっている。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " では ",
        math(String.raw`r > 0`),
        " は ",
        ref("relation_of_gamma_2_nonzero_general_theta"),
        " (1)（",
        math(String.raw`\theta \to \theta_\mu`),
        "）である。係数の分数は ",
        ref("def_complex_quotient"),
        " の商で、分母の ",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}\,b`),
        "・",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}`),
        " は ",
        ref("def_P_A_general_theta"),
        "（",
        math(String.raw`\theta \to \theta_\mu`),
        "）の ",
        math(String.raw`P_A(\theta_\mu)`),
        " の成分の分母 ",
        math(String.raw`\bigl(2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}\bigr)\,b`),
        "・",
        math(String.raw`2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}`),
        " そのもので、同じ定義でどちらも ",
        math(String.raw`\mathbb{C}^{\times}`),
        "（",
        ref("def_nonzero_complex_numbers"),
        "）の元である。分子の ",
        math(String.raw`-r`),
        "・",
        math(String.raw`+r`),
        "・",
        math(String.raw`1`),
        " は ",
        math(String.raw`-(r_{\mathbb{C}})`),
        "（",
        ref("multiply_by_minus_one"),
        "）・",
        math(String.raw`r_{\mathbb{C}}`),
        "・",
        math(String.raw`1_{\mathbb{C}}`),
        " である。",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " では係数は ",
        ref("def_zero_mode_P0"),
        " の ",
        math(String.raw`P_0`),
        " の成分そのもので、分母 ",
        math(String.raw`2\sqrt{M_{\mathrm{col}}}`),
        " は同じ定義が ",
        math(String.raw`\mathbb{C}^{\times}`),
        " の元と示した ",
        math(String.raw`2_{\mathbb{C}}\,(\sqrt{M_{\mathrm{col}}})_{\mathbb{C}}`),
        " である。したがって ",
        math(String.raw`\hat\psi_\mu^\dagger`),
        "・",
        math(String.raw`\hat\psi_\mu`),
        " の係数はすべて定まり、**除外される ",
        math(String.raw`\mu`),
        " は無い**。",
      ]),
      paragraph([
        math(String.raw`\dagger`),
        " は転置共役を表す記号ではなく、2 つの元を区別する添え字の一部として使う。",
      ]),
    ],
    proof: [],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " ノートの ψ_μ := (Ẑ_μ, Ŷ_μ) P_μ は零モードを除いていた。μ ∈ 𝓜̂° では (+) の側の def_check_fermi と同じ形で P_A(θ_μ) を使い、零モード μ = M_col では diagonalization_of_A_theta_zero_mode_signed の P_0 を使って、e(0) の符号に依らない一つの式にした。",
        "2026-12-08（本文3a・本文3b のレビューの直し）: P̂_μ の定義を独立の定義 def_hat_P に分け、この定義はそれを引く形にした。ψ̂ の式は変えていない。",
        "2026-12-13: relation_of_gamma_2_nonzero_general_theta の項目の番号を (1)(2) に付け直したので、(4) の引用を (1) にした。",
      ],
    },
  },
  {
    id: "minus_sector_claim_periodicity_of_hat_fermi",
    kind: "claim",
    title: { tex: String.raw`\gamma_1, \gamma_2, \gamma \text{ の整数運動量の共役添字 } \bar\mu \text{ での値}` },
    labels: ["periodicity_of_hat_fermi"],
    lean: ["Ising2D.periodicity_of_hat_fermi", "Ising2D.hatFermi_conjugate_index_zero_mode", "Ising2D.hatFermi_conjugate_index_nonzero", "Ising2D.thetaInteger_conjugate_eq_neg_add_two_pi"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_hat_index_set"),
        " の共役添字 ",
        math(String.raw`\bar\mu`),
        " と ",
        ref("def_theta_integer_momentum"),
        " の ",
        math(String.raw`\theta_\mu \in \mathbb{R}`),
        " を用いる。",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " について",
      ]),
      displayMath(
        String.raw`\gamma_2(\theta_{\bar\mu}) = \gamma_2(-\theta_\mu),\qquad
\gamma_2(-\theta_{\bar\mu}) = \gamma_2(\theta_\mu),\qquad
\gamma_1(\theta_{\bar\mu}) = \gamma_1(\theta_\mu),\qquad
\gamma(\theta_{\bar\mu}) = \gamma(\theta_\mu)`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`\gamma_1, \gamma_2`),
        " は ",
        ref("def_gamma1_gamma2_of_theta"),
        "、",
        math(String.raw`\gamma`),
        " は ",
        ref("def_gamma_theta"),
        "）。",
      ]),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`c_1, c_2^*, s_1, s_2^* \in \mathbb{R}`),
        " は ",
        ref("def_transfer_matrix_symbols"),
        " の値である。",
        math(String.raw`\lambda, \kappa \in \hat{\mathcal{M}}^{\circ}`),
        "、",
        math(String.raw`\kappa = M_{\mathrm{col}} - \lambda`),
        " について、角度を書く。",
      ]),
      displayMath(String.raw`\begin{aligned}
\theta_\kappa
&= 2\pi - \theta_\lambda
&&\bigl(\because\ \blkref{conjugate_index_of_hat_Z_Y}\ (1)\ (\mu \to \lambda)\bigr)\\
&= 2\pi + \left(-\theta_\lambda\right)
&&\bigl(\because\ \blkref{def_real_difference}\ (y \to 2\pi,\ z \to \theta_\lambda)\bigr)\\
&= \left(-\theta_\lambda\right) + 2\pi
&&\bigl(\because\ \mathbb{R}\ \text{の加法の交換律}\ p + q = q + p\ (p \to 2\pi,\ q \to -\theta_\lambda)\ \text{（}\blkref{set_and_algebra_notation}\text{）}\bigr)\\
&= \left(-\theta_\lambda\right) + 2\pi\cdot1_{\mathbb R}
&&\bigl(\because\ 1_{\mathbb R}\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}\ p\cdot 1 = p\ (p \to 2\pi)\ \text{（}\blkref{set_and_algebra_notation}\text{）を右辺から左辺へ}\bigr)\\
&= \left(-\theta_\lambda\right) + 2\pi\,(1)_{\mathbb R}
&&\bigl(\because\ \blkref{inclusion_zz_to_rr_of_one}\ \text{の}\ \iota_{\mathbb Z\to\mathbb R}(1_{\mathbb Z}) = 1_{\mathbb R}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " の場合。",
        ref("def_hat_index_set"),
        " より ",
        math(String.raw`\bar\mu = M_{\mathrm{col}} = \mu`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta_{\bar\mu})
&= \gamma_2(\theta_{M_{\mathrm{col}}})
&&(\because\ \bar\mu = M_{\mathrm{col}})\\
&= i\,(\sinh e(0))_{\mathbb C}
&&\bigl(\because\ \blkref{gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy}\ (1)\bigr)\\
&= \gamma_2(-\theta_{M_{\mathrm{col}}})
&&\bigl(\because\ \blkref{gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy}\ (2)\ \text{を右辺から左辺へ}\bigr)\\
&= \gamma_2(-\theta_\mu)
&&(\because\ \mu = M_{\mathrm{col}}),\\[4pt]
\gamma_2(-\theta_{\bar\mu})
&= \gamma_2(-\theta_{M_{\mathrm{col}}})
&&(\because\ \bar\mu = M_{\mathrm{col}})\\
&= i\,(\sinh e(0))_{\mathbb C}
&&\bigl(\because\ \blkref{gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy}\ (2)\bigr)\\
&= \gamma_2(\theta_{M_{\mathrm{col}}})
&&\bigl(\because\ \blkref{gamma_2_at_zero_mode_is_i_sinh_zero_mode_energy}\ (1)\ \text{を右辺から左辺へ}\bigr)\\
&= \gamma_2(\theta_\mu)
&&(\because\ \mu = M_{\mathrm{col}}),\\[4pt]
\gamma_1(\theta_{\bar\mu})
&= \gamma_1(\theta_\mu)
&&(\because\ \bar\mu = \mu),\\[4pt]
\gamma(\theta_{\bar\mu})
&= \gamma(\theta_\mu)
&&(\because\ \bar\mu = \mu)
\end{aligned}`),
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " の場合。",
        math(String.raw`\nu := \bar\mu = M_{\mathrm{col}} - \mu`),
        " と置くと、",
        ref("def_hat_index_set"),
        " の共役添字の閉性より ",
        math(String.raw`\nu \in \hat{\mathcal{M}}^{\circ}`),
        " で、同じ定義の共役添字の対合より ",
        math(String.raw`M_{\mathrm{col}} - \nu = \bar\nu = \bar{\bar\mu} = \mu`),
        " である。したがって準備の鎖を ",
        math(String.raw`(\lambda, \kappa) \to (\mu, \nu)`),
        " と ",
        math(String.raw`(\lambda, \kappa) \to (\nu, \mu)`),
        " で使える。主張の左辺から",
      ]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta_{\bar\mu})
&= \gamma_2(\theta_\nu)
&&(\because\ \nu := \bar\mu)\\
&= \gamma_2\bigl(\left(-\theta_\mu\right) + 2\pi\,(1)_{\mathbb R}\bigr)
&&\bigl(\because\ \text{準備の鎖を}\ (\lambda, \kappa) \to (\mu, \nu)\ \text{で}\bigr)\\
&= \gamma_2(-\theta_\mu)
&&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ (1)\ (\theta \to -\theta_\mu,\ k \to 1)\bigr),\\[4pt]
\gamma_2(-\theta_{\bar\mu})
&= \gamma_2(-\theta_\nu)
&&(\because\ \nu := \bar\mu)\\
&= \gamma_2\bigl(\left(-\theta_\nu\right) + 2\pi\,(1)_{\mathbb R}\bigr)
&&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ (1)\ (\theta \to -\theta_\nu,\ k \to 1)\ \text{を右辺から左辺へ}\bigr)\\
&= \gamma_2(\theta_\mu)
&&\bigl(\because\ \text{準備の鎖を}\ (\lambda, \kappa) \to (\nu, \mu)\ \text{で、右辺から左辺へ}\bigr),\\[4pt]
\gamma_1(\theta_{\bar\mu})
&= \gamma_1(\theta_\nu)
&&(\because\ \nu := \bar\mu)\\
&= \gamma_1\bigl(\left(-\theta_\mu\right) + 2\pi\,(1)_{\mathbb R}\bigr)
&&\bigl(\because\ \text{準備の鎖を}\ (\lambda, \kappa) \to (\mu, \nu)\ \text{で}\bigr)\\
&= \gamma_1(-\theta_\mu)
&&\bigl(\because\ \blkref{periodicity_of_check_fermi}\ (1)\ (\theta \to -\theta_\mu,\ k \to 1)\bigr)\\
&= c_1c_2^* - s_1s_2^*\cos(-\theta_\mu)
&&\bigl(\because\ \blkref{def_gamma1_gamma2_of_theta}\ \text{を}\ -\theta_\mu\ \text{に適用}\bigr)\\
&= c_1c_2^* - s_1s_2^*\cos\theta_\mu
&&\bigl(\because\ \blkref{real_cos_sin_and_pi_used_without_proof}\ \text{の偶奇性}\ (\theta \to \theta_\mu)\bigr)\\
&= \gamma_1(\theta_\mu)
&&\bigl(\because\ \blkref{def_gamma1_gamma2_of_theta}\bigr),\\[4pt]
\gamma(\theta_{\bar\mu})
&= \mathrm{arccosh}\bigl(\gamma_1(\theta_{\bar\mu})\bigr)
&&(\because\ \blkref{def_gamma_theta})\\
&= \mathrm{arccosh}\bigl(\gamma_1(\theta_\mu)\bigr)
&&(\because\ \text{上の}\ \gamma_1\ \text{の鎖})\\
&= \gamma(\theta_\mu)
&&(\because\ \blkref{def_gamma_theta})
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        ADDED_FOR_MINUS_SECTOR +
          " (+) の側の periodicity_of_check_fermi (2) と同じ筋で、共役添字を M_col+1−μ から 𝓜̂ の μ̄ に替えた。μ ∈ 𝓜̂° では θ_{μ̄} = 2π − θ_μ（conjugate_index_of_hat_Z_Y (1)）と periodicity_of_check_fermi (1) の 2π 周期性（一般の実数 θ について述べている）を使い、(+) の側が −θ̃_ν を θ̃_μ + 2π(−1)_ℝ と書いた箇所は、同じ鎖を (ν, μ) で使って k = 1 だけで済ませた。零モード μ = M_col では μ̄ = μ で、γ_2(θ_M) = γ_2(−θ_M) = i (sinh e(0))_ℂ による。",
        "2026-12-08（本文3a・本文3b のレビューの直し）: μ ∈ 𝓜̂° の鎖の 1 行目が ν := μ̄ の置き換えと角度の鎖を一行で使い、置き方を鎖の後の段落で補っていたので、置き換えを独立の行にし、角度の鎖と記号の所属を準備に移した。零モードの γ_1・γ の等式を文で済ませていたのを鎖の行にした。主張にあった (+) の側との比較の文（periodicity_of_check_fermi (3) の整数運動量版であること）を参照用ノートへ移した。",
        "2026-12-13（実数の cos・sin・π を定義せずに用いることにした直し）: 全実数上の cos, sin を前提とする文を除き、cos_of_negated_real と inclusion_rr_to_cc_is_injective の参照を real_cos_sin_and_pi_used_without_proof の偶奇性に替えた（γ_1 は実数値）。",
      ],
    },
  },
  {
    id: "minus_sector_claim_anticommutator_of_hat_psi",
    kind: "claim",
    title: { tex: String.raw`\hat\psi \text{ の反交換関係}` },
    labels: ["anticommutator_of_hat_psi"],
    lean: ["Ising2D.anticommutator_of_hat_psi"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）について",
      ]),
      displayMath(
        String.raw`\left[\hat\psi_\mu^\dagger, \hat\psi_\nu^\dagger\right]_+ = 0,
\qquad
\left[\hat\psi_\mu^\dagger, \hat\psi_\nu\right]_+ = \delta_{\nu,\,\bar\mu}\,I,
\qquad
\left[\hat\psi_\mu, \hat\psi_\nu\right]_+ = 0`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`I := I_{\mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb{C})}`),
        "、",
        math(String.raw`\delta_{\nu,\,\bar\mu}`),
        " は ",
        ref("anticommutator_of_hat_Z_Y"),
        " と同じ通常のクロネッカーのデルタ）。反交換子は ",
        ref("def_matrix_anticommutator"),
        "、右辺の ",
        math(String.raw`0`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列 ",
        math(String.raw`O \in \mathrm{Mat}(2^{(M_{\mathrm{col}})_{\mathbb N}},\mathbb{C})`),
        " である。対になる添字は ",
        math(String.raw`\nu = \bar\mu`),
        " である。",
        ref("def_hat_index_set"),
        " の対の判定により、この対の条件は合同式なしで書ける。",
        math(String.raw`M_{\mathrm{col}}`),
        " が偶数のときの ",
        math(String.raw`\mu = M_{\mathrm{col}}/2`),
        " と零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " は ",
        math(String.raw`\bar\mu = \mu`),
        " を満たし、",
        math(String.raw`\left[\hat\psi_\mu^\dagger, \hat\psi_\mu\right]_+ = I`),
        " となる。",
      ]),
    ],
    proof: [
      paragraph([
        "準備（記号と読み方）。",
        math(String.raw`N := (M_{\mathrm{col}})_{\mathbb N}`),
        "、",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb R}`),
        "・",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb C}`),
        " は ",
        ref("def_theta_tilde"),
        " の像の記号とし、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{N},\mathbb{C})}`),
        "、",
        math(String.raw`O \in \mathrm{Mat}(2^{N},\mathbb{C})`),
        " と置く。",
        math(String.raw`s := \sqrt{(M_{\mathrm{col}})_{\mathbb R}}^{(\mathbb{R}_{\ge 0})} \in \mathbb{R}_{\ge 0}`),
        "（",
        ref("definition_of_sqrt_r_positive"),
        "。",
        math(String.raw`s^2 = (M_{\mathrm{col}})_{\mathbb R}`),
        "。二乗は ",
        ref("def_power_of_real_number"),
        " の冪（",
        math(String.raw`m = 2`),
        "）である）と置く。",
        math(String.raw`s`),
        " と下の ",
        math(String.raw`r_\lambda`),
        " は ",
        math(String.raw`\mathbb{R}_{\ge 0}`),
        " の平方根の値であり、存在を ",
        math(String.raw`\mathbb{R}`),
        " の完備性に頼るので ",
        math(String.raw`\mathbb{R}`),
        " へ脱出している（",
        math(String.raw`M_{\mathrm{col}}`),
        " が平方数でなければ ",
        math(String.raw`s \notin \mathbb{Q}`),
        "）。",
        math(String.raw`\sigma := s_{\mathbb C}`),
        "、",
        math(String.raw`t := 2_{\mathbb C}\,\sigma \in \mathbb{C}`),
        "（",
        math(String.raw`2_{\mathbb C} := (2_{\mathbb R})_{\mathbb C}`),
        "、",
        ref("inclusion_rr_to_cc"),
        "）と置く。",
        ref("def_hat_fermi"),
        " の後段により ",
        math(String.raw`t \neq 0_{\mathbb C}`),
        " である。",
        math(String.raw`w \in \mathbb{C}`),
        "、",
        math(String.raw`w \neq 0_{\mathbb C}`),
        " の逆元 ",
        math(String.raw`w^{-1}`),
        " は ",
        ref("complex_numbers_form_a_field"),
        " のもの（",
        ref("multiplicative_group_of_cc"),
        " の逆元と同じ元）で、商は ",
        ref("def_complex_quotient"),
        " の ",
        math(String.raw`z/w = z\,w^{-1}`),
        " である。",
        math(String.raw`-z := (-1_{\mathbb C})z`),
        " は ",
        ref("multiply_by_minus_one"),
        " である。",
        math(String.raw`\lambda \in \hat{\mathcal{M}}^{\circ}`),
        " について",
      ]),
      displayMath(
        String.raw`a_\lambda := \gamma_2(\theta_\lambda) \in \mathbb{C},\quad
b_\lambda := \gamma_2(-\theta_\lambda) \in \mathbb{C},\quad
r_\lambda := |a_\lambda| \in \mathbb{R}_{>0},\quad
\rho_\lambda := (r_\lambda)_{\mathbb C},\quad
d_\lambda := t\,b_\lambda \in \mathbb{C}`,
      ),
      paragraph([
        "と置く（",
        math(String.raw`r_\lambda > 0`),
        " は ",
        ref("def_hat_fermi"),
        " の前置き）。",
        ref("def_hat_fermi"),
        " の後段により ",
        math(String.raw`d_\lambda \neq 0_{\mathbb C}`),
        " である。",
        math(String.raw`\lambda \in \hat{\mathcal{M}}`),
        " について",
      ]),
      displayMath(
        String.raw`u^{-}_\lambda := \begin{cases} (-\rho_\lambda)\,d_\lambda^{-1} & (\lambda \in \hat{\mathcal{M}}^{\circ}) \\ i\,t^{-1} & (\lambda = M_{\mathrm{col}}) \end{cases},\qquad
u^{+}_\lambda := \begin{cases} \rho_\lambda\,d_\lambda^{-1} & (\lambda \in \hat{\mathcal{M}}^{\circ}) \\ (-i)\,t^{-1} & (\lambda = M_{\mathrm{col}}) \end{cases},\qquad
h := 1_{\mathbb C}\,t^{-1}`,
      ),
      paragraph([
        "と置く。",
        math(String.raw`\lambda \in \hat{\mathcal{M}}^{\circ}`),
        " での ",
        ref("def_hat_fermi"),
        " の係数 ",
        math(String.raw`\frac{\mp r}{2\sqrt{M_{\mathrm{col}}}\,b}`),
        "・",
        math(String.raw`\frac{1}{2\sqrt{M_{\mathrm{col}}}}`),
        " は、実数 ",
        math(String.raw`r_\lambda`),
        "・",
        math(String.raw`2`),
        "・",
        math(String.raw`\sqrt{M_{\mathrm{col}}} = s`),
        " を包含の像 ",
        math(String.raw`\rho_\lambda`),
        "・",
        math(String.raw`2_{\mathbb C}`),
        "・",
        math(String.raw`\sigma`),
        " と読んだ ",
        math(String.raw`u^{\mp}_\lambda`),
        "・",
        math(String.raw`h`),
        " であり、",
        math(String.raw`\lambda = M_{\mathrm{col}}`),
        " での係数 ",
        math(String.raw`\frac{\pm i}{2\sqrt{M_{\mathrm{col}}}}`),
        "・",
        math(String.raw`\frac{1}{2\sqrt{M_{\mathrm{col}}}}`),
        " は同じ読みで ",
        math(String.raw`u^{\mp}_{M_{\mathrm{col}}}`),
        "・",
        math(String.raw`h`),
        " である（",
        math(String.raw`-i = (-1_{\mathbb C})\,i`),
        "）。したがって ",
        math(String.raw`\lambda \in \hat{\mathcal{M}}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_\lambda^\dagger &= u^{-}_\lambda\hat{Z}_\lambda + h\,\hat{Y}_\lambda
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr),\\
\hat\psi_\lambda &= u^{+}_\lambda\hat{Z}_\lambda + h\,\hat{Y}_\lambda
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\delta := \delta_{\nu,\,\bar\mu} \in \mathbb{C}`),
        "（",
        ref("def_kronecker_delta"),
        " を ",
        math(String.raw`n = M_{\mathrm{col}}`),
        " で。",
        ref("def_hat_index_set"),
        " の共役添字の閉性により ",
        math(String.raw`\nu,\ \bar\mu \in \hat{\mathcal M}`),
        "）、",
        math(String.raw`\omega := \left(2_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}\right)\delta \in \mathbb{C}`),
        " と置く。",
        ref("anticommutator_of_hat_Z_Y"),
        " の右辺の ",
        math(String.raw`2M_{\mathrm{col}}\,\delta_{\nu,\,\bar\mu}\,I`),
        " は、その主張の後段のとおりスカラー倍 ",
        math(String.raw`\omega I`),
        " である。",
      ]),
      paragraph([
        "準備 1（",
        math(String.raw`\hat{Y}`),
        " と ",
        math(String.raw`\hat{Z}`),
        " の順の反交換子）。",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[\hat{Y}_\mu, \hat{Z}_\nu\right]_+
&= \hat{Y}_\mu\hat{Z}_\nu + \hat{Z}_\nu\hat{Y}_\mu
&&\bigl(\because\ \blkref{def_matrix_anticommutator}\bigr)\\
&= \hat{Z}_\nu\hat{Y}_\mu + \hat{Y}_\mu\hat{Z}_\nu
&&\bigl(\because\ \blkref{matrix_sum_is_commutative}\bigr)\\
&= \left[\hat{Z}_\nu, \hat{Y}_\mu\right]_+
&&\bigl(\because\ \blkref{def_matrix_anticommutator}\bigr)\\
&= O
&&\bigl(\because\ \blkref{anticommutator_of_hat_Z_Y}\text{ の第 2 式を添字の組 }(\nu,\mu)\text{ で}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "準備 2（係数を残した展開）。",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        "、",
        math(String.raw`u, u' \in \mathbb{C}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[u\hat{Z}_\mu + h\hat{Y}_\mu,\ u'\hat{Z}_\nu + h\hat{Y}_\nu\right]_+
&= \Bigl[\sum_{j=1}^{2} x_jX_j,\ \sum_{k=1}^{2} y_kW_k\Bigr]_+
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\text{ を 2 箇所へ同時適用。}(x_1,x_2) := (u,h),\ (X_1,X_2) := (\hat{Z}_\mu,\hat{Y}_\mu),\ (y_1,y_2) := (u',h),\ (W_1,W_2) := (\hat{Z}_\nu,\hat{Y}_\nu)\bigr)\\
&= \sum_{j=1}^{2}\sum_{k=1}^{2} (x_jy_k)\left[X_j, W_k\right]_+
&&\bigl(\because\ \blkref{anticommutator_of_finite_sums_of_scalar_multiples}\ (n = 2^{N},\ r = s = 2)\bigr)\\
&= \Bigl((uu')\left[\hat{Z}_\mu,\hat{Z}_\nu\right]_+ + (uh)\left[\hat{Z}_\mu,\hat{Y}_\nu\right]_+\Bigr)
 + \Bigl((hu')\left[\hat{Y}_\mu,\hat{Z}_\nu\right]_+ + (hh)\left[\hat{Y}_\mu,\hat{Y}_\nu\right]_+\Bigr)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\text{ を内側の 2 つと外側の 1 つへ同時適用}\bigr)\\
&= \Bigl((uu')(\omega I) + (uh)O\Bigr)
 + \Bigl((hu')\left[\hat{Y}_\mu,\hat{Z}_\nu\right]_+ + (hh)(\omega I)\Bigr)
&&\bigl(\because\ \blkref{anticommutator_of_hat_Z_Y}\text{ を 3 箇所へ同時適用}\bigr)\\
&= \Bigl((uu')(\omega I) + (uh)O\Bigr)
 + \Bigl((hu')O + (hh)(\omega I)\Bigr)
&&(\because\ \text{準備 1})\\
&= \Bigl((uu')(\omega I) + O\Bigr) + \Bigl(O + (hh)(\omega I)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_of_zero_matrix}\text{ を 2 箇所へ同時適用}\bigr)\\
&= (uu')(\omega I) + \Bigl(O + (hh)(\omega I)\Bigr)
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\bigr)\\
&= (uu')(\omega I) + (hh)(\omega I)
&&\bigl(\because\ \blkref{zero_matrix_plus_matrix}\bigr)\\
&= \bigl((uu')\omega\bigr)I + \bigl((hh)\omega\bigr)I
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\text{ を 2 箇所へ同時適用}\bigr)\\
&= \sum_{j=1}^{2} (c_jI)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\text{。}(c_1, c_2) := ((uu')\omega, (hh)\omega)\bigr)\\
&= \Bigl(\sum_{j=1}^{2} c_j\Bigr)I
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (r = 2)\bigr)\\
&= \bigl((uu')\omega + (hh)\omega\bigr)I
&&\bigl(\because\ \blkref{def_finite_sum_of_complex_numbers}\bigr)\\
&= \bigl((uu' + hh)\,\omega\bigr)I
&&\bigl(\because\ \mathbb{C}\text{ の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "が成り立つ。",
      ]),
      paragraph([
        "準備 3（",
        math(String.raw`\nu \neq \bar\mu`),
        " の場合）。このとき ",
        math(String.raw`\delta = 0_{\mathbb C}`),
        "（",
        ref("def_kronecker_delta"),
        "）なので、",
        math(String.raw`w \in \mathbb{C}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl(w\,\omega\bigr)I
&= \Bigl(w\bigl(\left(2_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}\right)0_{\mathbb C}\bigr)\Bigr)I
&&\bigl(\because\ \omega\text{ の定義と }\delta = 0_{\mathbb C}\bigr)\\
&= \bigl(w\,0_{\mathbb C}\bigr)I
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\bigr)\\
&= 0_{\mathbb C}\,I
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\bigr)\\
&= O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\bigr),\\[4pt]
\delta\,I
&= 0_{\mathbb C}\,I
&&(\because\ \delta = 0_{\mathbb C})\\
&= O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "準備 4（",
        math(String.raw`\mathbb{C}`),
        " の符号と逆元の規則）。",
        math(String.raw`z, w \in \mathbb{C}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\text{(i)}\quad z(-w)
= -(zw)
&&\bigl(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\bigr),\\[4pt]
&\text{(ii)}\quad (-z)w
= -(zw)
&&\bigl(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\bigr),\\[4pt]
&\text{(iii)}\quad -(-z)
= z
&&\bigl(\because\ \blkref{double_negation_in_cc}\bigr),\\[4pt]
&\text{(iv)}\quad (-z)(-w)
= -\bigl(z(-w)\bigr)
&&(\because\ \text{(ii)})\\
&\phantom{\text{(iv)}\quad (-z)(-w)}
= -\bigl(-(zw)\bigr)
&&(\because\ \text{(i)})\\
&\phantom{\text{(iv)}\quad (-z)(-w)}
= zw
&&(\because\ \text{(iii)})
\end{aligned}`,
      ),
      paragraph([
        "が成り立つ。さらに ",
        math(String.raw`z \neq 0_{\mathbb C}`),
        "、",
        math(String.raw`w \neq 0_{\mathbb C}`),
        " なら（逆元は ",
        ref("complex_numbers_form_a_field"),
        "）",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\text{(v)}\quad (zw)\bigl(z^{-1}w^{-1}\bigr)
= \bigl(zz^{-1}\bigr)\bigl(ww^{-1}\bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&\phantom{\text{(v)}\quad (zw)\bigl(z^{-1}w^{-1}\bigr)}
= 1_{\mathbb C}1_{\mathbb C}
&&\bigl(\because\ \text{逆元を 2 箇所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&\phantom{\text{(v)}\quad (zw)\bigl(z^{-1}w^{-1}\bigr)}
= 1_{\mathbb C}
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元。}\blkref{complex_numbers_form_a_field}\bigr),\\[4pt]
&\text{(vi)}\quad (-z)\bigl(-(z^{-1})\bigr)
= zz^{-1}
&&(\because\ \text{(iv)})\\
&\phantom{\text{(vi)}\quad (-z)\bigl(-(z^{-1})\bigr)}
= 1_{\mathbb C}
&&\bigl(\because\ \text{逆元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`x \in \mathbb{C}`),
        " が ",
        math(String.raw`xy = 1_{\mathbb C}`),
        " となる ",
        math(String.raw`y \in \mathbb{C}`),
        " をもてば、",
        math(String.raw`x = 0_{\mathbb C}`),
        " とすると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
1_{\mathbb C}
&= x\,y
&&(\because\ xy = 1_{\mathbb C}\text{ を右辺から左辺へ})\\
&= 0_{\mathbb C}\,y
&&(\because\ x = 0_{\mathbb C})\\
&= 0_{\mathbb C}
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "となり ",
        math(String.raw`1_{\mathbb C} \neq 0_{\mathbb C}`),
        "（",
        ref("complex_numbers_form_a_field"),
        "）に反するので ",
        math(String.raw`x \neq 0_{\mathbb C}`),
        " であり、逆元の一意性（",
        ref("complex_numbers_form_a_field"),
        "）より ",
        math(String.raw`x^{-1} = y`),
        " である。これを (v)・(vi) に当てて、",
      ]),
      displayMath(
        String.raw`\text{(vii)}\quad zw \neq 0_{\mathbb C},\quad (zw)^{-1} = z^{-1}w^{-1},\qquad
\text{(viii)}\quad -z \neq 0_{\mathbb C},\quad (-z)^{-1} = -(z^{-1})`,
      ),
      paragraph([
        "を得る。",
      ]),
      paragraph([
        "準備 5（",
        math(String.raw`\nu = \bar\mu`),
        " の場合の係数）。このとき ",
        math(String.raw`\delta = 1_{\mathbb C}`),
        "（",
        ref("def_kronecker_delta"),
        "）であり、",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        " に絞ったので合同式を解く必要がない（",
        ref("def_hat_index_set"),
        " の対の判定）。",
        math(String.raw`\mu`),
        " が零モードかどうかで二つの場合に分ける。",
      ]),
      paragraph([
        "場合 (a)：",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        "。",
        ref("def_hat_index_set"),
        " の共役添字の閉性より ",
        math(String.raw`\nu = \bar\mu \in \hat{\mathcal{M}}^{\circ}`),
        " である（",
        math(String.raw`M_{\mathrm{col}}`),
        " が偶数で ",
        math(String.raw`\mu = M_{\mathrm{col}}/2`),
        " のときは ",
        math(String.raw`\nu = \mu`),
        " で、以下はそのまま成り立つ）。",
        math(String.raw`a_\mu = (x, y) \in \mathbb{C} = \mathbb{R}^2`),
        "（",
        math(String.raw`x, y \in \mathbb{R}`),
        "）と成分で書く。",
        math(String.raw`(-x)^2`),
        "・",
        math(String.raw`x^2`),
        "・",
        math(String.raw`y^2`),
        " は ",
        ref("def_power_of_real_number"),
        " の冪（",
        math(String.raw`m = 2`),
        "）である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
a_\nu
&= \gamma_2(\theta_{\bar\mu})
&&(\because\ a_\nu := \gamma_2(\theta_\nu),\ \nu = \bar\mu)\\
&= \gamma_2(-\theta_\mu)
&&\bigl(\because\ \blkref{periodicity_of_hat_fermi}\bigr)\\
&= b_\mu
&&(\because\ b_\mu\text{ の定義}),\\[4pt]
b_\nu
&= \gamma_2(-\theta_{\bar\mu})
&&(\because\ b_\nu := \gamma_2(-\theta_\nu),\ \nu = \bar\mu)\\
&= \gamma_2(\theta_\mu)
&&\bigl(\because\ \blkref{periodicity_of_hat_fermi}\bigr)\\
&= a_\mu
&&(\because\ a_\mu\text{ の定義}),\\[4pt]
r_\nu
&= |a_\nu|
&&(\because\ r_\nu\text{ の定義})\\
&= |b_\mu|
&&(\because\ \text{上の }a_\nu = b_\mu)\\
&= \left|-\overline{a_\mu}\right|
&&\bigl(\because\ \blkref{relation_of_gamma_2_general_theta}\ (1)\bigr)\\
&= \left|(-1_{\mathbb C})\,\overline{a_\mu}\right|
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= \left|(-1_{\mathbb C})\,(x, -y)\right|
&&\bigl(\because\ \blkref{def_complex_conjugate}\bigr)\\
&= \left|(-1_{\mathbb R}, 0_{\mathbb R})\,(x, -y)\right|
&&\bigl(\because\ -1_{\mathbb C} = (-1_{\mathbb R})_{\mathbb C} = (-1_{\mathbb R}, 0_{\mathbb R})\ (\blkref{inclusion_rr_to_cc})\bigr)\\
&= \left|(-x,\ y)\right|
&&\bigl(\because\ \blkref{definition_of_cc}\text{ の積：}\bigl((-1_{\mathbb R})x - 0_{\mathbb R}(-y),\ (-1_{\mathbb R})(-y) + 0_{\mathbb R}x\bigr) = (-x, y)\bigr)\\
&= \sqrt{(-x)^2 + y^2}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{def_complex_absolute_value}\bigr)\\
&= \sqrt{(-x)(-x) + y^2}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to -x)\bigr)\\
&= \sqrt{x\,x + y^2}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \mathbb{R}\ \text{の四則演算}\ (-a)(-b) = ab\ (a \to x,\ b \to x)\bigr)\\
&= \sqrt{x^2 + y^2}^{(\mathbb{R}_{\ge 0})}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to x)\bigr)\\
&= |a_\mu|
&&\bigl(\because\ \blkref{def_complex_absolute_value}\bigr)\\
&= r_\mu
&&(\because\ r_\mu\text{ の定義})
\end{aligned}`,
      ),
      paragraph([
        "である。以下 ",
        math(String.raw`r := r_\mu = r_\nu \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`\rho := r_{\mathbb C} = \rho_\mu = \rho_\nu`),
        " と書く。",
        ref("relation_of_gamma_2_general_theta"),
        " (2) の等式の右辺は、実数 ",
        math(String.raw`-|a_\mu|^2`),
        " の包含の像 ",
        math(String.raw`(-|a_\mu|^2)_{\mathbb{C}}`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
b_\mu b_\nu
&= b_\mu a_\mu
&&(\because\ \text{上の }b_\nu = a_\mu)\\
&= a_\mu b_\mu
&&\bigl(\because\ \mathbb{C}\text{ の積の交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(-|a_\mu|^2\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{relation_of_gamma_2_general_theta}\ (2)\bigr)\\
&= \bigl(-r^2\bigr)_{\mathbb C}
&&(\because\ r\text{ と }r_\mu\text{ の定義：}r = r_\mu = |a_\mu|)\\
&= \bigl(-(r\,r)\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\bigr)\\
&= (-1_{\mathbb C})\,(r\,r)_{\mathbb C}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\text{ と }\blkref{definition_of_cc}\text{ の積：}(-1_{\mathbb R}, 0_{\mathbb R})(rr, 0_{\mathbb R}) = (-(rr), 0_{\mathbb R})\bigr)\\
&= -\bigl((r\,r)_{\mathbb C}\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= -(\rho\rho)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\bigr),\\[4pt]
t\,t
&= (2_{\mathbb C}\sigma)(2_{\mathbb C}\sigma)
&&(\because\ t\text{ の定義})\\
&= (2_{\mathbb C}2_{\mathbb C})(\sigma\sigma)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (2_{\mathbb R}2_{\mathbb R})_{\mathbb C}\,(s\,s)_{\mathbb C}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\text{ を 2 箇所へ同時適用}\bigr)\\
&= (4_{\mathbb R})_{\mathbb C}\,(s\,s)_{\mathbb C}
&&\bigl(\because\ \mathbb{R}\text{ で }2\cdot 2 = 4\bigr)\\
&= (4_{\mathbb R})_{\mathbb C}\,\bigl(s^2\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{square_of_real_number_is_product}\ (r \to s)\ \text{を右辺から左辺へ}\bigr)\\
&= (4_{\mathbb R})_{\mathbb C}\,\bigl((M_{\mathrm{col}})_{\mathbb R}\bigr)_{\mathbb C}
&&\bigl(\because\ \blkref{definition_of_sqrt_r_positive}\ \text{の}\ y^2 = x\ (x \to (M_{\mathrm{col}})_{\mathbb R} \in \mathbb{R}_{\ge 0}\text{ の根拠は }\blkref{inclusion_zz_to_rr_is_monotone_on_nonnegatives})\bigr)\\
&= 4_{\mathbb C}\,(M_{\mathrm{col}})_{\mathbb C}
&&\bigl(\because\ 4_{\mathbb C} := (4_{\mathbb R})_{\mathbb C}\text{、}\blkref{def_theta_tilde}\text{ の像の記号}\bigr),\\[4pt]
d_\mu d_\nu
&= (t\,b_\mu)(t\,b_\nu)
&&(\because\ d_\lambda\text{ の定義を 2 箇所へ同時適用})\\
&= (t\,t)(b_\mu b_\nu)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (t\,t)\bigl(-(\rho\rho)\bigr)
&&(\because\ \text{上の }b_\mu b_\nu = -(\rho\rho))\\
&= -\bigl((t\,t)(\rho\rho)\bigr)
&&(\because\ \text{準備 4 (i)})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`r \neq 0_{\mathbb R}`),
        " より ",
        math(String.raw`\rho = (r, 0_{\mathbb R}) \neq 0_{\mathbb C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）、また ",
        math(String.raw`t \neq 0_{\mathbb C}`),
        " なので、準備 4 (vii) により ",
        math(String.raw`t\,t`),
        "、",
        math(String.raw`\rho\rho`),
        "、",
        math(String.raw`(t\,t)(\rho\rho)`),
        " は ",
        math(String.raw`0_{\mathbb C}`),
        " でなく、準備 4 (viii) により ",
        math(String.raw`-\bigl((t\,t)(\rho\rho)\bigr) \neq 0_{\mathbb C}`),
        " である。",
        math(String.raw`d_\mu^{-1}d_\nu^{-1}`),
        " を先に求める。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
d_\mu^{-1}d_\nu^{-1}
&= (d_\mu d_\nu)^{-1}
&&\bigl(\because\ \text{準備 4 (vii) を右辺から左辺へ}\bigr)\\
&= \Bigl(-\bigl((t\,t)(\rho\rho)\bigr)\Bigr)^{-1}
&&(\because\ \text{上の }d_\mu d_\nu = -((tt)(\rho\rho)))\\
&= -\Bigl(\bigl((t\,t)(\rho\rho)\bigr)^{-1}\Bigr)
&&\bigl(\because\ \text{準備 4 (viii)}\bigr)\\
&= -\bigl((t\,t)^{-1}(\rho\rho)^{-1}\bigr)
&&\bigl(\because\ \text{準備 4 (vii)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "したがって三つの係数の組は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u^{-}_\mu u^{-}_\nu
&= \bigl((-\rho)d_\mu^{-1}\bigr)\bigl((-\rho)d_\nu^{-1}\bigr)
&&(\because\ u^{-}_\lambda\text{ の定義と }\rho_\mu = \rho_\nu = \rho)\\
&= \bigl((-\rho)(-\rho)\bigr)\bigl(d_\mu^{-1}d_\nu^{-1}\bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (\rho\rho)\bigl(d_\mu^{-1}d_\nu^{-1}\bigr)
&&(\because\ \text{準備 4 (iv)})\\
&= (\rho\rho)\Bigl(-\bigl((t\,t)^{-1}(\rho\rho)^{-1}\bigr)\Bigr)
&&(\because\ \text{上の }d_\mu^{-1}d_\nu^{-1}\text{ の鎖})\\
&= -\Bigl((\rho\rho)\bigl((t\,t)^{-1}(\rho\rho)^{-1}\bigr)\Bigr)
&&(\because\ \text{準備 4 (i)})\\
&= -\Bigl((t\,t)^{-1}\bigl((\rho\rho)(\rho\rho)^{-1}\bigr)\Bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= -\bigl((t\,t)^{-1}1_{\mathbb C}\bigr)
&&\bigl(\because\ \text{逆元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= -\bigl((t\,t)^{-1}\bigr)
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元。}\blkref{complex_numbers_form_a_field}\bigr),\\[4pt]
u^{+}_\mu u^{+}_\nu
&= \bigl(\rho\,d_\mu^{-1}\bigr)\bigl(\rho\,d_\nu^{-1}\bigr)
&&(\because\ u^{+}_\lambda\text{ の定義と }\rho_\mu = \rho_\nu = \rho)\\
&= (\rho\rho)\bigl(d_\mu^{-1}d_\nu^{-1}\bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (\rho\rho)\Bigl(-\bigl((t\,t)^{-1}(\rho\rho)^{-1}\bigr)\Bigr)
&&(\because\ \text{上の }d_\mu^{-1}d_\nu^{-1}\text{ の鎖})\\
&= -\Bigl((\rho\rho)\bigl((t\,t)^{-1}(\rho\rho)^{-1}\bigr)\Bigr)
&&(\because\ \text{準備 4 (i)})\\
&= -\Bigl((t\,t)^{-1}\bigl((\rho\rho)(\rho\rho)^{-1}\bigr)\Bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= -\bigl((t\,t)^{-1}1_{\mathbb C}\bigr)
&&\bigl(\because\ \text{逆元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= -\bigl((t\,t)^{-1}\bigr)
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元。}\blkref{complex_numbers_form_a_field}\bigr),\\[4pt]
u^{-}_\mu u^{+}_\nu
&= \bigl((-\rho)d_\mu^{-1}\bigr)\bigl(\rho\,d_\nu^{-1}\bigr)
&&(\because\ u^{\mp}_\lambda\text{ の定義と }\rho_\mu = \rho_\nu = \rho)\\
&= \bigl((-\rho)\rho\bigr)\bigl(d_\mu^{-1}d_\nu^{-1}\bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(-(\rho\rho)\bigr)\bigl(d_\mu^{-1}d_\nu^{-1}\bigr)
&&(\because\ \text{準備 4 (ii)})\\
&= -\bigl((\rho\rho)(d_\mu^{-1}d_\nu^{-1})\bigr)
&&(\because\ \text{準備 4 (ii)})\\
&= -\Bigl(-\bigl((t\,t)^{-1}\bigr)\Bigr)
&&\bigl(\because\ u^{+}_\mu u^{+}_\nu\text{ の鎖の第 2 行から最後の行までの等号 }(\rho\rho)(d_\mu^{-1}d_\nu^{-1}) = -((tt)^{-1})\bigr)\\
&= (t\,t)^{-1}
&&(\because\ \text{準備 4 (iii)}),\\[4pt]
h\,h
&= \bigl(1_{\mathbb C}t^{-1}\bigr)\bigl(1_{\mathbb C}t^{-1}\bigr)
&&(\because\ h\text{ の定義})\\
&= t^{-1}t^{-1}
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元を 2 箇所へ同時適用}\bigr)\\
&= (t\,t)^{-1}
&&\bigl(\because\ \text{準備 4 (vii) を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "場合 (b)：",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        "。",
        ref("def_hat_index_set"),
        " より ",
        math(String.raw`\nu = \bar\mu = M_{\mathrm{col}}`),
        " で、",
        math(String.raw`u^{-}_\mu = u^{-}_\nu = i\,t^{-1}`),
        "、",
        math(String.raw`u^{+}_\mu = u^{+}_\nu = (-i)\,t^{-1}`),
        " である。場合 (a) の ",
        math(String.raw`t\,t`),
        " の鎖と ",
        math(String.raw`h\,h`),
        " の鎖は場合 (a) の仮定を使っていないので、ここでも成り立つ。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u^{-}_\mu u^{-}_\nu
&= \bigl(i\,t^{-1}\bigr)\bigl(i\,t^{-1}\bigr)
&&(\because\ u^{-}_{M_{\mathrm{col}}}\text{ の定義})\\
&= (i\,i)\bigl(t^{-1}t^{-1}\bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (-1_{\mathbb C})\bigl(t^{-1}t^{-1}\bigr)
&&\bigl(\because\ \blkref{i_times_i_is_minus_one_in_cc}\bigr)\\
&= (-1_{\mathbb C})\,(t\,t)^{-1}
&&\bigl(\because\ \text{準備 4 (vii) を右辺から左辺へ}\bigr)\\
&= -\bigl((t\,t)^{-1}\bigr)
&&\bigl(\because\ \blkref{multiply_by_minus_one}\ \text{を右辺から左辺へ}\bigr),\\[4pt]
u^{+}_\mu u^{+}_\nu
&= \bigl((-i)\,t^{-1}\bigr)\bigl((-i)\,t^{-1}\bigr)
&&(\because\ u^{+}_{M_{\mathrm{col}}}\text{ の定義})\\
&= \bigl((-i)(-i)\bigr)\bigl(t^{-1}t^{-1}\bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (i\,i)\bigl(t^{-1}t^{-1}\bigr)
&&(\because\ \text{準備 4 (iv) を}\ z, w \to i\ \text{で})\\
&= -\bigl((t\,t)^{-1}\bigr)
&&(\because\ u^{-}_\mu u^{-}_\nu\text{ の鎖の第 2 式から最後の式までの等号}),\\[4pt]
u^{-}_\mu u^{+}_\nu
&= \bigl(i\,t^{-1}\bigr)\bigl((-i)\,t^{-1}\bigr)
&&(\because\ u^{\mp}_{M_{\mathrm{col}}}\text{ の定義})\\
&= \bigl(i(-i)\bigr)\bigl(t^{-1}t^{-1}\bigr)
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(-(i\,i)\bigr)\bigl(t^{-1}t^{-1}\bigr)
&&(\because\ \text{準備 4 (i) を}\ z, w \to i\ \text{で})\\
&= \bigl(-(-1_{\mathbb C})\bigr)\bigl(t^{-1}t^{-1}\bigr)
&&\bigl(\because\ \blkref{i_times_i_is_minus_one_in_cc}\bigr)\\
&= 1_{\mathbb C}\bigl(t^{-1}t^{-1}\bigr)
&&(\because\ \text{準備 4 (iii) を}\ z \to 1_{\mathbb C}\ \text{で})\\
&= t^{-1}t^{-1}
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= (t\,t)^{-1}
&&\bigl(\because\ \text{準備 4 (vii) を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "であり、どちらの場合も ",
        math(String.raw`u^{-}_\mu u^{-}_\nu = u^{+}_\mu u^{+}_\nu = -\bigl((t\,t)^{-1}\bigr)`),
        "、",
        math(String.raw`u^{-}_\mu u^{+}_\nu = h\,h = (t\,t)^{-1}`),
        "、",
        math(String.raw`t\,t = 4_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}`),
        " を得た。これらから",
      ]),
      displayMath(
        String.raw`\begin{aligned}
u^{-}_\mu u^{-}_\nu + h\,h
&= -\bigl((t\,t)^{-1}\bigr) + (t\,t)^{-1}
&&(\because\ \text{上の段落でまとめた等式})\\
&= 0_{\mathbb C}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to (t\,t)^{-1})\bigr),\\[4pt]
u^{+}_\mu u^{+}_\nu + h\,h
&= -\bigl((t\,t)^{-1}\bigr) + (t\,t)^{-1}
&&(\because\ \text{上の段落でまとめた等式})\\
&= 0_{\mathbb C}
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to (t\,t)^{-1})\bigr),\\[4pt]
\bigl(u^{-}_\mu u^{+}_\nu + h\,h\bigr)\,\omega
&= \bigl((t\,t)^{-1} + (t\,t)^{-1}\bigr)\,\omega
&&(\because\ \text{上の段落でまとめた等式})\\
&= \bigl(1_{\mathbb C}(t\,t)^{-1} + 1_{\mathbb C}(t\,t)^{-1}\bigr)\,\omega
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元を 2 箇所へ同時適用。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl((1_{\mathbb C} + 1_{\mathbb C})(t\,t)^{-1}\bigr)\,\omega
&&\bigl(\because\ \mathbb{C}\text{ の分配法則。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \bigl(2_{\mathbb C}(t\,t)^{-1}\bigr)\,\omega
&&\bigl(\because\ 1_{\mathbb C} + 1_{\mathbb C} = (1_{\mathbb R} + 1_{\mathbb R}, 0_{\mathbb R}) = 2_{\mathbb C}\ (\blkref{one_plus_one_is_two_in_cc})\bigr)\\
&= \bigl(2_{\mathbb C}(t\,t)^{-1}\bigr)\Bigl(\bigl(2_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}\bigr)1_{\mathbb C}\Bigr)
&&(\because\ \omega\text{ の定義と }\delta = 1_{\mathbb C})\\
&= \bigl(2_{\mathbb C}(t\,t)^{-1}\bigr)\bigl(2_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}\bigr)
&&\bigl(\because\ 1_{\mathbb C}\text{ は積の単位元。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl((2_{\mathbb C}2_{\mathbb C})(M_{\mathrm{col}})_{\mathbb C}\Bigr)(t\,t)^{-1}
&&\bigl(\because\ \mathbb{C}\text{ の積の結合律と交換律。}\blkref{complex_numbers_form_a_field}\bigr)\\
&= \Bigl((2_{\mathbb R}2_{\mathbb R})_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}\Bigr)(t\,t)^{-1}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\bigr)\\
&= \Bigl(4_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C}\Bigr)(t\,t)^{-1}
&&\bigl(\because\ \mathbb{R}\text{ で }2\cdot 2 = 4\text{。}4_{\mathbb C} := (4_{\mathbb R})_{\mathbb C}\bigr)\\
&= (t\,t)(t\,t)^{-1}
&&(\because\ \text{上の }t\,t = 4_{\mathbb C}(M_{\mathrm{col}})_{\mathbb C})\\
&= 1_{\mathbb C}
&&\bigl(\because\ \text{逆元。}\blkref{complex_numbers_form_a_field}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "を得る。",
      ]),
      paragraph([
        "第 1 式。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[\hat\psi_\mu^\dagger, \hat\psi_\nu^\dagger\right]_+
&= \left[u^{-}_\mu\hat{Z}_\mu + h\hat{Y}_\mu,\ u^{-}_\nu\hat{Z}_\nu + h\hat{Y}_\nu\right]_+
&&\bigl(\because\ \blkref{def_hat_fermi}\text{ を 2 箇所へ同時適用}\bigr)\\
&= \bigl((u^{-}_\mu u^{-}_\nu + h\,h)\,\omega\bigr)I
&&(\because\ \text{準備 2 を }u = u^{-}_\mu,\ u' = u^{-}_\nu\text{ で})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\nu \neq \bar\mu`),
        " のとき",
      ]),
      displayMath(
        String.raw`\bigl((u^{-}_\mu u^{-}_\nu + h\,h)\,\omega\bigr)I = O
\quad (\because\ \text{準備 3 を }w = u^{-}_\mu u^{-}_\nu + hh\text{ で})`,
      ),
      paragraph([
        math(String.raw`\nu = \bar\mu`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl((u^{-}_\mu u^{-}_\nu + h\,h)\,\omega\bigr)I
&= \bigl(0_{\mathbb C}\,\omega\bigr)I
&&(\because\ \text{準備 5 の }u^{-}_\mu u^{-}_\nu + hh = 0_{\mathbb C})\\
&= 0_{\mathbb C}\,I
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\bigr)\\
&= O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。どちらの場合も主張の右辺 ",
        math(String.raw`O`),
        " に着く。",
      ]),
      paragraph([
        "第 3 式。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[\hat\psi_\mu, \hat\psi_\nu\right]_+
&= \left[u^{+}_\mu\hat{Z}_\mu + h\hat{Y}_\mu,\ u^{+}_\nu\hat{Z}_\nu + h\hat{Y}_\nu\right]_+
&&\bigl(\because\ \blkref{def_hat_fermi}\text{ を 2 箇所へ同時適用}\bigr)\\
&= \bigl((u^{+}_\mu u^{+}_\nu + h\,h)\,\omega\bigr)I
&&(\because\ \text{準備 2 を }u = u^{+}_\mu,\ u' = u^{+}_\nu\text{ で})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\nu \neq \bar\mu`),
        " のとき",
      ]),
      displayMath(
        String.raw`\bigl((u^{+}_\mu u^{+}_\nu + h\,h)\,\omega\bigr)I = O
\quad (\because\ \text{準備 3 を }w = u^{+}_\mu u^{+}_\nu + hh\text{ で})`,
      ),
      paragraph([
        math(String.raw`\nu = \bar\mu`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl((u^{+}_\mu u^{+}_\nu + h\,h)\,\omega\bigr)I
&= \bigl(0_{\mathbb C}\,\omega\bigr)I
&&(\because\ \text{準備 5 の }u^{+}_\mu u^{+}_\nu + hh = 0_{\mathbb C})\\
&= 0_{\mathbb C}\,I
&&\bigl(\because\ \blkref{complex_zero_times_is_zero}\bigr)\\
&= O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。どちらの場合も主張の右辺 ",
        math(String.raw`O`),
        " に着く。",
      ]),
      paragraph([
        "第 2 式。主張の左辺から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left[\hat\psi_\mu^\dagger, \hat\psi_\nu\right]_+
&= \left[u^{-}_\mu\hat{Z}_\mu + h\hat{Y}_\mu,\ u^{+}_\nu\hat{Z}_\nu + h\hat{Y}_\nu\right]_+
&&\bigl(\because\ \blkref{def_hat_fermi}\text{ を 2 箇所へ同時適用}\bigr)\\
&= \bigl((u^{-}_\mu u^{+}_\nu + h\,h)\,\omega\bigr)I
&&(\because\ \text{準備 2 を }u = u^{-}_\mu,\ u' = u^{+}_\nu\text{ で})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\nu \neq \bar\mu`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl((u^{-}_\mu u^{+}_\nu + h\,h)\,\omega\bigr)I
&= O
&&(\because\ \text{準備 3 を }w = u^{-}_\mu u^{+}_\nu + hh\text{ で})\\
&= \delta\,I
&&(\because\ \text{準備 3 の }\delta I = O\text{ を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\nu = \bar\mu`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl((u^{-}_\mu u^{+}_\nu + h\,h)\,\omega\bigr)I
&= 1_{\mathbb C}\,I
&&(\because\ \text{準備 5 の }(u^{-}_\mu u^{+}_\nu + hh)\,\omega = 1_{\mathbb C})\\
&= \delta\,I
&&(\because\ \delta = 1_{\mathbb C})
\end{aligned}`,
      ),
      paragraph([
        "である。どちらの場合も主張の右辺 ",
        math(String.raw`\delta_{\nu,\,\bar\mu}\,I = \delta\,I`),
        " に一致する。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " (+) の側の anticommutator_of_check_psi の証明と同じ筋で、共役添字を M_col+1−μ から 𝓜̂ の μ̄ に替えた。係数の積を求める準備 5 を、μ ∈ 𝓜̂° の場合（periodicity_of_hat_fermi と relation_of_gamma_2_general_theta による。(+) の側と同じ計算）と、零モード μ = ν = M_col の場合（係数 ±i t^{-1} の積）に分けた。M_col が偶数のときの μ = M_col/2 は μ̄ = μ となるが、μ ∈ 𝓜̂° の場合の計算にそのまま含まれる。",
      ],
    },
  },
  {
    id: "minus_sector_definition_hat_epsilon",
    kind: "definition",
    title: { tex: String.raw`\hat\varepsilon_\mu \text{（零モードを符号つきの } e(0) \text{ にした } \gamma(\theta_\mu)\text{）}` },
    labels: ["def_hat_epsilon"],
    lean: ["Ising2D.hatEpsilon", "Ising2D.hatEpsilon_of_nonzero", "Ising2D.hatEpsilon_zero_mode", "Ising2D.nonzero_index_ne_zero_mode"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_hat_index_set"),
        " の ",
        math(String.raw`\hat{\mathcal{M}}`),
        "・",
        math(String.raw`\hat{\mathcal{M}}^{\circ}`),
        " を用いる。",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " について",
      ]),
      displayMath(
        String.raw`\hat\varepsilon_\mu := \begin{cases}
\gamma(\theta_\mu) & (\mu \in \hat{\mathcal{M}}^{\circ}) \\
e(0) & (\mu = M_{\mathrm{col}})
\end{cases} \quad \in \mathbb{R}`,
      ),
      paragraph([
        "と定める（",
        math(String.raw`\gamma(\theta_\mu)`),
        " は ",
        ref("def_gamma_theta"),
        " を ",
        math(String.raw`\theta \to \theta_\mu`),
        "（",
        ref("def_theta_integer_momentum"),
        "）で読んだもの、",
        math(String.raw`e(0)`),
        " は ",
        ref("def_zero_mode_energy"),
        " の符号つきの値）。",
        math(String.raw`\hat{\mathcal{M}} = \hat{\mathcal{M}}^{\circ} \cup \{M_{\mathrm{col}}\}`),
        " で二つの場合は重ならないので、",
        math(String.raw`\hat\varepsilon_\mu`),
        " はすべての ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " でただ一つに定まる。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " では実対数による arccosh（",
        ref("def_gamma_theta"),
        "）で、",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " では実対数を含む ",
        ref("def_zero_mode_energy"),
        " で定まるので、ここで ",
        math(String.raw`\mathbb{R}`),
        " へ脱出する。",
      ]),
    ],
    proof: [],
    conversion: {
      status: "added",
      notes: [
        "2026-12-08（本文3c のレビューの直し）: commutation_V_minus_hat_psi と def_hat_Vprime がそれぞれの主張の中で同じ ε̂_μ を置いていたので、独立の定義にして両方から引くようにした。零モードの値を γ(θ_M) = |e(0)|（gamma_at_zero_mode）ではなく符号つきの e(0) にするのは、V^{(−)} = cV̂' が e(0) < 0 でも成り立つようにするためである。",
      ],
    },
  },
  {
    id: "minus_sector_claim_commutation_V_minus_hat_psi",
    kind: "claim",
    title: { tex: String.raw`V^{(-)} \text{ と } \hat\psi \text{ の交換関係}` },
    labels: ["commutation_V_minus_hat_psi"],
    lean: ["Ising2D.TVMinus_hatPsi_pair", "Ising2D.AMat_hatPmat_eq_hatPmat_hatDmat", "Ising2D.AMat_eq_hatPmat_hatDmat_mul_inv", "Ising2D.hatPmat_inv_mul_hatPmat"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）とし、",
        ref("def_hat_epsilon"),
        " の ",
        math(String.raw`\hat\varepsilon_\mu \in \mathbb{R}`),
        " を用いる。このとき",
      ]),
      displayMath(
        String.raw`T_{(V^{(-)})}\!\left(\hat\psi_\mu^\dagger\right) = \left(\exp\hat\varepsilon_\mu\right)_{\mathbb{C}}\hat\psi_\mu^\dagger,
\qquad
T_{(V^{(-)})}\!\left(\hat\psi_\mu\right) = \left(\exp(-\hat\varepsilon_\mu)\right)_{\mathbb{C}}\hat\psi_\mu`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`T_{(V^{(-)})}`),
        " は ",
        ref("def_T_V_minus"),
        "、",
        math(String.raw`\hat\psi_\mu^\dagger, \hat\psi_\mu`),
        " は ",
        ref("def_hat_fermi"),
        "、exp は実数の exp で、",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像。右辺は ",
        ref("def_matrix_scalar_multiple"),
        " のスカラー倍）。零モードでは ",
        math(String.raw`e(0)`),
        " の符号をそのまま持つ：",
        math(String.raw`e(0) < 0`),
        " なら ",
        math(String.raw`\hat\psi_{M_{\mathrm{col}}}^\dagger`),
        " の固有値 ",
        math(String.raw`\exp e(0)`),
        " は ",
        math(String.raw`1`),
        " より小さく、",
        math(String.raw`e(0) = 0`),
        " なら両方とも ",
        math(String.raw`1`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取った ",
        math(String.raw`R := \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        math(String.raw`R^\times`),
        " を用い、",
        math(String.raw`T := T_{(V^{(-)})} : R \to R`),
        " と書く。組 ",
        math(String.raw`(Y_1, Y_2) \in R \times R`),
        " と ",
        math(String.raw`l \in \{1, 2\}`),
        " について ",
        math(String.raw`\mathrm{pr}_l(Y_1, Y_2) := Y_l`),
        " と書く。",
        math(String.raw`G, H \in \mathrm{Mat}(2,\mathbb{C})`),
        " の成分を ",
        math(String.raw`g_{kl} := G_{kl}`),
        "、",
        math(String.raw`h_{kl} := H_{kl}`),
        "（",
        math(String.raw`k, l \in \{1,2\}`),
        "）と書く。組と ",
        math(String.raw`2\times 2`),
        " 行列の積は ",
        ref("def_pair_of_matrices_times_two_by_two_matrix"),
        "、組と数の列の積は ",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        "、",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の積は ",
        ref("mat_mult"),
        "、有限和は ",
        ref("def_finite_sum_of_matrices"),
        " と ",
        ref("def_finite_sum_of_complex_numbers"),
        " による。",
      ]),
      paragraph([
        "準備 1（組と ",
        math(String.raw`2\times 2`),
        " 行列の積の成分）。",
        math(String.raw`X_1, X_2 \in R`),
        "、",
        math(String.raw`G \in \mathrm{Mat}(2,\mathbb{C})`),
        "、",
        math(String.raw`l \in \{1,2\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{pr}_l\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}G\right)
&= \mathrm{pr}_l\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}\begin{pmatrix}g_{11} \\ g_{21}\end{pmatrix},\
   \begin{pmatrix}X_1, & X_2\end{pmatrix}\begin{pmatrix}g_{12} \\ g_{22}\end{pmatrix}\right)
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_two_by_two_matrix}\ (d \to 2^{M_{\mathrm{col}}},\ A \to X_1,\ B \to X_2,\ p, q, r, s \to g_{11}, g_{12}, g_{21}, g_{22})\bigr)\\
&= \begin{pmatrix}X_1, & X_2\end{pmatrix}\begin{pmatrix}g_{1l} \\ g_{2l}\end{pmatrix}
&&\bigl(\because\ \mathrm{pr}_l\text{ の定め方}\bigr)\\
&= g_{1l}X_1 + g_{2l}X_2
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)\\
&= \Bigl(\sum_{i=1}^{1} g_{il}X_i\Bigr) + g_{2l}X_2
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\text{ の }r = 1\text{ の式}\bigr)\\
&= \sum_{i=1}^{2} g_{il}X_i
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\text{ の }r+1\text{ の式}\ (r \to 1)\bigr)
\end{aligned}`),
      paragraph([
        "準備 2（結合律）。",
        math(String.raw`X_1, X_2 \in R`),
        "、",
        math(String.raw`G, H \in \mathrm{Mat}(2,\mathbb{C})`),
        "、",
        math(String.raw`l \in \{1,2\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\mathrm{pr}_l\!\left(\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}G\right)H\right)
&= \sum_{k=1}^{2} h_{kl}\,\mathrm{pr}_k\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}G\right)
&&\bigl(\because\ \text{準備 1}\ \bigl(X_k \to \mathrm{pr}_k((X_1, X_2)G),\ G \to H\bigr)\bigr)\\
&= \sum_{k=1}^{2} h_{kl}\Bigl(\sum_{i=1}^{2} g_{ik}X_i\Bigr)
&&\bigl(\because\ \text{準備 1 を }k = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \sum_{k=1}^{2} \sum_{i=1}^{2} h_{kl}\left(g_{ik}X_i\right)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples}\text{ を右辺から左辺へ、}k = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \sum_{k=1}^{2} \sum_{i=1}^{2} \left(h_{kl}g_{ik}\right)X_i
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\text{ を 4 か所へ同時適用}\bigr)\\
&= \sum_{i=1}^{2} \sum_{k=1}^{2} \left(h_{kl}g_{ik}\right)X_i
&&\bigl(\because\ \blkref{finite_double_sum_of_matrices_interchange}\bigr)\\
&= \sum_{i=1}^{2} \Bigl(\sum_{k=1}^{2} h_{kl}g_{ik}\Bigr)X_i
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\text{ を }i = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \sum_{i=1}^{2} \Bigl(\sum_{k=1}^{2} g_{ik}h_{kl}\Bigr)X_i
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律を 4 か所へ同時適用}\bigr)\\
&= \sum_{i=1}^{2} (GH)_{il}\,X_i
&&\bigl(\because\ \blkref{mat_mult}\text{ を }i = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \mathrm{pr}_l\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}\left(GH\right)\right)
&&\bigl(\because\ \text{準備 1 を右辺から左辺へ}\ (G \to GH)\bigr)
\end{aligned}`),
      paragraph(["であり、組は二つの成分で定まるので"]),
      displayMath(String.raw`\begin{aligned}
\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}G\right)H
&= \left(\mathrm{pr}_1\!\left(\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}G\right)H\right),\
   \mathrm{pr}_2\!\left(\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}G\right)H\right)\right)
&&\bigl(\because\ \mathrm{pr}_1, \mathrm{pr}_2\text{ の定め方}\bigr)\\
&= \left(\mathrm{pr}_1\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}\left(GH\right)\right),\
   \mathrm{pr}_2\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}\left(GH\right)\right)\right)
&&\bigl(\because\ \text{上の鎖を }l = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \begin{pmatrix}X_1, & X_2\end{pmatrix}\left(GH\right)
&&\bigl(\because\ \mathrm{pr}_1, \mathrm{pr}_2\text{ の定め方}\bigr)
\end{aligned}`),
      paragraph([
        "準備 3（",
        math(String.raw`T`),
        " を組へ当てる）。",
        ref("V_minus_factors_invertible"),
        " により ",
        math(String.raw`V^{(-)} \in R^\times`),
        "、",
        ref("T_V_minus_is_conjugation"),
        " により写像として ",
        math(String.raw`T = T_{V^{(-)}}`),
        " である。",
        math(String.raw`X_1, X_2 \in R`),
        "、",
        math(String.raw`G \in \mathrm{Mat}(2,\mathbb{C})`),
        "、",
        math(String.raw`l \in \{1,2\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
T\!\left(\mathrm{pr}_l\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}G\right)\right)
&= T\!\left(g_{1l}X_1 + g_{2l}X_2\right)
&&\bigl(\because\ \text{準備 1 の第 1 式から第 4 式まで}\bigr)\\
&= T_{V^{(-)}}\!\left(g_{1l}X_1 + g_{2l}X_2\right)
&&\bigl(\because\ \blkref{T_V_minus_is_conjugation}\bigr)\\
&= g_{1l}\,T_{V^{(-)}}(X_1) + g_{2l}\,T_{V^{(-)}}(X_2)
&&\bigl(\because\ \blkref{linearity_of_T}\ (M \to M_{\mathrm{col}},\ g \to V^{(-)},\ a \to g_{1l},\ b \to g_{2l},\ X \to X_1,\ W \to X_2)\bigr)\\
&= g_{1l}\,T(X_1) + g_{2l}\,T(X_2)
&&\bigl(\because\ \blkref{T_V_minus_is_conjugation}\text{ を 2 か所へ同時適用}\bigr)\\
&= \mathrm{pr}_l\!\left(\begin{pmatrix}T(X_1), & T(X_2)\end{pmatrix}G\right)
&&\bigl(\because\ \text{準備 1 の第 1 式から第 4 式までを右辺から左辺へ}\ (X_i \to T(X_i))\bigr)
\end{aligned}`),
      paragraph(["であり、組は二つの成分で定まるので"]),
      displayMath(String.raw`\begin{aligned}
\left(T\!\left(\mathrm{pr}_1\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}G\right)\right),\
T\!\left(\mathrm{pr}_2\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}G\right)\right)\right)
&= \left(\mathrm{pr}_1\!\left(\begin{pmatrix}T(X_1), & T(X_2)\end{pmatrix}G\right),\
   \mathrm{pr}_2\!\left(\begin{pmatrix}T(X_1), & T(X_2)\end{pmatrix}G\right)\right)
&&\bigl(\because\ \text{上の鎖を }l = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \begin{pmatrix}T(X_1), & T(X_2)\end{pmatrix}G
&&\bigl(\because\ \mathrm{pr}_1, \mathrm{pr}_2\text{ の定め方}\bigr)
\end{aligned}`),
      paragraph([
        "準備 4（",
        math(String.raw`A(\theta_\mu)`),
        " の対角化）。",
        ref("def_hat_P"),
        " の ",
        math(String.raw`\hat{P}_\mu`),
        " と",
      ]),
      displayMath(String.raw`\hat{D}_\mu := \begin{pmatrix} \bigl(\exp\hat\varepsilon_\mu\bigr)_{\mathbb{C}} & 0_{\mathbb{C}} \\ 0_{\mathbb{C}} & \bigl(\exp(-\hat\varepsilon_\mu)\bigr)_{\mathbb{C}} \end{pmatrix} \in \mathrm{Mat}(2,\mathbb{C})`),
      paragraph([
        "を用いる。",
        math(String.raw`\hat{P}_\mu`),
        " は ",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`1`),
        " に取ったときの ",
        math(String.raw`R^{\times}`),
        " の元（",
        math(String.raw`\mathrm{Mat}(2^1,\mathbb{C}) = \mathrm{Mat}(2,\mathbb{C})`),
        "）で、その逆元 ",
        math(String.raw`\hat{P}_\mu^{-1}`),
        " は ",
        math(String.raw`\hat{P}_\mu^{-1}\hat{P}_\mu = I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " を満たし、",
      ]),
      displayMath(String.raw`A(\theta_\mu) = \left(\hat{P}_\mu\hat{D}_\mu\right)\hat{P}_\mu^{-1}`),
      paragraph([
        "が成り立つ。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " のときは、",
        ref("gamma_2_theta_integer_momentum_nonzero"),
        " により ",
        math(String.raw`\gamma_2(\theta_\mu) \neq 0_{\mathbb{C}}`),
        " なので ",
        ref("def_Q_mu_integer_momentum"),
        " の ",
        math(String.raw`Q_\mu`),
        " は ",
        ref("def_P_A_general_theta"),
        " の ",
        math(String.raw`P_A(\theta_\mu) = \hat{P}_\mu`),
        " であり、",
        ref("diagonalization_of_A_theta_integer_momentum"),
        " の対角行列は ",
        math(String.raw`\hat\varepsilon_\mu = \gamma(\theta_\mu)`),
        "（",
        ref("def_hat_epsilon"),
        "）の ",
        math(String.raw`\hat{D}_\mu`),
        " である（",
        ref("diagonalization_of_A_theta_integer_momentum"),
        " の右辺の読みは ",
        ref("diagonalization_P_D_general_theta"),
        " と同じく ",
        math(String.raw`(Q_\mu D)Q_\mu^{-1}`),
        " で、非対角の 0 は ",
        math(String.raw`0_{\mathbb C}`),
        "、対角成分は ",
        ref("inclusion_rr_to_cc"),
        " の像と読む）。",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " のときは、",
        ref("def_zero_mode_P0"),
        " の ",
        math(String.raw`P_0 = \hat{P}_{M_{\mathrm{col}}}`),
        "、",
        ref("def_zero_mode_D0"),
        " の ",
        math(String.raw`D_0`),
        " が ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        "（",
        ref("def_hat_epsilon"),
        "）の ",
        math(String.raw`\hat{D}_{M_{\mathrm{col}}}`),
        " で、",
        ref("diagonalization_of_A_theta_zero_mode_signed"),
        " が ",
        ref("def_zero_mode_R0"),
        " の ",
        math(String.raw`R_0`),
        " について ",
        math(String.raw`P_0^{-1} = R_0`),
        " と ",
        math(String.raw`R_0P_0 = I_2`),
        " を与える。以下の ",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列 ",
        math(String.raw`O \in R`),
        " である。",
      ]),
      paragraph([
        "非零モードでは ",
        ref("diagonalization_P_D_general_theta"),
        " より ",
        math(String.raw`\det\hat{P}_\mu\neq0_{\mathbb C}`),
        " である。",
        ref("two_sided_inverse_of_two_by_two_with_nonzero_det"),
        " を ",
        math(String.raw`B\to\hat{P}_\mu`),
        " で引き、",
      ]),
      displayMath(String.raw`h_\mu:= (\det\hat{P}_\mu)^{-1}\operatorname{adj}(\hat{P}_\mu),\qquad
\hat{P}_\mu h_\mu=I_{\mathrm{Mat}(2,\mathbb C)},\qquad
h_\mu\hat{P}_\mu=I_{\mathrm{Mat}(2,\mathbb C)}`),
      paragraph(["と置く。逆元の一意性を使う箇所は次の鎖である。"]),
      displayMath(String.raw`\begin{aligned}
\hat{P}_\mu^{-1}
&=\hat{P}_\mu^{-1}I_{\mathrm{Mat}(2,\mathbb C)}
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\text{ を右辺から左辺へ}\bigr)\\
&=\hat{P}_\mu^{-1}(\hat{P}_\mu h_\mu)
&&\bigl(\because\ \blkref{two_sided_inverse_of_two_by_two_with_nonzero_det}\text{ の }\hat{P}_\mu h_\mu=I\bigr)\\
&=(\hat{P}_\mu^{-1}\hat{P}_\mu)h_\mu
&&\bigl(\because\ \blkref{mat_mult_associative}\text{ を右辺から左辺へ}\bigr)\\
&=I_{\mathrm{Mat}(2,\mathbb C)}h_\mu
&&\bigl(\because\ \blkref{def_invertible_elements_of_R}\text{ の }\hat{P}_\mu^{-1}\hat{P}_\mu=I\bigr)\\
&=h_\mu
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr).
\end{aligned}`),
      paragraph(["したがって、非零モードの逆元の消去は"]),
      displayMath(String.raw`\begin{aligned}
\hat{P}_\mu^{-1}\hat{P}_\mu
&=h_\mu\hat{P}_\mu
&&\bigl(\because\ \text{上の鎖}\bigr)\\
&=I_{\mathrm{Mat}(2,\mathbb C)}
&&\bigl(\because\ \blkref{two_sided_inverse_of_two_by_two_with_nonzero_det}\text{ の }h_\mu\hat{P}_\mu=I\bigr).
\end{aligned}`),
      paragraph([
        "本体。",
        ref("def_hat_fermi"),
        " の ",
        math(String.raw`\left(\hat\psi_\mu^\dagger, \hat\psi_\mu\right) := \left(\hat{Z}_\mu, \hat{Y}_\mu\right)\hat{P}_\mu`),
        " から ",
        math(String.raw`\hat\psi_\mu^\dagger = \mathrm{pr}_1\!\left((\hat{Z}_\mu, \hat{Y}_\mu)\hat{P}_\mu\right)`),
        "、",
        math(String.raw`\hat\psi_\mu = \mathrm{pr}_2\!\left((\hat{Z}_\mu, \hat{Y}_\mu)\hat{P}_\mu\right)`),
        " である。",
      ]),
      displayMath(String.raw`\begin{aligned}
\begin{pmatrix}T(\hat\psi_\mu^\dagger), & T(\hat\psi_\mu)\end{pmatrix}
&= \left(T\!\left(\mathrm{pr}_1\!\left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\hat{P}_\mu\right)\right),\
   T\!\left(\mathrm{pr}_2\!\left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\hat{P}_\mu\right)\right)\right)
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)\\
&= \begin{pmatrix}T(\hat{Z}_\mu), & T(\hat{Y}_\mu)\end{pmatrix}\hat{P}_\mu
&&\bigl(\because\ \text{準備 3}\ (X_1 \to \hat{Z}_\mu,\ X_2 \to \hat{Y}_\mu,\ G \to \hat{P}_\mu)\bigr)\\
&= \left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}A(\theta_\mu)\right)\hat{P}_\mu
&&\bigl(\because\ \blkref{T_V_minus_hat_Z_Y}\bigr)\\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\left(A(\theta_\mu)\hat{P}_\mu\right)
&&\bigl(\because\ \text{準備 2}\ (G \to A(\theta_\mu),\ H \to \hat{P}_\mu)\bigr)\\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \left(\left(\left(\hat{P}_\mu\hat{D}_\mu\right)\hat{P}_\mu^{-1}\right)\hat{P}_\mu\right)
&&(\because\ \text{準備 4})\\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \left(\left(\hat{P}_\mu\hat{D}_\mu\right)\left(\hat{P}_\mu^{-1}\hat{P}_\mu\right)\right)
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m, n, p, q \to 2)\bigr)\\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}
   \left(\left(\hat{P}_\mu\hat{D}_\mu\right)I_{\mathrm{Mat}(2,\mathbb{C})}\right)
&&(\because\ \text{準備 4 の}\ \hat{P}_\mu^{-1}\hat{P}_\mu = I_{\mathrm{Mat}(2,\mathbb{C})})\\
&= \begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\left(\hat{P}_\mu\hat{D}_\mu\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2)\bigr)\\
&= \left(\begin{pmatrix}\hat{Z}_\mu, & \hat{Y}_\mu\end{pmatrix}\hat{P}_\mu\right)\hat{D}_\mu
&&\bigl(\because\ \text{準備 2}\ (G \to \hat{P}_\mu,\ H \to \hat{D}_\mu)\text{ を右辺から左辺へ}\bigr)\\
&= \begin{pmatrix}\hat\psi_\mu^\dagger, & \hat\psi_\mu\end{pmatrix}\hat{D}_\mu
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)\\
&= \left(\mathrm{pr}_1\!\left(\begin{pmatrix}\hat\psi_\mu^\dagger, & \hat\psi_\mu\end{pmatrix}\hat{D}_\mu\right),\
   \mathrm{pr}_2\!\left(\begin{pmatrix}\hat\psi_\mu^\dagger, & \hat\psi_\mu\end{pmatrix}\hat{D}_\mu\right)\right)
&&\bigl(\because\ \mathrm{pr}_1, \mathrm{pr}_2\text{ の定め方}\bigr)\\
&= \left((\hat{D}_\mu)_{11}\hat\psi_\mu^\dagger + (\hat{D}_\mu)_{21}\hat\psi_\mu,\
   (\hat{D}_\mu)_{12}\hat\psi_\mu^\dagger + (\hat{D}_\mu)_{22}\hat\psi_\mu\right)
&&\bigl(\because\ \text{準備 1 の第 1 式から第 4 式までを }l = 1, 2\text{ の 2 か所へ同時適用}\ (X_1 \to \hat\psi_\mu^\dagger,\ X_2 \to \hat\psi_\mu,\ G \to \hat{D}_\mu)\bigr)\\
&= \left(\bigl(\exp\hat\varepsilon_\mu\bigr)_{\mathbb{C}}\hat\psi_\mu^\dagger + 0_{\mathbb{C}}\hat\psi_\mu,\
   0_{\mathbb{C}}\hat\psi_\mu^\dagger + \bigl(\exp(-\hat\varepsilon_\mu)\bigr)_{\mathbb{C}}\hat\psi_\mu\right)
&&(\because\ \text{準備 4 の}\ \hat{D}_\mu\ \text{の成分})\\
&= \left(\bigl(\exp\hat\varepsilon_\mu\bigr)_{\mathbb{C}}\hat\psi_\mu^\dagger + O,\
   O + \bigl(\exp(-\hat\varepsilon_\mu)\bigr)_{\mathbb{C}}\hat\psi_\mu\right)
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m, n \to 2^{M_{\mathrm{col}}})\text{ を 2 か所へ同時適用}\bigr)\\
&= \left(\bigl(\exp\hat\varepsilon_\mu\bigr)_{\mathbb{C}}\hat\psi_\mu^\dagger,\
   O + \bigl(\exp(-\hat\varepsilon_\mu)\bigr)_{\mathbb{C}}\hat\psi_\mu\right)
&&\bigl(\because\ \blkref{matrix_plus_zero_matrix}\ (m, n \to 2^{M_{\mathrm{col}}})\bigr)\\
&= \left(\bigl(\exp\hat\varepsilon_\mu\bigr)_{\mathbb{C}}\hat\psi_\mu^\dagger,\
   \bigl(\exp(-\hat\varepsilon_\mu)\bigr)_{\mathbb{C}}\hat\psi_\mu\right)
&&\bigl(\because\ \blkref{zero_matrix_plus_matrix}\ (m, n \to 2^{M_{\mathrm{col}}})\bigr)
\end{aligned}`),
      paragraph(["両辺の第 1 成分と第 2 成分を取り出して"]),
      displayMath(String.raw`\begin{aligned}
T(\hat\psi_\mu^\dagger)
&= \mathrm{pr}_1\!\left(T(\hat\psi_\mu^\dagger), T(\hat\psi_\mu)\right)
&&\bigl(\because\ \mathrm{pr}_1\text{ の定め方}\bigr)\\
&= \mathrm{pr}_1\!\left(\bigl(\exp\hat\varepsilon_\mu\bigr)_{\mathbb{C}}\hat\psi_\mu^\dagger,\ \bigl(\exp(-\hat\varepsilon_\mu)\bigr)_{\mathbb{C}}\hat\psi_\mu\right)
&&\bigl(\because\ \text{本体の鎖}\bigr)\\
&= \bigl(\exp\hat\varepsilon_\mu\bigr)_{\mathbb{C}}\hat\psi_\mu^\dagger
&&\bigl(\because\ \mathrm{pr}_1\text{ の定め方}\bigr),\\[4pt]
T(\hat\psi_\mu)
&= \mathrm{pr}_2\!\left(T(\hat\psi_\mu^\dagger), T(\hat\psi_\mu)\right)
&&\bigl(\because\ \mathrm{pr}_2\text{ の定め方}\bigr)\\
&= \mathrm{pr}_2\!\left(\bigl(\exp\hat\varepsilon_\mu\bigr)_{\mathbb{C}}\hat\psi_\mu^\dagger,\ \bigl(\exp(-\hat\varepsilon_\mu)\bigr)_{\mathbb{C}}\hat\psi_\mu\right)
&&\bigl(\because\ \text{本体の鎖}\bigr)\\
&= \bigl(\exp(-\hat\varepsilon_\mu)\bigr)_{\mathbb{C}}\hat\psi_\mu
&&\bigl(\because\ \mathrm{pr}_2\text{ の定め方}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`\mathbb{R}`),
        " を使うのは ",
        math(String.raw`\hat\varepsilon_\mu`),
        " と ",
        math(String.raw`\exp(\pm\hat\varepsilon_\mu)`),
        " が実数であるところだけで（",
        math(String.raw`\gamma`),
        " は ",
        ref("def_gamma_theta"),
        " の arccosh、",
        math(String.raw`e(0)`),
        " は ",
        ref("def_zero_mode_energy"),
        " の実数、exp は実数の指数評価）、どちらも ",
        ref("inclusion_rr_to_cc"),
        " の像として ",
        math(String.raw`\mathbb{C}`),
        " のスカラー倍に入る。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " (+) の側の commutation_V_plus_check_psi の証明（準備 1〜3 と本体の鎖）と同じ筋で、T_{(V^{(+)})}・Ž_μ・Y̌_μ・P̌_μ を T_{(V^{(−)})}・Ẑ_μ・Ŷ_μ・P̂_μ に替えた。準備 4 は、μ ∈ 𝓜̂° では diagonalization_of_A_theta_integer_momentum（Q_μ = P_A(θ_μ)）、零モードでは diagonalization_of_A_theta_zero_mode_signed（P_0, D_0）を引く。ノートの V ψ_μ V^{-1} = e^{±γ(θ_μ)} ψ_μ は零モードを除いていたが、零モードを e^{±e(0)}（e(0) の符号つき）として含めた。",
      ],
    },
  },
  {
    id: "minus_sector_definition_hat_Vprime",
    kind: "definition",
    title: { tex: String.raw`\hat{V}' \text{ の定義}` },
    labels: ["def_hat_Vprime"],
    lean: ["Ising2D.HatFermiSetup.Vprime", "Ising2D.HatFermiSetup.Xop", "Ising2D.HatFermiSetup.VprimeUnits", "Ising2D.HatFermiSetup.Vprime_mul_exp_neg_Xop", "Ising2D.HatFermiSetup.exp_neg_Xop_mul_Vprime"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもと ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "（",
        ref("def_identity_matrix"),
        "）と書く。",
        ref("def_hat_index_set"),
        " の ",
        math(String.raw`\hat{\mathcal{M}}`),
        "・",
        math(String.raw`\hat{\mathcal{M}}^{\circ}`),
        "・共役添字 ",
        math(String.raw`\bar\mu`),
        " と、",
        ref("def_hat_epsilon"),
        " の ",
        math(String.raw`\hat\varepsilon_\mu \in \mathbb{R}`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "）を用いる。",
      ]),
      displayMath(
        String.raw`\hat{X} := \sum_{\mu \in \hat{\mathcal{M}}} \left(\hat\varepsilon_\mu\right)_{\mathbb{C}}
\left(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu} - \left(\tfrac12\right)_{\mathbb{C}} I\right)
\ \in\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C}),
\qquad
\hat{V}' := \exp\!\left(\hat{X}\right)`,
      ),
      paragraph([
        "と定める。",
        math(String.raw`\hat\varepsilon_\mu`),
        " は ",
        ref("def_hat_epsilon"),
        " で ",
        math(String.raw`\mathbb{R}`),
        " へ脱出して定めた実数である。",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像、",
        math(String.raw`\hat\psi_\mu^\dagger, \hat\psi_\mu`),
        " は ",
        ref("def_hat_fermi"),
        "、スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "、差は ",
        ref("def_matrix_difference"),
        "、和は ",
        ref("def_finite_sum_of_matrices"),
        "、",
        math(String.raw`\exp`),
        " は ",
        ref("def_exp"),
        " である。",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取った ",
        math(String.raw`R := \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用いる。",
        ref("inclusion_rr_to_cc"),
        " の略記に従い、以降の本文はこの ",
        math(String.raw`\hat{X}`),
        " を ",
        math(String.raw`\sum_{\mu \in \hat{\mathcal{M}}} \hat\varepsilon_\mu\left(\hat\psi_\mu^\dagger\hat\psi_{\bar\mu} - \tfrac12 I\right)`),
        " とも書く（実数 ",
        math(String.raw`\hat\varepsilon_\mu`),
        "・",
        math(String.raw`\tfrac12`),
        " によるスカラー倍は、像 ",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " によるスカラー倍を表す）。次が成り立つ。",
      ]),
      list([
        [
          "(1) **和の範囲に例外は要らない。** ",
          ref("def_hat_index_set"),
          " の共役添字の閉性より ",
          math(String.raw`\mu \in \hat{\mathcal{M}} \implies \bar\mu \in \hat{\mathcal{M}}`),
          " なので、",
          ref("def_hat_fermi"),
          " により ",
          math(String.raw`\hat\psi_\mu^\dagger`),
          " と ",
          math(String.raw`\hat\psi_{\bar\mu}`),
          " はともに定義されており、",
          math(String.raw`\mu \in \hat{\mathcal{M}}`),
          " のすべての項が ",
          math(String.raw`R`),
          " の元である。したがって ",
          math(String.raw`\hat{X} \in R`),
          "。",
        ],
        [
          "(2) ",
          math(String.raw`\hat{V}' \in R^\times`),
          " であり ",
          math(String.raw`\left(\hat{V}'\right)^{-1} = \exp(-\hat{X})`),
          "（",
          math(String.raw`-\hat{X}`),
          " は ",
          ref("def_matrix_negation"),
          "）。したがって ",
          ref("def_T_g"),
          "（",
          math(String.raw`M \to M_{\mathrm{col}}`),
          "）の ",
          math(String.raw`T_{(\hat{V}')}(W) := \hat{V}'\,W\,\left(\hat{V}'\right)^{-1}`),
          " が定義される。",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " を任意に取り、",
        math(String.raw`\nu := \bar\mu \in \mathbb{Z}`),
        " と置く。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
&\nu \in \hat{\mathcal{M}}
   &&\bigl(\because\ \blkref{def_hat_index_set}\ \text{の共役添字の閉性}\bigr) \\
&\hat\psi_\mu^\dagger \in R
   &&\bigl(\because\ \blkref{def_hat_fermi}\ (\mu \in \hat{\mathcal{M}})\bigr) \\
&\hat\psi_\nu \in R
   &&\bigl(\because\ \blkref{def_hat_fermi}\ (\mu \to \nu.\ \nu \in \hat{\mathcal{M}}\ \text{は 1 行目})\bigr) \\
&\hat\psi_\mu^\dagger\,\hat\psi_\nu \in R
   &&\bigl(\because\ \blkref{mat_mult}\ (2^{M_{\mathrm{col}}} \times 2^{M_{\mathrm{col}}}\ \text{と}\ 2^{M_{\mathrm{col}}} \times 2^{M_{\mathrm{col}}}\ \text{の積})\bigr) \\
&I \in R
   &&\bigl(\because\ \blkref{def_identity_matrix}\bigr) \\
&\left(\tfrac12\right)_{\mathbb{C}} \in \mathbb{C}
   &&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ (\tfrac12 \in \mathbb{R}\ \text{は}\ \mathbb{R}\ \text{における}\ 2\ \text{の逆元})\bigr) \\
&\left(\tfrac12\right)_{\mathbb{C}} I \in R
   &&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\bigr) \\
&\hat\psi_\mu^\dagger\,\hat\psi_\nu - \left(\tfrac12\right)_{\mathbb{C}} I \in R
   &&\bigl(\because\ \blkref{def_matrix_difference}\bigr) \\
&\hat\varepsilon_\mu \in \mathbb{R}
   &&\bigl(\because\ \blkref{def_hat_epsilon}\bigr) \\
&\left(\hat\varepsilon_\mu\right)_{\mathbb{C}} \in \mathbb{C}
   &&\bigl(\because\ \blkref{inclusion_rr_to_cc}\bigr) \\
&\left(\hat\varepsilon_\mu\right)_{\mathbb{C}}
\left(\hat\psi_\mu^\dagger\,\hat\psi_\nu - \left(\tfrac12\right)_{\mathbb{C}} I\right) \in R
   &&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\bigr)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " は任意だったので、",
      ]),
      displayMath(
        String.raw`\hat{X} \in R
\qquad\bigl(\because\ \blkref{def_finite_sum_of_matrices}\ (m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X_j \to \text{上の最終行の}\ \mu = j\ \text{の項})\bigr)`,
      ),
      paragraph([
        "(2) ",
        math(String.raw`-\hat{X} \in R`),
        "（",
        ref("def_matrix_negation"),
        "）と ",
        math(String.raw`\exp(\pm\hat{X}) \in R`),
        "（",
        ref("def_exp"),
        "）を用いる。",
        math(String.raw`\exp`),
        " は級数の極限なので、ここで ",
        math(String.raw`\mathbb{R}`),
        " へ脱出する（",
        ref("exp_of_negative_is_left_inverse"),
        "）。",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{V}'\exp(-\hat{X})
&=\exp(\hat{X})\exp(-\hat{X})
&&(\because\ \hat{V}'\ \text{の定義})\\
&=\exp(-(-\hat{X}))\exp(-\hat{X})
&&\bigl(\because\ \blkref{matrix_double_negation}\ (m\to 2^{M_{\mathrm{col}}},\ n\to 2^{M_{\mathrm{col}}},\ A\to \hat{X})\bigr)\\
&=I
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to -\hat{X})\bigr),\\[2mm]
\exp(-\hat{X})\,\hat{V}'
&=\exp(-\hat{X})\exp(\hat{X})
&&(\because\ \hat{V}'\ \text{の定義})\\
&=I
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to \hat{X})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
&\hat{V}' \in R^\times
   &&\bigl(\because\ \text{上の二つの積},\ \blkref{def_invertible_elements_of_R}\ (M\to M_{\mathrm{col}},\ g\to \hat{V}',\ h\to \exp(-\hat{X}))\bigr) \\
&\left(\hat{V}'\right)^{-1} = \exp(-\hat{X})
   &&\bigl(\because\ \text{上の二つの積},\ \blkref{def_invertible_elements_of_R}\ (h\ \text{はただ 1 つに定まり}\ g^{-1}\ \text{と書く})\bigr) \\
&T_{(\hat{V}')}:R\to R,\ W\mapsto \hat{V}'\,W\,\left(\hat{V}'\right)^{-1}\ \text{が定義される}
   &&\bigl(\because\ \blkref{def_T_g}\ (M\to M_{\mathrm{col}},\ g\to \hat{V}')\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " (+) の側の def_check_Vprime と同じ形で、Ž_μ・Y̌_μ・ψ̌・共役添字 M+1−μ・γ(θ̃_μ) を Ẑ_μ・Ŷ_μ・ψ̂・𝓜̂ の μ̄・ε̂_μ に替えた。ノートの V' := exp(Σ γ(θ_μ)(ψ_μ^†ψ_{−μ} − ½I)) は零モードを除いて和をとっていたが、零モードの項を符号つきの e(0) を係数として含め、和を 𝓜̂ の全体に渡らせた（(+) の側の和が 𝓜̌ の全体に渡るのと同じ）。e(0) < 0 では零モードの項が T_{(V̂')}(ψ̂_M^†) = e^{e(0)}ψ̂_M^† を与え、commutation_V_minus_hat_psi の零モードの固有値と一致する。",
        "2026-12-13: どのブロックも使わない (3)（X̂ を 𝓜̂° の項と零モードの項に分けた表示）とその証明の段を、参照用ノート note_minus_sector_definition_hat_Vprime_unused_item_split_sum へ移した。(1)（X̂ が R の元として定まること）は定めた対象の前提なので残した。(1)(2) の番号は変えていない。",
      ],
    },
  },
  {
    id: "minus_sector_claim_action_of_T_hat_Vprime_on_hat_psi",
    kind: "claim",
    title: { tex: String.raw`T_{(\hat{V}')} \text{ の } \hat\psi \text{ への作用}` },
    labels: ["action_of_T_hat_Vprime_on_hat_psi"],
    lean: ["Ising2D.HatFermiSetup.TVprime_psi_pair", "Ising2D.HatFermiSetup.lie_Xop_psiDag", "Ising2D.HatFermiSetup.lie_Xop_psi", "Ising2D.HatFermiSetup.lie_nOp_psiDag", "Ising2D.HatFermiSetup.lie_nOp_psi", "Ising2D.HatFermiSetup.hatEpsilon_conj"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        "、",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）について",
      ]),
      displayMath(
        String.raw`T_{(\hat{V}')}\!\left(\hat\psi_\mu^\dagger\right) = \left(\exp(+\hat\varepsilon_\mu)\right)_{\mathbb{C}}\hat\psi_\mu^\dagger,
\qquad
T_{(\hat{V}')}\!\left(\hat\psi_\mu\right) = \left(\exp(-\hat\varepsilon_\mu)\right)_{\mathbb{C}}\hat\psi_\mu`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`T_{(\hat{V}')}`),
        " は ",
        ref("def_hat_Vprime"),
        " (2)、",
        math(String.raw`\hat\psi_\mu^\dagger, \hat\psi_\mu`),
        " は ",
        ref("def_hat_fermi"),
        "、",
        math(String.raw`\hat\varepsilon_\mu \in \mathbb{R}`),
        " は ",
        ref("def_hat_epsilon"),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " では ",
        math(String.raw`\gamma(\theta_\mu)`),
        "、零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " では符号つきの ",
        math(String.raw`e(0)`),
        "）、exp は実数の exp（",
        ref("def_scalar_exp"),
        "）で、",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像。右辺は ",
        ref("def_matrix_scalar_multiple"),
        " のスカラー倍）。",
        math(String.raw`\hat\varepsilon_\mu`),
        " は実対数（arccosh と ",
        ref("def_zero_mode_energy"),
        "）で、exp の値と ",
        math(String.raw`\exp(\pm\hat{X})`),
        " は級数の極限で定まるので、ここで ",
        math(String.raw`\mathbb{R}`),
        " へ脱出している。",
      ]),
    ],
    proof: [
      paragraph([
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取った ",
        math(String.raw`R := \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を用い、",
        math(String.raw`I := I_{R}`),
        "（",
        ref("def_identity_matrix"),
        "）、",
        math(String.raw`O \in R`),
        "（",
        ref("def_zero_matrix"),
        "）、",
        math(String.raw`T := T_{(\hat{V}')}`),
        " と書く。行列の積は ",
        ref("mat_mult"),
        "、和は ",
        ref("def_matrix_sum"),
        "、差は ",
        ref("def_matrix_difference"),
        "、符号反転は ",
        ref("def_matrix_negation"),
        "、スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "、",
        math(String.raw`\hat{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        " 上の和は ",
        ref("def_finite_sum_of_matrices"),
        " の ",
        math(String.raw`r = M_{\mathrm{col}}`),
        " の有限和、交換子は ",
        ref("def_ad_X_matrix"),
        " の ",
        math(String.raw`[A, B] := AB - BA`),
        "、反交換子は ",
        ref("def_matrix_anticommutator"),
        "、",
        math(String.raw`\delta \in \mathbb{C}`),
        " は ",
        ref("def_kronecker_delta"),
        "、",
        math(String.raw`\mathbb{C}`),
        " の差は ",
        ref("def_complex_difference"),
        " による。",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " について ",
        ref("def_hat_index_set"),
        " の共役添字の閉性より ",
        math(String.raw`\bar\nu \in \hat{\mathcal{M}}`),
        " である。さらに ",
        ref("def_hat_index_set"),
        " の共役添字の対合より ",
        math(String.raw`\bar{\bar\nu} = \nu`),
        " である。したがって（対合を両辺の添字に使って）",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        " について ",
        math(String.raw`\bar\nu = \bar\mu \implies \nu = \bar{\bar\nu} = \bar{\bar\mu} = \mu`),
        "、",
        math(String.raw`\bar\nu = \mu \implies \nu = \bar{\bar\nu} = \bar\mu`),
        "、",
        math(String.raw`\nu = \bar\mu \implies \bar\nu = \bar{\bar\mu} = \mu`),
        " である。",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " について",
      ]),
      displayMath(String.raw`g_\nu := \left(\hat\varepsilon_\nu\right)_{\mathbb{C}} \in \mathbb{C},
\qquad
P_\nu := \hat\psi_\nu^\dagger\,\hat\psi_{\bar\nu} \in R,
\qquad
U := \left(\tfrac12\right)_{\mathbb{C}} I \in R`),
      paragraph([
        "と置く。",
        ref("def_hat_Vprime"),
        " より ",
        math(String.raw`\hat{X} = \sum_{\nu \in \hat{\mathcal{M}}} g_\nu\left(P_\nu - U\right)`),
        "、",
        math(String.raw`\hat{V}' = \exp(\hat{X})`),
        "、同 (2) より ",
        math(String.raw`\left(\hat{V}'\right)^{-1} = \exp(-\hat{X})`),
        "、",
        math(String.raw`T(W) = \left(\hat{V}'W\right)\left(\hat{V}'\right)^{-1}`),
        "（",
        math(String.raw`W \in R`),
        "）である。冪は ",
        ref("def_exp"),
        " (1) の ",
        math(String.raw`A^0 := I`),
        "、",
        math(String.raw`A^{m+1} := A^m A`),
        " により、",
        math(String.raw`A \in R`),
        "、",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        " について部分和を ",
        math(String.raw`S_N(A) := \sum_{m=0}^{N}\left(\tfrac{1}{m!}\right)_{\mathbb{C}}A^m`),
        "（",
        ref("def_finite_sum_of_matrices_from_index_zero"),
        "）と置く。",
        ref("def_exp"),
        " (1) より ",
        math(String.raw`\exp(A)`),
        " は ",
        math(String.raw`S_N(A)`),
        " の ",
        math(String.raw`N \to \infty`),
        " での極限である。",
      ]),
      paragraph([
        "準備 1（スカラー行列は任意の元と可換）。",
        math(String.raw`c \in \mathbb{C}`),
        "、",
        math(String.raw`W \in R`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
(cI)W - W(cI)
&= [cI, W]
&&\bigl(\because\ \blkref{def_ad_X_matrix}\bigr)\\
&= O
&&\bigl(\because\ \blkref{scalar_identity_commutes}\ (n \to 2^{M_{\mathrm{col}}},\ A \to W)\bigr)
\end{aligned}`),
      paragraph([
        "であるから、",
        ref("matrix_difference_zero_iff_equal"),
        " より ",
        math(String.raw`(cI)W = W(cI)`),
        " である。",
      ]),
      paragraph([
        "準備 2（差と積）。",
        math(String.raw`A, B, C \in R`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
(A - B)C
&= \left(A + (-B)\right)C
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\bigr)\\
&= AC + (-B)C
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= AC + \left(-(BC)\right)
&&\bigl(\because\ \blkref{negation_factors_out_of_left_factor}\bigr)\\
&= AC - BC
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
C(A - B)
&= C\left(A + (-B)\right)
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\bigr)\\
&= CA + C(-B)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\bigr)\\
&= CA + \left(-(CB)\right)
&&\bigl(\because\ \blkref{negation_factors_out_of_right_factor}\bigr)\\
&= CA - CB
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\bigr)
\end{aligned}`),
      paragraph([
        "準備 3（差の打ち消し）。",
        math(String.raw`A, B, C \in R`),
        "、",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\left((A - B) - (C - B)\right)_{kl}
&= (A - B)_{kl} - (C - B)_{kl}
&&\bigl(\because\ \blkref{def_matrix_difference}\bigr)\\
&= \left(A_{kl} - B_{kl}\right) - \left(C_{kl} - B_{kl}\right)
&&\bigl(\because\ \blkref{def_matrix_difference}\ \text{を 2 か所へ同時適用}\bigr)\\
&= \left(A_{kl} - B_{kl}\right) + \left(-\left(C_{kl} - B_{kl}\right)\right)
&&\bigl(\because\ \blkref{def_complex_difference}\ (z \to A_{kl} - B_{kl},\ w \to C_{kl} - B_{kl})\bigr)\\
&= \left(A_{kl} - B_{kl}\right) + \left(B_{kl} - C_{kl}\right)
&&\bigl(\because\ \blkref{reversed_difference_is_negation_of_difference_in_cc}\ (a \to C_{kl},\ b \to B_{kl})\ \text{を右辺から左辺へ}\bigr)\\
&= \left(A_{kl} + (-B_{kl})\right) + \left(B_{kl} + (-C_{kl})\right)
&&\bigl(\because\ \blkref{def_complex_difference}\ \text{を 2 か所へ同時適用}\bigr)\\
&= A_{kl} + \left((-B_{kl}) + \left(B_{kl} + (-C_{kl})\right)\right)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律}\bigr)\\
&= A_{kl} + \left(\left((-B_{kl}) + B_{kl}\right) + (-C_{kl})\right)
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ}\bigr)\\
&= A_{kl} + \left(0_{\mathbb{C}} + (-C_{kl})\right)
&&\bigl(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to B_{kl})\bigr)\\
&= A_{kl} + (-C_{kl})
&&\bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to -C_{kl})\bigr)\\
&= A_{kl} - C_{kl}
&&\bigl(\because\ \blkref{def_complex_difference}\ (z \to A_{kl},\ w \to C_{kl})\ \text{を右辺から左辺へ}\bigr)\\
&= (A - C)_{kl}
&&\bigl(\because\ \blkref{def_matrix_difference}\bigr)
\end{aligned}`),
      paragraph([
        "であり、成分がすべて等しいので ",
        math(String.raw`(A - B) - (C - B) = A - C`),
        " である。",
      ]),
      paragraph([
        "準備 4（和の差）。",
        math(String.raw`A_\nu, B_\nu \in R`),
        "（",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        "）、",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について、まず",
      ]),
      displayMath(String.raw`\begin{aligned}
\Bigl(\sum_{\nu \in \hat{\mathcal{M}}}\left(A_\nu + B_\nu\right)\Bigr)_{kl}
&= \sum_{\nu \in \hat{\mathcal{M}}}\left(A_\nu + B_\nu\right)_{kl}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}}\left((A_\nu)_{kl} + (B_\nu)_{kl}\right)
&&\bigl(\because\ \blkref{def_matrix_sum}\ \text{を各項へ同時適用}\bigr)\\
&= \Bigl(\sum_{\nu \in \hat{\mathcal{M}}}(A_\nu)_{kl}\Bigr) + \Bigl(\sum_{\nu \in \hat{\mathcal{M}}}(B_\nu)_{kl}\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_complex_sums}\bigr)\\
&= \Bigl(\sum_{\nu \in \hat{\mathcal{M}}}A_\nu\Bigr)_{kl} + \Bigl(\sum_{\nu \in \hat{\mathcal{M}}}B_\nu\Bigr)_{kl}
&&\bigl(\because\ \blkref{finite_sum_of_matrices_entrywise}\ \text{を 2 か所へ同時適用}\bigr)\\
&= \Bigl(\sum_{\nu \in \hat{\mathcal{M}}}A_\nu + \sum_{\nu \in \hat{\mathcal{M}}}B_\nu\Bigr)_{kl}
&&\bigl(\because\ \blkref{def_matrix_sum}\bigr)
\end{aligned}`),
      paragraph([
        "であり、成分がすべて等しいので ",
        math(String.raw`\sum_{\nu}\left(A_\nu + B_\nu\right) = \sum_{\nu}A_\nu + \sum_{\nu}B_\nu`),
        " である。よって",
      ]),
      displayMath(String.raw`\begin{aligned}
\sum_{\nu \in \hat{\mathcal{M}}}\left(A_\nu - B_\nu\right)
&= \sum_{\nu \in \hat{\mathcal{M}}}\left(A_\nu + (-B_\nu)\right)
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\ \text{を各項へ同時適用}\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}}A_\nu + \sum_{\nu \in \hat{\mathcal{M}}}(-B_\nu)
&&\bigl(\because\ \text{直前の和の等式}\ (B_\nu \to -B_\nu)\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}}A_\nu + \Bigl(-\sum_{\nu \in \hat{\mathcal{M}}}B_\nu\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_negated_matrices}\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}}A_\nu - \sum_{\nu \in \hat{\mathcal{M}}}B_\nu
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\bigr)
\end{aligned}`),
      paragraph([
        "準備 5（",
        math(String.raw`\hat{X}`),
        " との交換子の展開）。",
        math(String.raw`W \in R`),
        "、",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " について ",
        math(String.raw`C_\nu := g_\nu\left(P_\nu - U\right) \in R`),
        " と置くと",
      ]),
      displayMath(String.raw`\begin{aligned}
[C_\nu, W]
&= \left(g_\nu\left(P_\nu - U\right)\right)W - W\left(g_\nu\left(P_\nu - U\right)\right)
&&\bigl(\because\ \blkref{def_ad_X_matrix}\bigr)\\
&= g_\nu\left(\left(P_\nu - U\right)W\right) - W\left(g_\nu\left(P_\nu - U\right)\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\bigr)\\
&= g_\nu\left(\left(P_\nu - U\right)W\right) - g_\nu\left(W\left(P_\nu - U\right)\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr)\\
&= g_\nu\left(P_\nu W - UW\right) - g_\nu\left(W\left(P_\nu - U\right)\right)
&&\bigl(\because\ \text{準備 2 の第 1 式}\bigr)\\
&= g_\nu\left(P_\nu W - UW\right) - g_\nu\left(WP_\nu - WU\right)
&&\bigl(\because\ \text{準備 2 の第 2 式}\bigr)\\
&= g_\nu\left(P_\nu W - UW\right) - g_\nu\left(WP_\nu - UW\right)
&&\bigl(\because\ \text{準備 1}\ \bigl(c \to \left(\tfrac12\right)_{\mathbb{C}}\bigr)\ \text{を右辺から左辺へ}\bigr)\\
&= g_\nu\left(\left(P_\nu W - UW\right) - \left(WP_\nu - UW\right)\right)
&&\bigl(\because\ \blkref{scalar_multiple_distributes_over_matrix_difference}\ \text{を右辺から左辺へ}\bigr)\\
&= g_\nu\left(P_\nu W - WP_\nu\right)
&&\bigl(\because\ \text{準備 3}\bigr)\\
&= g_\nu[P_\nu, W]
&&\bigl(\because\ \blkref{def_ad_X_matrix}\bigr)
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
[\hat{X}, W]
&= \hat{X}W - W\hat{X}
&&\bigl(\because\ \blkref{def_ad_X_matrix}\bigr)\\
&= \Bigl(\sum_{\nu \in \hat{\mathcal{M}}} C_\nu\Bigr)W - W\Bigl(\sum_{\nu \in \hat{\mathcal{M}}} C_\nu\Bigr)
&&\bigl(\because\ \blkref{def_hat_Vprime}\ \text{の}\ \hat{X}\ \text{を 2 か所へ同時適用}\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}}\left(C_\nu W\right) - W\Bigl(\sum_{\nu \in \hat{\mathcal{M}}} C_\nu\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}}\left(C_\nu W\right) - \sum_{\nu \in \hat{\mathcal{M}}}\left(WC_\nu\right)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}}\left(C_\nu W - WC_\nu\right)
&&\bigl(\because\ \text{準備 4 を右辺から左辺へ}\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}}[C_\nu, W]
&&\bigl(\because\ \blkref{def_ad_X_matrix}\ \text{を各項へ同時適用}\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}} g_\nu[P_\nu, W]
&&\bigl(\because\ \text{直前の}\ [C_\nu, W]\ \text{の式を各項へ同時適用}\bigr)
\end{aligned}`),
      paragraph([
        "準備 6（",
        math(String.raw`cI`),
        " の成分）。",
        math(String.raw`c \in \mathbb{C}`),
        "、",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
(cI)_{kl}
&= c\,I_{kl}
&&\bigl(\because\ \blkref{def_matrix_scalar_multiple}\bigr)\\
&= c\,\delta_{kl}
&&\bigl(\because\ \blkref{def_identity_matrix}\bigr)
\end{aligned}`),
      paragraph(["であり、",]),
      displayMath(String.raw`\begin{aligned}
c\,\delta_{kk}
&= c\,1_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= c
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の単位元}\bigr)
\end{aligned}
\qquad
\begin{aligned}
c\,\delta_{kl}
&= c\,0_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (k \neq l)\bigr)\\
&= 0_{\mathbb{C}}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to c)\bigr)
\end{aligned}`),
      paragraph([
        "である。よって ",
        math(String.raw`cI`),
        " は ",
        ref("def_diagonal_matrix"),
        " の対角行列で、対角成分は ",
        math(String.raw`c`),
        " である。",
      ]),
      paragraph([
        "準備 7（",
        math(String.raw`\exp(cI) = \exp(c)\,I`),
        "）。",
        math(String.raw`c \in \mathbb{C}`),
        "、",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " について（",
        math(String.raw`\exp(c)`),
        " は ",
        ref("def_scalar_exp"),
        " の複素数の exp）",
      ]),
      displayMath(String.raw`\begin{aligned}
\exp(cI)_{kl}
&= \begin{cases} \exp\!\left((cI)_{kk}\right) & (k = l) \\ 0_{\mathbb{C}} & (k \neq l) \end{cases}
&&\bigl(\because\ \blkref{exp_of_diagonal_matrix}\ (n \to 2^{M_{\mathrm{col}}},\ D \to cI)\bigr)\\
&= \begin{cases} \exp(c) & (k = l) \\ 0_{\mathbb{C}} & (k \neq l) \end{cases}
&&\bigl(\because\ \text{準備 6 の対角成分}\bigr)\\
&= \begin{cases} \exp(c)\,1_{\mathbb{C}} & (k = l) \\ 0_{\mathbb{C}} & (k \neq l) \end{cases}
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の単位元を右辺から左辺へ}\ (k = l)\bigr)\\
&= \begin{cases} \exp(c)\,1_{\mathbb{C}} & (k = l) \\ \exp(c)\,0_{\mathbb{C}} & (k \neq l) \end{cases}
&&\bigl(\because\ \blkref{complex_times_zero_is_zero}\ (z \to \exp(c))\ \text{を右辺から左辺へ}\ (k \neq l)\bigr)\\
&= \exp(c)\,\delta_{kl}
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= \left(\exp(c)\,I\right)_{kl}
&&\bigl(\because\ \text{準備 6 の第 1 の鎖}\ (c \to \exp(c))\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "であり、成分がすべて等しいので ",
        math(String.raw`\exp(cI) = \exp(c)\,I`),
        " である（",
        math(String.raw`\exp(cI)`),
        " と ",
        math(String.raw`\exp(c)`),
        " は級数の極限で定まるので、ここで ",
        math(String.raw`\mathbb{R}`),
        " へ脱出している）。",
      ]),
      paragraph([
        "準備 8（",
        math(String.raw`\hat{X} + cI`),
        " と ",
        math(String.raw`-\hat{X}`),
        " の可換性と和）。",
        math(String.raw`c \in \mathbb{C}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\left(\hat{X} + cI\right)\left(-\hat{X}\right)
&= \hat{X}\left(-\hat{X}\right) + (cI)\left(-\hat{X}\right)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\bigr)\\
&= -\left(\hat{X}\hat{X}\right) + (cI)\left(-\hat{X}\right)
&&\bigl(\because\ \blkref{negation_factors_out_of_right_factor}\bigr)\\
&= -\left(\hat{X}\hat{X}\right) + \left(-\hat{X}\right)(cI)
&&\bigl(\because\ \text{準備 1}\ (W \to -\hat{X})\bigr)\\
&= \left(-\hat{X}\right)\hat{X} + \left(-\hat{X}\right)(cI)
&&\bigl(\because\ \blkref{negation_factors_out_of_left_factor}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-\hat{X}\right)\left(\hat{X} + cI\right)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph(["であり、"]),
      displayMath(String.raw`\begin{aligned}
\left(\hat{X} + cI\right) + \left(-\hat{X}\right)
&= \left(-\hat{X}\right) + \left(\hat{X} + cI\right)
&&\bigl(\because\ \blkref{matrix_sum_is_commutative}\bigr)\\
&= \left(-\hat{X}\right) + \left(cI + \hat{X}\right)
&&\bigl(\because\ \blkref{matrix_sum_is_commutative}\bigr)\\
&= \left(-\hat{X}\right) + \left(cI + \left(-\left(-\hat{X}\right)\right)\right)
&&\bigl(\because\ \blkref{matrix_double_negation}\ \text{を右辺から左辺へ}\bigr)\\
&= \left(-\hat{X}\right) + \left(cI - \left(-\hat{X}\right)\right)
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\ \text{を右辺から左辺へ}\bigr)\\
&= cI
&&\bigl(\because\ \blkref{matrix_plus_difference_cancels}\ (A \to -\hat{X},\ B \to cI)\bigr)
\end{aligned}`),
      paragraph(["である。"]),
      paragraph([
        "Step 1（1 項ぶんの交換子、",
        math(String.raw`\hat\psi_\mu^\dagger`),
        " 側）。",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " について、",
        math(String.raw`\delta_{\bar\nu,\,\bar\mu} = \delta_{\mu,\nu}`),
        " である（",
        ref("def_kronecker_delta"),
        " と、冒頭で示した ",
        math(String.raw`\bar\nu = \bar\mu \implies \nu = \mu`),
        " およびその逆 ",
        math(String.raw`\nu = \mu \implies \bar\nu = \bar\mu`),
        "）。",
        ref("def_matrix_commutator"),
        " の交換子は ",
        ref("def_ad_X_matrix"),
        " と同じ式であり、反交換子は ",
        ref("def_matrix_anticommutator"),
        " による。",
      ]),
      displayMath(String.raw`\begin{aligned}
[P_\nu, \hat\psi_\mu^\dagger]
&= \left[\hat\psi_\nu^\dagger\hat\psi_{\bar\nu},\ \hat\psi_\mu^\dagger\right]
&&\bigl(\because\ P_\nu\ \text{の定め方}\bigr)\\
&= \hat\psi_\nu^\dagger\left[\hat\psi_{\bar\nu}, \hat\psi_\mu^\dagger\right]_+
   - \left[\hat\psi_\nu^\dagger, \hat\psi_\mu^\dagger\right]_+\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{commutator_via_anticommutators}\ (a \to \hat\psi_\nu^\dagger,\ b \to \hat\psi_{\bar\nu},\ c \to \hat\psi_\mu^\dagger)\bigr)\\
&= \hat\psi_\nu^\dagger\left(\hat\psi_{\bar\nu}\hat\psi_\mu^\dagger + \hat\psi_\mu^\dagger\hat\psi_{\bar\nu}\right)
   - \left[\hat\psi_\nu^\dagger, \hat\psi_\mu^\dagger\right]_+\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{def_matrix_anticommutator}\bigr)\\
&= \hat\psi_\nu^\dagger\left(\hat\psi_\mu^\dagger\hat\psi_{\bar\nu} + \hat\psi_{\bar\nu}\hat\psi_\mu^\dagger\right)
   - \left[\hat\psi_\nu^\dagger, \hat\psi_\mu^\dagger\right]_+\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{matrix_sum_is_commutative}\bigr)\\
&= \hat\psi_\nu^\dagger\left[\hat\psi_\mu^\dagger, \hat\psi_{\bar\nu}\right]_+
   - \left[\hat\psi_\nu^\dagger, \hat\psi_\mu^\dagger\right]_+\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{def_matrix_anticommutator}\bigr)\\
&= \hat\psi_\nu^\dagger\left(\delta_{\bar\nu,\,\bar\mu}\,I\right)
   - \left[\hat\psi_\nu^\dagger, \hat\psi_\mu^\dagger\right]_+\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{anticommutator_of_hat_psi}\ \text{の第 2 式}\ (\nu \to \bar\nu)\bigr)\\
&= \hat\psi_\nu^\dagger\left(\delta_{\bar\nu,\,\bar\mu}\,I\right) - O\,\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{anticommutator_of_hat_psi}\ \text{の第 1 式}\ ((\mu, \nu) \to (\nu, \mu))\bigr)\\
&= \hat\psi_\nu^\dagger\left(\delta_{\bar\nu,\,\bar\mu}\,I\right) - O
&&\bigl(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult}\bigr)\\
&= \hat\psi_\nu^\dagger\left(\delta_{\bar\nu,\,\bar\mu}\,I\right)
&&\bigl(\because\ \blkref{matrix_minus_zero_matrix}\bigr)\\
&= \hat\psi_\nu^\dagger\left(\delta_{\mu,\nu}\,I\right)
&&\bigl(\because\ \delta_{\bar\nu,\,\bar\mu} = \delta_{\mu,\nu}\bigr)\\
&= \delta_{\mu,\nu}\left(\hat\psi_\nu^\dagger I\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr)\\
&= \delta_{\mu,\nu}\,\hat\psi_\nu^\dagger
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)
\end{aligned}`),
      paragraph([
        "Step 1'（1 項ぶんの交換子、",
        math(String.raw`\hat\psi_\mu`),
        " 側）。",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
[P_\nu, \hat\psi_\mu]
&= \left[\hat\psi_\nu^\dagger\hat\psi_{\bar\nu},\ \hat\psi_\mu\right]
&&\bigl(\because\ P_\nu\ \text{の定め方}\bigr)\\
&= \hat\psi_\nu^\dagger\left[\hat\psi_{\bar\nu}, \hat\psi_\mu\right]_+
   - \left[\hat\psi_\nu^\dagger, \hat\psi_\mu\right]_+\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{commutator_via_anticommutators}\ (a \to \hat\psi_\nu^\dagger,\ b \to \hat\psi_{\bar\nu},\ c \to \hat\psi_\mu)\bigr)\\
&= \hat\psi_\nu^\dagger\,O - \left[\hat\psi_\nu^\dagger, \hat\psi_\mu\right]_+\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{anticommutator_of_hat_psi}\ \text{の第 3 式}\ ((\mu, \nu) \to (\bar\nu, \mu))\bigr)\\
&= O - \left[\hat\psi_\nu^\dagger, \hat\psi_\mu\right]_+\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{zero_matrix_is_right_zero_of_mat_mult}\bigr)\\
&= O - \left(\delta_{\mu,\,\bar\nu}\,I\right)\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{anticommutator_of_hat_psi}\ \text{の第 2 式}\ ((\mu, \nu) \to (\nu, \mu))\bigr)\\
&= O - \delta_{\mu,\,\bar\nu}\left(I\hat\psi_{\bar\nu}\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\bigr)\\
&= O - \delta_{\mu,\,\bar\nu}\,\hat\psi_{\bar\nu}
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
&= O + \left(-\left(\delta_{\mu,\,\bar\nu}\,\hat\psi_{\bar\nu}\right)\right)
&&\bigl(\because\ \blkref{matrix_difference_is_sum_with_negation}\bigr)\\
&= -\left(\delta_{\mu,\,\bar\nu}\,\hat\psi_{\bar\nu}\right)
&&\bigl(\because\ \blkref{zero_matrix_plus_matrix}\bigr)
\end{aligned}`),
      paragraph([
        "Step 2（",
        math(String.raw`[\hat{X}, \hat\psi_\mu^\dagger] = g_\mu\hat\psi_\mu^\dagger`),
        "）。",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        "、",
        math(String.raw`\nu \neq \mu`),
        " の項は",
      ]),
      displayMath(String.raw`\begin{aligned}
g_\nu\left(\delta_{\mu,\nu}\,\hat\psi_\nu^\dagger\right)
&= g_\nu\left(0_{\mathbb{C}}\,\hat\psi_\nu^\dagger\right)
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (\nu \neq \mu)\bigr)\\
&= g_\nu\,O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\bigr)\\
&= O
&&\bigl(\because\ \blkref{scalar_multiple_of_zero_matrix}\bigr)
\end{aligned}`),
      paragraph(["なので、"]),
      displayMath(String.raw`\begin{aligned}
[\hat{X}, \hat\psi_\mu^\dagger]
&= \sum_{\nu \in \hat{\mathcal{M}}} g_\nu[P_\nu, \hat\psi_\mu^\dagger]
&&\bigl(\because\ \text{準備 5}\ (W \to \hat\psi_\mu^\dagger)\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}} g_\nu\left(\delta_{\mu,\nu}\,\hat\psi_\nu^\dagger\right)
&&\bigl(\because\ \text{Step 1 を各項へ同時適用}\bigr)\\
&= g_\mu\left(\delta_{\mu,\mu}\,\hat\psi_\mu^\dagger\right)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\ (r \to M_{\mathrm{col}},\ q \to \mu)\bigr)\\
&= g_\mu\left(1_{\mathbb{C}}\,\hat\psi_\mu^\dagger\right)
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= g_\mu\,\hat\psi_\mu^\dagger
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)
\end{aligned}`),
      paragraph([
        "Step 2'（",
        math(String.raw`[\hat{X}, \hat\psi_\mu] = (-g_\mu)\hat\psi_\mu`),
        "）。",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " で ",
        math(String.raw`\delta_{\mu,\,\bar\nu} \neq 0_{\mathbb{C}}`),
        " となるのは ",
        math(String.raw`\bar\nu = \mu`),
        "、すなわち（冒頭で示した共役添字の性質により）",
        math(String.raw`\nu = \bar\mu \in \hat{\mathcal{M}}`),
        " だけである。また ",
        math(String.raw`g_{\bar\mu} = g_\mu`),
        " である。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " なら ",
        ref("def_hat_index_set"),
        " の共役添字の閉性より ",
        math(String.raw`\bar\mu \in \hat{\mathcal{M}}^{\circ}`),
        " で、",
      ]),
      displayMath(String.raw`\begin{aligned}
g_{\bar\mu}
&= \left(\hat\varepsilon_{\bar\mu}\right)_{\mathbb{C}}
&&\bigl(\because\ g_\nu\ \text{の定め方}\bigr)\\
&= \left(\gamma(\theta_{\bar\mu})\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_hat_epsilon}\ (\bar\mu \in \hat{\mathcal{M}}^{\circ})\bigr)\\
&= \left(\gamma(\theta_\mu)\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{periodicity_of_hat_fermi}\ \text{の第 4 式}\ \gamma(\theta_{\bar\mu}) = \gamma(\theta_\mu)\bigr)\\
&= \left(\hat\varepsilon_\mu\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_hat_epsilon}\ (\mu \in \hat{\mathcal{M}}^{\circ})\bigr)\\
&= g_\mu
&&\bigl(\because\ g_\nu\ \text{の定め方}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " なら ",
        ref("def_hat_index_set"),
        " より ",
        math(String.raw`\bar\mu = M_{\mathrm{col}} = \mu`),
        " なので ",
        math(String.raw`g_{\bar\mu} = g_\mu`),
        " である。",
        math(String.raw`\nu = \bar\mu`),
        " 以外の ",
        math(String.raw`\nu`),
        " の項は",
      ]),
      displayMath(String.raw`\begin{aligned}
g_\nu\left(-\left(\delta_{\mu,\,\bar\nu}\,\hat\psi_{\bar\nu}\right)\right)
&= g_\nu\left(-\left(0_{\mathbb{C}}\,\hat\psi_{\bar\nu}\right)\right)
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (\bar\nu \neq \mu)\bigr)\\
&= g_\nu\left(-O\right)
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\bigr)\\
&= g_\nu\left((-1_{\mathbb{C}})\,O\right)
&&\bigl(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\bigr)\\
&= g_\nu\,O
&&\bigl(\because\ \blkref{scalar_multiple_of_zero_matrix}\bigr)\\
&= O
&&\bigl(\because\ \blkref{scalar_multiple_of_zero_matrix}\bigr)
\end{aligned}`),
      paragraph(["なので、"]),
      displayMath(String.raw`\begin{aligned}
[\hat{X}, \hat\psi_\mu]
&= \sum_{\nu \in \hat{\mathcal{M}}} g_\nu[P_\nu, \hat\psi_\mu]
&&\bigl(\because\ \text{準備 5}\ (W \to \hat\psi_\mu)\bigr)\\
&= \sum_{\nu \in \hat{\mathcal{M}}} g_\nu\left(-\left(\delta_{\mu,\,\bar\nu}\,\hat\psi_{\bar\nu}\right)\right)
&&\bigl(\because\ \text{Step 1' を各項へ同時適用}\bigr)\\
&= g_{\bar\mu}\left(-\left(\delta_{\mu,\,\bar{\bar\mu}}\,\hat\psi_{\bar{\bar\mu}}\right)\right)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\ (r \to M_{\mathrm{col}},\ q \to \bar\mu)\bigr)\\
&= g_{\bar\mu}\left(-\left(\delta_{\mu,\mu}\,\hat\psi_\mu\right)\right)
&&\bigl(\because\ \blkref{def_hat_index_set}\ \text{の共役添字の対合}\bigr)\\
&= g_{\bar\mu}\left(-\left(1_{\mathbb{C}}\,\hat\psi_\mu\right)\right)
&&\bigl(\because\ \blkref{def_kronecker_delta}\bigr)\\
&= g_{\bar\mu}\left(-\hat\psi_\mu\right)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\bigr)\\
&= -\left(g_{\bar\mu}\,\hat\psi_\mu\right)
&&\bigl(\because\ \blkref{scalar_multiple_of_negated_matrix}\bigr)\\
&= -\left(g_\mu\,\hat\psi_\mu\right)
&&\bigl(\because\ \text{上で示した}\ g_{\bar\mu} = g_\mu\bigr)\\
&= (-1_{\mathbb{C}})\left(g_\mu\,\hat\psi_\mu\right)
&&\bigl(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\bigr)\\
&= \left((-1_{\mathbb{C}})\,g_\mu\right)\hat\psi_\mu
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\bigr)\\
&= (-g_\mu)\,\hat\psi_\mu
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)
\end{aligned}`),
      paragraph([
        "Step 3（移項）。以下 Step 6 まで、",
        math(String.raw`W \in R`),
        " と ",
        math(String.raw`c \in \mathbb{C}`),
        " が ",
        math(String.raw`[\hat{X}, W] = cW`),
        " を満たすとする。",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{X}W
&= W\hat{X} + \left(\hat{X}W - W\hat{X}\right)
&&\bigl(\because\ \blkref{matrix_plus_difference_cancels}\ (A \to W\hat{X},\ B \to \hat{X}W)\ \text{を右辺から左辺へ}\bigr)\\
&= W\hat{X} + [\hat{X}, W]
&&\bigl(\because\ \blkref{def_ad_X_matrix}\bigr)\\
&= W\hat{X} + cW
&&\bigl(\because\ \text{仮定}\ [\hat{X}, W] = cW\bigr)\\
&= W\hat{X} + c\left(WI\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を右辺から左辺へ}\bigr)\\
&= W\hat{X} + W(cI)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{を右辺から左辺へ}\bigr)\\
&= W\left(\hat{X} + cI\right)
&&\bigl(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ \text{を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "Step 4（帰納法）。",
        math(String.raw`n \in \mathbb{Z}_{\geq 0}`),
        " について ",
        math(String.raw`\hat{X}^n W = W\left(\hat{X} + cI\right)^n`),
        " を ",
        math(String.raw`n`),
        " についての帰納法で示す。",
        math(String.raw`n = 0`),
        " のとき",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{X}^0 W
&= IW
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\bigr)\\
&= W
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
&= WI
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を右辺から左辺へ}\bigr)\\
&= W\left(\hat{X} + cI\right)^0
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`n`),
        " で成り立つとすると、",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{X}^{n+1} W
&= \left(\hat{X}^{n}\hat{X}\right)W
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\bigr)\\
&= \hat{X}^{n}\left(\hat{X}W\right)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= \hat{X}^{n}\left(W\left(\hat{X} + cI\right)\right)
&&\bigl(\because\ \text{Step 3}\bigr)\\
&= \left(\hat{X}^{n}W\right)\left(\hat{X} + cI\right)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= \left(W\left(\hat{X} + cI\right)^{n}\right)\left(\hat{X} + cI\right)
&&\bigl(\because\ \text{帰納法の仮定}\bigr)\\
&= W\left(\left(\hat{X} + cI\right)^{n}\left(\hat{X} + cI\right)\right)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= W\left(\hat{X} + cI\right)^{n+1}
&&\bigl(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\bigr)
\end{aligned}`),
      paragraph([
        "Step 5（部分和と極限）。",
        math(String.raw`N \in \mathbb{Z}_{\geq 0}`),
        " について ",
        math(String.raw`a_m := \left(\tfrac{1}{m!}\right)_{\mathbb{C}}`),
        " と書くと",
      ]),
      displayMath(String.raw`\begin{aligned}
S_N(\hat{X})\,W
&= \Bigl(\sum_{m=0}^{N} a_m\hat{X}^m\Bigr)W
&&\bigl(\because\ S_N\ \text{の定め方}\bigr)\\
&= \Bigl(\sum_{j=1}^{N+1} a_{j-1}\hat{X}^{j-1}\Bigr)W
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices_from_index_zero}\bigr)\\
&= \sum_{j=1}^{N+1} \left(\left(a_{j-1}\hat{X}^{j-1}\right)W\right)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\bigr)\\
&= \sum_{j=1}^{N+1} a_{j-1}\left(\hat{X}^{j-1} W\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ \text{を各項へ同時適用}\bigr)\\
&= \sum_{j=1}^{N+1} a_{j-1}\left(W\left(\hat{X} + cI\right)^{j-1}\right)
&&\bigl(\because\ \text{Step 4 を各項へ同時適用}\bigr)\\
&= \sum_{j=1}^{N+1} \left(W\left(a_{j-1}\left(\hat{X} + cI\right)^{j-1}\right)\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \text{を右辺から左辺へ、各項へ同時適用}\bigr)\\
&= W\Bigl(\sum_{j=1}^{N+1} a_{j-1}\left(\hat{X} + cI\right)^{j-1}\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ \text{を右辺から左辺へ}\bigr)\\
&= W\Bigl(\sum_{m=0}^{N} a_m\left(\hat{X} + cI\right)^m\Bigr)
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices_from_index_zero}\ \text{を右辺から左辺へ}\bigr)\\
&= W\,S_N\!\left(\hat{X} + cI\right)
&&\bigl(\because\ S_N\ \text{の定め方}\bigr)
\end{aligned}`),
      paragraph([
        "である。",
        ref("def_exp"),
        " (1) より ",
        math(String.raw`S_N(\hat{X}) \to \exp(\hat{X})`),
        "、",
        math(String.raw`S_N(\hat{X} + cI) \to \exp(\hat{X} + cI)`),
        " であるから、",
        ref("matrix_multiplication_continuity"),
        "（",
        math(String.raw`A_N`),
        " を ",
        math(String.raw`S_N(\hat{X})`),
        " に、",
        math(String.raw`A`),
        " を ",
        math(String.raw`\exp(\hat{X})`),
        " に、",
        math(String.raw`B`),
        " を ",
        math(String.raw`W`),
        " に取る）より ",
        math(String.raw`S_N(\hat{X})\,W \to \exp(\hat{X})\,W`),
        "、",
        ref("matrix_multiplication_continuity_in_right_factor"),
        "（",
        math(String.raw`A_N`),
        " を ",
        math(String.raw`S_N(\hat{X} + cI)`),
        " に、",
        math(String.raw`A`),
        " を ",
        math(String.raw`\exp(\hat{X} + cI)`),
        " に、",
        math(String.raw`B`),
        " を ",
        math(String.raw`W`),
        " に取る）より ",
        math(String.raw`W\,S_N(\hat{X} + cI) \to W\exp(\hat{X} + cI)`),
        " である。直前の等式より二つの列は同じ列なので、",
        ref("matrix_norm_triangle_inequality"),
        " (4)（極限の一意性）より",
      ]),
      displayMath(String.raw`\exp(\hat{X})\,W = W\exp\!\left(\hat{X} + cI\right)`),
      paragraph([
        "である（極限をとるので、ここで ",
        math(String.raw`\mathbb{R}`),
        " へ脱出している）。",
      ]),
      paragraph([
        "Step 6（結論の一般形）。",
        ref("theorem_exp_product"),
        " の両辺の exp は級数の極限で定まる量であり、ここでも ",
        math(String.raw`\mathbb{R}`),
        " へ脱出している。",
      ]),
      displayMath(String.raw`\begin{aligned}
T(W)
&= \left(\hat{V}'W\right)\left(\hat{V}'\right)^{-1}
&&\bigl(\because\ \blkref{def_hat_Vprime}\ (2)\ \text{の}\ T_{(\hat{V}')}\ (\text{三つの積は左から読む。}\blkref{mat_mult_associative}\ \text{より読み方に依らない})\bigr)\\
&= \left(\exp(\hat{X})\,W\right)\left(\hat{V}'\right)^{-1}
&&\bigl(\because\ \blkref{def_hat_Vprime}\ \text{の}\ \hat{V}' := \exp(\hat{X})\bigr)\\
&= \left(\exp(\hat{X})\,W\right)\exp(-\hat{X})
&&\bigl(\because\ \blkref{def_hat_Vprime}\ (2)\ \text{の}\ \left(\hat{V}'\right)^{-1} = \exp(-\hat{X})\bigr)\\
&= \left(W\exp\!\left(\hat{X} + cI\right)\right)\exp(-\hat{X})
&&\bigl(\because\ \text{Step 5}\bigr)\\
&= W\left(\exp\!\left(\hat{X} + cI\right)\exp(-\hat{X})\right)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= W\exp\!\left(\left(\hat{X} + cI\right) + \left(-\hat{X}\right)\right)
&&\bigl(\because\ \blkref{theorem_exp_product}\ (A \to \hat{X} + cI,\ B \to -\hat{X}),\ \text{準備 8 の可換性}\bigr)\\
&= W\exp(cI)
&&\bigl(\because\ \text{準備 8 の和}\bigr)\\
&= W\left(\exp(c)\,I\right)
&&\bigl(\because\ \text{準備 7}\bigr)\\
&= \exp(c)\left(WI\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr)\\
&= \exp(c)\,W
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)
\end{aligned}`),
      paragraph([
        "結論。Step 2 より ",
        math(String.raw`W \to \hat\psi_\mu^\dagger`),
        "、",
        math(String.raw`c \to g_\mu`),
        " で Step 3〜6 の仮定が成り立つので",
      ]),
      displayMath(String.raw`\begin{aligned}
T\!\left(\hat\psi_\mu^\dagger\right)
&= \exp(g_\mu)\,\hat\psi_\mu^\dagger
&&\bigl(\because\ \text{Step 6}\ (W \to \hat\psi_\mu^\dagger,\ c \to g_\mu)\bigr)\\
&= \exp\!\left(\left(\hat\varepsilon_\mu\right)_{\mathbb{C}}\right)\hat\psi_\mu^\dagger
&&\bigl(\because\ g_\mu\ \text{の定め方}\bigr)\\
&= \left(\exp(+\hat\varepsilon_\mu)\right)_{\mathbb{C}}\hat\psi_\mu^\dagger
&&\bigl(\because\ \blkref{complex_exp_of_real_argument}\ (x \to \hat\varepsilon_\mu)\bigr)
\end{aligned}`),
      paragraph([
        "である。また Step 2' より ",
        math(String.raw`W \to \hat\psi_\mu`),
        "、",
        math(String.raw`c \to -g_\mu`),
        " で Step 3〜6 の仮定が成り立ち、",
      ]),
      displayMath(String.raw`\begin{aligned}
-g_\mu
&= -\left(\hat\varepsilon_\mu\right)_{\mathbb{C}}
&&\bigl(\because\ g_\mu\ \text{の定め方}\bigr)\\
&= (-1_{\mathbb{C}})\left(\hat\varepsilon_\mu\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{multiply_by_minus_one}\bigr)\\
&= (-1)_{\mathbb{C}}\left(\hat\varepsilon_\mu\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{inclusion_rr_to_cc}\ \text{の}\ -1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1) = (-1)_{\mathbb{C}}\bigr)\\
&= \left((-1)\,\hat\varepsilon_\mu\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\bigr)\\
&= \left(-\hat\varepsilon_\mu\right)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_minus_one_times_is_negation}\ (a \to \hat\varepsilon_\mu)\bigr)
\end{aligned}`),
      paragraph(["であるから"]),
      displayMath(String.raw`\begin{aligned}
T\!\left(\hat\psi_\mu\right)
&= \exp(-g_\mu)\,\hat\psi_\mu
&&\bigl(\because\ \text{Step 6}\ (W \to \hat\psi_\mu,\ c \to -g_\mu)\bigr)\\
&= \exp\!\left(\left(-\hat\varepsilon_\mu\right)_{\mathbb{C}}\right)\hat\psi_\mu
&&\bigl(\because\ \text{直前の等式}\bigr)\\
&= \left(\exp(-\hat\varepsilon_\mu)\right)_{\mathbb{C}}\hat\psi_\mu
&&\bigl(\because\ \blkref{complex_exp_of_real_argument}\ (x \to -\hat\varepsilon_\mu)\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " (+) の側の action_of_T_check_Vprime_on_check_psi の証明（準備 1〜8、Step 1〜6、結論）と同じ筋で、ψ̌・𝓜̌・共役添字 M+1−μ・γ(θ̃_μ) を ψ̂・𝓜̂・μ̄・ε̂_μ に替えた。(+) の側が ℤ の計算で済ませていた M+1−(M+1−ν) = ν と M+1−ν = M+1−μ ⟺ μ = ν は、def_hat_index_set の対の判定から μ̄̄ = μ を導いて置き換えた。Step 2' の g_{μ̄} = g_μ は、μ ∈ 𝓜̂° では periodicity_of_hat_fermi の γ(θ_{μ̄}) = γ(θ_μ)、零モードでは μ̄ = μ による。ノート（記録 action_of_T_Vprime_on_psi）は零モードを除き、μ の符号による 3 通りの場合分けをしていたが、𝓜̂ の共役添字で一つにまとまる。",
      ],
    },
  },
  {
    id: "minus_sector_claim_T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y",
    kind: "claim",
    title: {
      tex: String.raw`T_{(V^{(-)})} \text{ と } T_{(\hat{V}')} \text{ は } \hat{Z}, \hat{Y} \text{ 上で一致する}`,
    },
    labels: ["T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y"],
    lean: ["Ising2D.HatFermiSetup.TVMinus_eq_TVprime_on_hatZY", "Ising2D.hatPmat_mul_inv", "Ising2D.hatZY_component_eq_inv_sum", "Ising2D.hatZ_eq_inv_col", "Ising2D.hatY_eq_inv_col"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。すべての ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）について",
      ]),
      displayMath(
        String.raw`T_{(V^{(-)})}\!\left(\hat{Z}_\mu\right) = T_{(\hat{V}')}\!\left(\hat{Z}_\mu\right),
\qquad
T_{(V^{(-)})}\!\left(\hat{Y}_\mu\right) = T_{(\hat{V}')}\!\left(\hat{Y}_\mu\right)`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`T_{(V^{(-)})}`),
        " は ",
        ref("def_T_V_minus"),
        "、",
        math(String.raw`T_{(\hat{V}')}`),
        " は ",
        ref("def_hat_Vprime"),
        " (2)、",
        math(String.raw`\hat{Z}_\mu, \hat{Y}_\mu`),
        " は ",
        ref("def_integer_momentum_hatZ"),
        "・",
        ref("def_integer_momentum_hatY"),
        "）。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " を固定する。",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取った ",
        math(String.raw`R := \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        math(String.raw`R^\times`),
        " を用いる。",
        math(String.raw`X_1 := \hat{Z}_\mu`),
        "、",
        math(String.raw`X_2 := \hat{Y}_\mu`),
        "、",
        math(String.raw`\Psi_1 := \hat\psi_\mu^\dagger`),
        "、",
        math(String.raw`\Psi_2 := \hat\psi_\mu`),
        "（いずれも ",
        math(String.raw`R`),
        " の元）と書き、",
        math(String.raw`k, l \in \{1,2\}`),
        " について ",
        math(String.raw`p_{kl} := (\hat{P}_\mu)_{kl} \in \mathbb{C}`),
        "（",
        ref("def_hat_P"),
        "）",
        "、",
        math(String.raw`q_{kl} := (\hat{P}_\mu^{-1})_{kl} \in \mathbb{C}`),
        " と書く。",
        math(String.raw`\hat{P}_\mu^{-1}`),
        " は ",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`1`),
        " に取ったときの逆元（",
        math(String.raw`\mathrm{Mat}(2^1,\mathbb{C}) = \mathrm{Mat}(2,\mathbb{C})`),
        "。",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " では ",
        ref("diagonalization_P_D_general_theta"),
        "（",
        math(String.raw`\theta \to \theta_\mu`),
        "。仮定の ",
        math(String.raw`\gamma_2(\theta_\mu) \neq 0_{\mathbb{C}}`),
        " は ",
        ref("gamma_2_theta_integer_momentum_nonzero"),
        "）の ",
        math(String.raw`P_A(\theta_\mu)^{-1}`),
        "、",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " では ",
        ref("diagonalization_of_A_theta_zero_mode_signed"),
        " の ",
        math(String.raw`P_0^{-1} = R_0`),
        "（",
        math(String.raw`R_0`),
        " は ",
        ref("def_zero_mode_R0"),
        "））で、",
        math(String.raw`\hat{P}_\mu\hat{P}_\mu^{-1} = I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " を満たす。組 ",
        math(String.raw`(W_1, W_2) \in R \times R`),
        " について ",
        math(String.raw`\mathrm{pr}_k(W_1, W_2) := W_k`),
        " と書く。組と ",
        math(String.raw`2\times 2`),
        " 行列の積は ",
        ref("def_pair_of_matrices_times_two_by_two_matrix"),
        "、組と数の列の積は ",
        ref("def_pair_of_matrices_times_column_of_numbers"),
        "、",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        " の積は ",
        ref("mat_mult"),
        "、有限和は ",
        ref("def_finite_sum_of_matrices"),
        " と ",
        ref("def_finite_sum_of_complex_numbers"),
        " による。",
      ]),
      paragraph([
        "非零モードでは ",
        ref("diagonalization_P_D_general_theta"),
        " より ",
        math(String.raw`\det\hat{P}_\mu\neq0_{\mathbb C}`),
        " である。",
        math(String.raw`h_\mu:=(\det\hat{P}_\mu)^{-1}\operatorname{adj}(\hat{P}_\mu)`),
        " と置く（",
        ref("two_sided_inverse_of_two_by_two_with_nonzero_det"),
        "）。逆元の一意性は、",
      ]),
      displayMath(String.raw`\begin{aligned}
\hat{P}_\mu^{-1}
&=\hat{P}_\mu^{-1}I_{\mathrm{Mat}(2,\mathbb C)}
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\text{ を右辺から左辺へ}\bigr)\\
&=\hat{P}_\mu^{-1}(\hat{P}_\mu h_\mu)
&&\bigl(\because\ \blkref{two_sided_inverse_of_two_by_two_with_nonzero_det}\text{ の }\hat{P}_\mu h_\mu=I\bigr)\\
&=(\hat{P}_\mu^{-1}\hat{P}_\mu)h_\mu
&&\bigl(\because\ \blkref{mat_mult_associative}\text{ を右辺から左辺へ}\bigr)\\
&=I_{\mathrm{Mat}(2,\mathbb C)}h_\mu
&&\bigl(\because\ \blkref{def_invertible_elements_of_R}\text{ の }\hat{P}_\mu^{-1}\hat{P}_\mu=I\bigr)\\
&=h_\mu
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr).
\end{aligned}`),
      paragraph(["したがって非零モードでは"]),
      displayMath(String.raw`\begin{aligned}
\hat{P}_\mu\hat{P}_\mu^{-1}
&=\hat{P}_\mu h_\mu
&&\bigl(\because\ \text{上の逆元の一意性の鎖}\bigr)\\
&=I_{\mathrm{Mat}(2,\mathbb C)}
&&\bigl(\because\ \blkref{two_sided_inverse_of_two_by_two_with_nonzero_det}\text{ の }\hat{P}_\mu h_\mu=I\bigr).
\end{aligned}`),
      paragraph([
        "準備 1（",
        math(String.raw`\hat\psi_\mu^\dagger, \hat\psi_\mu`),
        " を ",
        math(String.raw`\hat{Z}_\mu, \hat{Y}_\mu`),
        " で書く）。",
        math(String.raw`k \in \{1,2\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
\Psi_k
&= \mathrm{pr}_k\!\left(\Psi_1, \Psi_2\right)
&&\bigl(\because\ \mathrm{pr}_k\text{ の定め方}\bigr)\\
&= \mathrm{pr}_k\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}\hat{P}_\mu\right)
&&\bigl(\because\ \blkref{def_hat_fermi}\bigr)\\
&= \mathrm{pr}_k\!\left(\begin{pmatrix}X_1, & X_2\end{pmatrix}\begin{pmatrix}p_{11} \\ p_{21}\end{pmatrix},\
   \begin{pmatrix}X_1, & X_2\end{pmatrix}\begin{pmatrix}p_{12} \\ p_{22}\end{pmatrix}\right)
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_two_by_two_matrix}\ (d \to 2^{M_{\mathrm{col}}},\ A \to X_1,\ B \to X_2,\ p, q, r, s \to p_{11}, p_{12}, p_{21}, p_{22})\bigr)\\
&= \begin{pmatrix}X_1, & X_2\end{pmatrix}\begin{pmatrix}p_{1k} \\ p_{2k}\end{pmatrix}
&&\bigl(\because\ \mathrm{pr}_k\text{ の定め方}\bigr)\\
&= p_{1k}X_1 + p_{2k}X_2
&&\bigl(\because\ \blkref{def_pair_of_matrices_times_column_of_numbers}\bigr)\\
&= \Bigl(\sum_{i=1}^{1} p_{ik}X_i\Bigr) + p_{2k}X_2
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\text{ の }r = 1\text{ の式を右辺から左辺へ}\bigr)\\
&= \sum_{i=1}^{2} p_{ik}X_i
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\text{ の }r+1\text{ の式}\ (r \to 1)\text{ を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "準備 2（",
        math(String.raw`\hat{Z}_\mu, \hat{Y}_\mu`),
        " を ",
        math(String.raw`\hat\psi_\mu^\dagger, \hat\psi_\mu`),
        " で書く）。",
        math(String.raw`i, l \in \{1,2\}`),
        " で ",
        math(String.raw`i \neq l`),
        " なら",
      ]),
      displayMath(String.raw`\begin{aligned}
\delta_{il}X_i
&= 0_{\mathbb{C}}X_i
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 2)\bigr)\\
&= O
&&\bigl(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m, n \to 2^{M_{\mathrm{col}}})\bigr)
\end{aligned}`),
      paragraph([
        "である（",
        math(String.raw`O`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列 ",
        math(String.raw`O \in R`),
        "）。これを使って、",
        math(String.raw`l \in \{1,2\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
X_l
&= 1_{\mathbb{C}}X_l
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\text{ を右辺から左辺へ}\bigr)\\
&= \delta_{ll}X_l
&&\bigl(\because\ \blkref{def_kronecker_delta}\ (n \to 2)\text{ を右辺から左辺へ}\bigr)\\
&= \sum_{i=1}^{2} \delta_{il}X_i
&&\bigl(\because\ \blkref{finite_sum_of_matrices_with_single_nonzero_term}\text{（和の添字 }a\text{ を }i\text{ に、項 }X_a\text{ を }\delta_{al}X_a\text{ に、定理の }r, q\text{ を }2, l\text{ に取る）を右辺から左辺へ。}i \neq l\text{ の項が }O\text{ であることは上の鎖}\bigr)\\
&= \sum_{i=1}^{2} \left(I_{\mathrm{Mat}(2,\mathbb{C})}\right)_{il}X_i
&&\bigl(\because\ \blkref{def_identity_matrix}\ (n \to 2)\text{ を右辺から左辺へ、}i = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \sum_{i=1}^{2} \left(\hat{P}_\mu\hat{P}_\mu^{-1}\right)_{il}X_i
&&\bigl(\because\ \blkref{def_invertible_elements_of_R}\ (M \to 1)\text{ の }\hat{P}_\mu\hat{P}_\mu^{-1} = I_{\mathrm{Mat}(2,\mathbb{C})}\text{ を右辺から左辺へ、}i = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \sum_{i=1}^{2} \Bigl(\sum_{k=1}^{2} p_{ik}q_{kl}\Bigr)X_i
&&\bigl(\because\ \blkref{mat_mult}\text{ を }i = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \sum_{i=1}^{2} \Bigl(\sum_{k=1}^{2} q_{kl}p_{ik}\Bigr)X_i
&&\bigl(\because\ \blkref{complex_numbers_form_a_field}\text{ の積の可換律を 4 か所へ同時適用}\bigr)\\
&= \sum_{i=1}^{2} \sum_{k=1}^{2} \left(q_{kl}p_{ik}\right)X_i
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\text{ を右辺から左辺へ、}i = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \sum_{i=1}^{2} \sum_{k=1}^{2} q_{kl}\left(p_{ik}X_i\right)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\text{ を右辺から左辺へ、4 か所へ同時適用}\bigr)\\
&= \sum_{k=1}^{2} \sum_{i=1}^{2} q_{kl}\left(p_{ik}X_i\right)
&&\bigl(\because\ \blkref{finite_double_sum_of_matrices_interchange}\bigr)\\
&= \sum_{k=1}^{2} q_{kl}\Bigl(\sum_{i=1}^{2} p_{ik}X_i\Bigr)
&&\bigl(\because\ \blkref{finite_sum_of_scalar_multiples}\text{ を }k = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \sum_{k=1}^{2} q_{kl}\Psi_k
&&\bigl(\because\ \text{準備 1 を右辺から左辺へ、}k = 1, 2\text{ の 2 か所へ同時適用}\bigr)\\
&= \Bigl(\sum_{k=1}^{1} q_{kl}\Psi_k\Bigr) + q_{2l}\Psi_2
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\text{ の }r+1\text{ の式}\ (r \to 1)\bigr)\\
&= q_{1l}\Psi_1 + q_{2l}\Psi_2
&&\bigl(\because\ \blkref{def_finite_sum_of_matrices}\text{ の }r = 1\text{ の式}\bigr)
\end{aligned}`),
      paragraph([
        "準備 3（二つの写像を共役として読む）。",
        ref("V_minus_factors_invertible"),
        " により ",
        math(String.raw`V^{(-)} \in R^\times`),
        " で、",
        ref("T_V_minus_is_conjugation"),
        " により写像として ",
        math(String.raw`T_{(V^{(-)})} = T_{V^{(-)}}`),
        " である。",
        ref("def_hat_Vprime"),
        " (2) により ",
        math(String.raw`\hat{V}' \in R^\times`),
        " で、",
        math(String.raw`T_{(\hat{V}')}`),
        " は ",
        ref("def_T_g"),
        "（",
        math(String.raw`M \to M_{\mathrm{col}}`),
        "）の ",
        math(String.raw`\hat{V}'`),
        " による共役 ",
        math(String.raw`T_{\hat{V}'}`),
        " そのもの（",
        math(String.raw`T_{(\hat{V}')} = T_{\hat{V}'}`),
        "）である。",
      ]),
      paragraph([
        "本体。",
        math(String.raw`l \in \{1,2\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
T_{(V^{(-)})}\!\left(X_l\right)
&= T_{(V^{(-)})}\!\left(q_{1l}\Psi_1 + q_{2l}\Psi_2\right)
&&\bigl(\because\ \text{準備 2}\bigr)\\
&= T_{V^{(-)}}\!\left(q_{1l}\Psi_1 + q_{2l}\Psi_2\right)
&&\bigl(\because\ \blkref{T_V_minus_is_conjugation}\bigr)\\
&= q_{1l}\,T_{V^{(-)}}\!\left(\Psi_1\right) + q_{2l}\,T_{V^{(-)}}\!\left(\Psi_2\right)
&&\bigl(\because\ \blkref{linearity_of_T}\ (M \to M_{\mathrm{col}},\ g \to V^{(-)},\ a \to q_{1l},\ b \to q_{2l},\ X \to \Psi_1,\ W \to \Psi_2)\bigr)\\
&= q_{1l}\,T_{(V^{(-)})}\!\left(\Psi_1\right) + q_{2l}\,T_{(V^{(-)})}\!\left(\Psi_2\right)
&&\bigl(\because\ \blkref{T_V_minus_is_conjugation}\text{ を右辺から左辺へ、2 か所へ同時適用}\bigr)\\
&= q_{1l}\left(\left(\exp(+\hat\varepsilon_\mu)\right)_{\mathbb{C}}\Psi_1\right)
   + q_{2l}\left(\left(\exp(-\hat\varepsilon_\mu)\right)_{\mathbb{C}}\Psi_2\right)
&&\bigl(\because\ \blkref{commutation_V_minus_hat_psi}\text{ の二つの式}\bigr)\\
&= q_{1l}\,T_{(\hat{V}')}\!\left(\Psi_1\right) + q_{2l}\,T_{(\hat{V}')}\!\left(\Psi_2\right)
&&\bigl(\because\ \blkref{action_of_T_hat_Vprime_on_hat_psi}\text{ の二つの式を右辺から左辺へ}\bigr)\\
&= q_{1l}\,T_{\hat{V}'}\!\left(\Psi_1\right) + q_{2l}\,T_{\hat{V}'}\!\left(\Psi_2\right)
&&\bigl(\because\ \blkref{def_hat_Vprime}\ (2)\text{ の }T_{(\hat{V}')} = T_{\hat{V}'}\text{ を 2 か所へ同時適用}\bigr)\\
&= T_{\hat{V}'}\!\left(q_{1l}\Psi_1 + q_{2l}\Psi_2\right)
&&\bigl(\because\ \blkref{linearity_of_T}\ (M \to M_{\mathrm{col}},\ g \to \hat{V}',\ a \to q_{1l},\ b \to q_{2l},\ X \to \Psi_1,\ W \to \Psi_2)\text{ を右辺から左辺へ}\bigr)\\
&= T_{(\hat{V}')}\!\left(q_{1l}\Psi_1 + q_{2l}\Psi_2\right)
&&\bigl(\because\ \blkref{def_hat_Vprime}\ (2)\text{ の }T_{(\hat{V}')} = T_{\hat{V}'}\text{ を右辺から左辺へ}\bigr)\\
&= T_{(\hat{V}')}\!\left(X_l\right)
&&\bigl(\because\ \text{準備 2 を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`l = 1`),
        " が第 1 の式（",
        math(String.raw`X_1 = \hat{Z}_\mu`),
        "）、",
        math(String.raw`l = 2`),
        " が第 2 の式（",
        math(String.raw`X_2 = \hat{Y}_\mu`),
        "）である。この証明は新たに ",
        math(String.raw`\mathbb{R}`),
        " を持ち込まない。",
        math(String.raw`\mathbb{R}`),
        " を経て作られた値は、引くブロックが宣言した脱出をそのまま引き継ぐ。",
        math(String.raw`p_{kl}, q_{kl}`),
        " は ",
        math(String.raw`|\gamma_2(\theta_\mu)|`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        "）と ",
        math(String.raw`\sqrt{M_{\mathrm{col}}}`),
        " を通して ",
        ref("diagonalization_P_D_general_theta"),
        "・",
        ref("diagonalization_of_A_theta_zero_mode_signed"),
        "・",
        ref("def_hat_P"),
        " から、本体の第 5 式の ",
        math(String.raw`\exp(\pm\hat\varepsilon_\mu)`),
        " は実対数（arccosh の ",
        ref("def_gamma_theta"),
        " と ",
        ref("def_zero_mode_energy"),
        "）と実数の指数評価を通して ",
        ref("commutation_V_minus_hat_psi"),
        "・",
        ref("action_of_T_hat_Vprime_on_hat_psi"),
        " から、",
        math(String.raw`\hat{V}' = \exp(\hat{X})`),
        " は ",
        ref("def_exp"),
        " の極限を通して ",
        ref("def_hat_Vprime"),
        " から引き継ぐ。この証明の中の計算は ",
        math(String.raw`\mathbb{C}`),
        " と ",
        math(String.raw`R`),
        " の演算だけで閉じる。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " (+) の側の T_V_plus_eq_T_check_Vprime_on_check_Z_Y の証明（準備 1〜3 と本体）と同じ筋で、Ž_μ・Y̌_μ・ψ̌・P̌_μ を Ẑ_μ・Ŷ_μ・ψ̂・P̂_μ に替えた。ノート（記録 T_V_eq_T_Vprime_on_hatZ_hatY）は γ_2(θ_μ) = 0 のとき ψ が定まらないので「場合 2」（A(θ_μ) = I と記録 T_Vprime_fixes_hatZ_hatY_when_gamma2_zero）を要したが、本文では零モードの ψ̂_M を e(0) の符号に依らない P_0 で定めた（def_hat_fermi）ので、e(0) = 0 の臨界点も含めて「場合 1」の議論だけで尽きる。e(0) = 0 では commutation_V_minus_hat_psi と action_of_T_hat_Vprime_on_hat_psi の零モードの固有値がどちらも 1 になる。",
      ],
    },
  },
  {
    id: "minus_sector_claim_T_V_minus_eq_T_hat_Vprime",
    kind: "claim",
    title: { tex: String.raw`T_{(V^{(-)})} = T_{(\hat{V}')}` },
    labels: ["T_V_minus_eq_T_hat_Vprime"],
    lean: ["Ising2D.HatFermiSetup.TVMinus_eq_TVprime"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。すべての ",
        math(String.raw`x \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について",
      ]),
      displayMath(String.raw`T_{(V^{(-)})}(x) = T_{(\hat{V}')}(x)`),
      paragraph(["が成り立つ。"]),
    ],
    proof: [
      paragraph([
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取った ",
        math(String.raw`R := \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と ",
        math(String.raw`R^\times`),
        "、",
        math(String.raw`I := I_{R}`),
        "（",
        ref("def_identity_matrix"),
        "）を用いる。",
        ref("V_minus_factors_invertible"),
        " により ",
        math(String.raw`V^{(-)} \in R^\times`),
        "、",
        ref("def_hat_Vprime"),
        " (2) により ",
        math(String.raw`\hat{V}' \in R^\times`),
        " である。",
        math(String.raw`g \in R^\times`),
        " について、",
        ref("def_matrix_conjugation"),
        " の ",
        math(String.raw`n`),
        " を ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        "、その変数 ",
        math(String.raw`B`),
        " を ",
        math(String.raw`g`),
        " に取った写像を ",
        math(String.raw`T'_g : R \to R`),
        "、",
        math(String.raw`T'_g(X) := (gX)g^{-1}`),
        " と書く（",
        ref("def_T_g"),
        " の ",
        math(String.raw`T_g`),
        " と記号で区別するため）。",
        math(String.raw`g^{-1}`),
        " は ",
        ref("def_invertible_elements_of_R"),
        " の逆元で ",
        math(String.raw`gg^{-1} = I`),
        " かつ ",
        math(String.raw`g^{-1}g = I`),
        " を満たすので、",
        math(String.raw`g`),
        " は ",
        ref("def_invertible_matrix"),
        " の意味で正則であり、",
        math(String.raw`g^{-1}`),
        " はそこでの逆行列でもある。",
        ref("def_T_g"),
        " の ",
        math(String.raw`g \cdot h \cdot g^{-1}`),
        " と ",
        ref("def_hat_Vprime"),
        " (2) の ",
        math(String.raw`\hat{V}'\,W\,(\hat{V}')^{-1}`),
        " は、左から順に ",
        math(String.raw`(gh)g^{-1}`),
        "・",
        math(String.raw`(\hat{V}'W)(\hat{V}')^{-1}`),
        " と読む。",
      ]),
      paragraph([
        "準備 1（二つの写像を ",
        ref("def_matrix_conjugation"),
        " の共役として読む）。任意の ",
        math(String.raw`X \in R`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
T_{(V^{(-)})}(X)
&= T_{V^{(-)}}(X)
&&\bigl(\because\ \blkref{T_V_minus_is_conjugation}\bigr)\\
&= \left(V^{(-)}X\right)\left(V^{(-)}\right)^{-1}
&&\bigl(\because\ \blkref{def_T_g}\ (M \to M_{\mathrm{col}},\ g \to V^{(-)})\bigr)\\
&= T'_{V^{(-)}}(X)
&&\bigl(\because\ T'_g\text{ の定め方}\ (g \to V^{(-)})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
T_{(\hat{V}')}(X)
&= \left(\hat{V}'X\right)\left(\hat{V}'\right)^{-1}
&&\bigl(\because\ \blkref{def_hat_Vprime}\ (2)\ (W \to X)\bigr)\\
&= T'_{\hat{V}'}(X)
&&\bigl(\because\ T'_g\text{ の定め方}\ (g \to \hat{V}')\bigr)
\end{aligned}`),
      paragraph([
        "準備 2（復元公式の記号）。",
        ref("recover_Z_Y_from_hat_Z_Y"),
        " の ",
        math(String.raw`N := (M_{\mathrm{col}})_{\mathbb N} \in \mathbb{N}_{\geq 2}`),
        "、像の記号 ",
        math(String.raw`j_{\mathbb Z}, j_{\mathbb R}, \mu_{\mathbb Z}`),
        "、",
        math(String.raw`\theta_{\mu_{\mathbb Z}} \in \mathbb{R}`),
        " と ",
        math(String.raw`(M_{\mathrm{col}})_{\mathbb C}^{-1} \in \mathbb{C}`),
        " を用いる。",
        math(String.raw`j, \mu \in \{1,\dots,N\}`),
        " について ",
        math(String.raw`c := (M_{\mathrm{col}})_{\mathbb C}^{-1} \in \mathbb{C}`),
        "、",
        math(String.raw`a_{j\mu} := \exp\!\left(i\,(j_{\mathbb R}\theta_{\mu_{\mathbb Z}})_{\mathbb C}\right) \in \mathbb{C}`),
        " と置く（",
        math(String.raw`\theta_{\mu_{\mathbb Z}}`),
        " は ",
        math(String.raw`\pi`),
        " を含む実数で、",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の級数の極限なので、ここで ",
        math(String.raw`\mathbb{R}`),
        " を使う。値はすでに ",
        ref("recover_Z_Y_from_hat_Z_Y"),
        " が定めたものをそのまま使う）。",
        math(String.raw`\mu \in \{1,\dots,N\}`),
        " のとき ",
        math(String.raw`\mu_{\mathbb Z} \in \{1,\dots,M_{\mathrm{col}}\} = \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）である。",
        math(String.raw`W \in \{\hat{Z}, \hat{Y}\}`),
        "、",
        math(String.raw`U \in \{Z, Y\}`),
        " を対応させて（",
        math(String.raw`W = \hat{Z}`),
        " のとき ",
        math(String.raw`U = Z`),
        "、",
        math(String.raw`W = \hat{Y}`),
        " のとき ",
        math(String.raw`U = Y`),
        "）、",
        ref("recover_Z_Y_from_hat_Z_Y"),
        " の二つの式を一つに",
      ]),
      displayMath(String.raw`c\sum_{\mu=1}^{N} a_{j\mu}W_{\mu_{\mathbb Z}} = U_{j_{\mathbb Z}}`),
      paragraph(["と書く（以下「復元公式」）。"]),
      paragraph([
        "Step 1（",
        math(String.raw`Z_{j_{\mathbb Z}}, Y_{j_{\mathbb Z}}`),
        " 上で一致）。",
        math(String.raw`j \in \{1,\dots,N\}`),
        " と、準備 2 の対応する組 ",
        math(String.raw`(W, U)`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
T_{(V^{(-)})}\!\left(U_{j_{\mathbb Z}}\right)
&= T_{(V^{(-)})}\!\left(c\sum_{\mu=1}^{N} a_{j\mu}W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \text{復元公式を右辺から左辺へ}\bigr)\\
&= T'_{V^{(-)}}\!\left(c\sum_{\mu=1}^{N} a_{j\mu}W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \text{準備 1 の第 1 の鎖}\bigr)\\
&= c\,T'_{V^{(-)}}\!\left(\sum_{\mu=1}^{N} a_{j\mu}W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{mat_conj}\text{ のスカラー倍の式}\ (\alpha \to c)\bigr)\\
&= c\sum_{\mu=1}^{N} T'_{V^{(-)}}\!\left(a_{j\mu}W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{matrix_conjugation_preserves_finite_sum}\ (n \to 2^{M_{\mathrm{col}}},\ B \to V^{(-)},\ r \to N,\ (X_1,\dots,X_r) \to (a_{j1}W_{1_{\mathbb Z}},\dots,a_{jN}W_{N_{\mathbb Z}}))\bigr)\\
&= c\sum_{\mu=1}^{N} a_{j\mu}\,T'_{V^{(-)}}\!\left(W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{mat_conj}\text{ のスカラー倍の式を }N\text{ 個の項へ同時適用}\bigr)\\
&= c\sum_{\mu=1}^{N} a_{j\mu}\,T_{(V^{(-)})}\!\left(W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \text{準備 1 の第 1 の鎖を右辺から左辺へ、}N\text{ 個の項へ同時適用}\bigr)\\
&= c\sum_{\mu=1}^{N} a_{j\mu}\,T_{(\hat{V}')}\!\left(W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y}\ (\mu \to \mu_{\mathbb Z} \in \hat{\mathcal{M}})\text{ を }N\text{ 個の項へ同時適用}\bigr)\\
&= c\sum_{\mu=1}^{N} a_{j\mu}\,T'_{\hat{V}'}\!\left(W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \text{準備 1 の第 2 の鎖を }N\text{ 個の項へ同時適用}\bigr)\\
&= c\sum_{\mu=1}^{N} T'_{\hat{V}'}\!\left(a_{j\mu}W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{mat_conj}\text{ のスカラー倍の式を右辺から左辺へ、}N\text{ 個の項へ同時適用}\bigr)\\
&= c\,T'_{\hat{V}'}\!\left(\sum_{\mu=1}^{N} a_{j\mu}W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{matrix_conjugation_preserves_finite_sum}\ (n \to 2^{M_{\mathrm{col}}},\ B \to \hat{V}',\ r \to N,\ (X_1,\dots,X_r) \to (a_{j1}W_{1_{\mathbb Z}},\dots,a_{jN}W_{N_{\mathbb Z}}))\text{ を右辺から左辺へ}\bigr)\\
&= T'_{\hat{V}'}\!\left(c\sum_{\mu=1}^{N} a_{j\mu}W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \blkref{mat_conj}\text{ のスカラー倍の式}\ (\alpha \to c)\text{ を右辺から左辺へ}\bigr)\\
&= T_{(\hat{V}')}\!\left(c\sum_{\mu=1}^{N} a_{j\mu}W_{\mu_{\mathbb Z}}\right)
&&\bigl(\because\ \text{準備 1 の第 2 の鎖を右辺から左辺へ}\bigr)\\
&= T_{(\hat{V}')}\!\left(U_{j_{\mathbb Z}}\right)
&&\bigl(\because\ \text{復元公式}\bigr)
\end{aligned}`),
      paragraph([
        math(String.raw`(W, U) = (\hat{Z}, Z)`),
        " が ",
        math(String.raw`Z_{j_{\mathbb Z}}`),
        " での一致、",
        math(String.raw`(W, U) = (\hat{Y}, Y)`),
        " が ",
        math(String.raw`Y_{j_{\mathbb Z}}`),
        " での一致である。",
        math(String.raw`j`),
        " が ",
        math(String.raw`\{1,\dots,N\}`),
        " を動くとき ",
        math(String.raw`j_{\mathbb Z}`),
        " は ",
        math(String.raw`\{1,\dots,M_{\mathrm{col}}\}`),
        " を動く。",
      ]),
      paragraph(["Step 2（一致する元の集合は閉じている）。"]),
      displayMath(
        String.raw`\mathcal{E} := \left\{\,x \in R\ :\ T_{(V^{(-)})}(x) = T_{(\hat{V}')}(x)\,\right\}`,
      ),
      paragraph([
        "とおく。",
        math(String.raw`x, y \in \mathcal{E}`),
        "、",
        math(String.raw`\alpha \in \mathbb{C}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
T_{(V^{(-)})}(x + y)
&= T'_{V^{(-)}}(x + y)
&&\bigl(\because\ \text{準備 1 の第 1 の鎖}\bigr)\\
&= T'_{V^{(-)}}(x) + T'_{V^{(-)}}(y)
&&\bigl(\because\ \blkref{mat_conj}\text{ の和の式}\bigr)\\
&= T_{(V^{(-)})}(x) + T_{(V^{(-)})}(y)
&&\bigl(\because\ \text{準備 1 の第 1 の鎖を右辺から左辺へ、2 か所へ同時適用}\bigr)\\
&= T_{(\hat{V}')}(x) + T_{(\hat{V}')}(y)
&&\bigl(\because\ x, y \in \mathcal{E}\bigr)\\
&= T'_{\hat{V}'}(x) + T'_{\hat{V}'}(y)
&&\bigl(\because\ \text{準備 1 の第 2 の鎖を 2 か所へ同時適用}\bigr)\\
&= T'_{\hat{V}'}(x + y)
&&\bigl(\because\ \blkref{mat_conj}\text{ の和の式を右辺から左辺へ}\bigr)\\
&= T_{(\hat{V}')}(x + y)
&&\bigl(\because\ \text{準備 1 の第 2 の鎖を右辺から左辺へ}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
T_{(V^{(-)})}(\alpha x)
&= T'_{V^{(-)}}(\alpha x)
&&\bigl(\because\ \text{準備 1 の第 1 の鎖}\bigr)\\
&= \alpha\,T'_{V^{(-)}}(x)
&&\bigl(\because\ \blkref{mat_conj}\text{ のスカラー倍の式}\bigr)\\
&= \alpha\,T_{(V^{(-)})}(x)
&&\bigl(\because\ \text{準備 1 の第 1 の鎖を右辺から左辺へ}\bigr)\\
&= \alpha\,T_{(\hat{V}')}(x)
&&\bigl(\because\ x \in \mathcal{E}\bigr)\\
&= \alpha\,T'_{\hat{V}'}(x)
&&\bigl(\because\ \text{準備 1 の第 2 の鎖}\bigr)\\
&= T'_{\hat{V}'}(\alpha x)
&&\bigl(\because\ \blkref{mat_conj}\text{ のスカラー倍の式を右辺から左辺へ}\bigr)\\
&= T_{(\hat{V}')}(\alpha x)
&&\bigl(\because\ \text{準備 1 の第 2 の鎖を右辺から左辺へ}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
T_{(V^{(-)})}(xy)
&= T'_{V^{(-)}}(xy)
&&\bigl(\because\ \text{準備 1 の第 1 の鎖}\bigr)\\
&= T'_{V^{(-)}}(x)\,T'_{V^{(-)}}(y)
&&\bigl(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の乗法性}\ (B \to V^{(-)})\bigr)\\
&= T_{(V^{(-)})}(x)\,T_{(V^{(-)})}(y)
&&\bigl(\because\ \text{準備 1 の第 1 の鎖を右辺から左辺へ、2 か所へ同時適用}\bigr)\\
&= T_{(\hat{V}')}(x)\,T_{(\hat{V}')}(y)
&&\bigl(\because\ x, y \in \mathcal{E}\bigr)\\
&= T'_{\hat{V}'}(x)\,T'_{\hat{V}'}(y)
&&\bigl(\because\ \text{準備 1 の第 2 の鎖を 2 か所へ同時適用}\bigr)\\
&= T'_{\hat{V}'}(xy)
&&\bigl(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の乗法性}\ (B \to \hat{V}')\text{ を右辺から左辺へ}\bigr)\\
&= T_{(\hat{V}')}(xy)
&&\bigl(\because\ \text{準備 1 の第 2 の鎖を右辺から左辺へ}\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
T_{(V^{(-)})}(I)
&= T'_{V^{(-)}}(I)
&&\bigl(\because\ \text{準備 1 の第 1 の鎖}\bigr)\\
&= I
&&\bigl(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の単位性}\ (B \to V^{(-)})\bigr)\\
&= T'_{\hat{V}'}(I)
&&\bigl(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の単位性}\ (B \to \hat{V}')\text{ を右辺から左辺へ}\bigr)\\
&= T_{(\hat{V}')}(I)
&&\bigl(\because\ \text{準備 1 の第 2 の鎖を右辺から左辺へ}\bigr)
\end{aligned}`),
      paragraph([
        "よって ",
        math(String.raw`x + y,\ \alpha x,\ xy,\ I \in \mathcal{E}`),
        " である。Step 1 より ",
        math(String.raw`Z_1,\dots,Z_{M_{\mathrm{col}}},Y_1,\dots,Y_{M_{\mathrm{col}}} \in \mathcal{E}`),
        " でもあるから、",
        math(String.raw`\mathcal{E}`),
        " は ",
        ref("def_closed_subset_containing_Z_Y"),
        " の意味で閉じている（(i) は Step 1、(ii) は ",
        math(String.raw`I \in \mathcal{E}`),
        "、(iii) は ",
        math(String.raw`x + y, \alpha x \in \mathcal{E}`),
        "、(iv) は ",
        math(String.raw`xy \in \mathcal{E}`),
        "）。",
      ]),
      paragraph([
        "Step 3（結論）。",
        ref("def_algebra_generated_by_Z_Y"),
        " の ",
        math(String.raw`\mathcal{A}`),
        " は閉じている部分集合のうち最小のものなので、Step 2 より ",
        math(String.raw`\mathcal{A} \subseteq \mathcal{E}`),
        " である。",
        ref("Z_Y_generate_algebra"),
        " より ",
        math(String.raw`\mathcal{A} = R`),
        " であり、",
        math(String.raw`\mathcal{E}`),
        " の定め方より ",
        math(String.raw`\mathcal{E} \subseteq R`),
        " であるから",
      ]),
      displayMath(String.raw`R = \mathcal{A} \subseteq \mathcal{E} \subseteq R`),
      paragraph([
        "すなわち ",
        math(String.raw`\mathcal{E} = R`),
        "。これが主張である。この証明は新たに ",
        math(String.raw`\mathbb{R}`),
        " を持ち込まない。",
        math(String.raw`\theta_{\mu_{\mathbb Z}} \in \mathbb{R}`),
        " と ",
        math(String.raw`\exp`),
        " の値は ",
        ref("recover_Z_Y_from_hat_Z_Y"),
        " から、",
        math(String.raw`\hat{V}' = \exp(\hat{X})`),
        " は ",
        ref("def_exp"),
        " の極限と実対数（arccosh と ",
        ref("def_zero_mode_energy"),
        "）を通して ",
        ref("def_hat_Vprime"),
        " から、",
        math(String.raw`\mathbb{R}`),
        " への脱出を引き継ぐ。この証明の中の計算は ",
        math(String.raw`\mathbb{C}`),
        " と ",
        math(String.raw`R`),
        " の演算だけで閉じる。",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " (+) の側の T_V_plus_eq_T_check_Vprime の証明（準備 1・2、Step 1〜3）と同じ筋で、復元公式を recover_Z_Y_from_check_Z_Y から recover_Z_Y_from_hat_Z_Y（整数運動量 θ_μ による版）に、T_{(V^{(+)})}・V̌' を T_{(V^{(−)})}・V̂' に替えた。ノート（記録 T_V_eq_T_Vprime）と同じく、Ẑ・Ŷ 上の一致から Z_j・Y_j 上の一致を経て Z_Y_generate_algebra で全体の一致へ運ぶ。",
      ],
    },
  },
  {
    id: "minus_sector_claim_V_minus_eq_c_hat_Vprime",
    kind: "claim",
    standing: "mainTheorem",
    title: { tex: String.raw`V^{(-)} = c\,\hat{V}' \text{（定数倍を除いて一致）}` },
    labels: ["V_minus_eq_c_hat_Vprime"],
    lean: ["Ising2D.HatFermiSetup.VMinus_eq_smul_Vprime", "Ising2D.HatFermiSetup.Vprime_mul_comparisonUnit", "Ising2D.HatFermiSetup.comparisonUnit_commutes"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とする。ある ",
        math(String.raw`c \in \mathbb{C}^\times`),
        "（",
        ref("def_nonzero_complex_numbers"),
        "）が存在して",
      ]),
      displayMath(String.raw`V^{(-)} = c\,\hat{V}'`),
      paragraph([
        "が成り立つ（",
        math(String.raw`V^{(-)}`),
        " は ",
        ref("def_V_minus"),
        "、",
        math(String.raw`\hat{V}'`),
        " は ",
        ref("def_hat_Vprime"),
        "）。**",
        math(String.raw`c`),
        " の値の決定はここでは行わない。**",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1（",
        math(String.raw`W := \left(\hat{V}'\right)^{-1}V^{(-)}`),
        " は可逆）。",
        ref("V_minus_factors_invertible"),
        " より ",
        math(String.raw`V^{(-)}`),
        " は可逆、",
        ref("def_hat_Vprime"),
        " (2) より ",
        math(String.raw`\hat{V}'`),
        " は可逆であり、可逆行列の逆行列も可逆である（",
        ref("def_invertible_elements_of_R"),
        "）。可逆行列の積は可逆なので ",
        math(String.raw`W`),
        " は可逆であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{V}'\,W
&= \hat{V}'\left(\left(\hat{V}'\right)^{-1}V^{(-)}\right)
&&(\because\ W := \left(\hat{V}'\right)^{-1}V^{(-)}) \\
&= \left(\hat{V}'\left(\hat{V}'\right)^{-1}\right)V^{(-)}
&&\bigl(\because\ \blkref{mat_mult_associative}\ \text{を右辺から左辺へ}\bigr) \\
&= I\,V^{(-)}
&&\bigl(\because\ \blkref{def_invertible_elements_of_R}\ (M \to M_{\mathrm{col}},\ g \to \hat{V}')\bigr) \\
&= V^{(-)}
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 2（",
        math(String.raw`W`),
        " はすべての元と可換）。",
        ref("T_V_minus_eq_T_hat_Vprime"),
        "、",
        ref("T_V_minus_is_conjugation"),
        "、",
        ref("def_hat_Vprime"),
        " (2)、",
        ref("def_T_g"),
        " より、任意の ",
        math(String.raw`x \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}\,x\,\left(V^{(-)}\right)^{-1}
&= T_{V^{(-)}}(x)
&&\bigl(\because\ \blkref{def_T_g}\ (M \to M_{\mathrm{col}},\ g \to V^{(-)})\ \text{を右辺から左辺へ}\bigr) \\
&= T_{(V^{(-)})}(x)
&&\bigl(\because\ \blkref{T_V_minus_is_conjugation}\ \text{を右辺から左辺へ}\bigr) \\
&= T_{(\hat{V}')}(x)
&&\bigl(\because\ \blkref{T_V_minus_eq_T_hat_Vprime}\bigr) \\
&= \hat{V}'\,x\,\left(\hat{V}'\right)^{-1}
&&\bigl(\because\ \blkref{def_hat_Vprime}\ (2)\bigr)
\end{aligned}`,
      ),
      paragraph([
        "である。",
        ref("def_invertible_elements_of_R"),
        " (ii) の ",
        math(String.raw`(AB)^{-1} = B^{-1}A^{-1}`),
        " より Step 1 の ",
        math(String.raw`V^{(-)} = \hat{V}'W`),
        " から ",
        math(String.raw`\left(V^{(-)}\right)^{-1} = W^{-1}\left(\hat{V}'\right)^{-1}`),
        " である。したがって、左辺は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}x\left(V^{(-)}\right)^{-1}
&= \left(\hat{V}'W\right)x\left(W^{-1}\left(\hat{V}'\right)^{-1}\right)
&&(\because\ \text{Step 1 と積の逆元の公式}) \\
&= \hat{V}'\left(W x W^{-1}\right)\left(\hat{V}'\right)^{-1}
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "と書ける。したがって ",
        math(String.raw`\hat{V}'\left(WxW^{-1}\right)\left(\hat{V}'\right)^{-1} = \hat{V}'x\left(\hat{V}'\right)^{-1}`),
        " である。可逆な ",
        math(String.raw`\hat V'`),
        " と ",
        math(String.raw`W`),
        " を順に消去すると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{V}'\left(WxW^{-1}\right)\left(\hat{V}'\right)^{-1}
&= \hat{V}'x\left(\hat{V}'\right)^{-1}
&&(\because\ \text{上の二つの共役作用の一致}) \\
WxW^{-1}
&= x
&&\bigl(\because\ \hat{V}'\ \text{の可逆性。左から}\ \left(\hat{V}'\right)^{-1}\text{、右から}\ \hat{V}'\ \text{を掛ける}\bigr) \\
Wx
&= xW
&&\bigl(\because\ W\ \text{の可逆性。右から}\ W\ \text{を掛ける}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 3（スカラーであること）。Step 2 と ",
        ref("centralizer_is_scalar"),
        " より、ある ",
        math(String.raw`c \in \mathbb{C}`),
        " が存在して ",
        math(String.raw`W = c\,I`),
        "。",
      ]),
      paragraph([
        "Step 4（",
        math(String.raw`c \neq 0`),
        "）。仮に ",
        math(String.raw`c = 0`),
        " なら Step 3 の ",
        math(String.raw`W = cI`),
        " と ",
        ref("zero_scalar_multiple_is_zero_matrix"),
        "（",
        math(String.raw`A \to I`),
        "）より ",
        math(String.raw`W = O`),
        "（零行列）だが、任意の ",
        math(String.raw`A`),
        " について ",
        ref("zero_matrix_is_left_zero_of_mat_mult"),
        " より ",
        math(String.raw`OA = O`),
        " であり、",
        math(String.raw`O \neq I`),
        " なので ",
        math(String.raw`O`),
        " は可逆でなく、Step 1 に矛盾する。よって ",
        math(String.raw`c \in \mathbb{C}^\times`),
        "。",
      ]),
      paragraph([
        "Step 5（結論）。Step 1 と Step 3 より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}
&= \hat{V}'W
&&(\because\ \text{Step 1}) \\
&= \hat{V}'\left(c\,I\right)
&&(\because\ \text{Step 3}) \\
&= c\left(\hat{V}'I\right)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\bigr) \\
&= c\,\hat{V}'
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        MOVED_FROM_INTEGER_NOTE +
          " (+) の側の V_plus_eq_c_check_Vprime と同じ筋で、centralizer_is_scalar を用いる（ノートの記録 V_eq_cVprime と同じ。クリフォード群には依存しない）。V^{(−)} の可逆性は V_minus_factors_invertible、共役作用の一致は T_V_minus_eq_T_hat_Vprime と T_V_minus_is_conjugation による。鎖の行の根拠を、(+) の側が日本語の名前で書いていたところをブロックの参照で書いた。c の値はここでは求めない。",
      ],
    },
  },
  {
    id: "minus_sector_definition_hat_number_operator",
    kind: "definition",
    title: { tex: String.raw`\hat{n}_\mu := \hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu} \text{ の定義}` },
    labels: ["def_hat_number_operator"],
    lean: ["Ising2D.HatFermiSetup.nOp", "Ising2D.hatConjIdx", "Ising2D.hatConjIdx_involutive", "Ising2D.HatIdx.card"],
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
        ref("def_hat_index_set"),
        " の共役添字の閉性より ",
        math(String.raw`\bar\mu \in \hat{\mathcal{M}}`),
        " なので、",
        ref("def_hat_fermi"),
        " により ",
        math(String.raw`\hat\psi_\mu^\dagger`),
        " と ",
        math(String.raw`\hat\psi_{\bar\mu}`),
        " は**ともに定義されている**。そこで",
      ]),
      displayMath(
        String.raw`\hat{n}_\mu := \hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}
\ \in\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})
\qquad (\mu \in \hat{\mathcal{M}})`,
      ),
      paragraph([
        "と定める。自己共役の添字（",
        ref("def_hat_index_set"),
        " の ",
        math(String.raw`\bar\mu = \mu`),
        "。零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " と、",
        math(String.raw`M_{\mathrm{col}}`),
        " が偶数のときの ",
        math(String.raw`\mu = M_{\mathrm{col}}/2`),
        "）では ",
        math(String.raw`\hat{n}_\mu = \hat\psi_\mu^\dagger\,\hat\psi_\mu`),
        " である。以下、",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " 次の単位行列 ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " を単に ",
        math(String.raw`I`),
        " と書く。次が成り立つ。",
      ]),
      list([
        [
          "(1) 共役添字の対応 ",
          math(String.raw`\mu \mapsto \bar\mu`),
          " は ",
          math(String.raw`\hat{\mathcal{M}}`),
          " から ",
          math(String.raw`\hat{\mathcal{M}}`),
          " への写像であり（",
          ref("def_hat_index_set"),
          " の共役添字の閉性）、",
          math(String.raw`\hat{\mathcal{M}}`),
          " 上の対合である：",
          math(String.raw`\bar{\bar\mu} = \mu`),
          "。",
          math(String.raw`\hat{n}_\mu`),
          " は ",
          math(String.raw`\mu \in \hat{\mathcal{M}} = \{1, \dots, M_{\mathrm{col}}\}`),
          " の ",
          math(String.raw`M_{\mathrm{col}}`),
          " 個であり、その定義に現れる添字 ",
          math(String.raw`\mu`),
          "・",
          math(String.raw`\bar\mu`),
          " はどちらも ",
          math(String.raw`\hat{\mathcal{M}}`),
          " に入る（",
          math(String.raw`\hat{\mathcal{M}}`),
          " の外の添字は要らない）。",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(1) 写像 ",
        math(String.raw`\sigma: \hat{\mathcal{M}} \to \hat{\mathcal{M}},\ \mu \mapsto \bar\mu`),
        " を置く。",
        ref("def_hat_index_set"),
        " の共役添字の閉性より ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " の像 ",
        math(String.raw`\bar\mu \in \mathbb{Z}`),
        " は ",
        math(String.raw`\hat{\mathcal{M}}`),
        " に入るので、",
        math(String.raw`\sigma`),
        " は写像として定まる。",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " を任意に取り、",
        ref("def_hat_index_set"),
        " の共役添字の場合分けに合わせて二つの場合に分ける。",
      ]),
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}^{\circ}`),
        " の場合。共役添字の閉性より ",
        math(String.raw`\sigma(\mu) = M_{\mathrm{col}} - \mu \in \hat{\mathcal{M}}^{\circ}`),
        " なので、",
        math(String.raw`\sigma`),
        " を ",
        math(String.raw`\sigma(\mu)`),
        " に施すときも ",
        math(String.raw`\hat{\mathcal{M}}^{\circ}`),
        " の側の式を使う。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma(\sigma(\mu))
&= M_{\mathrm{col}}-\sigma(\mu)
&&\bigl(\because\ \blkref{def_hat_index_set}\ \text{の}\ \bar\lambda := M_{\mathrm{col}}-\lambda\ (\lambda \to \sigma(\mu) \in \hat{\mathcal{M}}^{\circ})\bigr) \\
&= M_{\mathrm{col}}-\left(M_{\mathrm{col}}-\mu\right)
&&\bigl(\because\ \blkref{def_hat_index_set}\ \text{の}\ \bar\lambda := M_{\mathrm{col}}-\lambda\ (\lambda \to \mu \in \hat{\mathcal{M}}^{\circ})\bigr) \\
&= M_{\mathrm{col}}-M_{\mathrm{col}}+\mu
&&(\because\ \mathbb{Z}\ \text{の減法}\ a-(b-c) = a-b+c) \\
&= 0+\mu
&&(\because\ \mathbb{Z}\ \text{の加法の逆元}\ a-a = 0) \\
&= \mu
&&(\because\ \mathbb{Z}\ \text{の加法の単位元}\ 0+a = a)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " の場合（零モード）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma(\sigma(\mu))
&= \sigma(\sigma(M_{\mathrm{col}}))
&&(\because\ \mu = M_{\mathrm{col}}) \\
&= \sigma(M_{\mathrm{col}})
&&\bigl(\because\ \blkref{def_hat_index_set}\ \text{の}\ \bar\lambda := M_{\mathrm{col}}\ (\lambda = M_{\mathrm{col}})\bigr) \\
&= M_{\mathrm{col}}
&&\bigl(\because\ \blkref{def_hat_index_set}\ \text{の}\ \bar\lambda := M_{\mathrm{col}}\ (\lambda = M_{\mathrm{col}})\bigr) \\
&= \mu
&&(\because\ \mu = M_{\mathrm{col}})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\hat{\mathcal{M}} = \hat{\mathcal{M}}^{\circ} \cup \{M_{\mathrm{col}}\}`),
        "（",
        ref("def_hat_index_set"),
        "）なので、二つの場合で ",
        math(String.raw`\hat{\mathcal{M}}`),
        " の元は尽きている。したがって ",
        math(String.raw`\sigma \circ \sigma`),
        " は ",
        math(String.raw`\hat{\mathcal{M}}`),
        " 上の恒等写像である。これから ",
        math(String.raw`\sigma`),
        " が全単射であることを示す。単射: ",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        " が ",
        math(String.raw`\sigma(\mu) = \sigma(\nu)`),
        " を満たすとき、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mu
&= \sigma(\sigma(\mu))
&&(\because\ \text{上の二つの場合の鎖}) \\
&= \sigma(\sigma(\nu))
&&(\because\ \sigma(\mu) = \sigma(\nu)) \\
&= \nu
&&(\because\ \text{上の二つの場合の鎖}\ (\mu \to \nu))
\end{aligned}`,
      ),
      paragraph([
        "全射: ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " に対し ",
        math(String.raw`\sigma(\nu) \in \hat{\mathcal{M}}`),
        " であり、上の二つの場合の鎖（",
        math(String.raw`\mu \to \nu`),
        "）より ",
        math(String.raw`\sigma(\sigma(\nu)) = \nu`),
        " なので、",
        math(String.raw`\nu`),
        " は ",
        math(String.raw`\sigma(\nu)`),
        " の像である。よって ",
        math(String.raw`\sigma`),
        " は ",
        math(String.raw`\hat{\mathcal{M}}`),
        " 上の対合（2 回施すと恒等写像になる全単射）である。",
      ]),
      paragraph([
        "主張 (1) の残りの二つ（",
        math(String.raw`\hat{n}_\mu`),
        " の個数と、その添字が ",
        math(String.raw`\hat{\mathcal{M}}`),
        " に入ること）は、対合であることではなく ",
        ref("def_hat_index_set"),
        " から従う。",
        math(String.raw`\hat{\mathcal{M}} = \{1, \dots, M_{\mathrm{col}}\}`),
        " は ",
        math(String.raw`M_{\mathrm{col}}`),
        " 個の元を持つ（",
        ref("def_hat_index_set"),
        " の定義）ので、",
        math(String.raw`\hat{n}_\mu`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "）は ",
        math(String.raw`M_{\mathrm{col}}`),
        " 個である。",
        math(String.raw`\hat{n}_\mu = \hat\psi_\mu^\dagger\,\hat\psi_{\sigma(\mu)}`),
        " に現れる添字は ",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " と、冒頭で共役添字の閉性により ",
        math(String.raw`\hat{\mathcal{M}}`),
        " に入ると確かめた ",
        math(String.raw`\sigma(\mu)`),
        " である。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE +
          " ノートの note_evenEigen_001_…_004_definition_number_operator（n_μ := ψ_μ^† ψ_{−μ}、μ ∈ 𝓘）を、(+) の側の def_check_number_operator と同じ形で書いた。対になる添字は M_col+1−μ ではなく def_hat_index_set の共役添字 μ̄ で、(1) の対合の証明は def_hat_index_set の共役添字の定め方に合わせて μ ∈ 𝓜̂° と零モード μ = M_col の二つの場合に分けた。ノートの 𝓘（γ_2(θ_μ) ≠ 0 の添字）による除外は、def_hat_fermi が零モードを P_0 で定めて全 μ ∈ 𝓜̂ で意味をもつので要らない。(+) の側の (2)（X̌ と V̌' をこの記号で書き直す式）に当たるものは、V'^{(−)} を置く行で足す。"] },
  },
  {
    id: "minus_sector_claim_hat_number_operator_idempotent",
    kind: "claim",
    title: { tex: String.raw`\hat{n}_\mu^2 = \hat{n}_\mu` },
    labels: ["hat_number_operator_idempotent"],
    lean: ["Ising2D.HatFermiSetup.hat_number_operator_idempotent", "Ising2D.HatFermiSetup.nOp_sq", "Ising2D.HatFermiSetup.nOp_mul_self", "Ising2D.HatFermiSetup.cre_sq", "Ising2D.HatFermiSetup.ann_sq", "Ising2D.HatFermiSetup.cre_add_self_eq_zero", "Ising2D.HatFermiSetup.ann_add_self_eq_zero", "Ising2D.HatFermiSetup.cre_ann_add_ann_cre_eq_one", "Ising2D.HatFermiSetup.ann_mul_cre"],
    statement: [
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        "）について、",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \hat\psi_\mu^\dagger\hat\psi_\mu^\dagger = O,
\qquad \hat\psi_{\bar\mu}\hat\psi_{\bar\mu} = O`),
        ],
        [
          math(String.raw`\text{(2)}\quad \hat\psi_{\bar\mu}\,\hat\psi_\mu^\dagger = I - \hat{n}_\mu`),
        ],
        [math(String.raw`\text{(3)}\quad \hat{n}_\mu^2 = \hat{n}_\mu`)],
      ]),
      paragraph([
        math(String.raw`O, I \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " は零行列（",
        ref("def_zero_matrix"),
        "）と単位行列（",
        ref("def_identity_matrix"),
        "）、",
        math(String.raw`\hat{n}_\mu^2`),
        " は ",
        ref("def_exp"),
        " (1) の冪である。",
      ]),
    ],
    proof: [
      paragraph([
        "(1) ",
        ref("anticommutator_of_hat_psi"),
        " の第 1 式で ",
        math(String.raw`\nu \to \mu`),
        " と取ると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_\mu^\dagger\hat\psi_\mu^\dagger + \hat\psi_\mu^\dagger\hat\psi_\mu^\dagger
&= \left[\hat\psi_\mu^\dagger, \hat\psi_\mu^\dagger\right]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X, W \to \hat\psi_\mu^\dagger)\ \text{を右辺から左辺へ}\right) \\
&= O
   \quad \left(\because\ \blkref{anticommutator_of_hat_psi}\ \text{の第 1 式}\ (\nu \to \mu)\right)
\end{aligned}`,
      ),
      paragraph([
        "なので、",
        ref("matrix_sum_with_itself_zero_implies_zero"),
        " を ",
        math(String.raw`m, p \to 2^{M_{\mathrm{col}}},\ X \to \hat\psi_\mu^\dagger\hat\psi_\mu^\dagger`),
        " で引いて ",
        math(String.raw`\hat\psi_\mu^\dagger\hat\psi_\mu^\dagger = O`),
        " を得る。",
        math(String.raw`\bar\mu \in \hat{\mathcal{M}}`),
        "（",
        ref("def_hat_index_set"),
        " の共役添字の閉性）なので、第 3 式で両方の添字を ",
        math(String.raw`\bar\mu`),
        " と取ると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_{\bar\mu}\hat\psi_{\bar\mu}
  +\hat\psi_{\bar\mu}\hat\psi_{\bar\mu}
&= \left[\hat\psi_{\bar\mu},\hat\psi_{\bar\mu}\right]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X, W \to \hat\psi_{\bar\mu})\ \text{を右辺から左辺へ}\right) \\
&= O
   \quad \left(\because\ \blkref{anticommutator_of_hat_psi}\ \text{の第 3 式}\ (\mu, \nu \to \bar\mu)\right)
\end{aligned}`,
      ),
      paragraph([
        "なので、",
        ref("matrix_sum_with_itself_zero_implies_zero"),
        " を ",
        math(String.raw`m, p \to 2^{M_{\mathrm{col}}},\ X \to \hat\psi_{\bar\mu}\hat\psi_{\bar\mu}`),
        " で引いて ",
        math(String.raw`\hat\psi_{\bar\mu}\hat\psi_{\bar\mu} = O`),
        " を得る。",
      ]),
      paragraph([
        "(2) ",
        ref("anticommutator_of_hat_psi"),
        " の第 2 式で ",
        math(String.raw`\nu \to \bar\mu`),
        " と取ると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}
 +\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger
&= \left[\hat\psi_\mu^\dagger, \hat\psi_{\bar\mu}\right]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X \to \hat\psi_\mu^\dagger,\ W \to \hat\psi_{\bar\mu})\ \text{を右辺から左辺へ}\right) \\
&= \delta_{\bar\mu,\,\bar\mu}\,I
   \quad \left(\because\ \blkref{anticommutator_of_hat_psi}\ \text{の第 2 式}\ (\nu \to \bar\mu)\right) \\
&= 1_{\mathbb{C}}\,I
   \quad \left(\because\ \blkref{def_kronecker_delta}\ (n \to M_{\mathrm{col}},\ i, j \to \bar\mu)\ \text{の}\ i = j\ \text{の場合}\right) \\
&= I
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I)\right)
\end{aligned}`,
      ),
      paragraph([
        "である（",
        math(String.raw`\hat{\mathcal{M}}`),
        " へ絞ったので合同式の計算が要らない）。よって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger
&= I-\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}
   \quad \left(\because\ \blkref{matrix_summand_from_sum_equation}\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\mu^\dagger\hat\psi_{\bar\mu},\ B \to \hat\psi_{\bar\mu}\hat\psi_\mu^\dagger,\ C \to I)\ \text{と直前の鎖}\right) \\
&= I-\hat{n}_\mu
   \quad (\because \hat{n}_\mu\ \text{の定義。}\blkref{def_hat_number_operator})
\end{aligned}`,
      ),
      paragraph(["(3) (1)(2) を使って"]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\mu^2
&= \hat{n}_\mu^1\,\hat{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 1,\ A \to \hat{n}_\mu)\right) \\
&= \left(\hat{n}_\mu^0\,\hat{n}_\mu\right)\hat{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 0,\ A \to \hat{n}_\mu)\right) \\
&= \left(I\,\hat{n}_\mu\right)\hat{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\ (A \to \hat{n}_\mu)\right) \\
&= \hat{n}_\mu\,\hat{n}_\mu
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu)\right) \\
&= \left(\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}\right)\left(\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}\right)
   \quad (\because \hat{n}_\mu\ \text{の定義。}\blkref{def_hat_number_operator}) \\
&= \hat\psi_\mu^\dagger\left(\hat\psi_{\bar\mu}\left(\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\mu^\dagger,\ B \to \hat\psi_{\bar\mu},\ C \to \hat\psi_\mu^\dagger\hat\psi_{\bar\mu})\right) \\
&= \hat\psi_\mu^\dagger\left(\left(\hat\psi_{\bar\mu}\hat\psi_\mu^\dagger\right)\hat\psi_{\bar\mu}\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_{\bar\mu},\ B \to \hat\psi_\mu^\dagger,\ C \to \hat\psi_{\bar\mu})\ \text{を右辺から左辺へ}\right) \\
&= \hat\psi_\mu^\dagger\left(\left(I - \hat{n}_\mu\right)\hat\psi_{\bar\mu}\right)
   \quad (\because \text{(2)}) \\
&= \hat\psi_\mu^\dagger\left(\left(I + \left(-\hat{n}_\mu\right)\right)\hat\psi_{\bar\mu}\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \hat{n}_\mu)\right) \\
&= \hat\psi_\mu^\dagger\left(I\hat\psi_{\bar\mu} + \left(-\hat{n}_\mu\right)\hat\psi_{\bar\mu}\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to -\hat{n}_\mu,\ C \to \hat\psi_{\bar\mu})\right) \\
&= \hat\psi_\mu^\dagger\left(\hat\psi_{\bar\mu} + \left(-\hat{n}_\mu\right)\hat\psi_{\bar\mu}\right)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_{\bar\mu})\right) \\
&= \hat\psi_\mu^\dagger\left(\hat\psi_{\bar\mu} + \left(-\left(\hat{n}_\mu\hat\psi_{\bar\mu}\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to \hat\psi_{\bar\mu})\right) \\
&= \hat\psi_\mu^\dagger\hat\psi_{\bar\mu} + \hat\psi_\mu^\dagger\left(-\left(\hat{n}_\mu\hat\psi_{\bar\mu}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\mu^\dagger,\ B \to \hat\psi_{\bar\mu},\ C \to -(\hat{n}_\mu\hat\psi_{\bar\mu}))\right) \\
&= \hat\psi_\mu^\dagger\hat\psi_{\bar\mu} + \left(-\left(\hat\psi_\mu^\dagger\left(\hat{n}_\mu\hat\psi_{\bar\mu}\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\mu^\dagger,\ B \to \hat{n}_\mu\hat\psi_{\bar\mu})\right) \\
&= \hat\psi_\mu^\dagger\hat\psi_{\bar\mu} - \hat\psi_\mu^\dagger\left(\hat{n}_\mu\hat\psi_{\bar\mu}\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\mu^\dagger\hat\psi_{\bar\mu},\ B \to \hat\psi_\mu^\dagger(\hat{n}_\mu\hat\psi_{\bar\mu}))\ \text{を右辺から左辺へ}\right) \\
&= \hat{n}_\mu - \hat\psi_\mu^\dagger\left(\hat{n}_\mu\hat\psi_{\bar\mu}\right)
   \quad (\because \hat{n}_\mu\ \text{の定義。}\blkref{def_hat_number_operator}) \\
&= \hat{n}_\mu - \hat\psi_\mu^\dagger\left(\left(\hat\psi_\mu^\dagger\hat\psi_{\bar\mu}\right)\hat\psi_{\bar\mu}\right)
   \quad (\because \hat{n}_\mu\ \text{の定義。}\blkref{def_hat_number_operator}) \\
&= \hat{n}_\mu - \hat\psi_\mu^\dagger\left(\hat\psi_\mu^\dagger\left(\hat\psi_{\bar\mu}\hat\psi_{\bar\mu}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\mu^\dagger,\ B \to \hat\psi_{\bar\mu},\ C \to \hat\psi_{\bar\mu})\right) \\
&= \hat{n}_\mu - \left(\hat\psi_\mu^\dagger\hat\psi_\mu^\dagger\right)\left(\hat\psi_{\bar\mu}\hat\psi_{\bar\mu}\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\mu^\dagger,\ B \to \hat\psi_\mu^\dagger,\ C \to \hat\psi_{\bar\mu}\hat\psi_{\bar\mu})\ \text{を右辺から左辺へ}\right) \\
&= \hat{n}_\mu - O\left(\hat\psi_{\bar\mu}\hat\psi_{\bar\mu}\right)
   \quad (\because \text{(1) の第 1 式}) \\
&= \hat{n}_\mu - O\,O
   \quad (\because \text{(1) の第 2 式}) \\
&= \hat{n}_\mu - O
   \quad \left(\because\ \blkref{zero_matrix_is_left_zero_of_mat_mult}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ B \to O)\right) \\
&= \hat{n}_\mu
   \quad \left(\because\ \blkref{matrix_minus_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ X \to \hat{n}_\mu)\right)
\end{aligned}`,
      ),
      paragraph([
        "自己共役の添字（",
        ref("def_hat_index_set"),
        " の ",
        math(String.raw`\bar\mu = \mu`),
        "、すなわち零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " と、",
        math(String.raw`M_{\mathrm{col}}`),
        " が偶数のときの ",
        math(String.raw`\mu = M_{\mathrm{col}}/2`),
        "）でも、上の (1)(2)(3) の証明はそのまま成り立つ。上の鎖は ",
        math(String.raw`\hat\psi_{\bar\mu}`),
        " と ",
        math(String.raw`\hat\psi_\mu`),
        " が別の行列であることを使わず、",
        ref("anticommutator_of_hat_psi"),
        " を添字の組 ",
        math(String.raw`(\mu,\mu)`),
        "・",
        math(String.raw`(\bar\mu,\bar\mu)`),
        "・",
        math(String.raw`(\mu,\bar\mu)`),
        " で引くだけだからである。",
        math(String.raw`\bar\mu = \mu`),
        " のとき (1) の第 2 式は ",
        math(String.raw`\hat\psi_\mu\hat\psi_\mu = O`),
        "、(2) の鎖が引く第 2 式は ",
        ref("anticommutator_of_hat_psi"),
        " の主張の末尾の ",
        math(String.raw`\left[\hat\psi_\mu^\dagger, \hat\psi_\mu\right]_+ = I`),
        " であり、(2) は ",
        math(String.raw`\hat\psi_\mu\hat\psi_\mu^\dagger = I - \hat{n}_\mu`),
        "（",
        math(String.raw`\hat{n}_\mu = \hat\psi_\mu^\dagger\hat\psi_\mu`),
        "）を述べる。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE +
          " ノートの note_evenEigen_002_…_005_claim_number_operator_idempotent を、(+) の側の check_number_operator_idempotent の証明と同じ鎖で書いた（M_col+1−μ を μ̄ に替えた）。自己共役の添字 μ̄ = μ（零モードと、M_col が偶数のときの μ = M_col/2）では、鎖が ψ̂_{μ̄} と ψ̂_μ を別の行列として使わないので場合を分けずに済み、そのことと各式の読みを証明の末尾に書いた。(+) の側でも M_col が奇数のときの μ = (M_col+1)/2 が同じ形の自己共役の添字である。"] },
  },
  {
    id: "minus_sector_claim_hat_number_operators_commute",
    kind: "claim",
    title: { tex: String.raw`\hat{n}_\mu \hat{n}_\nu = \hat{n}_\nu \hat{n}_\mu` },
    labels: ["hat_number_operators_commute"],
    lean: ["Ising2D.HatFermiSetup.hat_number_operators_commute", "Ising2D.HatFermiSetup.nOp_mul_nOp_of_ne", "Ising2D.HatFermiSetup.commute_cre_nOp", "Ising2D.HatFermiSetup.commute_ann_nOp", "Ising2D.HatFermiSetup.conj_val_ne_of_ne", "Ising2D.HatFermiSetup.anticomm_cre_cre_eq_zero", "Ising2D.HatFermiSetup.anticomm_cre_ann_eq_zero", "Ising2D.HatFermiSetup.anticomm_ann_cre_eq_zero", "Ising2D.HatFermiSetup.anticomm_ann_ann_eq_zero", "Ising2D.HatFermiSetup.mul_eq_neg_of_anticomm_eq_zero", "Ising2D.HatFermiSetup.mul_nOp_of_anticommute"],
    statement: [
      paragraph([
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        " が ",
        math(String.raw`\mu \neq \nu`),
        " を満たすとき、",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \hat\psi_\mu^\dagger\,\hat{n}_\nu = \hat{n}_\nu\,\hat\psi_\mu^\dagger,
\qquad \hat\psi_{\bar\mu}\,\hat{n}_\nu = \hat{n}_\nu\,\hat\psi_{\bar\mu}`),
        ],
        [math(String.raw`\text{(2)}\quad \hat{n}_\mu \hat{n}_\nu = \hat{n}_\nu \hat{n}_\mu`)],
      ]),
    ],
    proof: [
      paragraph([
        "Step 1（4 つの反交換関係）。",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        " かつ ",
        math(String.raw`\mu \neq \nu`),
        " である。",
        ref("def_hat_index_set"),
        " の共役添字の閉性より ",
        math(String.raw`\bar\mu, \bar\nu \in \hat{\mathcal{M}}`),
        " なので、",
        ref("anticommutator_of_hat_psi"),
        " を ",
        math(String.raw`(\mu,\nu)`),
        "、",
        math(String.raw`(\mu,\bar\nu)`),
        "、",
        math(String.raw`(\nu,\bar\mu)`),
        "、",
        math(String.raw`(\bar\mu,\bar\nu)`),
        " の 4 通りに適用できる。以下の ",
        math(String.raw`I`),
        " は ",
        ref("def_identity_matrix"),
        " の単位行列 ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " である。まず対の条件を見る：",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\delta_{\bar\nu,\,\bar\mu}
&= \delta_{\mu,\,\nu}
   \quad \left(\because\ \bar\nu = \bar\mu \iff \mu = \nu\text{。}\blkref{def_hat_number_operator}\ \text{(1) の対合}\ \mu \mapsto \bar\mu\ \text{は単射}\right) \\
&= 0
   \quad \left(\because\ \blkref{def_kronecker_delta}\ (n \to M_{\mathrm{col}},\ i \to \mu,\ j \to \nu)\ \text{の}\ i \neq j\ \text{の場合。}\mu \neq \nu\right)
\end{aligned}`,
      ),
      paragraph([
        "である（添字を ",
        math(String.raw`\hat{\mathcal{M}}`),
        " に絞ってあるので、合同式を経由せずこの等号で済む。",
        ref("def_hat_index_set"),
        " の対の判定）。したがって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
{\left[\hat\psi_\mu^\dagger, \hat\psi_\nu^\dagger\right]_+} &= O
   \quad (\because \text{$\hat\psi$ の反交換関係の第 1 式。}\blkref{anticommutator_of_hat_psi}), \\
{\left[\hat\psi_\mu^\dagger, \hat\psi_{\bar\nu}\right]_+}
  &= \delta_{\bar\nu,\,\bar\mu}\,I
   \quad (\because \text{$\hat\psi$ の反交換関係の第 2 式 }(\nu \to \bar\nu)\text{。}\blkref{anticommutator_of_hat_psi}) \\
  &= 0_{\mathbb{C}}\,I
   \quad (\because \text{直前の }\delta\text{ の計算 }\delta_{\bar\nu,\,\bar\mu}=0) \\
  &= O
   \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I)\right), \\
{\left[\hat\psi_{\bar\mu}, \hat\psi_\nu^\dagger\right]_+}
  &= \hat\psi_{\bar\mu}\hat\psi_\nu^\dagger + \hat\psi_\nu^\dagger\hat\psi_{\bar\mu}
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X \to \hat\psi_{\bar\mu},\ W \to \hat\psi_\nu^\dagger)\right) \\
  &= \hat\psi_\nu^\dagger\hat\psi_{\bar\mu} + \hat\psi_{\bar\mu}\hat\psi_\nu^\dagger
   \quad \left(\because\ \blkref{matrix_sum_is_commutative}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_{\bar\mu}\hat\psi_\nu^\dagger,\ B \to \hat\psi_\nu^\dagger\hat\psi_{\bar\mu})\right) \\
  &= \left[\hat\psi_\nu^\dagger, \hat\psi_{\bar\mu}\right]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}},\ X \to \hat\psi_\nu^\dagger,\ W \to \hat\psi_{\bar\mu})\ \text{を右辺から左辺へ}\right) \\
  &= \delta_{\bar\mu,\,\bar\nu}\,I
   \quad (\because \text{$\hat\psi$ の反交換関係の第 2 式 }(\mu \to \nu,\ \nu \to \bar\mu)\text{。}\blkref{anticommutator_of_hat_psi}) \\
  &= \delta_{\bar\nu,\,\bar\mu}\,I
   \quad \left(\because\ \blkref{def_kronecker_delta}\ (n \to M_{\mathrm{col}},\ i \to \bar\mu,\ j \to \bar\nu)\ \text{（}i = j\text{ と }j = i\text{ は同値なので }\delta_{i,j} = \delta_{j,i}\text{）}\right) \\
  &= 0_{\mathbb{C}}\,I
   \quad (\because \text{直前の }\delta\text{ の計算 }\delta_{\bar\nu,\,\bar\mu}=0) \\
  &= O
   \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I)\right), \\
{\left[\hat\psi_{\bar\mu}, \hat\psi_{\bar\nu}\right]_+} &= O
   \quad (\because \text{$\hat\psi$ の反交換関係の第 3 式。}\blkref{anticommutator_of_hat_psi})
\end{aligned}`,
      ),
      paragraph([
        "（右辺の ",
        math(String.raw`O \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列。",
        ref("anticommutator_of_hat_psi"),
        " の右辺の ",
        math(String.raw`0`),
        " である。）",
        math(String.raw`X \in \{\hat\psi_\mu^\dagger, \hat\psi_{\bar\mu}\}`),
        " と ",
        math(String.raw`W \in \{\hat\psi_\nu^\dagger, \hat\psi_{\bar\nu}\}`),
        " を取ると、",
        math(String.raw`[X, W]_+`),
        " は上の 4 式の左辺のどれかなので",
      ]),
      displayMath(
        String.raw`\begin{aligned}
XW + WX
&= [X, W]_+
   \quad \left(\because\ \blkref{def_matrix_anticommutator}\ (n \to 2^{M_{\mathrm{col}}})\ \text{を右辺から左辺へ}\right) \\
&= O
   \quad (\because \text{上の 4 式のうち } [X, W]_+ \text{ を左辺に持つ式})
\end{aligned}`,
      ),
      paragraph([
        "である。よって ",
        ref("matrix_equals_negation_if_sum_is_zero"),
        " を ",
        math(String.raw`m, p \to 2^{M_{\mathrm{col}}}`),
        "、主張の ",
        math(String.raw`X`),
        " をこの Step の ",
        math(String.raw`XW`),
        " に、主張の ",
        math(String.raw`Y`),
        " を ",
        math(String.raw`WX`),
        " に置き換えて引いて、",
        math(String.raw`X`),
        " と ",
        math(String.raw`W`),
        " のどの組み合わせでも ",
        math(String.raw`XW = -(WX)`),
        " を得る。",
      ]),
      paragraph([
        "Step 2（(1) の証明）。",
        math(String.raw`X \in \{\hat\psi_\mu^\dagger, \hat\psi_{\bar\mu}\}`),
        " を取ると、",
        math(String.raw`\hat{n}_\nu`),
        " の定義（",
        ref("def_hat_number_operator"),
        "）を開き、Step 1 を 2 回使って",
      ]),
      displayMath(
        String.raw`\begin{aligned}
X\,\hat{n}_\nu
&= X\left(\hat\psi_\nu^\dagger\hat\psi_{\bar\nu}\right)
   \quad (\because \hat{n}_\nu\ \text{の定義}) \\
&= \left(X\,\hat\psi_\nu^\dagger\right)\hat\psi_{\bar\nu}
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to X,\ B \to \hat\psi_\nu^\dagger,\ C \to \hat\psi_{\bar\nu})\ \text{を右辺から左辺へ}\right) \\
&= \left(-\left(\hat\psi_\nu^\dagger X\right)\right)\hat\psi_{\bar\nu}
   \quad (\because \text{Step 1 の } X\hat\psi_\nu^\dagger = -(\hat\psi_\nu^\dagger X)) \\
&= -\left(\left(\hat\psi_\nu^\dagger X\right)\hat\psi_{\bar\nu}\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\nu^\dagger X,\ B \to \hat\psi_{\bar\nu})\right) \\
&= -\left(\hat\psi_\nu^\dagger\left(X\,\hat\psi_{\bar\nu}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\nu^\dagger,\ B \to X,\ C \to \hat\psi_{\bar\nu})\right) \\
&= -\left(\hat\psi_\nu^\dagger\left(-\left(\hat\psi_{\bar\nu}X\right)\right)\right)
   \quad (\because \text{Step 1 の } X\hat\psi_{\bar\nu} = -(\hat\psi_{\bar\nu}X)) \\
&= -\left(-\left(\hat\psi_\nu^\dagger\left(\hat\psi_{\bar\nu}X\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\nu^\dagger,\ B \to \hat\psi_{\bar\nu}X)\right) \\
&= \hat\psi_\nu^\dagger\left(\hat\psi_{\bar\nu}X\right)
   \quad \left(\because\ \blkref{matrix_double_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\nu^\dagger(\hat\psi_{\bar\nu}X))\right) \\
&= \left(\hat\psi_\nu^\dagger\hat\psi_{\bar\nu}\right)X
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\nu^\dagger,\ B \to \hat\psi_{\bar\nu},\ C \to X)\ \text{を右辺から左辺へ}\right) \\
&= \hat{n}_\nu\,X
   \quad (\because \hat{n}_\nu\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`X = \hat\psi_\mu^\dagger`),
        " と ",
        math(String.raw`X = \hat\psi_{\bar\mu}`),
        " の両方でこれが成り立つ。",
      ]),
      paragraph([
        "Step 3（(2) の証明）。",
        math(String.raw`\hat{n}_\mu, \hat{n}_\nu`),
        " の定義（",
        ref("def_hat_number_operator"),
        "）を開き、(1) を 2 回使って",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\mu \hat{n}_\nu
&= \left(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}\right)\hat{n}_\nu
   \quad (\because \hat{n}_\mu\ \text{の定義}) \\
&= \hat\psi_\mu^\dagger\left(\hat\psi_{\bar\mu}\,\hat{n}_\nu\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\mu^\dagger,\ B \to \hat\psi_{\bar\mu},\ C \to \hat{n}_\nu)\right) \\
&= \hat\psi_\mu^\dagger\left(\hat{n}_\nu\,\hat\psi_{\bar\mu}\right)
   \quad (\because \text{(1) を } X = \hat\psi_{\bar\mu} \text{ に適用}) \\
&= \left(\hat\psi_\mu^\dagger\,\hat{n}_\nu\right)\hat\psi_{\bar\mu}
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_\mu^\dagger,\ B \to \hat{n}_\nu,\ C \to \hat\psi_{\bar\mu})\ \text{を右辺から左辺へ}\right) \\
&= \left(\hat{n}_\nu\,\hat\psi_\mu^\dagger\right)\hat\psi_{\bar\mu}
   \quad (\because \text{(1) を } X = \hat\psi_\mu^\dagger \text{ に適用}) \\
&= \hat{n}_\nu\left(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu}\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\nu,\ B \to \hat\psi_\mu^\dagger,\ C \to \hat\psi_{\bar\mu})\right) \\
&= \hat{n}_\nu \hat{n}_\mu
   \quad (\because \hat{n}_\mu\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\nu = \bar\mu`),
        "（",
        math(String.raw`\mu \neq \bar\mu`),
        " の対）の場合も、",
        math(String.raw`\mu`),
        " か ",
        math(String.raw`\nu`),
        " が自己共役の添字（",
        ref("def_hat_index_set"),
        "）の場合も、場合を分ける必要はない。上の証明が添字について使うのは Step 1 の ",
        math(String.raw`\delta_{\bar\nu,\,\bar\mu} = 0`),
        " だけで、これは ",
        math(String.raw`\mu \neq \nu`),
        " と ",
        ref("def_hat_number_operator"),
        " (1) から出るからである。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE +
          " ノートの note_evenEigen_003_…_006_claim_number_operators_commute を、(+) の側の check_number_operators_commute の証明と同じ鎖で書いた。Step 1 の δ_{ν̄,μ̄} = δ_{μ,ν} は、(+) の側の M_col+1−ν = M_col+1−μ ⟺ μ = ν の代わりに def_hat_number_operator (1) の対合の単射性で示した。ν = μ̄ の対や自己共役の添字でも場合を分けずに済むことを証明の末尾に書いた。"] },
  },
  {
    id: "minus_sector_claim_trace_of_hat_number_operator_product",
    kind: "claim",
    title: {
      tex: String.raw`\mathrm{tr}\!\left(R_{\mu_1}^{(e_1)}\cdots R_{\mu_k}^{(e_k)}\right) = 2^{M_{\mathrm{col}}-k}
\quad \left(R_\mu^{(1)} = \hat{n}_\mu,\ R_\mu^{(0)} = I - \hat{n}_\mu\right)`,
    },
    labels: ["trace_of_hat_number_operator_product"],
    lean: ["Ising2D.HatFermiSetup.trace_of_hat_number_operator_product", "Ising2D.HatFermiSetup.trace_projFactor_finProdLeft", "Ising2D.HatFermiSetup.trace_identity_base_case", "Ising2D.HatFermiSetup.trace_nOpProd", "Ising2D.HatFermiSetup.trace_nOp", "Ising2D.HatFermiSetup.trace_nOpProd_univ"],
    statement: [
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " と ",
        math(String.raw`e \in \{0,1\}`),
        " に対して",
      ]),
      displayMath(
        String.raw`R_\mu^{(1)} := \hat{n}_\mu, \qquad R_\mu^{(0)} := I - \hat{n}_\mu
\ \in\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "と書く（",
        ref("def_hat_number_operator"),
        "）。このとき、",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        "、相異なる ",
        math(String.raw`\mu_1,\dots,\mu_k \in \hat{\mathcal{M}}`),
        "、および ",
        math(String.raw`e_1,\dots,e_k \in \{0,1\}`),
        " について、",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(R_{\mu_1}^{(e_1)}R_{\mu_2}^{(e_2)}\cdots R_{\mu_k}^{(e_k)}\right)
= 2^{M_{\mathrm{col}}-k}`,
      ),
      paragraph([
        math(String.raw`k \geq 1`),
        " のとき左辺の積は ",
        ref("def_finite_product_of_matrices"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ r \to k,\ A_j \to R_{\mu_j}^{(e_j)}`),
        "）の左から順に掛ける有限積 ",
        math(String.raw`\prod_{j=1}^{k} R_{\mu_j}^{(e_j)}`),
        "、右辺は ",
        ref("def_power_of_complex_number"),
        " の冪で、底の ",
        math(String.raw`2`),
        " は ",
        math(String.raw`2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）である（",
        math(String.raw`\mu_1,\dots,\mu_k`),
        " は ",
        math(String.raw`\hat{\mathcal{M}}`),
        " の相異なる元なので ",
        math(String.raw`k \leq M_{\mathrm{col}}`),
        "）。",
      ]),
      paragraph([
        "（",
        math(String.raw`k = 0`),
        " のときは空の積を ",
        math(String.raw`I`),
        " と読み、",
        math(String.raw`\mathrm{tr}(I) = 2^{M_{\mathrm{col}}}`),
        " である。）とくに ",
        math(String.raw`e_1 = \cdots = e_k = 1`),
        " と取れば ",
        math(String.raw`\mathrm{tr}\!\left(\hat{n}_{\mu_1}\cdots\hat{n}_{\mu_k}\right) = 2^{M_{\mathrm{col}}-k}`),
        " であり、",
        math(String.raw`\mathrm{tr}(\hat{n}_\mu) = 2^{M_{\mathrm{col}}-1}`),
        "、",
        math(String.raw`k = M_{\mathrm{col}}`),
        " のとき ",
        math(String.raw`\mathrm{tr}(\hat{n}_1\cdots\hat{n}_{M_{\mathrm{col}}}) = 1`),
        "。",
      ]),
    ],
    proof: [
      paragraph([
        "以下 ",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "（",
        ref("def_identity_matrix"),
        "）と書き、トレースは ",
        ref("def_trace"),
        "、積は ",
        ref("mat_mult"),
        "（",
        math(String.raw`m, n, p \to 2^{M_{\mathrm{col}}}`),
        "）による。",
        math(String.raw`k`),
        " についての帰納法で、相異なる添字の全ての列 ",
        math(String.raw`\mu_1,\dots,\mu_k`),
        " と全ての ",
        math(String.raw`e_1,\dots,e_k`),
        " について示す。",
      ]),
      paragraph([
        "基底段階（",
        math(String.raw`k = 0`),
        "）。空の積は主張の読みにより ",
        math(String.raw`I`),
        " である。行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " は ",
        ref("def_power_of_integer"),
        " の整数の冪 ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        " で、",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より ",
        math(String.raw`2_{\mathbb{Z}}^{\,M_{\mathrm{col}}} \in \mathbb{Z}_{\geq 1}`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}(I)
&= \sum_{l=1}^{2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}} 1_{\mathbb{C}}
   \quad \left(\because\ \blkref{trace_basic_properties}\ \text{(3)}\ (n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}},\ \text{添字}\ k \to l)\right) \\
&= \sum_{l=1}^{2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}} (1_{\mathbb{R}})_{\mathbb{C}}
   \quad \left(\because\ 1_{\mathbb{C}}\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ (1_{\mathbb{R}})_{\mathbb{C}}\ \text{を}\ 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}\ \text{個の項へ同時に}\right) \\
&= \Bigl(\sum_{l=1}^{2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}} 1_{\mathbb{R}}\Bigr)_{\mathbb{C}}
   \quad \left(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}},\ \text{添字}\ j \to l,\ r_j \to 1_{\mathbb{R}})\right) \\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(2_{\mathbb{Z}}^{\,M_{\mathrm{col}}})\, 1_{\mathbb{R}}\bigr)_{\mathbb{C}}
   \quad \left(\because\ \blkref{finite_sum_of_constant_real_number}\ (m \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}},\ r \to 1_{\mathbb{R}})\right) \\
&= \bigl(\iota_{\mathbb{Z}\to\mathbb{R}}(2_{\mathbb{Z}}^{\,M_{\mathrm{col}}})\bigr)_{\mathbb{C}}
   \quad (\because\ 1_{\mathbb{R}}\ \text{は}\ \mathbb{R}\ \text{の乗法の単位元}) \\
&= \bigl(2_{\mathbb{R}}^{\,M_{\mathrm{col}}}\bigr)_{\mathbb{C}}
   \quad \left(\because\ \blkref{inclusion_zz_to_rr_of_power_of_two}\ (M \to M_{\mathrm{col}})\right) \\
&= \bigl((2_{\mathbb{R}})_{\mathbb{C}}\bigr)^{M_{\mathrm{col}}}
   \quad \left(\because\ \blkref{real_inclusion_preserves_power}\ (r \to 2_{\mathbb{R}},\ m \to M_{\mathrm{col}})\right) \\
&= 2^{M_{\mathrm{col}}}
   \quad (\because\ \text{主張の右辺の底}\ 2 := 2_{\mathbb{C}} := (2_{\mathbb{R}})_{\mathbb{C}}) \\
&= 2^{M_{\mathrm{col}}-0}
   \quad (\because \mathbb{Z}\ \text{の計算}\ M_{\mathrm{col}} - 0 = M_{\mathrm{col}})
\end{aligned}`,
      ),
      paragraph([
        "帰納段階。",
        math(String.raw`k \in \mathbb{Z}_{\geq 1}`),
        " とし、",
        math(String.raw`k-1`),
        " 個の相異なる添字の全ての列と全ての ",
        math(String.raw`e`),
        " の選び方について主張が成り立つと仮定する。相異なる ",
        math(String.raw`\mu_1,\dots,\mu_k \in \hat{\mathcal{M}}`),
        " と ",
        math(String.raw`e_1,\dots,e_k \in \{0,1\}`),
        " を取る。",
        math(String.raw`\hat{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        "（",
        ref("def_hat_index_set"),
        "）の相異なる ",
        math(String.raw`k`),
        " 個の元なので ",
        math(String.raw`k \leq M_{\mathrm{col}}`),
        " であり、",
        math(String.raw`M_{\mathrm{col}}-k,\ M_{\mathrm{col}}-(k-1) \in \mathbb{Z}_{\geq 0}`),
        " である。",
        math(String.raw`P \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を、",
        math(String.raw`k = 1`),
        " なら ",
        math(String.raw`P := I`),
        "、",
        math(String.raw`k \geq 2`),
        " なら ",
        math(String.raw`P := \prod_{j=1}^{k-1} R_{\mu_j}^{(e_j)}`),
        "（",
        ref("def_finite_product_of_matrices"),
        "、",
        math(String.raw`r \to k-1`),
        "）と置く。",
        math(String.raw`P`),
        " は ",
        math(String.raw`k-1`),
        " 個の相異なる添字 ",
        math(String.raw`\mu_1,\dots,\mu_{k-1}`),
        " の積（",
        math(String.raw`k = 1`),
        " なら空の積）なので、帰納法の仮定より",
      ]),
      displayMath(String.raw`\mathrm{tr}(P) = 2^{M_{\mathrm{col}}-(k-1)}`),
      paragraph([
        "である。以下、",
        math(String.raw`\hat{n}_{\mu_k} = \hat\psi_{\mu_k}^\dagger\,\hat\psi_{\bar\mu_k}`),
        "（",
        ref("def_hat_number_operator"),
        "）を使う。",
      ]),
      paragraph([
        "準備 1（最後の因子を分ける）。",
        math(String.raw`k = 1`),
        " のとき",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{1} R_{\mu_j}^{(e_j)}
&= R_{\mu_1}^{(e_1)}
   \quad (\because\ \blkref{def_finite_product_of_matrices}) \\
&= I\,R_{\mu_1}^{(e_1)}
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to R_{\mu_1}^{(e_1)})\ \text{を右辺から左辺へ}\right) \\
&= P\,R_{\mu_k}^{(e_k)}
   \quad (\because P\ \text{の置き方}\ (k = 1))
\end{aligned}`,
      ),
      paragraph([math(String.raw`k \geq 2`), " のとき"]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{j=1}^{k} R_{\mu_j}^{(e_j)}
&= \Bigl(\prod_{j=1}^{k-1} R_{\mu_j}^{(e_j)}\Bigr) R_{\mu_k}^{(e_k)}
   \quad (\because\ \blkref{def_finite_product_of_matrices}\ (r \to k-1)) \\
&= P\,R_{\mu_k}^{(e_k)}
   \quad (\because P\ \text{の置き方}\ (k \geq 2))
\end{aligned}`,
      ),
      paragraph([
        "準備 2（",
        math(String.raw`\hat\psi_{\bar\mu_k}`),
        " と ",
        math(String.raw`P`),
        " の可換性）。まず単位行列との積の順序を入れ替える：",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_{\bar\mu_k}\,I
&= \hat\psi_{\bar\mu_k}
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_{\bar\mu_k})\right) \\
&= I\,\hat\psi_{\bar\mu_k}
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \hat\psi_{\bar\mu_k})\ \text{を右辺から左辺へ}\right)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`j \in \{1,\dots,k-1\}`),
        " を取る。",
        math(String.raw`\mu_j \neq \mu_k`),
        " なので、",
        math(String.raw`e_j = 1`),
        " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_{\bar\mu_k}\,R_{\mu_j}^{(1)}
&= \hat\psi_{\bar\mu_k}\,\hat{n}_{\mu_j}
   \quad (\because R_{\mu_j}^{(1)}\ \text{の定義（主張）}) \\
&= \hat{n}_{\mu_j}\,\hat\psi_{\bar\mu_k}
   \quad \left(\because\ \blkref{hat_number_operators_commute}\ \text{(1) の第 2 式}\ (\mu \to \mu_k,\ \nu \to \mu_j)\right) \\
&= R_{\mu_j}^{(1)}\,\hat\psi_{\bar\mu_k}
   \quad (\because R_{\mu_j}^{(1)}\ \text{の定義（主張）})
\end{aligned}`,
      ),
      paragraph([math(String.raw`e_j = 0`), " なら"]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_{\bar\mu_k}\,R_{\mu_j}^{(0)}
&= \hat\psi_{\bar\mu_k}\left(I - \hat{n}_{\mu_j}\right)
   \quad (\because R_{\mu_j}^{(0)}\ \text{の定義（主張）}) \\
&= \left(I - \hat{n}_{\mu_j}\right)\hat\psi_{\bar\mu_k}
   \quad \left(\because\ \blkref{commuting_with_difference}\ (n \to 2^{M_{\mathrm{col}}},\ G \to \hat\psi_{\bar\mu_k},\ X \to I,\ W \to \hat{n}_{\mu_j})\text{。前提は上の単位行列との積の鎖と、}\blkref{hat_number_operators_commute}\ \text{(1) の第 2 式}\ (\mu \to \mu_k,\ \nu \to \mu_j)\right) \\
&= R_{\mu_j}^{(0)}\,\hat\psi_{\bar\mu_k}
   \quad (\because R_{\mu_j}^{(0)}\ \text{の定義（主張）})
\end{aligned}`,
      ),
      paragraph([
        "これで全ての ",
        math(String.raw`j \in \{1,\dots,k-1\}`),
        " について ",
        math(String.raw`\hat\psi_{\bar\mu_k}R_{\mu_j}^{(e_j)} = R_{\mu_j}^{(e_j)}\hat\psi_{\bar\mu_k}`),
        " である。",
        math(String.raw`k = 1`),
        " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_{\bar\mu_k}\,P
&= \hat\psi_{\bar\mu_k}\,I
   \quad (\because P\ \text{の置き方}\ (k = 1)) \\
&= I\,\hat\psi_{\bar\mu_k}
   \quad (\because \text{上の単位行列との積の鎖}) \\
&= P\,\hat\psi_{\bar\mu_k}
   \quad (\because P\ \text{の置き方}\ (k = 1))
\end{aligned}`,
      ),
      paragraph([math(String.raw`k \geq 2`), " なら"]),
      displayMath(
        String.raw`\begin{aligned}
\hat\psi_{\bar\mu_k}\,P
&= \hat\psi_{\bar\mu_k}\prod_{j=1}^{k-1} R_{\mu_j}^{(e_j)}
   \quad (\because P\ \text{の置き方}\ (k \geq 2)) \\
&= \Bigl(\prod_{j=1}^{k-1} R_{\mu_j}^{(e_j)}\Bigr)\hat\psi_{\bar\mu_k}
   \quad \left(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to k-1,\ X \to \hat\psi_{\bar\mu_k},\ A_j \to R_{\mu_j}^{(e_j)})\text{。前提は直前の段落}\right) \\
&= P\,\hat\psi_{\bar\mu_k}
   \quad (\because P\ \text{の置き方}\ (k \geq 2))
\end{aligned}`,
      ),
      paragraph([
        "準備 3（",
        math(String.raw`I - \hat{n}_{\mu_k}`),
        " を右から掛けたトレース）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(P\left(I - \hat{n}_{\mu_k}\right)\right)
&= \mathrm{tr}\!\left(P\left(I + \left(-\hat{n}_{\mu_k}\right)\right)\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (A \to I,\ B \to \hat{n}_{\mu_k})\right) \\
&= \mathrm{tr}\!\left(PI + P\left(-\hat{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (A \to P,\ B \to I,\ C \to -\hat{n}_{\mu_k})\right) \\
&= \mathrm{tr}\!\left(P + P\left(-\hat{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (A \to P)\right) \\
&= \mathrm{tr}\!\left(P + \left(-\left(P\hat{n}_{\mu_k}\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (A \to P,\ B \to \hat{n}_{\mu_k})\right) \\
&= \mathrm{tr}\!\left(1_{\mathbb{C}}P + \left(-\left(P\hat{n}_{\mu_k}\right)\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (A \to P)\ \text{を右辺から左辺へ}\right) \\
&= \mathrm{tr}\!\left(1_{\mathbb{C}}P + \left(-1_{\mathbb{C}}\right)\left(P\hat{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\ (A \to P\hat{n}_{\mu_k})\right) \\
&= 1_{\mathbb{C}}\,\mathrm{tr}(P) + \left(-1_{\mathbb{C}}\right)\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)
   \quad \left(\because\ \blkref{trace_basic_properties}\ \text{(1)}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to 1_{\mathbb{C}},\ \beta \to -1_{\mathbb{C}},\ A \to P,\ B \to P\hat{n}_{\mu_k})\right) \\
&= \mathrm{tr}(P) + \left(-1_{\mathbb{C}}\right)\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)
   \quad (\because 1_{\mathbb{C}}\ \text{は}\ \mathbb{C}\ \text{の積の単位元。}\blkref{complex_numbers_form_a_field}) \\
&= \mathrm{tr}(P) + \left(-\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{multiply_by_minus_one}\ (z \to \mathrm{tr}(P\hat{n}_{\mu_k}))\ \text{を右辺から左辺へ}\right) \\
&= \mathrm{tr}(P) - \mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)
   \quad \left(\because\ \blkref{def_complex_difference}\ \text{を右辺から左辺へ}\right)
\end{aligned}`,
      ),
      paragraph([
        "準備 4（",
        math(String.raw`2_{\mathbb{C}}`),
        " と ",
        math(String.raw`2_{\mathbb{C}}^{-1}`),
        " の計算）。",
        math(String.raw`2_{\mathbb{C}} = (2, 0) \neq 0_{\mathbb{C}}`),
        " なので、",
        ref("real_inclusion_of_one_half_is_inverse_of_two"),
        " の前置きのとおり ",
        math(String.raw`2_{\mathbb{C}}`),
        " は ",
        ref("complex_numbers_form_a_field"),
        " の逆元 ",
        math(String.raw`2_{\mathbb{C}}^{-1} \in \mathbb{C}`),
        "（",
        math(String.raw`2_{\mathbb{C}}\,2_{\mathbb{C}}^{-1} = 1_{\mathbb{C}}`),
        "）をもつ。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}}
&= 2_{\mathbb{C}}\,2_{\mathbb{C}}^{-1}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}) \\
&= 1_{\mathbb{C}}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の乗法の逆元})
\end{aligned}`,
      ),
      paragraph([math(String.raw`w \in \mathbb{C}`), " について"]),
      displayMath(
        String.raw`\begin{aligned}
2_{\mathbb{C}}\,w
&= \left(1_{\mathbb{C}} + 1_{\mathbb{C}}\right)w
   \quad \left(\because\ \blkref{one_plus_one_is_two_in_cc}\ \text{を右辺から左辺へ}\right) \\
&= 1_{\mathbb{C}}\,w + 1_{\mathbb{C}}\,w
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律}) \\
&= w + w
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を 2 箇所へ})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
w
&= 1_{\mathbb{C}}\,w
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元を右辺から左辺へ}) \\
&= \left(2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}}\right)w
   \quad (\because \text{上の}\ 2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}} = 1_{\mathbb{C}}\ \text{を右辺から左辺へ}) \\
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,w\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
w
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,w\right)
   \quad (\because \text{直前の鎖}) \\
&= 2_{\mathbb{C}}^{-1}\left(w + w\right)
   \quad (\because \text{上の}\ 2_{\mathbb{C}}\,w = w + w) \\
&= 2_{\mathbb{C}}^{-1}w + 2_{\mathbb{C}}^{-1}w
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の分配律})
\end{aligned}`,
      ),
      paragraph([
        "まず ",
        math(String.raw`\mathrm{tr}(P\hat{n}_{\mu_k}) = 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)`),
        " を示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)
&= \mathrm{tr}\!\left(P\left(\hat\psi_{\mu_k}^\dagger\,\hat\psi_{\bar\mu_k}\right)\right)
   \quad (\because\ \blkref{def_hat_number_operator}) \\
&= \mathrm{tr}\!\left(\left(P\hat\psi_{\mu_k}^\dagger\right)\hat\psi_{\bar\mu_k}\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (A \to P,\ B \to \hat\psi_{\mu_k}^\dagger,\ C \to \hat\psi_{\bar\mu_k})\ \text{を右辺から左辺へ}\right) \\
&= \mathrm{tr}\!\left(\hat\psi_{\bar\mu_k}\left(P\hat\psi_{\mu_k}^\dagger\right)\right)
   \quad \left(\because\ \blkref{trace_basic_properties}\ \text{(2)}\ (A \to P\hat\psi_{\mu_k}^\dagger,\ B \to \hat\psi_{\bar\mu_k})\right) \\
&= \mathrm{tr}\!\left(\left(\hat\psi_{\bar\mu_k}P\right)\hat\psi_{\mu_k}^\dagger\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (A \to \hat\psi_{\bar\mu_k},\ B \to P,\ C \to \hat\psi_{\mu_k}^\dagger)\ \text{を右辺から左辺へ}\right) \\
&= \mathrm{tr}\!\left(\left(P\hat\psi_{\bar\mu_k}\right)\hat\psi_{\mu_k}^\dagger\right)
   \quad (\because \text{準備 2}) \\
&= \mathrm{tr}\!\left(P\left(\hat\psi_{\bar\mu_k}\,\hat\psi_{\mu_k}^\dagger\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (A \to P,\ B \to \hat\psi_{\bar\mu_k},\ C \to \hat\psi_{\mu_k}^\dagger)\right) \\
&= \mathrm{tr}\!\left(P\left(I - \hat{n}_{\mu_k}\right)\right)
   \quad \left(\because\ \blkref{hat_number_operator_idempotent}\ \text{(2)}\ (\mu \to \mu_k)\right) \\
&= \mathrm{tr}(P) - \mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)
   \quad (\because \text{準備 3})
\end{aligned}`,
      ),
      paragraph([
        "直前の鎖の等式 ",
        math(String.raw`\mathrm{tr}(P\hat{n}_{\mu_k}) = \mathrm{tr}(P) - \mathrm{tr}(P\hat{n}_{\mu_k})`),
        " を使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)\right)
   \quad (\because \text{準備 4 の}\ w = 2_{\mathbb{C}}^{-1}(2_{\mathbb{C}}\,w)\ (w \to \mathrm{tr}(P\hat{n}_{\mu_k}))) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right) + \mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)\right)
   \quad (\because \text{準備 4 の}\ 2_{\mathbb{C}}\,w = w + w) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right) + \left(\mathrm{tr}(P) - \mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)\right)\right)
   \quad (\because \text{直前の鎖を 2 つ目の}\ \mathrm{tr}(P\hat{n}_{\mu_k})\ \text{へ}) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right) + \left(\mathrm{tr}(P) + \left(-\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)\right)\right)\right)
   \quad (\because\ \blkref{def_complex_difference}) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right) + \left(\left(-\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)\right) + \mathrm{tr}(P)\right)\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の可換律}) \\
&= 2_{\mathbb{C}}^{-1}\left(\left(\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right) + \left(-\mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)\right)\right) + \mathrm{tr}(P)\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律を右辺から左辺へ}) \\
&= 2_{\mathbb{C}}^{-1}\left(0_{\mathbb{C}} + \mathrm{tr}(P)\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法逆元}) \\
&= 2_{\mathbb{C}}^{-1}\left(\mathrm{tr}(P) + 0_{\mathbb{C}}\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の可換律}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})
\end{aligned}`,
      ),
      paragraph([
        "となる。これから ",
        math(String.raw`e_k`),
        " が ",
        math(String.raw`1`),
        " でも ",
        math(String.raw`0`),
        " でも同じ値になる：",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(P R_{\mu_k}^{(1)}\right)
&= \mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)
   \quad (\because R_{\mu_k}^{(1)}\ \text{の定義（主張）}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because \text{直前の鎖}), \\
\mathrm{tr}\!\left(P R_{\mu_k}^{(0)}\right)
&= \mathrm{tr}\!\left(P\left(I - \hat{n}_{\mu_k}\right)\right)
   \quad (\because R_{\mu_k}^{(0)}\ \text{の定義（主張）}) \\
&= \mathrm{tr}(P) - \mathrm{tr}\!\left(P\hat{n}_{\mu_k}\right)
   \quad (\because \text{準備 3}) \\
&= \mathrm{tr}(P) - 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because \text{直前の鎖}) \\
&= \left(2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)\right) - 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because \text{準備 4 の}\ w = 2_{\mathbb{C}}^{-1}w + 2_{\mathbb{C}}^{-1}w\ (w \to \mathrm{tr}(P))\ \text{を 1 つ目の}\ \mathrm{tr}(P)\ \text{へ}) \\
&= \left(2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)\right) + \left(-2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)\right)
   \quad (\because\ \blkref{def_complex_difference}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + \left(2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + \left(-2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)\right)\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の和の結合律}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P) + 0_{\mathbb{C}}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法逆元}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の零元})
\end{aligned}`,
      ),
      paragraph(["したがって、いずれの場合も"]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\prod_{j=1}^{k} R_{\mu_j}^{(e_j)}\right)
&= \mathrm{tr}\!\left(P R_{\mu_k}^{(e_k)}\right)
   \quad (\because \text{準備 1}) \\
&= 2_{\mathbb{C}}^{-1}\,\mathrm{tr}(P)
   \quad (\because \text{直前の二場合}) \\
&= 2_{\mathbb{C}}^{-1}\,2^{M_{\mathrm{col}}-(k-1)}
   \quad (\because \text{帰納法の仮定}) \\
&= 2_{\mathbb{C}}^{-1}\,2^{(M_{\mathrm{col}}-k)+1}
   \quad (\because \mathbb{Z}\ \text{の計算}\ M_{\mathrm{col}}-(k-1) = (M_{\mathrm{col}}-k)+1) \\
&= 2_{\mathbb{C}}^{-1}\left(2^{M_{\mathrm{col}}-k}\,2_{\mathbb{C}}\right)
   \quad \left(\because\ \blkref{def_power_of_complex_number}\ (z \to 2_{\mathbb{C}},\ m \to M_{\mathrm{col}}-k)\right) \\
&= 2_{\mathbb{C}}^{-1}\left(2_{\mathbb{C}}\,2^{M_{\mathrm{col}}-k}\right)
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の可換律}) \\
&= \left(2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}}\right)2^{M_{\mathrm{col}}-k}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律を右辺から左辺へ}) \\
&= 1_{\mathbb{C}}\,2^{M_{\mathrm{col}}-k}
   \quad (\because \text{準備 4 の}\ 2_{\mathbb{C}}^{-1}\,2_{\mathbb{C}} = 1_{\mathbb{C}}) \\
&= 2^{M_{\mathrm{col}}-k}
   \quad (\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の単位元})
\end{aligned}`,
      ),
      paragraph(["で、", math(String.raw`k`), " で主張が成り立つ。"]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE +
          " ノートの note_evenEigen_004_…_007_claim_trace_of_number_operator_product を、(+) の側の trace_of_check_number_operator_product と同じ帰納法で書いた。ノートでは添字が 𝓘 を走り、臨界点では M_col − 1 個までしか取れなかったが、def_hat_fermi が零モードを含めて全 μ ∈ 𝓜̂ で定義されるので k は M_col まで走る。"] },
  },
  {
    id: "minus_sector_definition_hat_joint_eigenprojector",
    kind: "definition",
    title: { tex: String.raw`\hat{n}_\mu \text{ の同時固有空間への射影 } \hat{Q}_\epsilon` },
    labels: ["def_hat_joint_eigenprojector"],
    lean: ["Ising2D.HatFermiSetup.Qproj"],
    statement: [
      paragraph([
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        "、",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_hat_number_operator"),
        " の ",
        math(String.raw`\hat{n}_\mu \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "、",
        ref("def_hat_index_set"),
        "）と、同じ定義の単位行列 ",
        math(String.raw`I`),
        " を用いる。",
        math(String.raw`\epsilon = (\epsilon_\mu)_{\mu=1}^{M_{\mathrm{col}}} \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " に対して",
      ]),
      displayMath(
        String.raw`\hat{Q}_\epsilon := \prod_{\mu=1}^{M_{\mathrm{col}}}
\Bigl(\epsilon_\mu\,\hat{n}_\mu + (1-\epsilon_\mu)\left(I - \hat{n}_\mu\right)\Bigr)
\ \in\ \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "と定める（有限積は ",
        ref("def_finite_product_of_matrices"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_\mu \to \epsilon_\mu\,\hat{n}_\mu + (1-\epsilon_\mu)\left(I - \hat{n}_\mu\right)`),
        "）による）。",
      ]),
    ],
    proof: [],
    conversion: { status: "added", notes: ["2026-12-13: 主張 hat_joint_eigenspace_decomposition の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_claim_hat_joint_eigenspace_decomposition",
    kind: "claim",
    title: { tex: String.raw`\hat{n}_\mu \text{ の同時固有空間分解（各空間は 1 次元）}` },
    labels: ["hat_joint_eigenspace_decomposition"],
    lean: ["Ising2D.HatFermiSetup.hat_joint_eigenspace_decomposition", "Ising2D.HatFermiSetup.Qproj_mul_Qproj", "Ising2D.HatFermiSetup.Qproj_mul_Qproj_of_ne", "Ising2D.HatFermiSetup.Qproj_mul_self", "Ising2D.HatFermiSetup.Qproj_sq_step1", "Ising2D.HatFermiSetup.sum_Qproj", "Ising2D.HatFermiSetup.nOp_mul_Qproj_scalar_step3", "Ising2D.HatFermiSetup.nOp_mul_Qproj_of_mem", "Ising2D.HatFermiSetup.nOp_mul_Qproj_of_not_mem", "Ising2D.HatFermiSetup.commute_nOp_Qproj", "Ising2D.HatFermiSetup.Qproj_mul_nOp_of_mem", "Ising2D.HatFermiSetup.Qproj_mul_nOp_of_not_mem", "Ising2D.HatFermiSetup.trace_Qproj", "Ising2D.HatFermiSetup.finrank_range_Qproj"],
    statement: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " に対する ",
        ref("def_hat_joint_eigenprojector"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について、",
      ]),
      list([
        [
          math(String.raw`\text{(1)}\quad \hat{Q}_\epsilon \hat{Q}_{\epsilon'} = 0
\quad (\epsilon \neq \epsilon'), \qquad \hat{Q}_\epsilon^2 = \hat{Q}_\epsilon`),
        ],
        [
          math(String.raw`\text{(2)}\quad \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}
\hat{Q}_\epsilon = I`),
        ],
        [
          math(String.raw`\text{(3)}\quad \hat{n}_\nu \hat{Q}_\epsilon
= \hat{Q}_\epsilon \hat{n}_\nu
= \epsilon_\nu \hat{Q}_\epsilon \quad (\nu \in \hat{\mathcal{M}})`),
        ],
        [
          math(String.raw`\text{(4)}\quad \mathrm{tr}\!\left(\hat{Q}_\epsilon\right) = 1,
\qquad \dim_{\mathbb{C}} \mathrm{im}\,\hat{Q}_\epsilon = 1`),
        ],
      ]),
      paragraph([
        "が成り立つ。(2) の和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        "）による（",
        ref("def_hat_index_set"),
        " により ",
        math(String.raw`\hat{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        " なので ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "）。像 ",
        math(String.raw`\mathrm{im}`),
        " は ",
        ref("def_matrix_image"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}}`),
        "）のものである。",
      ]),
    ],
    proof: [
      paragraph([
        "以下、",
        ref("trace_of_hat_number_operator_product"),
        " と同じ記号を使う：",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " と ",
        math(String.raw`e \in \{0,1\}`),
        " に対して ",
        math(String.raw`R_\mu^{(1)} := \hat{n}_\mu`),
        "、",
        math(String.raw`R_\mu^{(0)} := I - \hat{n}_\mu`),
        "。本証明の行列の等式の ",
        math(String.raw`0`),
        " は零行列 ",
        math(String.raw`O \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（",
        ref("def_zero_matrix"),
        "）である。",
      ]),
      paragraph([
        "まず ",
        math(String.raw`\hat{Q}_\epsilon`),
        " の因子を ",
        math(String.raw`R_\mu^{(\epsilon_\mu)}`),
        " で書く。",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " とする。",
        math(String.raw`\epsilon_\mu = 1`),
        " の場合は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\epsilon_\mu\,\hat{n}_\mu + (1-\epsilon_\mu)\left(I - \hat{n}_\mu\right)
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}-1_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \text{場合の仮定 } \epsilon_\mu=1) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(1_{\mathbb{C}}\right)\right)\right)\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{def_complex_difference}\ (z \to 1_{\mathbb{C}},\ w \to 1_{\mathbb{C}})\right) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 1_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{multiply_by_minus_one}\ (z \to 1_{\mathbb{C}})\right) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\right)\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{complex_one_is_multiplicative_identity}\ \text{の乗法の単位元}\right) \\
&= 1_{\mathbb{C}}\,\hat{n}_\mu + 0_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の逆元}\right) \\
&= \hat{n}_\mu + 0_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu)\right) \\
&= \hat{n}_\mu + O
  \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I - \hat{n}_\mu)\right) \\
&= \hat{n}_\mu
  \quad \left(\because\ \blkref{matrix_plus_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ X \to \hat{n}_\mu)\right) \\
&= R_\mu^{(1)}
  \quad (\because R_\mu^{(1)} \text{ の定義（冒頭）}) \\
&= R_\mu^{(\epsilon_\mu)}
  \quad (\because \text{場合の仮定 } \epsilon_\mu=1)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon_\mu = 0`),
        " の場合は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\epsilon_\mu\,\hat{n}_\mu + (1-\epsilon_\mu)\left(I - \hat{n}_\mu\right)
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}-0_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad (\because \text{場合の仮定 } \epsilon_\mu=0) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-\left(0_{\mathbb{C}}\right)\right)\right)\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{def_complex_difference}\ (z \to 1_{\mathbb{C}},\ w \to 0_{\mathbb{C}})\right) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+\left(-1_{\mathbb{C}}\right)\cdot 0_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{multiply_by_minus_one}\ (z \to 0_{\mathbb{C}})\right) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + \left(1_{\mathbb{C}}+0_{\mathbb{C}}\right)\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{complex_times_zero_is_zero}\ (z \to -1_{\mathbb{C}})\right) \\
&= 0_{\mathbb{C}}\,\hat{n}_\mu + 1_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{complex_numbers_form_a_field}\ \text{の加法の単位元}\right) \\
&= O + 1_{\mathbb{C}}\left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu)\right) \\
&= O + \left(I - \hat{n}_\mu\right)
  \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I - \hat{n}_\mu)\right) \\
&= I - \hat{n}_\mu
  \quad \left(\because\ \blkref{zero_matrix_plus_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ X \to I - \hat{n}_\mu)\right) \\
&= R_\mu^{(0)}
  \quad (\because R_\mu^{(0)} \text{ の定義（冒頭）}) \\
&= R_\mu^{(\epsilon_\mu)}
  \quad (\because \text{場合の仮定 } \epsilon_\mu=0)
\end{aligned}`,
      ),
      paragraph(["したがって"]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
\Bigl(\epsilon_\mu\,\hat{n}_\mu + (1-\epsilon_\mu)\left(I - \hat{n}_\mu\right)\Bigr)
  \quad (\because \blkref{def_hat_joint_eigenprojector}) \\
&= \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
  \quad (\because \text{直前の二つの場合を各因子へ同時に適用})
\end{aligned}`,
      ),
      paragraph([
        "である。以下の鎖の「",
        math(String.raw`\hat{Q}_\epsilon`),
        " の定義（冒頭）」はこの等式を指す。",
      ]),
      paragraph([
        "Step 0（1 つの添字についての関係と、異なる添字の因子の可換性）。",
        ref("hat_number_operator_idempotent"),
        " (3) の ",
        math(String.raw`\hat{n}_\mu^2 = \hat{n}_\mu`),
        " を使う。まず (3) を積の形にする：",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\mu\hat{n}_\mu
&= \left(I\,\hat{n}_\mu\right)\hat{n}_\mu
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu)\ \text{を右辺から左辺へ}\right) \\
&= \left(\hat{n}_\mu^0\,\hat{n}_\mu\right)\hat{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\ (A \to \hat{n}_\mu)\ \text{を右辺から左辺へ}\right) \\
&= \hat{n}_\mu^1\,\hat{n}_\mu
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 0,\ A \to \hat{n}_\mu)\ \text{を右辺から左辺へ}\right) \\
&= \hat{n}_\mu^2
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 1,\ A \to \hat{n}_\mu)\ \text{を右辺から左辺へ}\right) \\
&= \hat{n}_\mu
   \quad \left(\because\ \blkref{hat_number_operator_idempotent}\ \text{(3)}\right)
\end{aligned}`,
      ),
      paragraph(["次に異なる上付き添字の積が両順序とも零であること："]),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(1)}R_\mu^{(0)}
&= \hat{n}_\mu\left(I - \hat{n}_\mu\right)
   \quad (\because R_\mu^{(1)}, R_\mu^{(0)} \text{ の定義（冒頭）}) \\
&= \hat{n}_\mu\left(I + \left(-\hat{n}_\mu\right)\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \hat{n}_\mu)\right) \\
&= \hat{n}_\mu I + \hat{n}_\mu\left(-\hat{n}_\mu\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to I,\ C \to -\hat{n}_\mu)\right) \\
&= \hat{n}_\mu + \hat{n}_\mu\left(-\hat{n}_\mu\right)
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu)\right) \\
&= \hat{n}_\mu + \left(-\left(\hat{n}_\mu\hat{n}_\mu\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to \hat{n}_\mu)\right) \\
&= \hat{n}_\mu - \hat{n}_\mu\hat{n}_\mu
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to \hat{n}_\mu\hat{n}_\mu)\ \text{を右辺から左辺へ}\right) \\
&= \hat{n}_\mu - \hat{n}_\mu
   \quad (\because \text{Step 0 冒頭の } \hat{n}_\mu\hat{n}_\mu = \hat{n}_\mu) \\
&= 0
   \quad \left(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{の}\ \Leftarrow\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to \hat{n}_\mu)\right)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(0)}R_\mu^{(1)}
&= \left(I - \hat{n}_\mu\right)\hat{n}_\mu
   \quad (\because R_\mu^{(0)}, R_\mu^{(1)} \text{ の定義（冒頭）}) \\
&= \left(I + \left(-\hat{n}_\mu\right)\right)\hat{n}_\mu
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \hat{n}_\mu)\right) \\
&= I\hat{n}_\mu + \left(-\hat{n}_\mu\right)\hat{n}_\mu
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to -\hat{n}_\mu,\ C \to \hat{n}_\mu)\right) \\
&= \hat{n}_\mu + \left(-\hat{n}_\mu\right)\hat{n}_\mu
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu)\right) \\
&= \hat{n}_\mu + \left(-\left(\hat{n}_\mu\hat{n}_\mu\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to \hat{n}_\mu)\right) \\
&= \hat{n}_\mu - \hat{n}_\mu\hat{n}_\mu
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to \hat{n}_\mu\hat{n}_\mu)\ \text{を右辺から左辺へ}\right) \\
&= \hat{n}_\mu - \hat{n}_\mu
   \quad (\because \text{Step 0 冒頭の } \hat{n}_\mu\hat{n}_\mu = \hat{n}_\mu) \\
&= 0
   \quad \left(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{の}\ \Leftarrow\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to \hat{n}_\mu)\right)
\end{aligned}`,
      ),
      paragraph(["次に 2 つの冪等性（", math(String.raw`R_\mu^{(0)}R_\mu^{(0)}`), " は上の ", math(String.raw`R_\mu^{(1)}R_\mu^{(0)} = 0`), " を使う）："]),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(1)}R_\mu^{(1)}
&= \hat{n}_\mu\hat{n}_\mu
   \quad (\because R_\mu^{(1)} \text{ の定義（冒頭）}) \\
&= \hat{n}_\mu
   \quad (\because \text{Step 0 冒頭の } \hat{n}_\mu\hat{n}_\mu = \hat{n}_\mu) \\
&= R_\mu^{(1)}
   \quad (\because R_\mu^{(1)} \text{ の定義（冒頭）})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(0)}R_\mu^{(0)}
&= \left(I-\hat{n}_\mu\right)\left(I-\hat{n}_\mu\right)
   \quad (\because R_\mu^{(0)} \text{ の定義（冒頭）}) \\
&= \left(I + \left(-\hat{n}_\mu\right)\right)\left(I-\hat{n}_\mu\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \hat{n}_\mu)\ \text{を左の因子へ}\right) \\
&= I\left(I-\hat{n}_\mu\right) + \left(-\hat{n}_\mu\right)\left(I-\hat{n}_\mu\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to -\hat{n}_\mu,\ C \to I-\hat{n}_\mu)\right) \\
&= \left(I-\hat{n}_\mu\right) + \left(-\hat{n}_\mu\right)\left(I-\hat{n}_\mu\right)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I-\hat{n}_\mu)\right) \\
&= \left(I-\hat{n}_\mu\right) + \left(-\left(\hat{n}_\mu\left(I-\hat{n}_\mu\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to I-\hat{n}_\mu)\right) \\
&= \left(I-\hat{n}_\mu\right) - \hat{n}_\mu\left(I-\hat{n}_\mu\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I-\hat{n}_\mu,\ B \to \hat{n}_\mu\left(I-\hat{n}_\mu\right))\ \text{を右辺から左辺へ}\right) \\
&= \left(I-\hat{n}_\mu\right) - 0
   \quad (\because \text{上の } R_\mu^{(1)}R_\mu^{(0)} = \hat{n}_\mu\left(I-\hat{n}_\mu\right) = 0) \\
&= I-\hat{n}_\mu
   \quad \left(\because\ \blkref{matrix_minus_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ X \to I-\hat{n}_\mu)\right) \\
&= R_\mu^{(0)}
   \quad (\because R_\mu^{(0)} \text{ の定義（冒頭）})
\end{aligned}`,
      ),
      paragraph(["最後に和が単位行列であること："]),
      displayMath(
        String.raw`\begin{aligned}
R_\mu^{(1)} + R_\mu^{(0)}
&= \hat{n}_\mu + \left(I - \hat{n}_\mu\right)
   \quad (\because R_\mu^{(1)}, R_\mu^{(0)} \text{ の定義（冒頭）}) \\
&= I
   \quad \left(\because\ \blkref{matrix_plus_difference_cancels}\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to I)\right)
\end{aligned}`,
      ),
      paragraph([
        "さらに異なる添字の因子の可換性を示す。",
        math(String.raw`\mu, \nu \in \hat{\mathcal{M}}`),
        "、",
        math(String.raw`\mu \neq \nu`),
        " とする。まず単位行列との積の順序を入れ替える（",
        math(String.raw`Y \in \{\hat{n}_\nu,\ I - \hat{n}_\nu\}`),
        "）：",
      ]),
      displayMath(
        String.raw`\begin{aligned}
Y\,I
&= Y
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to Y)\right) \\
&= I\,Y
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to Y)\ \text{を右辺から左辺へ}\right)
\end{aligned}`,
      ),
      paragraph(["次に 4 通りの上付き添字の組について："]),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(1)}R_\mu^{(1)}
&= \hat{n}_\nu\hat{n}_\mu
   \quad (\because R_\nu^{(1)}, R_\mu^{(1)} \text{ の定義（冒頭）}) \\
&= \hat{n}_\mu\hat{n}_\nu
   \quad \left(\because\ \blkref{hat_number_operators_commute}\ (2)\ (\mu \to \nu,\ \nu \to \mu)\right) \\
&= R_\mu^{(1)}R_\nu^{(1)}
   \quad (\because R_\mu^{(1)}, R_\nu^{(1)} \text{ の定義（冒頭）})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(1)}R_\mu^{(0)}
&= \hat{n}_\nu\left(I - \hat{n}_\mu\right)
   \quad (\because R_\nu^{(1)}, R_\mu^{(0)} \text{ の定義（冒頭）}) \\
&= \left(I - \hat{n}_\mu\right)\hat{n}_\nu
   \quad \left(\because\ \blkref{commuting_with_difference}\ (n \to 2^{M_{\mathrm{col}}},\ G \to \hat{n}_\nu,\ X \to I,\ W \to \hat{n}_\mu)\text{。前提は上の}\ \hat{n}_\nu I = I\hat{n}_\nu\ \text{と}\ \blkref{hat_number_operators_commute}\ (2)\ (\mu \to \nu,\ \nu \to \mu)\right) \\
&= R_\mu^{(0)}R_\nu^{(1)}
   \quad (\because R_\mu^{(0)}, R_\nu^{(1)} \text{ の定義（冒頭）})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(0)}R_\mu^{(1)}
&= \left(I - \hat{n}_\nu\right)\hat{n}_\mu
   \quad (\because R_\nu^{(0)}, R_\mu^{(1)} \text{ の定義（冒頭）}) \\
&= \hat{n}_\mu\left(I - \hat{n}_\nu\right)
   \quad (\because \text{直前の鎖の}\ \hat{n}_\nu\left(I - \hat{n}_\mu\right) = \left(I - \hat{n}_\mu\right)\hat{n}_\nu\ \text{を}\ (\mu \to \nu,\ \nu \to \mu)\ \text{で、右辺から左辺へ}) \\
&= R_\mu^{(1)}R_\nu^{(0)}
   \quad (\because R_\mu^{(1)}, R_\nu^{(0)} \text{ の定義（冒頭）})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(0)}R_\mu^{(0)}
&= \left(I - \hat{n}_\nu\right)\left(I - \hat{n}_\mu\right)
   \quad (\because R_\nu^{(0)}, R_\mu^{(0)} \text{ の定義（冒頭）}) \\
&= \left(I - \hat{n}_\mu\right)\left(I - \hat{n}_\nu\right)
   \quad \left(\because\ \blkref{commuting_with_difference}\ (n \to 2^{M_{\mathrm{col}}},\ G \to I - \hat{n}_\nu,\ X \to I,\ W \to \hat{n}_\mu)\text{。前提は上の}\ \left(I - \hat{n}_\nu\right)I = I\left(I - \hat{n}_\nu\right)\ \text{と直前の鎖}\right) \\
&= R_\mu^{(0)}R_\nu^{(0)}
   \quad (\because R_\mu^{(0)}, R_\nu^{(0)} \text{ の定義（冒頭）})
\end{aligned}`,
      ),
      paragraph([
        "よって ",
        math(String.raw`\mu \neq \nu`),
        " と全ての ",
        math(String.raw`e, e' \in \{0,1\}`),
        " について ",
        math(String.raw`R_\nu^{(e')}R_\mu^{(e)} = R_\mu^{(e)}R_\nu^{(e')}`),
        " である（以下「Step 0 の可換性」と呼ぶ）。",
      ]),
      paragraph([
        "Step 1（(1) の証明）。",
        math(String.raw`\epsilon \neq \epsilon'`),
        " なら、ある ",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " で ",
        math(String.raw`\epsilon_\nu \neq \epsilon'_\nu`),
        "。まず ",
        math(String.raw`R_\nu^{(\epsilon_\nu)}`),
        " は ",
        math(String.raw`\hat{Q}_{\epsilon'}`),
        " のどの因子 ",
        math(String.raw`R_\mu^{(\epsilon'_\mu)}`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "）とも可換である。",
        math(String.raw`\mu \neq \nu`),
        " なら Step 0 の可換性（",
        math(String.raw`e' \to \epsilon_\nu,\ e \to \epsilon'_\mu`),
        "）による。",
        math(String.raw`\mu = \nu`),
        " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
R_\nu^{(\epsilon_\nu)}R_\nu^{(\epsilon'_\nu)}
&= 0
  \quad (\because (\epsilon_\nu,\epsilon'_\nu) = (1,0)\ \text{なら Step 0 の}\ R_\mu^{(1)}R_\mu^{(0)} = 0,\ (0,1)\ \text{なら}\ R_\mu^{(0)}R_\mu^{(1)} = 0\ (\mu \to \nu)) \\
&= R_\nu^{(\epsilon'_\nu)}R_\nu^{(\epsilon_\nu)}
  \quad (\because (\epsilon_\nu,\epsilon'_\nu) = (1,0)\ \text{なら Step 0 の}\ R_\mu^{(0)}R_\mu^{(1)} = 0,\ (0,1)\ \text{なら}\ R_\mu^{(1)}R_\mu^{(0)} = 0\ (\mu \to \nu)\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph(["したがって"]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon \hat{Q}_{\epsilon'}
&= \left(\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\hat{Q}_{\epsilon'}
  \quad (\because \hat{Q}_\epsilon\text{ の定義（冒頭）}) \\
&= \left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)R_\nu^{(\epsilon_\nu)}\right)\hat{Q}_{\epsilon'}
  \quad \left(\because\ \blkref{moving_one_factor_of_finite_product_to_the_end}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon_j)})\text{。前提}\ R_\nu^{(\epsilon_\nu)}R_j^{(\epsilon_j)} = R_j^{(\epsilon_j)}R_\nu^{(\epsilon_\nu)}\ (\nu < j)\ \text{は Step 0 の可換性}\ (\mu \to j,\ e' \to \epsilon_\nu,\ e \to \epsilon_j)\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(R_\nu^{(\epsilon_\nu)}\hat{Q}_{\epsilon'}\right)
  \quad \left(\because\ \blkref{mat_mult_associative}\ \left(m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)},\ B \to R_\nu^{(\epsilon_\nu)},\ C \to \hat{Q}_{\epsilon'}\right)\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(R_\nu^{(\epsilon_\nu)}\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)
  \quad (\because \hat{Q}_{\epsilon'}\text{ の定義（冒頭）}) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\left(\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)R_\nu^{(\epsilon_\nu)}\right)
  \quad \left(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to R_\nu^{(\epsilon_\nu)},\ A_j \to R_j^{(\epsilon'_j)})\text{。前提は直前の可換性}\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)R_\nu^{(\epsilon'_\nu)}\right)R_\nu^{(\epsilon_\nu)}\right)
  \quad \left(\because\ \blkref{moving_one_factor_of_finite_product_to_the_end}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon'_j)})\text{。前提は Step 0 の可換性}\ (\mu \to j,\ e' \to \epsilon'_\nu,\ e \to \epsilon'_j)\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)\left(R_\nu^{(\epsilon'_\nu)}R_\nu^{(\epsilon_\nu)}\right)\right)
  \quad \left(\because\ \blkref{mat_mult_associative}\ \left(m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)},\ B \to R_\nu^{(\epsilon'_\nu)},\ C \to R_\nu^{(\epsilon_\nu)}\right)\right) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)\cdot 0\right)
  \quad (\because (\epsilon'_\nu,\epsilon_\nu) = (0,1)\ \text{なら Step 0 の}\ R_\mu^{(0)}R_\mu^{(1)} = 0,\ (1,0)\ \text{なら}\ R_\mu^{(1)}R_\mu^{(0)} = 0\ (\mu \to \nu)) \\
&= \left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\cdot 0
  \quad \left(\because\ \blkref{zero_matrix_is_right_zero_of_mat_mult}\ \left(m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon'_\mu)}\right)\right) \\
&= 0
  \quad \left(\because\ \blkref{zero_matrix_is_right_zero_of_mat_mult}\ \left(m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\right)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon = \epsilon'`),
        " のときは各因子が Step 0 より冪等なので、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon^2
&=\hat{Q}_\epsilon^1\,\hat{Q}_\epsilon
  \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 1,\ A \to \hat{Q}_\epsilon)\right) \\
&=\left(\hat{Q}_\epsilon^0\,\hat{Q}_\epsilon\right)\hat{Q}_\epsilon
  \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 0,\ A \to \hat{Q}_\epsilon)\right) \\
&=\left(I\,\hat{Q}_\epsilon\right)\hat{Q}_\epsilon
  \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\ (A \to \hat{Q}_\epsilon)\right) \\
&=\hat{Q}_\epsilon\hat{Q}_\epsilon
  \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\right) \\
&=\left(\prod_{\mu=1}^{M_{\mathrm{col}}}R_\mu^{(\epsilon_\mu)}\right)
  \left(\prod_{\mu=1}^{M_{\mathrm{col}}}R_\mu^{(\epsilon_\mu)}\right)
  \quad (\because \hat{Q}_\epsilon\text{ の定義（冒頭）を 2 か所}) \\
&=\prod_{\mu=1}^{M_{\mathrm{col}}}\left(R_\mu^{(\epsilon_\mu)}R_\mu^{(\epsilon_\mu)}\right)
  \quad \left(\because\ \blkref{product_of_two_finite_products_of_matrices}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon_j)},\ B_j \to R_j^{(\epsilon_j)})\text{。前提}\ R_i^{(\epsilon_i)}R_j^{(\epsilon_j)} = R_j^{(\epsilon_j)}R_i^{(\epsilon_i)}\ (j < i)\ \text{は Step 0 の可換性}\ (\nu \to i,\ \mu \to j,\ e' \to \epsilon_i,\ e \to \epsilon_j)\right) \\
&=\prod_{\mu=1}^{M_{\mathrm{col}}}R_\mu^{(\epsilon_\mu)}
  \quad (\because \text{Step 0 の二つの冪等性を各因子へ同時に適用}) \\
&=\hat{Q}_\epsilon
  \quad (\because \hat{Q}_\epsilon\text{ の定義（冒頭）})
\end{aligned}`,
      ),
      paragraph([
        "Step 2（(2) の証明）。主張の左辺から始める：",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \hat{Q}_\epsilon
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
   \quad (\because \hat{Q}_\epsilon \text{ の定義（冒頭）}) \\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}\left(R_\mu^{(1)} + R_\mu^{(0)}\right)
   \quad \left(\because\ \blkref{expansion_of_finite_product_of_two_term_sums}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j^{(e)} \to R_j^{(e)})\ \text{を右辺から左辺へ}\right) \\
&= \prod_{\mu=1}^{M_{\mathrm{col}}} I
   \quad (\because \text{Step 0 の和が単位行列であることを各因子へ同時に適用}) \\
&= I
   \quad \left(\because\ \blkref{finite_product_of_identity_matrices}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}})\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 3（(3) の証明）。",
        math(String.raw`\nu \in \hat{\mathcal{M}}`),
        " を固定する。まず ",
        math(String.raw`\hat{n}_\nu`),
        " は ",
        math(String.raw`\hat{Q}_\epsilon`),
        " のどの因子 ",
        math(String.raw`R_\mu^{(\epsilon_\mu)}`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "）とも可換である。",
        math(String.raw`\mu \neq \nu`),
        " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\nu R_\mu^{(\epsilon_\mu)}
&=R_\nu^{(1)}R_\mu^{(\epsilon_\mu)}
  \quad (\because R_\nu^{(1)}\text{ の定義（冒頭）}) \\
&=R_\mu^{(\epsilon_\mu)}R_\nu^{(1)}
  \quad (\because \text{Step 0 の可換性}\ (e' \to 1,\ e \to \epsilon_\mu)) \\
&=R_\mu^{(\epsilon_\mu)}\hat{n}_\nu
  \quad (\because R_\nu^{(1)}\text{ の定義（冒頭）})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\mu = \nu`),
        " で ",
        math(String.raw`\epsilon_\nu = 1`),
        " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\nu R_\nu^{(1)}
&=\hat{n}_\nu\hat{n}_\nu
  \quad (\because R_\nu^{(1)}\text{ の定義（冒頭）}) \\
&=R_\nu^{(1)}\hat{n}_\nu
  \quad (\because R_\nu^{(1)}\text{ の定義（冒頭）})
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\mu = \nu`),
        " で ",
        math(String.raw`\epsilon_\nu = 0`),
        " なら",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\nu R_\nu^{(0)}
&=R_\nu^{(1)}R_\nu^{(0)}
  \quad (\because R_\nu^{(1)}\text{ の定義（冒頭）}) \\
&=0
  \quad (\because \text{Step 0 の}\ R_\mu^{(1)}R_\mu^{(0)} = 0\ (\mu \to \nu)) \\
&=R_\nu^{(0)}R_\nu^{(1)}
  \quad (\because \text{Step 0 の}\ R_\mu^{(0)}R_\mu^{(1)} = 0\ (\mu \to \nu)\ \text{を右辺から左辺へ}) \\
&=R_\nu^{(0)}\hat{n}_\nu
  \quad (\because R_\nu^{(1)}\text{ の定義（冒頭）})
\end{aligned}`,
      ),
      paragraph([
        "次に ",
        math(String.raw`\hat{n}_\nu R_\nu^{(\epsilon_\nu)}`),
        " を求める。",
      ]),
      paragraph([
        math(String.raw`\epsilon_\nu = 1`),
        " の場合は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\nu R_\nu^{(1)}
&=\hat{n}_\nu\hat{n}_\nu
  \quad (\because R_\nu^{(1)}\text{ の定義（冒頭）}) \\
&=\hat{n}_\nu
  \quad (\because \text{Step 0 冒頭の } \hat{n}_\mu\hat{n}_\mu = \hat{n}_\mu\ (\mu \to \nu)) \\
&=R_\nu^{(1)}
  \quad (\because R_\nu^{(1)}\text{ の定義（冒頭）}) \\
&=1_{\mathbb{C}}\,R_\nu^{(1)}
  \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to R_\nu^{(1)})\ \text{を右辺から左辺へ}\right) \\
&=\epsilon_\nu R_\nu^{(\epsilon_\nu)}
  \quad (\because \text{場合の仮定 } \epsilon_\nu=1)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\epsilon_\nu = 0`),
        " の場合は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\nu R_\nu^{(0)}
&=\hat{n}_\nu\left(I-\hat{n}_\nu\right)
  \quad (\because R_\nu^{(0)}\text{ の定義（冒頭）}) \\
&=\hat{n}_\nu\left(I+\left(-\hat{n}_\nu\right)\right)
  \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to I,\ B \to \hat{n}_\nu)\right) \\
&=\hat{n}_\nu I+\hat{n}_\nu\left(-\hat{n}_\nu\right)
  \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\nu,\ B \to I,\ C \to -\hat{n}_\nu)\right) \\
&=\hat{n}_\nu+\hat{n}_\nu\left(-\hat{n}_\nu\right)
  \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\nu)\right) \\
&=\hat{n}_\nu+\left(-\left(\hat{n}_\nu\hat{n}_\nu\right)\right)
  \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\nu,\ B \to \hat{n}_\nu)\right) \\
&=\hat{n}_\nu-\hat{n}_\nu\hat{n}_\nu
  \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\nu,\ B \to \hat{n}_\nu\hat{n}_\nu)\ \text{を右辺から左辺へ}\right) \\
&=\hat{n}_\nu-\hat{n}_\nu
  \quad (\because \text{Step 0 冒頭の } \hat{n}_\mu\hat{n}_\mu = \hat{n}_\mu\ (\mu \to \nu)) \\
&=0
  \quad \left(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{の}\ \Leftarrow\ (m,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\nu,\ B \to \hat{n}_\nu)\right) \\
&=0_{\mathbb{C}}\,R_\nu^{(0)}
  \quad \left(\because\ \blkref{zero_scalar_multiple_is_zero_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to R_\nu^{(0)})\ \text{を右辺から左辺へ}\right) \\
&=\epsilon_\nu R_\nu^{(\epsilon_\nu)}
  \quad (\because \text{場合の仮定 } \epsilon_\nu=0)
\end{aligned}`,
      ),
      paragraph([
        "したがって、どちらの場合も ",
        math(String.raw`\hat{n}_\nu R_\nu^{(\epsilon_\nu)} = \epsilon_\nu R_\nu^{(\epsilon_\nu)}`),
        " である。主張の左辺から始める：",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{n}_\nu\hat{Q}_\epsilon
&=\hat{n}_\nu \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
  \quad (\because \hat{Q}_\epsilon\text{ の定義（冒頭）}) \\
&=\left(\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\hat{n}_\nu
  \quad \left(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to \hat{n}_\nu,\ A_j \to R_j^{(\epsilon_j)})\text{。前提は最初の三つの場合}\right) \\
&=\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)R_\nu^{(\epsilon_\nu)}\right)\hat{n}_\nu
  \quad \left(\because\ \blkref{moving_one_factor_of_finite_product_to_the_end}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon_j)})\text{。前提は Step 0 の可換性}\ (\mu \to j,\ e' \to \epsilon_\nu,\ e \to \epsilon_j)\right) \\
&=\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(R_\nu^{(\epsilon_\nu)}\hat{n}_\nu\right)
  \quad \left(\because\ \blkref{mat_mult_associative}\ \left(m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)},\ B \to R_\nu^{(\epsilon_\nu)},\ C \to \hat{n}_\nu\right)\right) \\
&=\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\hat{n}_\nu R_\nu^{(\epsilon_\nu)}\right)
  \quad (\because \text{最初の三つの場合のうち}\ \mu = \nu\ \text{の二つ（}\epsilon_\nu = 1\ \text{なら一つ目、}\epsilon_\nu = 0\ \text{なら二つ目）を右辺から左辺へ}) \\
&=\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\left(\epsilon_\nu R_\nu^{(\epsilon_\nu)}\right)
  \quad (\because \text{直前の二つの場合}) \\
&=\epsilon_\nu\left(\left(\prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)R_\nu^{(\epsilon_\nu)}\right)
  \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ \left(m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \epsilon_\nu,\ A \to \textstyle \prod_{\mu=1,\ \mu\neq\nu}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)},\ B \to R_\nu^{(\epsilon_\nu)}\right)\right) \\
&=\epsilon_\nu \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
  \quad \left(\because\ \blkref{moving_one_factor_of_finite_product_to_the_end}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ A_j \to R_j^{(\epsilon_j)})\ \text{を右辺から左辺へ}\right) \\
&=\epsilon_\nu\hat{Q}_\epsilon
  \quad (\because \hat{Q}_\epsilon\text{ の定義（冒頭）})
\end{aligned}`,
      ),
      paragraph(["右から掛けた側は"]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon\hat{n}_\nu
&=\left(\prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}\right)\hat{n}_\nu
  \quad (\because \hat{Q}_\epsilon\text{ の定義（冒頭）}) \\
&=\hat{n}_\nu \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}
  \quad \left(\because\ \blkref{matrix_commuting_with_each_factor_commutes_with_finite_product}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ X \to \hat{n}_\nu,\ A_j \to R_j^{(\epsilon_j)})\ \text{を右辺から左辺へ。前提は最初の三つの場合}\right) \\
&=\hat{n}_\nu\hat{Q}_\epsilon
  \quad (\because \hat{Q}_\epsilon\text{ の定義（冒頭）}) \\
&=\epsilon_\nu\hat{Q}_\epsilon
  \quad (\because \text{直前の鎖})
\end{aligned}`,
      ),
      paragraph([
        "Step 4（(4) の証明）。",
        math(String.raw`\hat{Q}_\epsilon = \prod_{\mu=1}^{M_{\mathrm{col}}} R_\mu^{(\epsilon_\mu)}`),
        " は、相異なる ",
        math(String.raw`M_{\mathrm{col}}`),
        " 個の添字 ",
        math(String.raw`1,\dots,M_{\mathrm{col}} \in \hat{\mathcal{M}}`),
        " についての ",
        math(String.raw`R_\mu^{(e)}`),
        " の積そのものなので、",
        ref("trace_of_hat_number_operator_product"),
        " を ",
        math(String.raw`k = M_{\mathrm{col}}`),
        "、",
        math(String.raw`(\mu_1,\dots,\mu_{M_{\mathrm{col}}}) = (1,\dots,M_{\mathrm{col}})`),
        "、",
        math(String.raw`(e_1,\dots,e_{M_{\mathrm{col}}}) = (\epsilon_1,\dots,\epsilon_{M_{\mathrm{col}}})`),
        " として適用でき、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\hat{Q}_\epsilon\right)
&= 2^{M_{\mathrm{col}}-M_{\mathrm{col}}}
  \quad (\because \blkref{trace_of_hat_number_operator_product}\ \text{（上の適用）}) \\
&= 2^{0}
  \quad (\because M_{\mathrm{col}}-M_{\mathrm{col}}=0) \\
&= 1
  \quad \left(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^0 := 1_{\mathbb{C}}\ (z \to 2)\right)
\end{aligned}`,
      ),
      paragraph([
        "を得る（",
        math(String.raw`\hat{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        " の元をすべて使い切っているので指数が ",
        math(String.raw`0`),
        " になる）。",
      ]),
      paragraph([
        math(String.raw`\hat{Q}_\epsilon`),
        " は Step 1 より冪等なので、",
      ]),
      paragraph([
        "行列の大きさ ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " は ",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より 1 以上である。",
      ]),
      paragraph([
        ref("image_and_kernel_are_subspaces"),
        " により ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        " は部分空間である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\dim_{\mathbb{C}}\mathrm{im}\,\hat{Q}_\epsilon
&= \mathrm{tr}\!\left(\hat{Q}_\epsilon\right)
  \quad (\because \text{冪等行列のトレースは像の次元（}\blkref{trace_of_idempotent}\text{）。}\hat{Q}_\epsilon\text{ は Step 1 より冪等}) \\
&= 1
  \quad (\because \text{上で計算した } \mathrm{tr}(\hat{Q}_\epsilon))
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE +
          " ノートの note_evenEigen_005_…_008_claim_joint_eigenspace_decomposition を、(+) の側の check_joint_eigenspace_decomposition の (1)〜(4) と同じ証明で書いた。ノートの (5)（直和性）は、(+) の側と同じく本文の後の段が使わないので置かなかった。ノートの tr(Q_ε) = 2^{M−m}（臨界点で 2）は、零モードを含めた 𝓜̂ 全体の積なので 1 になり、2^{M_col} 個の同時固有空間はどれも 1 次元である。"] },
  },
  {
    id: "minus_sector_claim_hat_X_in_number_operators",
    kind: "claim",
    title: { tex: String.raw`\hat{X} \text{ と } \hat{V}' \text{ の } \hat{n}_\mu \text{ による表示}` },
    labels: ["hat_X_in_number_operators"],
    lean: ["Ising2D.HatFermiSetup.Xop_eq_sum_nOp"],
    statement: [
      paragraph([
        ref("def_hat_Vprime"),
        " の ",
        math(String.raw`\hat\varepsilon_\mu \in \mathbb{R}`),
        "・",
        math(String.raw`\hat{X}`),
        "・",
        math(String.raw`\hat{V}'`),
        " と ",
        ref("def_hat_number_operator"),
        " の ",
        math(String.raw`\hat{n}_\mu`),
        "（",
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        "。",
        ref("def_hat_index_set"),
        "）について、",
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " と書くと",
      ]),
      displayMath(
        String.raw`\hat{X} = \sum_{\mu \in \hat{\mathcal{M}}} \left(\hat\varepsilon_\mu\right)_{\mathbb{C}}
\left(\hat{n}_\mu - \left(\tfrac12\right)_{\mathbb{C}} I\right),
\qquad
\hat{V}' = \exp\!\left(\hat{X}\right)`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の像。",
        ref("def_hat_Vprime"),
        " と同じく、以降の本文はこの式を ",
        math(String.raw`\hat{X} = \sum_{\mu \in \hat{\mathcal{M}}} \hat\varepsilon_\mu\left(\hat{n}_\mu - \tfrac12 I\right)`),
        " とも書く）。",
        math(String.raw`\mu`),
        " は零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " を含めて ",
        math(String.raw`\hat{\mathcal{M}}`),
        " を例外なく走り、零モードの項の係数は符号つきの ",
        math(String.raw`\hat\varepsilon_{M_{\mathrm{col}}} = e(0)`),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`\mu \in \hat{\mathcal{M}}`),
        " のすべてについて ",
        math(String.raw`\hat{n}_\mu`),
        " は定義されている（",
        ref("def_hat_number_operator"),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{X}
&= \sum_{\mu \in \hat{\mathcal{M}}} \left(\hat\varepsilon_\mu\right)_{\mathbb{C}}
\left(\hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu} - \left(\tfrac12\right)_{\mathbb{C}} I\right)
&&(\because\ \blkref{def_hat_Vprime}\ \text{の}\ \hat{X}\ \text{の定義}) \\
&= \sum_{\mu \in \hat{\mathcal{M}}} \left(\hat\varepsilon_\mu\right)_{\mathbb{C}}
\left(\hat{n}_\mu - \left(\tfrac12\right)_{\mathbb{C}} I\right)
&&(\because\ \text{各項へ}\ \blkref{def_hat_number_operator}\ \text{の}\ \hat{n}_\mu := \hat\psi_\mu^\dagger\,\hat\psi_{\bar\mu})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\hat{V}' = \exp\!\left(\hat{X}\right)
\qquad (\because\ \blkref{def_hat_Vprime}\ \text{の}\ \hat{V}'\ \text{の定義})`,
      ),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の def_check_number_operator の (2)（X̌・V̌' の ň_μ による表示）に当たる主張を、def_hat_Vprime と def_hat_number_operator から独立させた。和は零モード μ = M_col を含めて 𝓜̂ 全体を走り、零モードの係数は符号つきの e(0) である。"] },
  },
  {
    id: "minus_sector_definition_hat_g_epsilon",
    kind: "definition",
    title: { tex: String.raw`\hat{g}(\epsilon)` },
    labels: ["def_hat_g_epsilon"],
    lean: ["Ising2D.HatFermiSetup.gval"],
    statement: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " に対して",
      ]),
      displayMath(
        String.raw`\hat{g}(\epsilon) := \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu
\left(\epsilon_\mu - \tfrac{1}{2}\right) \in \mathbb{R}`,
      ),
      paragraph([
        "と定める（",
        math(String.raw`\hat\varepsilon_\mu \in \mathbb{R}`),
        " は ",
        ref("def_hat_Vprime"),
        " の符号つきの値で、零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " では ",
        math(String.raw`e(0)`),
        " である。和は ",
        ref("def_finite_sum_of_real_numbers"),
        " の ",
        math(String.raw`\mathbb{R}`),
        " の有限和である）。",
      ]),
    ],
    proof: [],
    conversion: { status: "added", notes: ["2026-12-13: 主張 eigenvalues_of_hat_Vprime の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_claim_eigenvalues_of_hat_Vprime",
    kind: "claim",
    title: { tex: String.raw`\hat{V}' \text{ の固有値}` },
    labels: ["eigenvalues_of_hat_Vprime"],
    lean: ["Ising2D.HatFermiSetup.eigenvalues_of_hat_Vprime", "Ising2D.HatFermiSetup.Vprime_mulVec_of_mem_range", "Ising2D.HatFermiSetup.Vprime_mul_Qproj", "Ising2D.HatFermiSetup.Qproj_mul_Vprime"],
    statement: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とし、",
        ref("def_hat_g_epsilon"),
        " の ",
        math(String.raw`\hat{g}(\epsilon) \in \mathbb{R}`),
        " と ",
        ref("def_hat_joint_eigenprojector"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        " について",
      ]),
      displayMath(
        String.raw`\hat{V}'\,\hat{Q}_\epsilon = \hat{Q}_\epsilon\,\hat{V}'
= \exp(\hat{g}(\epsilon))\,\hat{Q}_\epsilon`,
      ),
      paragraph([
        "が成り立つ。右辺は、実数 ",
        math(String.raw`\exp(\hat{g}(\epsilon))`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " で ",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`(\exp(\hat{g}(\epsilon)))_{\mathbb{C}}`),
        " にして掛けた行列である。すなわち ",
        math(String.raw`\mathrm{im}\,\hat{Q}_\epsilon`),
        "（",
        ref("def_matrix_image"),
        " の像）の 0 でない各元は ",
        math(String.raw`\hat{V}'`),
        " の固有値 ",
        math(String.raw`(\exp(\hat{g}(\epsilon)))_{\mathbb{C}}`),
        " の固有ベクトルである。",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1（",
        math(String.raw`\hat{X}\hat{Q}_\epsilon = \hat{g}(\epsilon)\hat{Q}_\epsilon`),
        "）。",
        math(String.raw`\hat{\mathcal{M}} = \{1,\dots,M_{\mathrm{col}}\}`),
        "（",
        ref("def_hat_index_set"),
        "）なので、",
        ref("hat_X_in_number_operators"),
        " の ",
        math(String.raw`\hat{X}`),
        " の和は ",
        ref("def_finite_sum_of_matrices"),
        " の ",
        math(String.raw`\sum_{\mu=1}^{M_{\mathrm{col}}}`),
        " である。",
        math(String.raw`I`),
        " は ",
        ref("def_identity_matrix"),
        " の単位行列 ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " である。以下の鎖で、和の各項へ同じ主張を同時に適用する行は「各項へ」と書く。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{X}\hat{Q}_\epsilon
&= \left(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{n}_\mu - \tfrac12 I\right)\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{hat_X_in_number_operators}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \left(\left(\hat\varepsilon_\mu\left(\hat{n}_\mu - \tfrac12 I\right)\right)\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ (X_1,\dots,X_r) \to (\hat\varepsilon_1(\hat{n}_1 - \tfrac12 I),\dots,\hat\varepsilon_{M_{\mathrm{col}}}(\hat{n}_{M_{\mathrm{col}}} - \tfrac12 I)),\ C \to \hat{Q}_\epsilon)\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\left(\hat{n}_\mu - \tfrac12 I\right)\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \hat\varepsilon_\mu,\ A \to \hat{n}_\mu - \tfrac12 I,\ B \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\left(\hat{n}_\mu + \left(-\left(\tfrac12 I\right)\right)\right)\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to \tfrac12 I)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{n}_\mu\hat{Q}_\epsilon + \left(-\left(\tfrac12 I\right)\right)\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to -\left(\tfrac12 I\right),\ C \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{n}_\mu\hat{Q}_\epsilon + \left(-\left(\left(\tfrac12 I\right)\hat{Q}_\epsilon\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \tfrac12 I,\ B \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{n}_\mu\hat{Q}_\epsilon - \left(\tfrac12 I\right)\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu\hat{Q}_\epsilon,\ B \to \left(\tfrac12 I\right)\hat{Q}_\epsilon)\ \text{を右辺から左辺へ、各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{n}_\mu\hat{Q}_\epsilon - \tfrac12\left(I\hat{Q}_\epsilon\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \tfrac12,\ A \to I,\ B \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{n}_\mu\hat{Q}_\epsilon - \tfrac12\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu\hat{Q}_\epsilon - \tfrac12\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{hat_joint_eigenspace_decomposition}\ (3)\ \text{の}\ \hat{n}_\nu\hat{Q}_\epsilon = \epsilon_\nu\hat{Q}_\epsilon\ (\nu \to \mu)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\left(\epsilon_\mu - \tfrac12\right)\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \epsilon_\mu,\ b \to \tfrac12,\ A \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} (\hat\varepsilon_\mu)_{\mathbb C}\left(\epsilon_\mu - \tfrac12\right)_{\mathbb C}\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to (\hat\varepsilon_\mu)_{\mathbb C},\ b \to (\epsilon_\mu - \tfrac12)_{\mathbb C},\ A \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)_{\mathbb C}\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \hat\varepsilon_\mu,\ b \to \epsilon_\mu - \tfrac12)\ \text{を各項へ}\right) \\
&= \left(\sum_{\mu=1}^{M_{\mathrm{col}}} \left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)_{\mathbb C}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ (c_1,\dots,c_r) \to (\left(\hat\varepsilon_1(\epsilon_1 - \tfrac12)\right)_{\mathbb C},\dots,\left(\hat\varepsilon_{M_{\mathrm{col}}}(\epsilon_{M_{\mathrm{col}}} - \tfrac12)\right)_{\mathbb C}),\ A \to \hat{Q}_\epsilon)\right) \\
&= \left(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)_{\mathbb C}\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to M_{\mathrm{col}})\right) \\
&= (\hat{g}(\epsilon))_{\mathbb C}\,\hat{Q}_\epsilon
   \quad (\because \blkref{def_hat_g_epsilon})
\end{aligned}`,
      ),
      paragraph([
        "右から掛ける形 ",
        math(String.raw`\hat{Q}_\epsilon\hat{X} = \hat{g}(\epsilon)\hat{Q}_\epsilon`),
        " も、",
        ref("hat_joint_eigenspace_decomposition"),
        " (3) の ",
        math(String.raw`\hat{Q}_\epsilon\hat{n}_\nu = \epsilon_\nu\hat{Q}_\epsilon`),
        " を使って同じ形の鎖で示す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon\hat{X}
&= \hat{Q}_\epsilon\left(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{n}_\mu - \tfrac12 I\right)\right)
   \quad \left(\because\ \blkref{hat_X_in_number_operators}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \left(\hat{Q}_\epsilon\left(\hat\varepsilon_\mu\left(\hat{n}_\mu - \tfrac12 I\right)\right)\right)
   \quad \left(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to \hat{Q}_\epsilon,\ (X_1,\dots,X_r) \to (\hat\varepsilon_1(\hat{n}_1 - \tfrac12 I),\dots,\hat\varepsilon_{M_{\mathrm{col}}}(\hat{n}_{M_{\mathrm{col}}} - \tfrac12 I)))\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{Q}_\epsilon\left(\hat{n}_\mu - \tfrac12 I\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \hat\varepsilon_\mu,\ A \to \hat{Q}_\epsilon,\ B \to \hat{n}_\mu - \tfrac12 I)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{Q}_\epsilon\left(\hat{n}_\mu + \left(-\left(\tfrac12 I\right)\right)\right)\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{n}_\mu,\ B \to \tfrac12 I)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{Q}_\epsilon\hat{n}_\mu + \hat{Q}_\epsilon\left(-\left(\tfrac12 I\right)\right)\right)
   \quad \left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon,\ B \to \hat{n}_\mu,\ C \to -\left(\tfrac12 I\right))\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{Q}_\epsilon\hat{n}_\mu + \left(-\left(\hat{Q}_\epsilon\left(\tfrac12 I\right)\right)\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon,\ B \to \tfrac12 I)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{Q}_\epsilon\hat{n}_\mu - \hat{Q}_\epsilon\left(\tfrac12 I\right)\right)
   \quad \left(\because\ \blkref{matrix_difference_is_sum_with_negation}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon\hat{n}_\mu,\ B \to \hat{Q}_\epsilon\left(\tfrac12 I\right))\ \text{を右辺から左辺へ、各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{Q}_\epsilon\hat{n}_\mu - \tfrac12\left(\hat{Q}_\epsilon I\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \tfrac12,\ A \to \hat{Q}_\epsilon,\ B \to I)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\hat{Q}_\epsilon\hat{n}_\mu - \tfrac12\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu\hat{Q}_\epsilon - \tfrac12\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{hat_joint_eigenspace_decomposition}\ (3)\ \text{の}\ \hat{Q}_\epsilon\hat{n}_\nu = \epsilon_\nu\hat{Q}_\epsilon\ (\nu \to \mu)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\left(\epsilon_\mu - \tfrac12\right)\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \epsilon_\mu,\ b \to \tfrac12,\ A \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} (\hat\varepsilon_\mu)_{\mathbb C}\left(\epsilon_\mu - \tfrac12\right)_{\mathbb C}\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to (\hat\varepsilon_\mu)_{\mathbb C},\ b \to (\epsilon_\mu - \tfrac12)_{\mathbb C},\ A \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{\mu=1}^{M_{\mathrm{col}}} \left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)_{\mathbb C}\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \hat\varepsilon_\mu,\ b \to \epsilon_\mu - \tfrac12)\ \text{を各項へ}\right) \\
&= \left(\sum_{\mu=1}^{M_{\mathrm{col}}} \left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)_{\mathbb C}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ (c_1,\dots,c_r) \to (\left(\hat\varepsilon_1(\epsilon_1 - \tfrac12)\right)_{\mathbb C},\dots,\left(\hat\varepsilon_{M_{\mathrm{col}}}(\epsilon_{M_{\mathrm{col}}} - \tfrac12)\right)_{\mathbb C}),\ A \to \hat{Q}_\epsilon)\right) \\
&= \left(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)_{\mathbb C}\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to M_{\mathrm{col}})\right) \\
&= (\hat{g}(\epsilon))_{\mathbb C}\,\hat{Q}_\epsilon
   \quad (\because \blkref{def_hat_g_epsilon})
\end{aligned}`,
      ),
      paragraph([
        "とくに ",
        math(String.raw`\hat{X}\hat{Q}_\epsilon = \hat{Q}_\epsilon\hat{X}`),
        "（両者が同じ ",
        math(String.raw`\hat{g}(\epsilon)\hat{Q}_\epsilon`),
        " に等しい）である。",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`\hat{X}^k\hat{Q}_\epsilon = \hat{g}(\epsilon)^k\hat{Q}_\epsilon`),
        "）。行列の冪は ",
        ref("def_exp"),
        " (1) の ",
        math(String.raw`A^0 := I`),
        "、",
        math(String.raw`A^{m+1} := A^m A`),
        " による。数の冪は本証明で ",
        math(String.raw`\hat{g}(\epsilon)^0 := 1`),
        "、",
        math(String.raw`\hat{g}(\epsilon)^{k+1} := \hat{g}(\epsilon)^k\,\hat{g}(\epsilon)`),
        "（",
        math(String.raw`k \in \mathbb{Z}_{\geq 0}`),
        "）と定める。",
        math(String.raw`k`),
        " に関する帰納法。",
        math(String.raw`k = 0`),
        " では",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{X}^0\hat{Q}_\epsilon
&= I\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\ (A \to \hat{X})\right) \\
&= \hat{Q}_\epsilon
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\right) \\
&= 1\,\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \hat{g}(\epsilon)^0\hat{Q}_\epsilon
   \quad (\because \hat{g}(\epsilon)^0 := 1)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\hat{X}^k\hat{Q}_\epsilon = \hat{g}(\epsilon)^k\hat{Q}_\epsilon`),
        " を仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{X}^{k+1}\hat{Q}_\epsilon
&= \left(\hat{X}^k\hat{X}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to k,\ A \to \hat{X})\right) \\
&= \hat{X}^k\left(\hat{X}\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat{X}^k,\ B \to \hat{X},\ C \to \hat{Q}_\epsilon)\right) \\
&= \hat{X}^k\left(\hat{g}(\epsilon)\,\hat{Q}_\epsilon\right)
   \quad (\because \text{Step 1}) \\
&= \hat{g}(\epsilon)\left(\hat{X}^k\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \hat{g}(\epsilon),\ A \to \hat{X}^k,\ B \to \hat{Q}_\epsilon)\right) \\
&= \hat{g}(\epsilon)\left(\hat{g}(\epsilon)^k\hat{Q}_\epsilon\right)
   \quad (\because \text{帰納法の仮定}) \\
&= \left(\hat{g}(\epsilon)\,\hat{g}(\epsilon)^k\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \hat{g}(\epsilon),\ b \to \hat{g}(\epsilon)^k,\ A \to \hat{Q}_\epsilon)\right) \\
&= \left(\hat{g}(\epsilon)^k\,\hat{g}(\epsilon)\right)\hat{Q}_\epsilon
   \quad \left(\because\ \mathbb{C}\ \text{の積の交換律 }\blkref{complex_numbers_form_a_field}\right) \\
&= \hat{g}(\epsilon)^{k+1}\hat{Q}_\epsilon
   \quad (\because \hat{g}(\epsilon)^{k+1} := \hat{g}(\epsilon)^k\,\hat{g}(\epsilon))
\end{aligned}`,
      ),
      paragraph([
        "Step 3（指数関数へ）。",
        ref("def_exp"),
        " より ",
        math(String.raw`\hat{V}' = \exp(\hat{X}) = \sum_{k=0}^{\infty}\frac{1}{k!}\hat{X}^k`),
        " であり、この級数は ",
        ref("matrix_exp_series_converges"),
        " (1) により ",
        ref("def_matrix_norm"),
        " のノルムについて収束する。部分和を ",
        math(String.raw`E_K := \sum_{k=0}^{K}\frac{1}{k!}\hat{X}^k`),
        " と書く（",
        math(String.raw`K \in \mathbb{Z}_{\geq 0}`),
        "。和は ",
        ref("def_finite_sum_of_matrices_from_index_zero"),
        " による）。以下の鎖で、和の各項へ同じ主張を同時に適用する行は「各項へ」と書く。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E_K \hat{Q}_\epsilon
&= \left(\sum_{k=0}^{K}\frac{1}{k!}\hat{X}^k\right)\hat{Q}_\epsilon
   \quad (\because E_K \text{ の定義}) \\
&= \left(\sum_{j=1}^{K+1}\frac{1}{(j-1)!}\hat{X}^{j-1}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{def_finite_sum_of_matrices_from_index_zero}\ (m,n \to 2^{M_{\mathrm{col}}},\ X_k \to \tfrac{1}{k!}\hat{X}^k)\right) \\
&= \sum_{j=1}^{K+1}\left(\left(\frac{1}{(j-1)!}\hat{X}^{j-1}\right)\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{finite_sum_of_matrices_distributes_in_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ r \to K+1,\ (X_1,\dots,X_r) \to (\tfrac{1}{0!}\hat{X}^{0},\dots,\tfrac{1}{K!}\hat{X}^{K}),\ C \to \hat{Q}_\epsilon)\right) \\
&= \sum_{j=1}^{K+1}\frac{1}{(j-1)!}\left(\hat{X}^{j-1}\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \tfrac{1}{(j-1)!},\ A \to \hat{X}^{j-1},\ B \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \sum_{j=1}^{K+1}\frac{1}{(j-1)!}\left(\hat{g}(\epsilon)^{j-1}\hat{Q}_\epsilon\right)
   \quad (\because \text{Step 2}\ (k \to j-1)\ \text{を各項へ}) \\
&= \sum_{j=1}^{K+1}\left(\frac{1}{(j-1)!}\hat{g}(\epsilon)^{j-1}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \tfrac{1}{(j-1)!},\ b \to \hat{g}(\epsilon)^{j-1},\ A \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \left(\sum_{j=1}^{K+1}\frac{1}{(j-1)!}\hat{g}(\epsilon)^{j-1}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ r \to K+1,\ (c_1,\dots,c_r) \to (\tfrac{1}{0!}\hat{g}(\epsilon)^{0},\dots,\tfrac{1}{K!}\hat{g}(\epsilon)^{K}),\ A \to \hat{Q}_\epsilon)\right) \\
&= \left(\sum_{k=0}^{K}\frac{1}{k!}\hat{g}(\epsilon)^k\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{def_finite_sum_of_complex_numbers_from_index_zero}\ (z_k \to \tfrac{1}{k!}\hat{g}(\epsilon)^k)\ \text{を右辺から左辺へ}\right)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`K \to \infty`),
        " の極限を取る。極限は ",
        ref("def_matrix_norm"),
        " の意味であり、行列の列の ",
        math(String.raw`\lim`),
        " は ",
        ref("matrix_norm_triangle_inequality"),
        " (4) により一意に定まる極限を表す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{V}'\,\hat{Q}_\epsilon
&= \left(\lim_{K\to\infty} E_K\right)\hat{Q}_\epsilon
   \quad (\because \hat{V}' = \exp(\hat{X}) \text{ は部分和 } E_K \text{ の極限。}\blkref{def_exp}\text{ と }\blkref{matrix_exp_series_converges}\ (1)\ (N \to K,\ A \to \hat{X})) \\
&= \lim_{K\to\infty}\left(E_K\,\hat{Q}_\epsilon\right)
   \quad \left(\because\ \blkref{matrix_multiplication_continuity}\ (\text{係数の集合 } K \to \mathbb{C},\ n \to 2^{M_{\mathrm{col}}},\ (A_N)_N \to (E_N)_N,\ A \to \hat{V}',\ B \to \hat{Q}_\epsilon)\right) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{1}{k!}\hat{g}(\epsilon)^k\right)
   \hat{Q}_\epsilon\right)
   \quad (\because \text{上の部分和の鎖を各 } K \text{ へ}) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{1}{k!}\left(\hat{g}(\epsilon)_{\mathbb{C}}\right)^k\right)
   \hat{Q}_\epsilon\right)
   \quad \left(\because\ \text{鎖の係数 } \hat{g}(\epsilon) \in \mathbb{R} \text{ は }\blkref{inclusion_rr_to_cc}\text{ の } \hat{g}(\epsilon)_{\mathbb{C}} \text{ として掛けている}\right) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{\left(\hat{g}(\epsilon)_{\mathbb{C}}\right)^k}{k!}\right)
   \hat{Q}_\epsilon\right)
   \quad \left(\because\ \tfrac{1}{k!}\,z = z \cdot \tfrac{1}{k!} =: \tfrac{z}{k!}\ (z \in \mathbb{C}\text{。}k!\neq0\text{ は }0!=1\text{ と }(m+1)!=(m+1)\cdot m!\text{ からの帰納法。}\tfrac{1}{k!}=1\cdot(k!)^{-1}=(k!)^{-1}\text{ は }\blkref{def_complex_quotient}\text{ と }\blkref{complex_numbers_form_a_field}\text{ の積の単位元。積の交換は }\blkref{complex_numbers_form_a_field}\text{、部分和の項は }\blkref{scalar_exp_is_limit_of_partial_sums})\ \text{を各項へ}\right) \\
&= \exp\!\left(\hat{g}(\epsilon)_{\mathbb{C}}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_exp_is_limit_of_partial_sums}\ (\text{係数の集合 } K \to \mathbb{C},\ x \to \hat{g}(\epsilon)_{\mathbb{C}})\ \text{の極限 } c_N \to c \text{ を仮定に置いた}\ \blkref{scalar_sequence_times_matrix_converges}\ (n \to 2^{M_{\mathrm{col}}},\ c_N \to \textstyle\sum_{k=0}^{N}\frac{(\hat{g}(\epsilon)_{\mathbb{C}})^k}{k!},\ c \to \exp(\hat{g}(\epsilon)_{\mathbb{C}}),\ A \to \hat{Q}_\epsilon)\ \text{と、}\blkref{matrix_norm_triangle_inequality}\ (4)\right) \\
&= \left(\exp(\hat{g}(\epsilon))\right)_{\mathbb{C}}\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{complex_exp_of_real_argument}\ (x \to \hat{g}(\epsilon))\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 3'（右から掛ける形）。Step 1 の ",
        math(String.raw`\hat{Q}_\epsilon\hat{X} = \hat{g}(\epsilon)\hat{Q}_\epsilon`),
        " から、", math(String.raw`k`), " に関する帰納法を行う（冪は Step 2 と同じ）。",
        math(String.raw`k=0`), " では",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon\hat{X}^0
&= \hat{Q}_\epsilon I
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\ (A \to \hat{X})\right) \\
&= \hat{Q}_\epsilon
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\right) \\
&= 1\,\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \hat{g}(\epsilon)^0\hat{Q}_\epsilon
   \quad (\because \hat{g}(\epsilon)^0 := 1)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`\hat{Q}_\epsilon\hat{X}^k=\hat{g}(\epsilon)^k\hat{Q}_\epsilon`),
        " を仮定すると",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon\hat{X}^{k+1}
&= \hat{Q}_\epsilon\left(\hat{X}^k\hat{X}\right)
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to k,\ A \to \hat{X})\right) \\
&= \left(\hat{Q}_\epsilon\hat{X}^k\right)\hat{X}
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p,q \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon,\ B \to \hat{X}^k,\ C \to \hat{X})\ \text{を右辺から左辺へ}\right) \\
&= \left(\hat{g}(\epsilon)^k\hat{Q}_\epsilon\right)\hat{X}
   \quad (\because \text{帰納法の仮定}) \\
&= \hat{g}(\epsilon)^k\left(\hat{Q}_\epsilon\hat{X}\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \hat{g}(\epsilon)^k,\ A \to \hat{Q}_\epsilon,\ B \to \hat{X})\right) \\
&= \hat{g}(\epsilon)^k\left(\hat{g}(\epsilon)\hat{Q}_\epsilon\right)
   \quad (\because \text{Step 1 の右から掛ける形}) \\
&= \left(\hat{g}(\epsilon)^k\,\hat{g}(\epsilon)\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \hat{g}(\epsilon)^k,\ b \to \hat{g}(\epsilon),\ A \to \hat{Q}_\epsilon)\right) \\
&= \hat{g}(\epsilon)^{k+1}\hat{Q}_\epsilon
   \quad (\because \hat{g}(\epsilon)^{k+1} := \hat{g}(\epsilon)^k\,\hat{g}(\epsilon))
\end{aligned}`,
      ),
      paragraph([
        "したがって全ての ", math(String.raw`k\in\mathbb{Z}_{\geq 0}`), " でこの等式が成り立つ。",
        "Step 3 と同じ部分和 ", math(String.raw`E_K`), " について（「各項へ」は Step 3 と同じ意味）",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon E_K
&= \hat{Q}_\epsilon\left(\sum_{k=0}^{K}\frac{1}{k!}\hat{X}^k\right)
   \quad (\because E_K \text{ の定義}) \\
&= \hat{Q}_\epsilon\left(\sum_{j=1}^{K+1}\frac{1}{(j-1)!}\hat{X}^{j-1}\right)
   \quad \left(\because\ \blkref{def_finite_sum_of_matrices_from_index_zero}\ (m,n \to 2^{M_{\mathrm{col}}},\ X_k \to \tfrac{1}{k!}\hat{X}^k)\right) \\
&= \sum_{j=1}^{K+1}\left(\hat{Q}_\epsilon\left(\frac{1}{(j-1)!}\hat{X}^{j-1}\right)\right)
   \quad \left(\because\ \blkref{finite_sum_of_matrices_distributes_in_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ r \to K+1,\ C \to \hat{Q}_\epsilon,\ (X_1,\dots,X_r) \to (\tfrac{1}{0!}\hat{X}^{0},\dots,\tfrac{1}{K!}\hat{X}^{K}))\right) \\
&= \sum_{j=1}^{K+1}\frac{1}{(j-1)!}\left(\hat{Q}_\epsilon\hat{X}^{j-1}\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ a \to \tfrac{1}{(j-1)!},\ A \to \hat{Q}_\epsilon,\ B \to \hat{X}^{j-1})\ \text{を各項へ}\right) \\
&= \sum_{j=1}^{K+1}\frac{1}{(j-1)!}\left(\hat{g}(\epsilon)^{j-1}\hat{Q}_\epsilon\right)
   \quad (\because \text{上の帰納法}\ (k \to j-1)\ \text{を各項へ}) \\
&= \sum_{j=1}^{K+1}\left(\frac{1}{(j-1)!}\hat{g}(\epsilon)^{j-1}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m,n \to 2^{M_{\mathrm{col}}},\ a \to \tfrac{1}{(j-1)!},\ b \to \hat{g}(\epsilon)^{j-1},\ A \to \hat{Q}_\epsilon)\ \text{を各項へ}\right) \\
&= \left(\sum_{j=1}^{K+1}\frac{1}{(j-1)!}\hat{g}(\epsilon)^{j-1}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples_of_one_matrix}\ (m,n \to 2^{M_{\mathrm{col}}},\ r \to K+1,\ (c_1,\dots,c_r) \to (\tfrac{1}{0!}\hat{g}(\epsilon)^{0},\dots,\tfrac{1}{K!}\hat{g}(\epsilon)^{K}),\ A \to \hat{Q}_\epsilon)\right) \\
&= \left(\sum_{k=0}^{K}\frac{1}{k!}\hat{g}(\epsilon)^k\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{def_finite_sum_of_complex_numbers_from_index_zero}\ (z_k \to \tfrac{1}{k!}\hat{g}(\epsilon)^k)\ \text{を右辺から左辺へ}\right)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`K\to\infty`), " の極限を取る（", math(String.raw`\lim`), " の扱いは Step 3 の極限の鎖と同じ）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon\hat{V}'
&= \hat{Q}_\epsilon\left(\lim_{K\to\infty}E_K\right)
   \quad (\because \hat{V}'=\exp(\hat{X}) \text{ は部分和 }E_K\text{ の極限。Step 3 の級数表示}) \\
&= \lim_{K\to\infty}\left(\hat{Q}_\epsilon E_K\right)
   \quad \left(\because\ \blkref{matrix_multiplication_continuity_in_right_factor}\ (n \to 2^{M_{\mathrm{col}}},\ (A_N)_N \to (E_N)_N,\ A \to \hat{V}',\ B \to \hat{Q}_\epsilon)\right) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{1}{k!}\hat{g}(\epsilon)^k\right)\hat{Q}_\epsilon\right)
   \quad (\because \text{上の部分和の鎖を各 } K \text{ へ}) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{1}{k!}\left(\hat{g}(\epsilon)_{\mathbb{C}}\right)^k\right)
   \hat{Q}_\epsilon\right)
   \quad \left(\because\ \text{鎖の係数 } \hat{g}(\epsilon) \in \mathbb{R} \text{ は }\blkref{inclusion_rr_to_cc}\text{ の } \hat{g}(\epsilon)_{\mathbb{C}} \text{ として掛けている}\right) \\
&= \lim_{K\to\infty}\left(\left(\sum_{k=0}^{K}\frac{\left(\hat{g}(\epsilon)_{\mathbb{C}}\right)^k}{k!}\right)\hat{Q}_\epsilon\right)
   \quad \left(\because\ \tfrac{1}{k!}\,z = z \cdot \tfrac{1}{k!} =: \tfrac{z}{k!}\ (z \in \mathbb{C}\text{。}k!\neq0\text{ は }0!=1\text{ と }(m+1)!=(m+1)\cdot m!\text{ からの帰納法。}\tfrac{1}{k!}=1\cdot(k!)^{-1}=(k!)^{-1}\text{ は }\blkref{def_complex_quotient}\text{ と }\blkref{complex_numbers_form_a_field}\text{ の積の単位元。積の交換は }\blkref{complex_numbers_form_a_field}\text{、部分和の項は }\blkref{scalar_exp_is_limit_of_partial_sums})\ \text{を各項へ}\right) \\
&= \exp\!\left(\hat{g}(\epsilon)_{\mathbb{C}}\right)\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{scalar_exp_is_limit_of_partial_sums}\ (\text{係数の集合 } K \to \mathbb{C},\ x \to \hat{g}(\epsilon)_{\mathbb{C}})\ \text{の極限 } c_N \to c \text{ を仮定に置いた}\ \blkref{scalar_sequence_times_matrix_converges}\ (n \to 2^{M_{\mathrm{col}}},\ c_N \to \textstyle\sum_{k=0}^{N}\frac{(\hat{g}(\epsilon)_{\mathbb{C}})^k}{k!},\ c \to \exp(\hat{g}(\epsilon)_{\mathbb{C}}),\ A \to \hat{Q}_\epsilon)\ \text{と、}\blkref{matrix_norm_triangle_inequality}\ (4)\right) \\
&= \left(\exp(\hat{g}(\epsilon))\right)_{\mathbb{C}}\hat{Q}_\epsilon
   \quad \left(\because\ \blkref{complex_exp_of_real_argument}\ (x \to \hat{g}(\epsilon))\right) \\
&= \hat{V}'\hat{Q}_\epsilon
   \quad (\because \text{Step 3 の極限の鎖})
\end{aligned}`,
      ),
      paragraph(["を得る。"]),
      paragraph([
        "Step 4（固有値の言い換え）。",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " なら ",
        math(String.raw`y = \hat{Q}_\epsilon x`),
        " と書けて",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon y
&= \hat{Q}_\epsilon\left(\hat{Q}_\epsilon x\right)
   \quad (\because y = \hat{Q}_\epsilon x \text{ と書いた}) \\
&= \left(\hat{Q}_\epsilon\hat{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \hat{Q}_\epsilon,\ B \to \hat{Q}_\epsilon,\ C \to x)\ \text{を右辺から左辺へ}\right) \\
&= \left(\left(I\hat{Q}_\epsilon\right)\hat{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m,n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \left(\left(\hat{Q}_\epsilon^0\hat{Q}_\epsilon\right)\hat{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^0 := I\ (A \to \hat{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \left(\hat{Q}_\epsilon^1\hat{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 0,\ A \to \hat{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \hat{Q}_\epsilon^2 x
   \quad \left(\because\ \blkref{def_exp}\ (1)\ \text{の}\ A^{m+1} := A^m A\ (m \to 1,\ A \to \hat{Q}_\epsilon)\ \text{を右辺から左辺へ}\right) \\
&= \hat{Q}_\epsilon x
   \quad \left(\because\ \blkref{hat_joint_eigenspace_decomposition}\ (1)\ \text{の}\ \hat{Q}_\epsilon^2 = \hat{Q}_\epsilon\right) \\
&= y
   \quad (\because y = \hat{Q}_\epsilon x \text{ と書いた})
\end{aligned}`,
      ),
      paragraph([
        "である（冪等性は ",
        ref("hat_joint_eigenspace_decomposition"),
        " (1)）。だから",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\hat{V}' y
&= \hat{V}'\left(\hat{Q}_\epsilon y\right)
   \quad (\because \text{上の等式 }\hat{Q}_\epsilon y = y\ \text{を右辺から左辺へ}) \\
&= \left(\hat{V}'\hat{Q}_\epsilon\right)y
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \hat{V}',\ B \to \hat{Q}_\epsilon,\ C \to y)\ \text{を右辺から左辺へ}\right) \\
&= \left(\left(\exp(\hat{g}(\epsilon))\right)_{\mathbb{C}}\hat{Q}_\epsilon\right)y
   \quad (\because \text{Step 3 の極限の鎖}) \\
&= \left(\exp(\hat{g}(\epsilon))\right)_{\mathbb{C}}\left(\hat{Q}_\epsilon y\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to (\exp(\hat{g}(\epsilon)))_{\mathbb{C}},\ A \to \hat{Q}_\epsilon,\ B \to y)\right) \\
&= \left(\exp(\hat{g}(\epsilon))\right)_{\mathbb{C}}y
   \quad (\because \text{上の等式 }\hat{Q}_\epsilon y = y)
\end{aligned}`,
      ),
      paragraph([
        "である。したがって ",
        math(String.raw`y \in \mathrm{im}\,\hat{Q}_\epsilon`),
        " が ",
        math(String.raw`y \neq O`),
        "（",
        math(String.raw`O \in \mathrm{Mat}(2^{M_{\mathrm{col}}},1,\mathbb{C})`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列）なら、",
        math(String.raw`y`),
        " は ",
        math(String.raw`\hat{V}'`),
        " の固有値 ",
        math(String.raw`(\exp(\hat{g}(\epsilon)))_{\mathbb{C}}`),
        " に属する固有ベクトル（",
        ref("def_eigenvector"),
        "）である。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの note_evenEigen_006_…_009_claim_eigenvalues_of_Vprime を、(+) の側の eigenvalues_of_check_Vprime と同じ証明（γ(θ̃_μ) → ε̂_μ、def_check_number_operator (2) → hat_X_in_number_operators、check_joint_eigenspace_decomposition → hat_joint_eigenspace_decomposition）で書いた。証明は ε̂_μ ∈ ℝ しか使わないので、零モードの ε̂_{M_col} = e(0) が負でも 0 でもそのまま通る。ノートの対角化可能性と重複度 2^{M−m} は、hat_joint_eigenspace_decomposition (4) で各 im Q̂_ε が 1 次元なので述べなかった（(+) の側と同じ）。"] },
  },
  {
    id: "minus_sector_claim_eigenvalues_of_inverse_of_hat_Vprime",
    kind: "claim",
    title: { tex: String.raw`\left(\hat{V}'\right)^{-1} \text{ と } \hat{Q}_\epsilon \text{ の積}` },
    labels: ["eigenvalues_of_inverse_of_hat_Vprime"],
    lean: ["Ising2D.HatFermiSetup.eigenvalues_of_inverse_of_hat_Vprime", "Ising2D.HatFermiSetup.Vprime_inv_mul_Qproj"],
    statement: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とし、",
        math(String.raw`\hat{g}(\epsilon) \in \mathbb{R}`),
        " を ",
        ref("def_hat_g_epsilon"),
        " のもの、",
        math(String.raw`\hat{Q}_\epsilon`),
        " を ",
        ref("def_hat_joint_eigenprojector"),
        " のもの、",
        math(String.raw`\left(\hat{V}'\right)^{-1}`),
        " を ",
        ref("def_hat_Vprime"),
        " (2) の ",
        math(String.raw`\hat{V}' \in R^\times`),
        " の逆元（",
        ref("def_invertible_elements_of_R"),
        "、",
        math(String.raw`M \to M_{\mathrm{col}}`),
        "）とする。このとき",
      ]),
      displayMath(
        String.raw`\left(\hat{V}'\right)^{-1}\hat{Q}_\epsilon
= \bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\hat{Q}_\epsilon`,
      ),
      paragraph([
        "が成り立つ。",
        math(String.raw`\exp`),
        " は ",
        ref("def_scalar_exp"),
        " の ",
        math(String.raw`\exp : \mathbb{R} \to \mathbb{R}`),
        "（級数の極限なので、ここで ",
        math(String.raw`\mathbb{R}`),
        " へ脱出する）、",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記、スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        " である。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`I := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        "（",
        ref("def_identity_matrix"),
        "）と書く。",
        math(String.raw`1_{\mathbb{C}} = (1)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\hat{V}'\right)^{-1}\hat{Q}_\epsilon
&= \left(\hat{V}'\right)^{-1}\bigl(1_{\mathbb{C}}\,\hat{Q}_\epsilon\bigr)
&&\bigl(\because\ \blkref{scalar_multiple_by_one}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\hat{V}'\right)^{-1}\Bigl(\bigl(\exp(0)\bigr)_{\mathbb{C}}\,\hat{Q}_\epsilon\Bigr)
&&\bigl(\because\ \blkref{scalar_exp_zero}\ (K \to \mathbb{R})\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\hat{V}'\right)^{-1}\Bigl(\bigl(\exp(-\hat{g}(\epsilon) + \hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\hat{Q}_\epsilon\Bigr)
&&\bigl(\because\ \mathbb{R}\ \text{で}\ -a + a = 0\ (a \to \hat{g}(\epsilon))\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\hat{V}'\right)^{-1}\Bigl(\bigl(\exp(-\hat{g}(\epsilon))\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\hat{Q}_\epsilon\Bigr)
&&\bigl(\because\ \blkref{scalar_exp_product}\ (K \to \mathbb{R},\ x \to -\hat{g}(\epsilon),\ y \to \hat{g}(\epsilon))\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\hat{V}'\right)^{-1}\Bigl(\Bigl(\bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigr)\hat{Q}_\epsilon\Bigr)
&&\bigl(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \exp(-\hat{g}(\epsilon)),\ b \to \exp(\hat{g}(\epsilon)))\ \text{を右辺から左辺へ}\bigr)\\
&= \left(\hat{V}'\right)^{-1}\Bigl(\bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigl(\bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\hat{Q}_\epsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (m, n \to 2^{M_{\mathrm{col}}},\ a \to (\exp(-\hat{g}(\epsilon)))_{\mathbb{C}},\ b \to (\exp(\hat{g}(\epsilon)))_{\mathbb{C}},\ A \to \hat{Q}_\epsilon)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigl(\left(\hat{V}'\right)^{-1}\Bigl(\bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\hat{Q}_\epsilon\Bigr)\Bigr)
&&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ a \to (\exp(-\hat{g}(\epsilon)))_{\mathbb{C}},\ A \to (\hat{V}')^{-1},\ B \to (\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\hat{Q}_\epsilon)\bigr)\\
&= \bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigl(\left(\hat{V}'\right)^{-1}\bigl(\hat{V}'\,\hat{Q}_\epsilon\bigr)\Bigr)
&&\bigl(\because\ \blkref{eigenvalues_of_hat_Vprime}\ \text{の}\ \hat{V}'\hat{Q}_\epsilon = (\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\hat{Q}_\epsilon\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\Bigl(\Bigl(\left(\hat{V}'\right)^{-1}\hat{V}'\Bigr)\hat{Q}_\epsilon\Bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\ (m, n, p, q \to 2^{M_{\mathrm{col}}},\ A \to (\hat{V}')^{-1},\ B \to \hat{V}',\ C \to \hat{Q}_\epsilon)\ \text{を右辺から左辺へ}\bigr)\\
&= \bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\bigl(I\,\hat{Q}_\epsilon\bigr)
&&\bigl(\because\ \blkref{def_invertible_elements_of_R}\ (M \to M_{\mathrm{col}},\ g \to \hat{V}')\ \text{の}\ g^{-1}g = I\bigr)\\
&= \bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\hat{Q}_\epsilon
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \hat{Q}_\epsilon)\bigr)
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の eigenvalues_of_inverse_of_check_Vprime と同じ証明（def_check_Vprime (2) → def_hat_Vprime (2)）で書いた。"] },
  },
  {
    id: "minus_sector_claim_trace_of_hat_Vprime",
    kind: "claim",
    title: {
      tex: String.raw`\mathrm{tr}\!\left(\hat{V}'\right)
= \mathrm{tr}\!\left(\left(\hat{V}'\right)^{-1}\right)
= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)_{\mathbb{C}},
\quad \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right) > 0`,
    },
    labels: ["trace_of_hat_Vprime"],
    lean: ["Ising2D.HatFermiSetup.trace_of_hat_Vprime", "Ising2D.HatFermiSetup.trace_Vprime_step5", "Ising2D.HatFermiSetup.trace_Vprime_inv", "Ising2D.HatFermiSetup.prod_two_cosh_half_pos_step4"],
    statement: [
      paragraph([
        math(String.raw`\hat{V}'`),
        " は可逆で ",
        math(String.raw`\left(\hat{V}'\right)^{-1} = \exp(-\hat{X})`),
        " であり（",
        ref("def_hat_Vprime"),
        " (2)）、",
      ]),
      displayMath(
        String.raw`\mathrm{tr}\!\left(\hat{V}'\right)
= \mathrm{tr}\!\left(\left(\hat{V}'\right)^{-1}\right)
= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)_{\mathbb{C}},
\qquad
\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right) \in \mathbb{R}_{>0}`,
      ),
      paragraph([
        "が成り立つ。積は ",
        ref("def_finite_product_of_real_numbers"),
        "（",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "）の実数の有限積、",
        math(String.raw`(\cdot)_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の包含である。",
      ]),
    ],
    proof: [
      paragraph([
        "Step 1（トレースの計算）。",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        " の上の行列の和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}`),
        "）、複素数の和は ",
        ref("def_sum_over_binary_words_of_complex_numbers"),
        "（",
        math(String.raw`r \to M_{\mathrm{col}}`),
        "）による（",
        ref("def_hat_index_set"),
        " により ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "）。",
      ]),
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
        " である。以下で引くトレースの定義と性質は、この大きさの前提を満たす。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\hat{V}'\right)
&= \mathrm{tr}\!\left(\hat{V}'\,I\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to \hat{V}')\ \text{を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\hat{V}'\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(2) を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{V}'\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to \hat{V}',\ X_\epsilon \to \hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\hat{V}'\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_sum_over_binary_words}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ B_\epsilon \to \hat{V}'\hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{eigenvalues_of_hat_Vprime}\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\mathrm{tr}\!\left(\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_scalar_multiple}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to (\exp(\hat{g}(\epsilon)))_{\mathbb{C}},\ A \to \hat{Q}_\epsilon)\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(4) の}\ \mathrm{tr}(\hat{Q}_\epsilon) = 1\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\ \text{を各項へ同時に}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 2（積への分解）。",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}}`),
        " の上の実数の和は ",
        ref("def_sum_over_binary_words_of_real_numbers"),
        "（",
        math(String.raw`r \to M_{\mathrm{col}}`),
        "）による（",
        ref("def_hat_index_set"),
        " により ",
        math(String.raw`\{0,1\}^{\hat{\mathcal{M}}} = \{0,1\}^{M_{\mathrm{col}}}`),
        "）。Step 1 の右辺の複素数の和を、実数の和の包含へ移す。",
      ]),
      displayMath(
        String.raw`\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}
= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \exp(\hat{g}(\epsilon))\Bigr)_{\mathbb{C}}
\qquad \bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \exp(\hat{g}(\epsilon)))\bigr)`,
      ),
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " について、",
        math(String.raw`\{1,\dots,M_{\mathrm{col}}\}`),
        " の上の実数の有限積は ",
        ref("def_finite_product_of_real_numbers"),
        "（",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "）による。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(\hat{g}(\epsilon))
&= \exp\!\left(\sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{def_hat_g_epsilon}\ \text{の}\ \hat{g}\ \text{の定義}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
\exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \hat\varepsilon_\mu(\epsilon_\mu - \tfrac12))\bigr)
\end{aligned}`,
      ),
      paragraph([
        "この積表示を和の各項へ入れ、実数の二項の和の有限積の展開を右辺から左辺へ使う。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \exp(\hat{g}(\epsilon))
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \prod_{\mu=1}^{M_{\mathrm{col}}}
   \exp\!\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \text{直前の鎖を各項へ同時に}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\hat\varepsilon_\mu\left(1 - \tfrac12\right)\right)
   + \exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}},\ j \to \mu,\ a_j^{(e)} \to \exp(\hat\varepsilon_\mu(e - \tfrac12)))\ \text{を右辺から左辺へ}\text{。}\blkref{inclusion_zz_to_rr_of_one}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right)
   + \exp\!\left(\hat\varepsilon_\mu\left(0 - \tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{real_one_minus_half_is_half}\ \text{を各因子へ同時に}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right)
   + \exp\!\left(\hat\varepsilon_\mu\left(-\tfrac12\right)\right)\right)
&&\bigl(\because\ \mathbb{R}\ \text{で}\ 0 - a = -a\ (a \to \tfrac12)\ \text{を各因子へ同時に}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\hat\varepsilon_\mu\cdot\tfrac12\right)
   + \exp\!\left(-\left(\hat\varepsilon_\mu\cdot\tfrac12\right)\right)\right)
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to \hat\varepsilon_\mu,\ t \to \tfrac12)\ \text{を各因子へ同時に}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\frac{\hat\varepsilon_\mu}{2}\right)
   + \exp\!\left(-\frac{\hat\varepsilon_\mu}{2}\right)\right)
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to \hat\varepsilon_\mu)\ \text{を各因子の 2 箇所へ同時に}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
   2\cdot\frac{\exp\!\left(\frac{\hat\varepsilon_\mu}{2}\right) + \exp\!\left(-\frac{\hat\varepsilon_\mu}{2}\right)}{2}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \bigl(b \to \exp(\tfrac{\hat\varepsilon_\mu}{2}) + \exp(-\tfrac{\hat\varepsilon_\mu}{2})\bigr)\ \text{を右辺から左辺へ、各因子へ同時に}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)
&&\bigl(\because\ \blkref{def_cosh_sinh}\ \text{の}\ \cosh\ (x \to \tfrac{\hat\varepsilon_\mu}{2})\ \text{を各因子へ同時に、右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 3（",
        math(String.raw`\left(\hat{V}'\right)^{-1}`),
        " についても同じ値）。和の定義は Step 1・Step 2 と同じである。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " について、",
        math(String.raw`\{1,\dots,M_{\mathrm{col}}\}`),
        " の上の実数の有限和は ",
        ref("def_finite_sum_of_real_numbers"),
        "、有限積は ",
        ref("def_finite_product_of_real_numbers"),
        "（どちらも ",
        math(String.raw`m \to M_{\mathrm{col}}`),
        "）による。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-\hat{g}(\epsilon))
&= \exp\!\left(-\sum_{\mu=1}^{M_{\mathrm{col}}}\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{def_hat_g_epsilon}\ \text{の}\ \hat{g}\ \text{の定義}\bigr)\\
&= \exp\!\left(\sum_{\mu=1}^{M_{\mathrm{col}}}\left(-\left(\hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac12\right)\right)\right)\right)
&&\bigl(\because\ \blkref{finite_sum_of_negated_real_numbers}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to \hat\varepsilon_\mu(\epsilon_\mu - \tfrac12))\ \text{を右辺から左辺へ}\bigr)\\
&= \exp\!\left(\sum_{\mu=1}^{M_{\mathrm{col}}}\left(-\hat\varepsilon_\mu\right)\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{real_negation_times_is_negation_of_product}\ (x \to \hat\varepsilon_\mu,\ t \to \epsilon_\mu - \tfrac12)\ \text{を右辺から左辺へ各項へ同時に}\bigr)\\
&= \prod_{\mu=1}^{M_{\mathrm{col}}}
\exp\!\left(\left(-\hat\varepsilon_\mu\right)\left(\epsilon_\mu - \tfrac12\right)\right)
&&\bigl(\because\ \blkref{real_exp_of_finite_sum}\ (m \to M_{\mathrm{col}},\ j \to \mu,\ x_j \to (-\hat\varepsilon_\mu)(\epsilon_\mu - \tfrac12))\bigr)
\end{aligned}`,
      ),
      paragraph([
        "これを使って、",
        math(String.raw`\left(\hat{V}'\right)^{-1}`),
        " のトレースを計算する。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\left(\hat{V}'\right)^{-1}\right)
&= \mathrm{tr}\!\left(\left(\hat{V}'\right)^{-1}I\right)
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to (\hat{V}')^{-1})\ \text{を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\left(\hat{V}'\right)^{-1}\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(2) を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}}\left(\hat{V}'\right)^{-1}\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{sum_over_binary_words_distributes_in_right_factor}\ (m, n, p \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ C \to (\hat{V}')^{-1},\ X_\epsilon \to \hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\left(\hat{V}'\right)^{-1}\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_sum_over_binary_words}\ (n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}},\ B_\epsilon \to (\hat{V}')^{-1}\hat{Q}_\epsilon)\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \mathrm{tr}\!\left(\bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{eigenvalues_of_inverse_of_hat_Vprime}\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,\mathrm{tr}\!\left(\hat{Q}_\epsilon\right)
&&\bigl(\because\ \blkref{trace_of_scalar_multiple}\ (n \to 2^{M_{\mathrm{col}}},\ \alpha \to (\exp(-\hat{g}(\epsilon)))_{\mathbb{C}},\ A \to \hat{Q}_\epsilon)\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\,1_{\mathbb{C}}
&&\bigl(\because\ \blkref{hat_joint_eigenspace_decomposition}\ \text{(4) の}\ \mathrm{tr}(\hat{Q}_\epsilon) = 1\ \text{を各項へ同時に}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \bigl(\exp(-\hat{g}(\epsilon))\bigr)_{\mathbb{C}}
&&\bigl(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\ \text{を各項へ同時に}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \exp(-\hat{g}(\epsilon))\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \exp(-\hat{g}(\epsilon)))\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \prod_{\mu=1}^{M_{\mathrm{col}}}
   \exp\!\left(\left(-\hat\varepsilon_\mu\right)\left(\epsilon_\mu - \tfrac12\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{冒頭の}\ \exp(-\hat{g}(\epsilon))\ \text{の鎖を各項へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\left(-\hat\varepsilon_\mu\right)\left(1 - \tfrac12\right)\right)
   + \exp\!\left(\left(-\hat\varepsilon_\mu\right)\left(0 - \tfrac12\right)\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{expansion_of_finite_product_of_two_term_sums_of_real_numbers}\ (r \to M_{\mathrm{col}},\ j \to \mu,\ a_j^{(e)} \to \exp((-\hat\varepsilon_\mu)(e - \tfrac12)))\ \text{を右辺から左辺へ}\text{。}\blkref{inclusion_zz_to_rr_of_one}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\left(-\hat\varepsilon_\mu\right)\cdot\tfrac12\right)
   + \exp\!\left(\left(-\hat\varepsilon_\mu\right)\left(0 - \tfrac12\right)\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_one_minus_half_is_half}\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\left(-\hat\varepsilon_\mu\right)\cdot\tfrac12\right)
   + \exp\!\left(\left(-\hat\varepsilon_\mu\right)\left(-\tfrac12\right)\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{で}\ 0 - a = -a\ (a \to \tfrac12)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\left(-\hat\varepsilon_\mu\right)\cdot\tfrac12\right)
   + \exp\!\left(-\left(\left(-\hat\varepsilon_\mu\right)\cdot\tfrac12\right)\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_times_negation_is_negation_of_product}\ (x \to -\hat\varepsilon_\mu,\ t \to \tfrac12)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   \left(\exp\!\left(\frac{-\hat\varepsilon_\mu}{2}\right)
   + \exp\!\left(-\frac{-\hat\varepsilon_\mu}{2}\right)\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_times_half_is_quotient_by_two}\ (a \to -\hat\varepsilon_\mu)\ \text{を各因子の 2 箇所へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}}
   2\cdot\frac{\exp\!\left(\frac{-\hat\varepsilon_\mu}{2}\right) + \exp\!\left(-\frac{-\hat\varepsilon_\mu}{2}\right)}{2}\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_twice_quotient_by_two_is_original}\ \bigl(b \to \exp(\tfrac{-\hat\varepsilon_\mu}{2}) + \exp(-\tfrac{-\hat\varepsilon_\mu}{2})\bigr)\ \text{を右辺から左辺へ、各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{-\hat\varepsilon_\mu}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{def_cosh_sinh}\ \text{の}\ \cosh\ (x \to \tfrac{-\hat\varepsilon_\mu}{2})\ \text{を各因子へ同時に、右辺から左辺へ}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(-\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \mathbb{R}\ \text{で}\ \tfrac{-a}{2} = -\tfrac{a}{2}\ (a \to \hat\varepsilon_\mu)\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{cosh_is_even}\ (x \to \tfrac{\hat\varepsilon_\mu}{2})\ \text{を各因子へ同時に}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \exp(\hat{g}(\epsilon))\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 2 の}\ \textstyle\sum_{\epsilon} \exp(\hat{g}(\epsilon)) = \prod_{\mu} 2\cosh(\tfrac{\hat\varepsilon_\mu}{2})\ \text{の鎖を右辺から左辺へ}\bigr)\\
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \exp(\hat{g}(\epsilon)))\ \text{を右辺から左辺へ}\bigr)\\
&= \mathrm{tr}\!\left(\hat{V}'\right)
&&\bigl(\because\ \text{Step 1 の}\ \mathrm{tr}(\hat{V}') = \textstyle\sum_{\epsilon} (\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\ \text{の鎖を右辺から左辺へ}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Step 4（正値性）。",
        "各 ", math(String.raw`\mu`), " について次の鎖を得る。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)
&\ge 2\cdot 1
   \quad \bigl(\because\ \blkref{cosh_at_least_one}\ (x \to \tfrac{\hat\varepsilon_\mu}{2})\ \text{の両辺に}\ 2 > 0\ (\blkref{real_zero_less_than_two})\ \text{を掛ける}\bigr) \\
&= 2
   \quad (\because\ 2\cdot 1 = 2) \\
&>0
   \quad (\because \blkref{real_zero_less_than_two})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\prod_{\mu=1}^{M_{\mathrm{col}}}2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right) > 0
\qquad \bigl(\because\ \blkref{finite_product_of_positive_reals_is_positive}\ \bigl(m \to M_{\mathrm{col}},\ j \to \mu,\ r_\mu \to 2\cosh(\tfrac{\hat\varepsilon_\mu}{2})\bigr)\ \text{に、上の各}\ \mu\ \text{の鎖}\ r_\mu > 0\ \text{を当てる}\bigr)`,
      ),
      paragraph([
        "Step 5（",
        math(String.raw`\mathrm{tr}(\hat{V}')`),
        " を積の包含で表す）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\hat{V}'\right)
&= \sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \bigl(\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 1 の}\ \mathrm{tr}(\hat{V}') = \textstyle\sum_{\epsilon} (\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\ \text{の鎖}\bigr)\\
&= \Bigl(\sum_{\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}} \exp(\hat{g}(\epsilon))\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \blkref{real_inclusion_preserves_sum_over_binary_words}\ (r \to M_{\mathrm{col}},\ x_\epsilon \to \exp(\hat{g}(\epsilon)))\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 2 の}\ \textstyle\sum_{\epsilon} \exp(\hat{g}(\epsilon)) = \prod_{\mu} 2\cosh(\tfrac{\hat\varepsilon_\mu}{2})\ \text{の鎖}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "主張の等号の鎖は次のとおりで、",
        math(String.raw`\prod_{\mu} 2\cosh(\tfrac{\hat\varepsilon_\mu}{2}) \in \mathbb{R}_{>0}`),
        " は Step 4 の最後の不等号である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(\hat{V}'\right)
&= \mathrm{tr}\!\left(\left(\hat{V}'\right)^{-1}\right)
&&\bigl(\because\ \text{Step 3 の}\ \mathrm{tr}((\hat{V}')^{-1}) = \mathrm{tr}(\hat{V}')\ \text{の鎖を右辺から左辺へ}\bigr)\\
&= \Bigl(\prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\frac{\hat\varepsilon_\mu}{2}\right)\Bigr)_{\mathbb{C}}
&&\bigl(\because\ \text{Step 3 の鎖と Step 5 の鎖}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの note_evenEigen_007_…_010_claim_trace_of_Vprime を、(+) の側の trace_of_check_Vprime と同じ証明で書いた。cosh_is_even と cosh_at_least_one は ε̂_μ ∈ ℝ だけを使うので、e(0) < 0 でも e(0) = 0 でも通る（ノートが使っていた γ(θ_μ) ≥ 0 は使わない）。積は零モードを含む M_col 個の因子で、零モードの因子は 2cosh(e(0)/2) = 2cosh(|e(0)|/2) である。"] },
  },
  {
    id: "minus_sector_definition_S1_minus",
    kind: "definition",
    title: { tex: String.raw`S_1^{(-)}\ \text{の定義}` },
    labels: ["def_S1_minus"],
    lean: ["Ising2D.S1minusMat"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもとで、",
        math(String.raw`i \in \mathbb{C}`),
        " を ",
        ref("def_imaginary_unit"),
        " の虚数単位とする。",
        math(String.raw`K_1 \in \mathbb{R}`),
        "（",
        ref("def_transfer_matrix_symbols"),
        " の記号）は、",
        math(String.raw`\mathbb{C}`),
        " の積と行列のスカラー倍の係数としては ",
        math(String.raw`(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        "（",
        ref("inclusion_rr_to_cc"),
        " の略記）として使い、式でもそう書く。",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)}`),
        " について",
      ]),
      displayMath(
        String.raw`S_1^{(-)} := i (K_1)_{\mathbb{C}} H_1^{(-)}`,
      ),
      paragraph([
        "と定める。右辺は、",
        math(String.raw`\mathbb{C}`),
        " の積 ",
        math(String.raw`i (K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " を係数とする ",
        ref("def_matrix_scalar_multiple"),
        " のスカラー倍である。",
      ]),
    ],
    proof: [],
    conversion: { status: "added", notes: ["2026-12-13: 主張 iH_minus_is_real_symmetric の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_claim_iH_minus_is_real_symmetric",
    kind: "claim",
    title: { tex: String.raw`i (K_1)_{\mathbb{C}} H_1^{(-)} \text{ は実対称}` },
    labels: ["iH_minus_is_real_symmetric"],
    lean: ["Ising2D.S1minus_isRealSymmetric", "Ising2D.S1minus_isRealSymmetric_and_isHermitian", "Ising2D.S1minus_eq_K1_smul_add", "Ising2D.S1minus_transpose_by_pauli_form", "Ising2D.S1minus_hasRealEntries"],
    statement: [
      paragraph([
        ref("def_transfer_matrix_symbols"),
        " の記号のもとで、",
        math(String.raw`(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " の略記とする。",
        ref("def_S1_minus"),
        " の ",
        math(String.raw`S_1^{(-)}`),
        " は",
      ]),
      displayMath(
        String.raw`S_1^{(-)} = (K_1)_{\mathbb{C}}\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\right)
  + (K_1)_{\mathbb{C}}\, G, \qquad
G := \prod_{j=1}^{M_{\mathrm{col}}} F_j^{(G)}`,
      ),
      paragraph([
        "である。ここで ",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        "（",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`M_{\mathrm{col}}`),
        " の範囲）であり、",
        math(String.raw`G`),
        " は、",
        math(String.raw`F_1^{(G)}:=\sigma_1^y`),
        "、",
        math(String.raw`F_j^{(G)}:=\sigma_j^x\ (j\in\{2,\dots,M_{\mathrm{col}}-1\})`),
        "、",
        math(String.raw`F_{M_{\mathrm{col}}}^{(G)}:=\sigma_{M_{\mathrm{col}}}^y`),
        "（いずれも ",
        math(String.raw`\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " の元）と置いたときの ",
        ref("def_finite_product_of_matrices"),
        " の有限積（",
        math(String.raw`n\to 2^{M_{\mathrm{col}}},\ r\to M_{\mathrm{col}},\ A_j\to F_j^{(G)}`),
        "）、すなわち ",
        math(String.raw`\sigma_1^y\sigma_2^x\cdots\sigma_{M_{\mathrm{col}}-1}^x\sigma_{M_{\mathrm{col}}}^y`),
        " である（",
        math(String.raw`M_{\mathrm{col}} = 2`),
        " のとき ",
        math(String.raw`\sigma^x`),
        " の因子は無く、",
        math(String.raw`G = \sigma_1^y\sigma_2^y`),
        "）。このとき、",
        math(String.raw`S_1^{(-)}`),
        " は成分がすべて実数で、転置について対称である。とくに ",
        ref("def_hermitian_positive_definite"),
        " の意味でエルミートである。",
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
        " である。以下で行や列の数をこの値として引く定義と主張（行列の全体、成分がすべて実数であること、実対称、エルミート）の前提は、これで満たされる。",
      ]),
      paragraph([
        "Step 0（用いる ",
        math(String.raw`2\times 2`),
        " の積）。準備として、主張の ",
        math(String.raw`i`),
        " について ",
        math(String.raw`\mathbb{C}`),
        " の中で次の 2 つを計算しておく。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(-i)\cdot i
&= \bigl((-1)\cdot i\bigr)\cdot i
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= (-1)\cdot(i\cdot i)
   \quad (\because \text{積の結合律。}\blkref{complex_numbers_form_a_field}) \\
&= (-1)\cdot(-1)
   \quad (\because \blkref{i_times_i_is_minus_one_in_cc}) \\
&= 1
   \quad (\because \blkref{minus_one_times_minus_one_is_one_in_cc})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(-i)\cdot(-i)
&= (-i)\cdot\bigl((-1)\cdot i\bigr)
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= \bigl((-i)\cdot(-1)\bigr)\cdot i
   \quad (\because \text{積の結合律。}\blkref{complex_numbers_form_a_field}) \\
&= \bigl((-1)\cdot(-i)\bigr)\cdot i
   \quad (\because \text{積の可換律。}\blkref{complex_numbers_form_a_field}) \\
&= (-1)\cdot\bigl((-i)\cdot i\bigr)
   \quad (\because \text{積の結合律。}\blkref{complex_numbers_form_a_field}) \\
&= (-1)\cdot 1
   \quad (\because \text{直前の鎖}) \\
&= -1
   \quad (\because 1_{\mathbb{C}}\ \text{は積の単位元。}\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        ref("def_pauli_matrices"),
        " の ",
        math(String.raw`\sigma^x, \sigma^y, \sigma^z`),
        " の積を ",
        ref("mat_mult"),
        " で成分ごとに計算する。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^y\sigma^x
&= \begin{pmatrix}0&-i\\i&0\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}
   \quad (\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot0+(-i)\cdot1 & 0\cdot1+(-i)\cdot0 \\ i\cdot0+0\cdot1 & i\cdot1+0\cdot0\end{pmatrix}
   \quad (\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+(-i)\cdot1 & 0+(-i)\cdot0 \\ i\cdot0+0 & i\cdot1+0\end{pmatrix}
   \quad (\because \blkref{complex_zero_times_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ i\cdot0+0 & i\cdot1+0\end{pmatrix}
   \quad \bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to (-i)\cdot1,\ (-i)\cdot0)\ \text{を 2 か所へ}\bigr) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ i\cdot0 & i\cdot1\end{pmatrix}
   \quad (\because 0_{\mathbb{C}}\ \text{は加法の単位元（右から足す 0 を 2 か所へ）。}\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ 0 & i\cdot1\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & i\cdot1\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & i\cdot\bigl((-1)\cdot(-1)\bigr)\end{pmatrix}
   \quad (\because \blkref{minus_one_times_minus_one_is_one_in_cc}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & \bigl(i\cdot(-1)\bigr)\cdot(-1)\end{pmatrix}
   \quad (\because \text{積の結合律。}\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & \bigl((-1)\cdot i\bigr)\cdot(-1)\end{pmatrix}
   \quad (\because \text{積の可換律。}\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot1 & (-i)\cdot0 \\ (-i)\cdot0 & (-i)\cdot(-1)\end{pmatrix}
   \quad (\because \blkref{multiply_by_minus_one}) \\
&= (-i)\begin{pmatrix}1&0\\0&-1\end{pmatrix}
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= (-i)\sigma^z
   \quad (\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^x\sigma^z
&= \begin{pmatrix}0&1\\1&0\end{pmatrix}\begin{pmatrix}1&0\\0&-1\end{pmatrix}
   \quad (\because \blkref{def_pauli_matrices}) \\
&= \begin{pmatrix}0\cdot1+1\cdot0 & 0\cdot0+1\cdot(-1) \\ 1\cdot1+0\cdot0 & 1\cdot0+0\cdot(-1)\end{pmatrix}
   \quad (\because \blkref{mat_mult}) \\
&= \begin{pmatrix}0+1\cdot0 & 0+1\cdot(-1) \\ 1\cdot1+0 & 1\cdot0+0\end{pmatrix}
   \quad (\because \blkref{complex_zero_times_is_zero}) \\
&= \begin{pmatrix}1\cdot0 & 1\cdot(-1) \\ 1\cdot1+0 & 1\cdot0+0\end{pmatrix}
   \quad \bigl(\because\ \blkref{complex_zero_plus_is_original}\ (z \to 1\cdot0,\ 1\cdot(-1))\ \text{を 2 か所へ}\bigr) \\
&= \begin{pmatrix}1\cdot0 & 1\cdot(-1) \\ 1\cdot1 & 1\cdot0\end{pmatrix}
   \quad (\because 0_{\mathbb{C}}\ \text{は加法の単位元（右から足す 0 を 2 か所へ）。}\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}0 & 1\cdot(-1) \\ 1\cdot1 & 0\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}0 & -1 \\ 1 & 0\end{pmatrix}
   \quad (\because 1_{\mathbb{C}}\ \text{は積の単位元。}\blkref{complex_numbers_form_a_field}) \\
&= \begin{pmatrix}(-i)\cdot0 & -1 \\ 1 & (-i)\cdot0\end{pmatrix}
   \quad (\because \blkref{complex_times_zero_is_zero}) \\
&= \begin{pmatrix}(-i)\cdot0 & -1 \\ (-i)\cdot i & (-i)\cdot0\end{pmatrix}
   \quad (\because \text{準備の}\ (-i)\cdot i = 1) \\
&= \begin{pmatrix}(-i)\cdot0 & (-i)\cdot(-i) \\ (-i)\cdot i & (-i)\cdot0\end{pmatrix}
   \quad (\because \text{準備の}\ (-i)\cdot(-i) = -1) \\
&= (-i)\begin{pmatrix}0&-i\\i&0\end{pmatrix}
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= (-i)\sigma^y
   \quad (\because \blkref{def_pauli_matrices})
\end{aligned}`,
      ),
      paragraph([
        "また ",
        ref("pauli_matrix_products"),
        " より ",
        math(String.raw`\sigma^x\sigma^x = I`),
        " である（Step 2 の鎖で引く）。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`Z_m`),
        " と ",
        math(String.raw`Y_m`),
        " のクロネッカー積の表示）。",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        " とし、",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書く。準備として、",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`Z_m`),
        " と ",
        ref("def_jordan_wigner_Y_matrices"),
        " の ",
        math(String.raw`Y_m`),
        " をクロネッカー積で表す。",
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
        " をこの Step の ",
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
        math(String.raw`m = M_{\mathrm{col}}`),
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
&= \sigma^{a_1^{(z)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(z)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(z)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{z}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j^{(z)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \prod_{j=1}^{m}F_j^{(y)}
&&(\because\ \blkref{def_jordan_wigner_Y_matrices})\\
&= \prod_{j=1}^{m}\sigma_j^{a_j^{(y)}}
&&(\because\ \text{(k) を}\ m\ \text{個の因子へ})\\
&= \sigma^{a_1^{(y)}}\boxtimes\cdots\boxtimes\sigma^{a_m^{(y)}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to m,\ a_j \to a_j^{(y)}))\\
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{y}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ a_j^{(y)}\ \text{の定義を}\ m\ \text{か所へ})
\end{aligned}`),
      paragraph([
        "である。",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        " は任意に取ったので、この 2 つの表示（以下、Step 1 の準備の ",
        math(String.raw`Z_m`),
        "・",
        math(String.raw`Y_m`),
        " の表示）は全ての ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        " で成り立つ。",
      ]),
      paragraph([
        "Step 2（",
        math(String.raw`S_1^{(-)}`),
        " の形）。",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        " とし、Step 1 と同じく ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書く。準備として、",
        ref("def_jordan_wigner_Y_matrices"),
        " の ",
        math(String.raw`Y_m`),
        " と ",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`Z_{m+1}`),
        " と、",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z`),
        " をクロネッカー積で表す（",
        math(String.raw`m = 1`),
        " のとき第 ",
        math(String.raw`m`),
        " 因子より前の因子は無く、",
        math(String.raw`m = M_{\mathrm{col}}-1`),
        " のとき第 ",
        math(String.raw`m+1`),
        " 因子より後の因子は無い）。",
      ]),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\overbrace{\sigma^{y}}^{m\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}
&&(\because\ \text{Step 1 の準備の}\ Y_m\ \text{の表示}\ (m \leq M_{\mathrm{col}}-1\ \text{なので当てはまる}))
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Z_{m+1}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m}\boxtimes\overbrace{\sigma^{z}}^{(m+1)\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
&&(\because\ \text{Step 1 の準備の}\ Z_m\ \text{の表示}\ (m \to m+1\text{。}m+1 \leq M_{\mathrm{col}}))
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sigma_m^z\sigma_{m+1}^z
&= \Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\overbrace{\sigma^{z}}^{m\text{th}}\boxtimes I\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)\sigma_{m+1}^z
&&(\because\ \blkref{def_site_pauli_matrices}\ (k \to m,\ a \to z))\\
&= \Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\overbrace{\sigma^{z}}^{m\text{th}}\boxtimes I\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
   \Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes I\boxtimes\overbrace{\sigma^{z}}^{(m+1)\text{th}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
&&(\because\ \blkref{def_site_pauli_matrices}\ (k \to m+1,\ a \to z))\\
&= \overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{m-1}\boxtimes(\sigma^{z}I)\boxtimes(I\sigma^{z})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
&&(\because\ \blkref{kronecker_product_rule}\ (1)\ (M \to M_{\mathrm{col}},\ A_k \to \sigma_m^z\ \text{の第 } k \text{ 因子},\ B_k \to \sigma_{m+1}^z\ \text{の第 } k \text{ 因子}))\\
&= \overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{m-1}\boxtimes\sigma^{z}\boxtimes(I\sigma^{z})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
&&(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^z)\ \text{を第}\ m\ \text{因子へ})\\
&= \overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^z)\ \text{を第}\ m+1\ \text{因子へ})\\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
&&(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2,\ A \to I)\ \text{を第}\ m\ \text{因子と第}\ m+1\ \text{因子以外の因子へ同時に適用})
\end{aligned}`),
      paragraph(["このとき"]),
      displayMath(
        String.raw`\begin{aligned}
Y_m Z_{m+1}
&= \Bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^{y}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m}\Bigr)Z_{m+1}
   \quad (\because \text{準備の } Y_m \text{ の表示}) \\
&= \Bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^{y}\boxtimes I\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
   \Bigl(\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{m-1}\boxtimes\sigma^{x}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
   \quad (\because \text{準備の } Z_{m+1} \text{ の表示}) \\
&= \overbrace{(\sigma^x\sigma^x)\boxtimes\cdots\boxtimes(\sigma^x\sigma^x)}^{m-1}\boxtimes(\sigma^{y}\sigma^{x})\boxtimes(I\sigma^{z})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{kronecker_product_rule}\ (1)\ (M \to M_{\mathrm{col}},\ A_k \to \text{準備の } Y_m \text{ の第 } k \text{ 因子},\ B_k \to \text{準備の } Z_{m+1} \text{ の第 } k \text{ 因子})) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^{y}\sigma^{x})\boxtimes(I\sigma^{z})\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{pauli_matrix_products}\ \text{の}\ \sigma^x\sigma^x = I\ \text{を第}\ 1\ \text{から第}\ m-1\ \text{因子へ同時に適用}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^{y}\sigma^{x})\boxtimes\sigma^{z}\boxtimes\overbrace{(II)\boxtimes\cdots\boxtimes(II)}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^z)\ \text{を第}\ m+1\ \text{因子へ}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes(\sigma^{y}\sigma^{x})\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m, n \to 2,\ A \to I)\ \text{を第}\ m+2\ \text{以降の因子へ同時に適用}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\bigl((-i)\sigma^{z}\bigr)\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
   \quad (\because \text{Step 0 の } \sigma^y\sigma^x = (-i)\sigma^z) \\
&= (-i)\Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{の}\ r = 1\ \text{の場合}\ (M \to M_{\mathrm{col}},\ j \to m,\ c \to -i,\ A_m \to \sigma^z,\ A_{m+1} \to \sigma^z,\ A_k \to I\ (k \neq m, m+1))) \\
&= (-i)\sigma_m^z\sigma_{m+1}^z
   \quad (\because \text{準備の } \sigma_m^z\sigma_{m+1}^z \text{ の表示})
\end{aligned}`,
      ),
      paragraph([
        "また境界項について、準備として、",
        ref("def_jordan_wigner_Y_matrices"),
        " の ",
        math(String.raw`Y_{M_{\mathrm{col}}}`),
        " と ",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`Z_1`),
        " と、主張の ",
        math(String.raw`G`),
        " をクロネッカー積で表す（",
        math(String.raw`M_{\mathrm{col}} = 2`),
        " のとき第 ",
        math(String.raw`2`),
        " から第 ",
        math(String.raw`M_{\mathrm{col}}-1`),
        " までの因子は無い）。",
      ]),
      displayMath(String.raw`\begin{aligned}
Y_{M_{\mathrm{col}}}
&= \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-1}\boxtimes\overbrace{\sigma^{y}}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \text{Step 1 の準備の}\ Y_m\ \text{の表示}\ (m \to M_{\mathrm{col}})\text{。}M_{\mathrm{col}}-m = 0\ \text{なので}\ I\ \text{の因子は無い})\\
&= \sigma^x\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\overbrace{\sigma^{y}}^{M_{\mathrm{col}}\text{th}}
&&(\because\ \text{同じ因子の並びで、}M_{\mathrm{col}}-1\ \text{個の}\ \sigma^x\ \text{の因子のうち第}\ 1\ \text{因子を分けて書いた})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Z_1
&= \overbrace{\sigma^{z}}^{1\text{st}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-1}
&&(\because\ \text{Step 1 の準備の}\ Z_m\ \text{の表示}\ (m \to 1)\text{。}m-1 = 0\ \text{なので}\ \sigma^x\ \text{の因子は無い})\\
&= \overbrace{\sigma^{z}}^{1\text{st}}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-2}\boxtimes I
&&(\because\ \text{同じ因子の並びで、}M_{\mathrm{col}}-1\ \text{個の}\ I\ \text{の因子のうち第}\ M_{\mathrm{col}}\ \text{因子を分けて書いた})
\end{aligned}`),
      paragraph([
        math(String.raw`G`),
        " については、",
        math(String.raw`j \in \{1,\dots,M_{\mathrm{col}}\}`),
        " について",
      ]),
      displayMath(
        String.raw`a_j^{(G)}:=\begin{cases}y & (j=1)\\ x & (2\leq j\leq M_{\mathrm{col}}-1)\\ y & (j=M_{\mathrm{col}})\end{cases}`,
      ),
      paragraph([
        "と置く（",
        math(String.raw`a_j^{(G)}\in\{x,y,z\}`),
        "。",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        " より ",
        math(String.raw`1 \neq M_{\mathrm{col}}`),
        " なので場合は重ならない）。主張の ",
        math(String.raw`G`),
        " の定義の因子 ",
        math(String.raw`F_j^{(G)}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
F_1^{(G)}
&= \sigma_1^y
&&(\because\ \text{主張の}\ F_1^{(G)}\ \text{の定義})\\
&= \sigma_1^{a_1^{(G)}}
&&(\because\ a_1^{(G)}\ \text{の定義を右辺から左辺へ})
\end{aligned}
\qquad
\begin{aligned}
F_{M_{\mathrm{col}}}^{(G)}
&= \sigma_{M_{\mathrm{col}}}^y
&&(\because\ \text{主張の}\ F_{M_{\mathrm{col}}}^{(G)}\ \text{の定義})\\
&= \sigma_{M_{\mathrm{col}}}^{a_{M_{\mathrm{col}}}^{(G)}}
&&(\because\ a_{M_{\mathrm{col}}}^{(G)}\ \text{の定義を右辺から左辺へ})
\end{aligned}`),
      paragraph([math(String.raw`2 \leq j \leq M_{\mathrm{col}}-1`), " のとき"]),
      displayMath(String.raw`\begin{aligned}
F_j^{(G)}
&= \sigma_j^x
&&(\because\ \text{主張の}\ F_j^{(G)}\ \text{の定義}\ (2 \leq j \leq M_{\mathrm{col}}-1))\\
&= \sigma_j^{a_j^{(G)}}
&&(\because\ a_j^{(G)}\ \text{の定義}\ (2 \leq j \leq M_{\mathrm{col}}-1)\ \text{を右辺から左辺へ})
\end{aligned}`),
      paragraph([
        "である。これらを (kG) と呼ぶ。このとき（",
        math(String.raw`M_{\mathrm{col}} = 2`),
        " のとき ",
        math(String.raw`\sigma^x`),
        " の因子は無い）",
      ]),
      displayMath(String.raw`\begin{aligned}
G
&= \prod_{j=1}^{M_{\mathrm{col}}}F_j^{(G)}
&&(\because\ \text{主張の}\ G\ \text{の定義})\\
&= \prod_{j=1}^{M_{\mathrm{col}}}\sigma_j^{a_j^{(G)}}
&&(\because\ \text{(kG) を}\ M_{\mathrm{col}}\ \text{個の因子へ})\\
&= \sigma^{a_1^{(G)}}\boxtimes\cdots\boxtimes\sigma^{a_{M_{\mathrm{col}}}^{(G)}}
&&(\because\ \blkref{site_pauli_prefix_product_kronecker_form}\ (r \to M_{\mathrm{col}},\ a_j \to a_j^{(G)})\text{。}r = M_{\mathrm{col}}\ \text{なので}\ I\ \text{の因子は無い})\\
&= \overbrace{\sigma^{y}}^{1\text{st}}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\overbrace{\sigma^{y}}^{M_{\mathrm{col}}\text{th}}
&&(\because\ a_j^{(G)}\ \text{の定義を}\ M_{\mathrm{col}}\ \text{か所へ})
\end{aligned}`),
      paragraph(["このとき"]),
      displayMath(
        String.raw`\begin{aligned}
Y_{M_{\mathrm{col}}} Z_1
&= \Bigl(\sigma^x\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)Z_1
   \quad (\because \text{準備の } Y_{M_{\mathrm{col}}} \text{ の表示}) \\
&= \Bigl(\sigma^x\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)
   \Bigl(\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-2}\boxtimes I\Bigr)
   \quad (\because \text{準備の } Z_1 \text{ の表示}) \\
&= (\sigma^x\sigma^{z})\boxtimes\overbrace{(\sigma^xI)\boxtimes\cdots\boxtimes(\sigma^xI)}^{M_{\mathrm{col}}-2}\boxtimes(\sigma^{y}I)
   \quad (\because \blkref{kronecker_product_rule}\ (1)\ (M \to M_{\mathrm{col}},\ A_k \to \text{準備の } Y_{M_{\mathrm{col}}} \text{ の第 } k \text{ 因子},\ B_k \to \text{準備の } Z_1 \text{ の第 } k \text{ 因子})) \\
&= (\sigma^x\sigma^{z})\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes(\sigma^{y}I)
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^x)\ \text{を第}\ 2\ \text{から第}\ M_{\mathrm{col}}-1\ \text{因子へ同時に適用}) \\
&= (\sigma^x\sigma^{z})\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m, n \to 2,\ A \to \sigma^y)\ \text{を第}\ M_{\mathrm{col}}\ \text{因子へ}) \\
&= \bigl((-i)\sigma^{y}\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}
   \quad (\because \text{Step 0 の } \sigma^x\sigma^z = (-i)\sigma^y) \\
&= (-i)\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{の}\ r = 1\ \text{の場合}\ (M \to M_{\mathrm{col}},\ j \to 1,\ c \to -i,\ A_1 \to \sigma^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to \sigma^y)) \\
&= (-i)G
   \quad (\because \text{準備の } G \text{ の表示})
\end{aligned}`,
      ),
      paragraph([
        "これらと ",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)}`),
        " の定義を使うと",
      ]),
      displayMath(
        String.raw`\begin{aligned}
S_1^{(-)}
&= (i(K_1)_{\mathbb{C}})H_1^{(-)}
   \quad (\because \blkref{def_S1_minus}\ \text{（係数 } i(K_1)_{\mathbb{C}} \in \mathbb{C} \text{ のスカラー倍）}) \\
&= (i(K_1)_{\mathbb{C}})\left(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1} + Y_{M_{\mathrm{col}}}Z_1\right)
   \quad (\because\ \blkref{def_H1_minus}) \\
&= (i(K_1)_{\mathbb{C}})\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\left((-i)\sigma_m^z\sigma_{m+1}^z\right) + Y_{M_{\mathrm{col}}}Z_1\right)
   \quad (\because \text{上で得た } Y_mZ_{m+1} = (-i)\sigma_m^z\sigma_{m+1}^z \text{ を各項へ}) \\
&= (i(K_1)_{\mathbb{C}})\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\left((-i)\sigma_m^z\sigma_{m+1}^z\right) + (-i)G\right)
   \quad (\because \text{上で得た } Y_{M_{\mathrm{col}}}Z_1 = (-i)G) \\
&= (i(K_1)_{\mathbb{C}})\left((-i)\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + (-i)G\right)
   \quad \left(\because\ \blkref{finite_sum_of_scalar_multiples}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}-1,\ c \to -i,\ (X_1,\dots,X_r) \to (\sigma_1^z\sigma_2^z,\dots,\sigma_{M_{\mathrm{col}}-1}^z\sigma_{M_{\mathrm{col}}}^z))\right) \\
&= (i(K_1)_{\mathbb{C}})\left((-i)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + G\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_distributes_over_matrix_sum}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ c \to -i,\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z,\ B \to G)\ \text{を右辺から左辺へ}\right) \\
&= \bigl((i(K_1)_{\mathbb{C}})(-i)\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + G\right)
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ a \to i(K_1)_{\mathbb{C}},\ b \to -i,\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z + G)\right) \\
&= \bigl(i((K_1)_{\mathbb{C}}(-i))\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + G\right)
   \quad \left(\because\ \mathbb{C}\ \text{の積の結合律 }\blkref{complex_numbers_form_a_field}\right) \\
&= \bigl(i((-i)(K_1)_{\mathbb{C}})\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + G\right)
   \quad \left(\because\ \mathbb{C}\ \text{の積の交換律 }\blkref{complex_numbers_form_a_field}\right) \\
&= \bigl((i(-i))(K_1)_{\mathbb{C}}\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + G\right)
   \quad \left(\because\ \mathbb{C}\ \text{の積の結合律 }\blkref{complex_numbers_form_a_field}\right) \\
&= \bigl(((-i)i)(K_1)_{\mathbb{C}}\bigr)\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + G\right)
   \quad \left(\because\ \mathbb{C}\ \text{の積の交換律 }\blkref{complex_numbers_form_a_field}\right) \\
&= (1_{\mathbb{C}}(K_1)_{\mathbb{C}})\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + G\right)
   \quad (\because \blkref{negative_i_times_i_is_one_in_cc}) \\
&= (K_1)_{\mathbb{C}}\left(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + G\right)
   \quad \left(\because\ \mathbb{C}\ \text{の乗法の単位元 }\blkref{complex_numbers_form_a_field}\right) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + (K_1)_{\mathbb{C}}G
   \quad \left(\because\ \blkref{scalar_multiple_distributes_over_matrix_sum}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ c \to (K_1)_{\mathbb{C}},\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z,\ B \to G)\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 3（実対称性）。Step 1 と同じく ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書く。まず転置（",
        ref("def_matrix_transpose"),
        "）を計算する。",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\sigma_m^z\sigma_{m+1}^z\right)^\top
&= \Bigl(\overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}\Bigr)^\top
   \quad (\because \text{Step 2 の準備の } \sigma_m^z\sigma_{m+1}^z \text{ の表示}) \\
&= \overbrace{I^\top\boxtimes\cdots\boxtimes I^\top}^{m-1}\boxtimes\left(\sigma^{z}\right)^\top\boxtimes\left(\sigma^{z}\right)^\top\boxtimes\overbrace{I^\top\boxtimes\cdots\boxtimes I^\top}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{kronecker_transpose}\ (M \to M_{\mathrm{col}},\ A_m \to \sigma^z,\ A_{m+1} \to \sigma^z,\ A_k \to I\ (k \neq m, m+1))) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\left(\sigma^{z}\right)^\top\boxtimes\left(\sigma^{z}\right)^\top\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{transpose_of_identity_matrix_of_order_two}\ \text{を第}\ m\ \text{因子と第}\ m+1\ \text{因子以外の因子へ同時に適用}) \\
&= \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}
   \quad (\because \blkref{transpose_of_pauli_z}\ \text{を第}\ m\ \text{因子と第}\ m+1\ \text{因子へ同時に適用}) \\
&= \sigma_m^z\sigma_{m+1}^z
   \quad (\because \text{Step 2 の準備の } \sigma_m^z\sigma_{m+1}^z \text{ の表示})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`G`),
        " について（",
        math(String.raw`M_{\mathrm{col}} = 2`),
        " のとき第 ",
        math(String.raw`2`),
        " から第 ",
        math(String.raw`M_{\mathrm{col}}-1`),
        " までの因子は無い）",
      ]),
      displayMath(
        String.raw`\begin{aligned}
G^\top
&= \Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)^\top
   \quad (\because \text{Step 2 の準備の } G \text{ の表示}) \\
&= \left(\sigma^{y}\right)^\top\boxtimes\overbrace{\left(\sigma^x\right)^\top\boxtimes\cdots\boxtimes\left(\sigma^x\right)^\top}^{M_{\mathrm{col}}-2}\boxtimes\left(\sigma^{y}\right)^\top
   \quad (\because \blkref{kronecker_transpose}\ (M \to M_{\mathrm{col}},\ A_1 \to \sigma^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to \sigma^y)) \\
&= \left(\sigma^{y}\right)^\top\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\left(\sigma^{y}\right)^\top
   \quad (\because \blkref{transpose_of_pauli_x}\ \text{を第}\ 2\ \text{から第}\ M_{\mathrm{col}}-1\ \text{因子へ同時に適用}) \\
&= \left(-\sigma^{y}\right)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\left(-\sigma^{y}\right)
   \quad (\because \blkref{transpose_of_pauli_y}\ \text{を第}\ 1\ \text{因子と第}\ M_{\mathrm{col}}\ \text{因子へ同時に適用}) \\
&= \bigl((-1_{\mathbb{C}})\sigma^{y}\bigr)\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\bigl((-1_{\mathbb{C}})\sigma^{y}\bigr)
   \quad (\because \blkref{negation_is_scalar_multiple_by_minus_one}\ (m, n \to 2,\ A \to \sigma^y)\ \text{を第}\ 1\ \text{因子と第}\ M_{\mathrm{col}}\ \text{因子へ同時に適用}) \\
&= (-1_{\mathbb{C}})\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\bigl((-1_{\mathbb{C}})\sigma^{y}\bigr)\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{の}\ r = 1\ \text{の場合}\ (M \to M_{\mathrm{col}},\ j \to 1,\ c \to -1_{\mathbb{C}},\ A_1 \to \sigma^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to (-1_{\mathbb{C}})\sigma^y)) \\
&= (-1_{\mathbb{C}})\Bigl((-1_{\mathbb{C}})\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{の}\ r = 1\ \text{の場合}\ (M \to M_{\mathrm{col}},\ j \to M_{\mathrm{col}},\ c \to -1_{\mathbb{C}},\ A_1 \to \sigma^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to \sigma^y)) \\
&= \bigl((-1_{\mathbb{C}})\cdot(-1_{\mathbb{C}})\bigr)\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ a \to -1_{\mathbb{C}},\ b \to -1_{\mathbb{C}},\ A \to \sigma^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes\sigma^{y})\right) \\
&= 1_{\mathbb{C}}\Bigl(\sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}\Bigr)
   \quad (\because \blkref{minus_one_times_minus_one_is_one_in_cc}) \\
&= \sigma^{y}\boxtimes\overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ A \to \sigma^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes\sigma^{y})\right) \\
&= G
   \quad (\because \text{Step 2 の準備の } G \text{ の表示})
\end{aligned}`,
      ),
      paragraph([
        "である。これらを用いて ",
        math(String.raw`S_1^{(-)}`),
        " の転置を計算する。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(S_1^{(-)}\right)^\top
&= \Bigl((K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + (K_1)_{\mathbb{C}}G\Bigr)^\top
   \quad (\because \text{Step 2 の } S_1^{(-)} \text{ の表示}) \\
&= \Bigl((K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\Bigr)^\top + \left((K_1)_{\mathbb{C}}G\right)^\top
   \quad \left(\because\ \blkref{transpose_of_matrix_sum}\ (m, n \to 2^{M_{\mathrm{col}}},\ A \to (K_1)_{\mathbb{C}}\textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z,\ B \to (K_1)_{\mathbb{C}}G)\right) \\
&= (K_1)_{\mathbb{C}}\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z\Bigr)^\top + (K_1)_{\mathbb{C}}G^\top
   \quad \left(\because\ \blkref{transpose_of_matrix_scalar_multiple}\ (m, n \to 2^{M_{\mathrm{col}}},\ c \to (K_1)_{\mathbb{C}},\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z \text{ と } A \to G)\ \text{を 2 箇所へ同時に適用}\right) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\left(\sigma_m^z\sigma_{m+1}^z\right)^\top + (K_1)_{\mathbb{C}}G^\top
   \quad \left(\because\ \blkref{transpose_of_finite_sum_of_matrices}\ (m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}-1,\ (X_1,\dots,X_r) \to (\sigma_1^z\sigma_2^z,\dots,\sigma_{M_{\mathrm{col}}-1}^z\sigma_{M_{\mathrm{col}}}^z))\right) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + (K_1)_{\mathbb{C}}G^\top
   \quad (\because \text{上で得た } \left(\sigma_m^z\sigma_{m+1}^z\right)^\top = \sigma_m^z\sigma_{m+1}^z \text{ を各項へ}) \\
&= (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + (K_1)_{\mathbb{C}}G
   \quad (\because \text{上で得た } G^\top = G) \\
&= S_1^{(-)}
   \quad (\because \text{Step 2 の } S_1^{(-)} \text{ の表示})
\end{aligned}`,
      ),
      paragraph([
        "である。次に成分が実数であること（",
        ref("def_matrix_with_real_entries"),
        "）を見る。",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        " について、Step 2 の準備の ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z`),
        " の表示より ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z = \overbrace{I\boxtimes\cdots\boxtimes I}^{m-1}\boxtimes\sigma^{z}\boxtimes\sigma^{z}\boxtimes\overbrace{I\boxtimes\cdots\boxtimes I}^{M_{\mathrm{col}}-m-1}`),
        " である。因子 ",
        math(String.raw`I`),
        " の成分はすべて実数（",
        ref("identity_matrix_of_order_two_has_real_entries"),
        "）、因子 ",
        math(String.raw`\sigma^z`),
        " の成分もすべて実数（",
        ref("pauli_z_has_real_entries"),
        "）なので、",
        ref("kronecker_of_real_entry_matrices_has_real_entries"),
        "（",
        math(String.raw`M \to M_{\mathrm{col}},\ A_m \to \sigma^z,\ A_{m+1} \to \sigma^z,\ A_k \to I\ (k \neq m, m+1)`),
        "）より ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z`),
        " の成分はすべて実数である。",
      ]),
      paragraph([
        math(String.raw`G`),
        " について（",
        math(String.raw`M_{\mathrm{col}} = 2`),
        " のとき第 ",
        math(String.raw`2`),
        " から第 ",
        math(String.raw`M_{\mathrm{col}}-1`),
        " までの因子は無い）、",
        ref("def_real_factor_of_pauli_y"),
        " の ",
        math(String.raw`R^y`),
        " を用いて",
      ]),
      displayMath(
        String.raw`\begin{aligned}
G
&= \sigma^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\sigma^{y}
   \quad (\because \text{Step 2 の準備の } G \text{ の表示}) \\
&= \left(iR^{y}\right)\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\left(iR^{y}\right)
   \quad (\because \blkref{pauli_y_is_i_times_real_factor}\ \text{を第}\ 1\ \text{因子と第}\ M_{\mathrm{col}}\ \text{因子へ同時に適用}) \\
&= i\Bigl(R^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes\left(iR^{y}\right)\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{の}\ r = 1\ \text{の場合}\ (M \to M_{\mathrm{col}},\ j \to 1,\ c \to i,\ A_1 \to R^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to iR^y)) \\
&= i\Bigl(i\Bigl(R^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes R^{y}\Bigr)\Bigr)
   \quad (\because \blkref{kronecker_multilinear}\ \text{の}\ r = 1\ \text{の場合}\ (M \to M_{\mathrm{col}},\ j \to M_{\mathrm{col}},\ c \to i,\ A_1 \to R^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to R^y)) \\
&= (i\cdot i)\Bigl(R^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes R^{y}\Bigr)
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ a \to i,\ b \to i,\ A \to R^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes R^{y})\right) \\
&= (-1_{\mathbb{C}})\Bigl(R^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes R^{y}\Bigr)
   \quad (\because \blkref{i_times_i_is_minus_one_in_cc}) \\
&= (-1)_{\mathbb{C}}\Bigl(R^{y}\boxtimes \overbrace{\sigma^x\boxtimes\cdots\boxtimes\sigma^x}^{M_{\mathrm{col}}-2}\boxtimes R^{y}\Bigr)
   \quad (\because \blkref{inclusion_rr_to_cc} \text{ の略記 } -1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1))
\end{aligned}`,
      ),
      paragraph([
        "である。因子 ",
        math(String.raw`R^y`),
        " の成分はすべて実数（",
        ref("real_factor_of_pauli_y_has_real_entries"),
        "）、因子 ",
        math(String.raw`\sigma^x`),
        " の成分もすべて実数（",
        ref("pauli_x_has_real_entries"),
        "）なので、",
        ref("kronecker_of_real_entry_matrices_has_real_entries"),
        "（",
        math(String.raw`M \to M_{\mathrm{col}},\ A_1 \to R^y,\ A_k \to \sigma^x\ (2 \leq k \leq M_{\mathrm{col}}-1),\ A_{M_{\mathrm{col}}} \to R^y`),
        "）より ",
        math(String.raw`R^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes R^{y}`),
        " の成分はすべて実数である。",
        ref("real_scalar_multiple_of_real_entry_matrix_has_real_entries"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ c \to -1,\ B \to R^{y}\boxtimes\sigma^x\boxtimes\cdots\boxtimes\sigma^x\boxtimes R^{y}`),
        "）と上の鎖より、",
        math(String.raw`G`),
        " の成分はすべて実数である。",
      ]),
      paragraph([
        "最後に ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}-1\}`),
        " について ",
        math(String.raw`\sigma_m^z\sigma_{m+1}^z`),
        " の成分はすべて実数なので、",
        ref("finite_sum_of_real_entry_matrices_has_real_entries"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}-1,\ (X_1,\dots,X_r) \to (\sigma_1^z\sigma_2^z,\dots,\sigma_{M_{\mathrm{col}}-1}^z\sigma_{M_{\mathrm{col}}}^z)`),
        "。",
        math(String.raw`M_{\mathrm{col}} \geq 2`),
        " より ",
        math(String.raw`r \geq 1`),
        "）より ",
        math(String.raw`\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z`),
        " の成分はすべて実数である。これと上で見た ",
        math(String.raw`G`),
        " の成分の実性に ",
        ref("real_scalar_multiple_of_real_entry_matrix_has_real_entries"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ c \to K_1,\ B \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z`),
        " と ",
        math(String.raw`B \to G`),
        "）を 2 箇所へ同時に当てはめて、",
        math(String.raw`(K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z`),
        " と ",
        math(String.raw`(K_1)_{\mathbb{C}}G`),
        " の成分はすべて実数である。Step 2 の表示 ",
        math(String.raw`S_1^{(-)} = (K_1)_{\mathbb{C}}\sum_{m=1}^{M_{\mathrm{col}}-1}\sigma_m^z\sigma_{m+1}^z + (K_1)_{\mathbb{C}}G`),
        " と ",
        ref("sum_of_real_entry_matrices_has_real_entries"),
        "（",
        math(String.raw`m, n \to 2^{M_{\mathrm{col}}},\ A \to (K_1)_{\mathbb{C}}\textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1}\sigma_\ell^z\sigma_{\ell+1}^z,\ B \to (K_1)_{\mathbb{C}}G`),
        "）より、",
        math(String.raw`S_1^{(-)}`),
        " の成分はすべて実数である。",
      ]),
      paragraph([
        "上で示した ",
        math(String.raw`\left(S_1^{(-)}\right)^\top = S_1^{(-)}`),
        " と合わせて、",
        math(String.raw`S_1^{(-)}`),
        " は実対称である（",
        ref("def_real_symmetric_complex_matrix"),
        "）。",
        ref("real_symmetric_matrix_is_hermitian"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to S_1^{(-)}`),
        "）より、",
        math(String.raw`S_1^{(-)}`),
        " はエルミートである。",
      ]),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の iH_is_real_symmetric の S_1^{(+)} の部分を、H_1^{(-)} の境界項 +Y_M Z_1（def_H1_minus）に合わせて写した。Step 0 の σ^zσ^y と Step 1 の Z_mY_m・H_2・S_2 の鎖は S_2 のためのものなので外し、S_2 は iH_is_real_symmetric をそのまま引く。Step 2・Step 3 の差の主張（scalar_multiple_distributes_over_matrix_difference・transpose_of_matrix_difference・difference_of_real_entry_matrices_has_real_entries）を和の主張（scalar_multiple_distributes_over_matrix_sum・transpose_of_matrix_sum・sum_of_real_entry_matrices_has_real_entries）に替えた。S_1^{(+)} との違いは G の項の符号だけである。"] },
  },
  {
    id: "minus_sector_claim_sign_flip_conjugation_minus",
    kind: "claim",
    title: { tex: String.raw`\text{符号反転共役 } U \text{ による } S_1^{(-)} \text{ の符号反転}` },
    labels: ["sign_flip_conjugation_minus"],
    lean: ["Ising2D.sign_flip_conjugation_minus", "Ising2D.Uflip_conj_H1minus"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_sign_flip_U"),
        " の ",
        math(String.raw`U \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について、",
        math(String.raw`U`),
        " は可逆で、",
      ]),
      displayMath(
        String.raw`U\,S_1^{(-)}\,U^{-1} = -\,S_1^{(-)}`,
      ),
      paragraph([
        "が成り立つ（",
        math(String.raw`S_1^{(-)} = i(K_1)_{\mathbb{C}}H_1^{(-)}`),
        " は ",
        ref("def_S1_minus"),
        "）。すなわち ",
        math(String.raw`U H_1^{(-)} U^{-1} = -H_1^{(-)}`),
        "（",
        math(String.raw`H_1^{(-)}`),
        " は ",
        ref("def_H1_minus"),
        "）。",
      ]),
    ],
    proof: [
      paragraph([
        "Step 0（可逆性）。次の鎖の中に限り ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書く。",
        math(String.raw`1 \leq m \leq M_{\mathrm{col}}`),
        " と ",
        math(String.raw`a \in \{x, z\}`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_m^a\sigma_m^a
&= \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{m\text{th}}\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{m\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right) \\
&= (II)\boxtimes\cdots\boxtimes\overbrace{(\sigma^a\sigma^a)}^{m\text{th}}\boxtimes\cdots\boxtimes(II)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= (II)\boxtimes\cdots\boxtimes\overbrace{I}^{m\text{th}}\boxtimes\cdots\boxtimes(II)
   \quad \left(\because\ \blkref{pauli_matrix_products}\text{ の }\sigma^a\sigma^a = I\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{I}^{m\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ を }m\text{ 番目以外の因子へ同時適用}\right) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (2)}\right)
\end{aligned}`,
      ),
      paragraph([
        "が成り立つ（Step 1 で使う）。",
      ]),
      paragraph([
        math(String.raw`E, F, U`),
        " の可逆性を示す。",
        math(String.raw`1 \leq m \leq M_{\mathrm{col}}`),
        " について、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E_mE_m
&= \sigma^x\sigma^x
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ E_m\text{、}m\ \text{奇数}) \\
&= I_{\mathrm{Mat}(2,\mathbb{C})}
   \quad \left(\because\ \blkref{pauli_matrix_products}\text{ の }\sigma^x\sigma^x = I\right)
   \qquad (m\ \text{奇数}), \\
E_mE_m
&= I_{\mathrm{Mat}(2,\mathbb{C})}\,I_{\mathrm{Mat}(2,\mathbb{C})}
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ E_m\text{、}m\ \text{偶数}) \\
&= I_{\mathrm{Mat}(2,\mathbb{C})}
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right)
   \qquad (m\ \text{偶数})
\end{aligned}`,
      ),
      paragraph([
        "である。次の鎖の中に限り ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書く。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
FF
&= \left(\sigma^z\boxtimes\cdots\boxtimes\sigma^z\right)\left(\sigma^z\boxtimes\cdots\boxtimes\sigma^z\right)
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ F) \\
&= (\sigma^z\sigma^z)\boxtimes\cdots\boxtimes(\sigma^z\sigma^z)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= I\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{pauli_matrix_products}\text{ の }\sigma^z\sigma^z = I\text{ を全ての因子へ同時適用}\right) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (2)}\right), \\
EE
&= \left(E_1\boxtimes\cdots\boxtimes E_{M_{\mathrm{col}}}\right)\left(E_1\boxtimes\cdots\boxtimes E_{M_{\mathrm{col}}}\right)
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ E) \\
&= (E_1E_1)\boxtimes\cdots\boxtimes(E_{M_{\mathrm{col}}}E_{M_{\mathrm{col}}})
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= I\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{上の }E_mE_m = I\text{ を全ての因子へ同時適用}) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (2)}\right)
\end{aligned}`,
      ),
      paragraph([
        ref("def_invertible_elements_of_R"),
        " を ",
        math(String.raw`M = M_{\mathrm{col}}`),
        " で使う。上の 2 本の鎖より、",
        math(String.raw`g = F`),
        " には ",
        math(String.raw`h = F`),
        " が、",
        math(String.raw`g = E`),
        " には ",
        math(String.raw`h = E`),
        " が可逆の条件 ",
        math(String.raw`gh = hg = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " を満たす。よって ",
        math(String.raw`E, F`),
        " は可逆であり、逆元の一意性より ",
        math(String.raw`F^{-1} = F`),
        "、",
        math(String.raw`E^{-1} = E`),
        " である。同じ定義の (ii) を ",
        math(String.raw`g_1 = E`),
        "、",
        math(String.raw`g_2 = F`),
        " で使うと、",
        math(String.raw`U = EF`),
        " は可逆であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U^{-1}
&= (EF)^{-1}
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ U) \\
&= F^{-1}E^{-1}
   \quad \left(\because\ \blkref{def_invertible_elements_of_R}\text{ (ii)}\right) \\
&= FE^{-1}
   \quad (\because\ \text{上の }F^{-1} = F) \\
&= FE
   \quad (\because\ \text{上の }E^{-1} = E)
\end{aligned}`,
      ),
      paragraph([
        "Step 1（1 因子ごとの共役）。以下、",
        math(String.raw`WXW^{-1}`),
        " は ",
        math(String.raw`(WX)W^{-1}`),
        " と読む。まず ",
        math(String.raw`E`),
        " と ",
        math(String.raw`F`),
        " による共役をまとめて計算する。次の鎖の中に限り、",
        math(String.raw`(W, W_1, \dots, W_{M_{\mathrm{col}}})`),
        " は ",
        math(String.raw`(F, \sigma^z, \dots, \sigma^z)`),
        " または ",
        math(String.raw`(E, E_1, \dots, E_{M_{\mathrm{col}}})`),
        " のどちらかとし、",
        math(String.raw`1 \leq k \leq M_{\mathrm{col}}`),
        "、",
        math(String.raw`a \in \{x, y, z\}`),
        "、",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書く。Step 0 より ",
        math(String.raw`W^{-1} = W`),
        " である。また ",
        math(String.raw`1 \leq m \leq M_{\mathrm{col}}`),
        " について ",
        math(String.raw`W_mW_m = I`),
        " である（",
        math(String.raw`W = F`),
        " なら ",
        ref("pauli_matrix_products"),
        " の ",
        math(String.raw`\sigma^z\sigma^z = I`),
        "、",
        math(String.raw`W = E`),
        " なら Step 0 の ",
        math(String.raw`E_mE_m = I`),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
W\sigma_k^aW^{-1}
&= \left(W\sigma_k^a\right)W
   \quad (\because\ \text{Step 0 の }W^{-1} = W) \\
&= \left(\left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)\sigma_k^a\right)
   \left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)
   \quad (\because\ W\ \text{の定義}) \\
&= \left(\left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)\right)
   \left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right) \\
&= \left((W_1I)\boxtimes\cdots\boxtimes\overbrace{(W_k\sigma^a)}^{k\text{th}}\boxtimes\cdots\boxtimes(W_{M_{\mathrm{col}}}I)\right)
   \left(W_1\boxtimes\cdots\boxtimes W_{M_{\mathrm{col}}}\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= \left((W_1I)W_1\right)\boxtimes\cdots\boxtimes\overbrace{\left((W_k\sigma^a)W_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes\left((W_{M_{\mathrm{col}}}I)W_{M_{\mathrm{col}}}\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= (W_1W_1)\boxtimes\cdots\boxtimes\overbrace{\left((W_k\sigma^a)W_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes(W_{M_{\mathrm{col}}}W_{M_{\mathrm{col}}})
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\text{ を }k\text{ 番目以外の因子へ同時適用}\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((W_k\sigma^a)W_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{上の }W_mW_m = I\text{ を }k\text{ 番目以外の因子へ同時適用})
\end{aligned}`,
      ),
      paragraph([
        "右辺を、サイト ",
        math(String.raw`k`),
        " のパウリ行列の積に戻す。次の鎖の中に限り ",
        math(String.raw`p \in \{x, z\}`),
        " とする。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^p\sigma^a)\sigma^p\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
&= (II)\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^p\sigma^a)\sigma^p\right)}^{k\text{th}}\boxtimes\cdots\boxtimes(II)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ を }k\text{ 番目以外の因子へ同時適用}\right) \\
&= \left((II)I\right)\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^p\sigma^a)\sigma^p\right)}^{k\text{th}}\boxtimes\cdots\boxtimes\left((II)I\right)
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\text{ を }k\text{ 番目以外の因子へ同時適用}\right) \\
&= \left((II)\boxtimes\cdots\boxtimes\overbrace{(\sigma^p\sigma^a)}^{k\text{th}}\boxtimes\cdots\boxtimes(II)\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= \left(\left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= \left(\sigma_k^p\sigma_k^a\right)\sigma_k^p
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`k`),
        " が偶数なら ",
        math(String.raw`E_k = I`),
        " なので、上の ",
        math(String.raw`W = E`),
        " の鎖の右辺は",
      ]),
      displayMath(
        String.raw`\begin{aligned}
I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^a)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
&= I\boxtimes\cdots\boxtimes\overbrace{\left((I\sigma^a)I\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ E_k\text{、}k\ \text{偶数}) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left(\sigma^aI\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\right) \\
&= \sigma_k^a
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right)
\end{aligned}`,
      ),
      paragraph([
        "である。",
      ]),
      paragraph([
        "次に、同じサイト ",
        math(String.raw`k`),
        " の二つのパウリ行列の積の順序を入れ替える。次の鎖の中に限り ",
        math(String.raw`(p, q) \in \{(z, x),\ (y, z),\ (y, x)\}`),
        " とし、",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " と書く。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_k^p\sigma_k^q
&= \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^q}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right) \\
&= (II)\boxtimes\cdots\boxtimes\overbrace{(\sigma^p\sigma^q)}^{k\text{th}}\boxtimes\cdots\boxtimes(II)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{(\sigma^p\sigma^q)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ を }k\text{ 番目以外の因子へ同時適用}\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left(-(\sigma^q\sigma^p)\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{pauli_matrix_products}\text{ の }\sigma^p\sigma^q = -\,\sigma^q\sigma^p\right) \\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((-1_{\mathbb{C}})(\sigma^q\sigma^p)\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad \left(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\right) \\
&= (-1_{\mathbb{C}})\left(I\boxtimes\cdots\boxtimes\overbrace{(\sigma^q\sigma^p)}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \quad \left(\because\ \blkref{kronecker_multilinear}\text{ の第 }k\text{ 因子についての線型性}\right) \\
&= (-1_{\mathbb{C}})\left((II)\boxtimes\cdots\boxtimes\overbrace{(\sigma^q\sigma^p)}^{k\text{th}}\boxtimes\cdots\boxtimes(II)\right)
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ を }k\text{ 番目以外の因子へ同時適用}\right) \\
&= (-1_{\mathbb{C}})\left(\left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^q}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)
   \left(I\boxtimes\cdots\boxtimes\overbrace{\sigma^p}^{k\text{th}}\boxtimes\cdots\boxtimes I\right)\right)
   \quad \left(\because\ \blkref{kronecker_product_rule}\text{ (1)}\right) \\
&= (-1_{\mathbb{C}})\left(\sigma_k^q\sigma_k^p\right)
   \quad \left(\because\ \blkref{def_site_pauli_matrices}\right) \\
&= -\left(\sigma_k^q\sigma_k^p\right)
   \quad \left(\because\ \blkref{negation_is_scalar_multiple_by_minus_one}\right)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`W\sigma_k^aW^{-1}`),
        " の鎖（",
        math(String.raw`W = F`),
        "）、",
        math(String.raw`(\sigma_k^p\sigma_k^a)\sigma_k^p`),
        " の鎖（",
        math(String.raw`p = z`),
        "）、",
        math(String.raw`\sigma_k^p\sigma_k^q`),
        " の鎖（",
        math(String.raw`(p, q) = (z, x)`),
        " と ",
        math(String.raw`(y, z)`),
        "）および Step 0 の ",
        math(String.raw`\sigma_m^z\sigma_m^z = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
F\sigma_k^x F^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^z\sigma^x)\sigma^z\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{上の }W\sigma_k^aW^{-1}\text{ の鎖を }W = F\text{、}a = x\text{ で}) \\
&= \left(\sigma_k^z\sigma_k^x\right)\sigma_k^z
   \quad (\because\ \text{上の }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ の鎖を }p = z\text{、}a = x\text{ で}) \\
&= \left(-\left(\sigma_k^x\sigma_k^z\right)\right)\sigma_k^z
   \quad (\because\ \text{上の }\sigma_k^p\sigma_k^q\text{ の鎖を }(p, q) = (z, x)\text{ で}) \\
&= -\left(\left(\sigma_k^x\sigma_k^z\right)\sigma_k^z\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\right) \\
&= -\left(\sigma_k^x\left(\sigma_k^z\sigma_k^z\right)\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= -\left(\sigma_k^x\, I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\right)
   \quad (\because\ \text{Step 0 の }\sigma_m^z\sigma_m^z = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ を }m = k\text{ で}) \\
&= -\sigma_k^x
   \quad \left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\right), \\
F\sigma_k^y F^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^z\sigma^y)\sigma^z\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{上の }W\sigma_k^aW^{-1}\text{ の鎖を }W = F\text{、}a = y\text{ で}) \\
&= \left(\sigma_k^z\sigma_k^y\right)\sigma_k^z
   \quad (\because\ \text{上の }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ の鎖を }p = z\text{、}a = y\text{ で}) \\
&= \sigma_k^z\left(\sigma_k^y\sigma_k^z\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= \sigma_k^z\left(-\left(\sigma_k^z\sigma_k^y\right)\right)
   \quad (\because\ \text{上の }\sigma_k^p\sigma_k^q\text{ の鎖を }(p, q) = (y, z)\text{ で}) \\
&= -\left(\sigma_k^z\left(\sigma_k^z\sigma_k^y\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right) \\
&= -\left(\left(\sigma_k^z\sigma_k^z\right)\sigma_k^y\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= -\left(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^y\right)
   \quad (\because\ \text{Step 0 の }\sigma_m^z\sigma_m^z = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ を }m = k\text{ で}) \\
&= -\sigma_k^y
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right), \\
F\sigma_k^z F^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^z\sigma^z)\sigma^z\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{上の }W\sigma_k^aW^{-1}\text{ の鎖を }W = F\text{、}a = z\text{ で}) \\
&= \left(\sigma_k^z\sigma_k^z\right)\sigma_k^z
   \quad (\because\ \text{上の }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ の鎖を }p = z\text{、}a = z\text{ で}) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^z
   \quad (\because\ \text{Step 0 の }\sigma_m^z\sigma_m^z = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ を }m = k\text{ で}) \\
&= \sigma_k^z
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`W\sigma_k^aW^{-1}`),
        " の鎖（",
        math(String.raw`W = E`),
        "）、",
        math(String.raw`k`),
        " が偶数のときの鎖、",
        math(String.raw`(\sigma_k^p\sigma_k^a)\sigma_k^p`),
        " の鎖（",
        math(String.raw`p = x`),
        "）、",
        math(String.raw`\sigma_k^p\sigma_k^q`),
        " の鎖（",
        math(String.raw`(p, q) = (y, x)`),
        " と ",
        math(String.raw`(z, x)`),
        "）および Step 0 の ",
        math(String.raw`\sigma_m^x\sigma_m^x = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
        " より、",
        math(String.raw`k`),
        " が偶数なら第 1 式が、",
        math(String.raw`k`),
        " が奇数なら第 2〜4 式が成り立つ。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E\sigma_k^aE^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^a)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{上の }W\sigma_k^aW^{-1}\text{ の鎖を }W = E\text{ で})\\
&= \sigma_k^a
   \quad (\because\ \text{上の }k\text{ が偶数のときの鎖})
   \qquad (k\ \text{偶数}),\\
E\sigma_k^xE^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^x)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{上の }W\sigma_k^aW^{-1}\text{ の鎖を }W = E\text{、}a = x\text{ で})\\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^x\sigma^x)\sigma^x\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ E_k\text{、}k\ \text{奇数})\\
&= \left(\sigma_k^x\sigma_k^x\right)\sigma_k^x
   \quad (\because\ \text{上の }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ の鎖を }p = x\text{、}a = x\text{ で})\\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^x
   \quad (\because\ \text{Step 0 の }\sigma_m^x\sigma_m^x = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ を }m = k\text{ で})\\
&= \sigma_k^x
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right),\\
E\sigma_k^yE^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^y)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{上の }W\sigma_k^aW^{-1}\text{ の鎖を }W = E\text{、}a = y\text{ で})\\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^x\sigma^y)\sigma^x\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ E_k\text{、}k\ \text{奇数})\\
&= \left(\sigma_k^x\sigma_k^y\right)\sigma_k^x
   \quad (\because\ \text{上の }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ の鎖を }p = x\text{、}a = y\text{ で})\\
&= \sigma_k^x\left(\sigma_k^y\sigma_k^x\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right)\\
&= \sigma_k^x\left(-\left(\sigma_k^x\sigma_k^y\right)\right)
   \quad (\because\ \text{上の }\sigma_k^p\sigma_k^q\text{ の鎖を }(p, q) = (y, x)\text{ で})\\
&= -\left(\sigma_k^x\left(\sigma_k^x\sigma_k^y\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right)\\
&= -\left(\left(\sigma_k^x\sigma_k^x\right)\sigma_k^y\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right)\\
&= -\left(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^y\right)
   \quad (\because\ \text{Step 0 の }\sigma_m^x\sigma_m^x = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ を }m = k\text{ で})\\
&= -\sigma_k^y
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right),\\
E\sigma_k^zE^{-1}
&= I\boxtimes\cdots\boxtimes\overbrace{\left((E_k\sigma^z)E_k\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \text{上の }W\sigma_k^aW^{-1}\text{ の鎖を }W = E\text{、}a = z\text{ で})\\
&= I\boxtimes\cdots\boxtimes\overbrace{\left((\sigma^x\sigma^z)\sigma^x\right)}^{k\text{th}}\boxtimes\cdots\boxtimes I
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ E_k\text{、}k\ \text{奇数})\\
&= \left(\sigma_k^x\sigma_k^z\right)\sigma_k^x
   \quad (\because\ \text{上の }(\sigma_k^p\sigma_k^a)\sigma_k^p\text{ の鎖を }p = x\text{、}a = z\text{ で})\\
&= \sigma_k^x\left(\sigma_k^z\sigma_k^x\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right)\\
&= \sigma_k^x\left(-\left(\sigma_k^x\sigma_k^z\right)\right)
   \quad (\because\ \text{上の }\sigma_k^p\sigma_k^q\text{ の鎖を }(p, q) = (z, x)\text{ で})\\
&= -\left(\sigma_k^x\left(\sigma_k^x\sigma_k^z\right)\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right)\\
&= -\left(\left(\sigma_k^x\sigma_k^x\right)\sigma_k^z\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\right)\\
&= -\left(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,\sigma_k^z\right)
   \quad (\because\ \text{Step 0 の }\sigma_m^x\sigma_m^x = I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\text{ を }m = k\text{ で})\\
&= -\sigma_k^z
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\right)
\end{aligned}`,
      ),
      paragraph([
        "この 2 つを合成する。",
        math(String.raw`X \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
UXU^{-1}
&= \left((EF)X\right)U^{-1}
   \quad (\because\ \blkref{def_sign_flip_U}\ \text{の}\ U) \\
&= \left((EF)X\right)(FE)
   \quad (\because\ \text{Step 0 の }U^{-1} = FE) \\
&= \left(E(FX)\right)(FE)
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= \left(\left(E(FX)\right)F\right)E
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= \left(E\left((FX)F\right)\right)E
   \quad \left(\because\ \blkref{mat_mult_associative}\right) \\
&= \left(E\left((FX)F^{-1}\right)\right)E
   \quad (\because\ \text{Step 0 の }F^{-1} = F) \\
&= \left(E\left((FX)F^{-1}\right)\right)E^{-1}
   \quad (\because\ \text{Step 0 の }E^{-1} = E) \\
&= E\left(FXF^{-1}\right)E^{-1}
   \quad (\because\ \text{Step 1 の冒頭の読み }WXW^{-1} = (WX)W^{-1})
\end{aligned}`,
      ),
      paragraph([
        "である。この合成の鎖に、上の ",
        math(String.raw`F\sigma_k^aF^{-1}`),
        " の 3 式と ",
        math(String.raw`E\sigma_k^aE^{-1}`),
        " の 4 式を代入する。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U\sigma_k^x U^{-1}
&= E\left(F\sigma_k^xF^{-1}\right)E^{-1}
   \quad (\because\ \text{上の合成の鎖を }X = \sigma_k^x\text{ で}) \\
&= E\left(-\sigma_k^x\right)E^{-1}
   \quad (\because\ \text{上の }F\sigma_k^xF^{-1} = -\sigma_k^x) \\
&= \left(-\left(E\sigma_k^x\right)\right)E^{-1}
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right) \\
&= -\left(\left(E\sigma_k^x\right)E^{-1}\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\right) \\
&= -\sigma_k^x
   \quad (\because\ \text{上の }E\sigma_k^aE^{-1}\text{ の第 1 式（}k\text{ 偶数、}a = x\text{）と第 2 式（}k\text{ 奇数）}), \\
U\sigma_k^y U^{-1}
&= E\left(F\sigma_k^yF^{-1}\right)E^{-1}
   \quad (\because\ \text{上の合成の鎖を }X = \sigma_k^y\text{ で}) \\
&= E\left(-\sigma_k^y\right)E^{-1}
   \quad (\because\ \text{上の }F\sigma_k^yF^{-1} = -\sigma_k^y) \\
&= \left(-\left(E\sigma_k^y\right)\right)E^{-1}
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right) \\
&= -\left(\left(E\sigma_k^y\right)E^{-1}\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_left_factor}\right) \\
&= \begin{cases}-\left(-\sigma_k^y\right) & (k\ \text{奇数}) \\ -\sigma_k^y & (k\ \text{偶数})\end{cases}
   \quad (\because\ \text{上の }E\sigma_k^aE^{-1}\text{ の第 3 式（}k\text{ 奇数）と第 1 式（}k\text{ 偶数、}a = y\text{）}) \\
&= \begin{cases}\sigma_k^y & (k\ \text{奇数}) \\ -\sigma_k^y & (k\ \text{偶数})\end{cases}
   \quad \left(\because\ k\ \text{奇数の場合に }\blkref{matrix_double_negation}\right), \\
U\sigma_k^z U^{-1}
&= E\left(F\sigma_k^zF^{-1}\right)E^{-1}
   \quad (\because\ \text{上の合成の鎖を }X = \sigma_k^z\text{ で}) \\
&= E\sigma_k^zE^{-1}
   \quad (\because\ \text{上の }F\sigma_k^zF^{-1} = \sigma_k^z) \\
&= \begin{cases}-\sigma_k^z & (k\ \text{奇数}) \\ \sigma_k^z & (k\ \text{偶数})\end{cases}
   \quad (\because\ \text{上の }E\sigma_k^aE^{-1}\text{ の第 4 式（}k\text{ 奇数）と第 1 式（}k\text{ 偶数、}a = z\text{）})
\end{aligned}`,
      ),
      paragraph([
        "Step 2（",
        math(String.raw`Z_m`),
        " と ",
        math(String.raw`Y_m`),
        " への作用）。",
        math(String.raw`U`),
        " は Step 0 より可逆なので、",
        ref("conjugation_is_ring_homomorphism"),
        " を ",
        math(String.raw`n = 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`B = U`),
        " として使う（",
        math(String.raw`UXU^{-1}`),
        " は ",
        math(String.raw`(UX)U^{-1}`),
        " と読む）。",
        math(String.raw`r \in \mathbb{Z}_{\geq 0}`),
        "、",
        math(String.raw`0 \leq r \leq M_{\mathrm{col}}`),
        " について ",
        math(String.raw`P_r \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " を",
      ]),
      displayMath(
        String.raw`P_0 := I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}, \qquad
P_{r+1} := P_r\,\sigma_{r+1}^x \quad (0 \leq r < M_{\mathrm{col}})`,
      ),
      paragraph([
        "で定める（",
        math(String.raw`P_r`),
        " は積 ",
        math(String.raw`\sigma_1^x\cdots\sigma_r^x`),
        " を左から読んだもの）。",
        ref("def_jordan_wigner_Z_matrices"),
        " と ",
        ref("def_jordan_wigner_Y_matrices"),
        " の ",
        math(String.raw`Z_m = \sigma_1^x\cdots\sigma_{m-1}^x\,\sigma_m^z`),
        "、",
        math(String.raw`Y_m = \sigma_1^x\cdots\sigma_{m-1}^x\,\sigma_m^y`),
        " は、積を同じく左から読むので ",
        math(String.raw`Z_m = P_{m-1}\sigma_m^z`),
        "、",
        math(String.raw`Y_m = P_{m-1}\sigma_m^y`),
        " である（",
        math(String.raw`m = 1`),
        " では、",
        ref("def_jordan_wigner_Z_matrices"),
        " の ",
        math(String.raw`m=1`),
        " の場合の ",
        math(String.raw`Z_1=\sigma_1^z`),
        "、",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        "（",
        math(String.raw`A\to\sigma_1^z`),
        "）を右辺から左辺へ当てた ",
        math(String.raw`\sigma_1^z=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\sigma_1^z`),
        "、",
        math(String.raw`P_0`),
        " の定義の ",
        math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}=P_0`),
        " により ",
        math(String.raw`Z_1=P_0\sigma_1^z`),
        "。",
        math(String.raw`Y_1=P_0\sigma_1^y`),
        " も同じ）。まず ",
        math(String.raw`r \in \mathbb{Z}_{\geq 0}`),
        "、",
        math(String.raw`0 \leq r \leq M_{\mathrm{col}}`),
        " について",
      ]),
      displayMath(
        String.raw`UP_rU^{-1} = \begin{cases}P_r & (r\ \text{偶数}) \\ -P_r & (r\ \text{奇数})\end{cases}`,
      ),
      paragraph([
        "を ",
        math(String.raw`r`),
        " についての帰納法で示す。",
        math(String.raw`r = 0`),
        " では",
      ]),
      displayMath(
        String.raw`\begin{aligned}
UP_0U^{-1}
&= U\,I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\,U^{-1}
   \quad (\because\ P_0\ \text{の定義}) \\
&= T_U\left(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義（}B=U\text{）}\right) \\
&= I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の単位性}\right) \\
&= P_0
   \quad (\because\ P_0\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "である（",
        math(String.raw`0`),
        " は偶数）。",
        math(String.raw`0 \leq r < M_{\mathrm{col}}`),
        " で ",
        math(String.raw`r`),
        " について成り立つとすると、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
UP_{r+1}U^{-1}
&= U\left(P_r\sigma_{r+1}^x\right)U^{-1}
   \quad (\because\ P_{r+1}\ \text{の定義}) \\
&= T_U\left(P_r\sigma_{r+1}^x\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義（}B=U\text{）}\right) \\
&= T_U(P_r)\,T_U\left(\sigma_{r+1}^x\right)
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の乗法性}\right) \\
&= \left(UP_rU^{-1}\right)\left(U\sigma_{r+1}^xU^{-1}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義（}B=U\text{）}\right) \\
&= \left(UP_rU^{-1}\right)\left(-\sigma_{r+1}^x\right)
   \quad (\because\ \text{Step 1 の }U\sigma_k^xU^{-1} = -\sigma_k^x\text{ を }k = r+1\text{ で}) \\
&= -\left(\left(UP_rU^{-1}\right)\sigma_{r+1}^x\right)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\right) \\
&= \begin{cases}-\left(P_r\sigma_{r+1}^x\right) & (r\ \text{偶数}) \\ -\left(\left(-P_r\right)\sigma_{r+1}^x\right) & (r\ \text{奇数})\end{cases}
   \quad (\because\ \text{帰納法の仮定}) \\
&= \begin{cases}-\left(P_r\sigma_{r+1}^x\right) & (r\ \text{偶数}) \\ -\left(-\left(P_r\sigma_{r+1}^x\right)\right) & (r\ \text{奇数})\end{cases}
   \quad \left(\because\ r\ \text{奇数の場合に }\blkref{negation_factors_out_of_left_factor}\right) \\
&= \begin{cases}-\left(P_r\sigma_{r+1}^x\right) & (r\ \text{偶数}) \\ P_r\sigma_{r+1}^x & (r\ \text{奇数})\end{cases}
   \quad \left(\because\ r\ \text{奇数の場合に }\blkref{matrix_double_negation}\right) \\
&= \begin{cases}-P_{r+1} & (r\ \text{偶数}) \\ P_{r+1} & (r\ \text{奇数})\end{cases}
   \quad (\because\ P_{r+1}\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        math(String.raw`r`),
        " が偶数なら ",
        math(String.raw`r+1`),
        " は奇数、",
        math(String.raw`r`),
        " が奇数なら ",
        math(String.raw`r+1`),
        " は偶数なので、",
        math(String.raw`r+1`),
        " についても成り立つ。これを ",
        math(String.raw`r = m-1`),
        "（",
        math(String.raw`1 \leq m \leq M_{\mathrm{col}}`),
        "。",
        math(String.raw`m`),
        " が奇数なら ",
        math(String.raw`m-1`),
        " は偶数、",
        math(String.raw`m`),
        " が偶数なら ",
        math(String.raw`m-1`),
        " は奇数）で使うと、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U Z_m U^{-1}
&= U\left(P_{m-1}\sigma_m^z\right)U^{-1}
   \quad \left(\because\ \blkref{def_jordan_wigner_Z_matrices}\text{ と }P_{m-1}\ \text{の定義}\right) \\
&= T_U\left(P_{m-1}\sigma_m^z\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義（}B=U\text{）}\right) \\
&= T_U(P_{m-1})\,T_U\left(\sigma_m^z\right)
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の乗法性}\right) \\
&= \left(UP_{m-1}U^{-1}\right)\left(U\sigma_m^zU^{-1}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義（}B=U\text{）}\right) \\
&= \begin{cases}P_{m-1}\left(U\sigma_m^zU^{-1}\right) & (m\ \text{奇数}) \\ \left(-P_{m-1}\right)\left(U\sigma_m^zU^{-1}\right) & (m\ \text{偶数})\end{cases}
   \quad (\because\ \text{上の }UP_rU^{-1}\text{ を }r = m-1\text{ で}) \\
&= \begin{cases}P_{m-1}\left(-\sigma_m^z\right) & (m\ \text{奇数}) \\ \left(-P_{m-1}\right)\sigma_m^z & (m\ \text{偶数})\end{cases}
   \quad (\because\ \text{Step 1 の }U\sigma_k^zU^{-1}\text{ を }k = m\text{ で}) \\
&= \begin{cases}-\left(P_{m-1}\sigma_m^z\right) & (m\ \text{奇数}) \\ \left(-P_{m-1}\right)\sigma_m^z & (m\ \text{偶数})\end{cases}
   \quad \left(\because\ m\ \text{奇数の場合に }\blkref{negation_factors_out_of_right_factor}\right) \\
&= -\left(P_{m-1}\sigma_m^z\right)
   \quad \left(\because\ m\ \text{偶数の場合に }\blkref{negation_factors_out_of_left_factor}\right) \\
&= -\,Z_m
   \quad \left(\because\ \blkref{def_jordan_wigner_Z_matrices}\text{ と }P_{m-1}\ \text{の定義}\right), \\
U Y_m U^{-1}
&= U\left(P_{m-1}\sigma_m^y\right)U^{-1}
   \quad \left(\because\ \blkref{def_jordan_wigner_Y_matrices}\text{ と }P_{m-1}\ \text{の定義}\right) \\
&= T_U\left(P_{m-1}\sigma_m^y\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義（}B=U\text{）}\right) \\
&= T_U(P_{m-1})\,T_U\left(\sigma_m^y\right)
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の乗法性}\right) \\
&= \left(UP_{m-1}U^{-1}\right)\left(U\sigma_m^yU^{-1}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義（}B=U\text{）}\right) \\
&= \begin{cases}P_{m-1}\left(U\sigma_m^yU^{-1}\right) & (m\ \text{奇数}) \\ \left(-P_{m-1}\right)\left(U\sigma_m^yU^{-1}\right) & (m\ \text{偶数})\end{cases}
   \quad (\because\ \text{上の }UP_rU^{-1}\text{ を }r = m-1\text{ で}) \\
&= \begin{cases}P_{m-1}\sigma_m^y & (m\ \text{奇数}) \\ \left(-P_{m-1}\right)\left(-\sigma_m^y\right) & (m\ \text{偶数})\end{cases}
   \quad (\because\ \text{Step 1 の }U\sigma_k^yU^{-1}\text{ を }k = m\text{ で}) \\
&= \begin{cases}P_{m-1}\sigma_m^y & (m\ \text{奇数}) \\ -\left(P_{m-1}\left(-\sigma_m^y\right)\right) & (m\ \text{偶数})\end{cases}
   \quad \left(\because\ m\ \text{偶数の場合に }\blkref{negation_factors_out_of_left_factor}\right) \\
&= \begin{cases}P_{m-1}\sigma_m^y & (m\ \text{奇数}) \\ -\left(-\left(P_{m-1}\sigma_m^y\right)\right) & (m\ \text{偶数})\end{cases}
   \quad \left(\because\ m\ \text{偶数の場合に }\blkref{negation_factors_out_of_right_factor}\right) \\
&= P_{m-1}\sigma_m^y
   \quad \left(\because\ m\ \text{偶数の場合に }\blkref{matrix_double_negation}\right) \\
&= Y_m
   \quad \left(\because\ \blkref{def_jordan_wigner_Y_matrices}\text{ と }P_{m-1}\ \text{の定義}\right)
\end{aligned}`,
      ),
      paragraph([
        "Step 3（",
        math(String.raw`H_1^{(-)}`),
        " への作用）。",
        ref("def_H1_minus"),
        " の ",
        math(String.raw`H_1^{(-)} = \Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\Bigr) + Y_{M_{\mathrm{col}}}Z_1`),
        " は、",
        math(String.raw`Y`),
        " と ",
        math(String.raw`Z`),
        " を 1 個ずつ掛けた項の有限和である。Step 2 と同じく ",
        math(String.raw`UXU^{-1}`),
        " は ",
        math(String.raw`(UX)U^{-1}`),
        " と読む。",
        math(String.raw`j, k \in \{1, \dots, M_{\mathrm{col}}\}`),
        " について、Step 2 より",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U\left(Y_j Z_k\right)U^{-1}
&= T_U\left(Y_j Z_k\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= T_U(Y_j)\,T_U(Z_k)
   \quad \left(\because\ \blkref{conjugation_is_ring_homomorphism}\text{ の乗法性}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= \left(U Y_j U^{-1}\right)\left(U Z_k U^{-1}\right)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= Y_j(-Z_k)
   \quad (\because\ \text{Step 2 の }UY_mU^{-1}=Y_m\text{ を }m = j\text{ で、}UZ_mU^{-1}=-\,Z_m\text{ を }m = k\text{ で}) \\
&= -\,(Y_j Z_k)
   \quad \left(\because\ \blkref{negation_factors_out_of_right_factor}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ p \to 2^{M_{\mathrm{col}}},\ A \to Y_j,\ B \to Z_k)\right)
\end{aligned}`,
      ),
      paragraph([
        "である。主張の仮定 ",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " より ",
        math(String.raw`M_{\mathrm{col}}-1 \in \mathbb{Z}_{\geq 1}`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U H_1^{(-)} U^{-1}
&= U\Bigl(\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\Bigr) + Y_{M_{\mathrm{col}}}Z_1\Bigr)U^{-1}
   \quad \left(\because\ \blkref{def_H1_minus}\right) \\
&= T_U\Bigl(\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\Bigr) + Y_{M_{\mathrm{col}}}Z_1\Bigr)
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\right) \\
&= T_U\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\Bigr) + T_U\left(Y_{M_{\mathrm{col}}}Z_1\right)
   \quad \left(\because\ \blkref{mat_conj}\ \text{の和を保つこと}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U,\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1} Y_\ell Z_{\ell+1},\ C \to Y_{M_{\mathrm{col}}}Z_1)\right) \\
&= \Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} T_U\left(Y_mZ_{m+1}\right)\Bigr) + T_U\left(Y_{M_{\mathrm{col}}}Z_1\right)
   \quad \left(\because\ \blkref{matrix_conjugation_preserves_finite_sum}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U,\ r \to M_{\mathrm{col}}-1,\ (X_1,\dots,X_r) \to (Y_1Z_2,\dots,Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}}))\right) \\
&= \Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} U\left(Y_mZ_{m+1}\right)U^{-1}\Bigr) + U\left(Y_{M_{\mathrm{col}}}Z_1\right)U^{-1}
   \quad \left(\because\ \blkref{def_matrix_conjugation}\text{ の }T_B\text{ の定義}\ (n \to 2^{M_{\mathrm{col}}},\ B \to U)\text{ を各項と足す項に}\right) \\
&= \Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} \left(-\,(Y_mZ_{m+1})\right)\Bigr) + \left(-\,(Y_{M_{\mathrm{col}}}Z_1)\right)
   \quad (\because\ \text{上の }U(Y_jZ_k)U^{-1} = -\,(Y_jZ_k)\text{ を各項に }j = m\text{、}k = m+1\text{ で、足す項に }j = M_{\mathrm{col}}\text{、}k = 1\text{ で}) \\
&= \Bigl(-\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\Bigr) + \left(-\,(Y_{M_{\mathrm{col}}}Z_1)\right)
   \quad \left(\because\ \blkref{finite_sum_of_negated_matrices}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ r \to M_{\mathrm{col}}-1,\ (X_1,\dots,X_r) \to (Y_1Z_2,\dots,Y_{M_{\mathrm{col}}-1}Z_{M_{\mathrm{col}}}))\right) \\
&= -\Bigl(\Bigl(\sum_{m=1}^{M_{\mathrm{col}}-1} Y_mZ_{m+1}\Bigr) + Y_{M_{\mathrm{col}}}Z_1\Bigr)
   \quad \left(\because\ \blkref{negation_distributes_over_matrix_sum}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 2^{M_{\mathrm{col}}},\ A \to \textstyle\sum_{\ell=1}^{M_{\mathrm{col}}-1} Y_\ell Z_{\ell+1},\ B \to Y_{M_{\mathrm{col}}}Z_1)\ \text{を右辺から左辺へ}\right) \\
&= -\,H_1^{(-)}
   \quad \left(\because\ \blkref{def_H1_minus}\right)
\end{aligned}`,
      ),
      paragraph(["が成り立つ。"]),
      paragraph([
        "Step 4（",
        math(String.raw`S_1^{(-)}`),
        " への言い換え）。",
        math(String.raw`S_1^{(-)} = i(K_1)_{\mathbb{C}}H_1^{(-)}`),
        "（",
        ref("def_S1_minus"),
        "）である。",
        math(String.raw`i(K_1)_{\mathbb{C}} \in \mathbb{C}`),
        " はスカラーである。Step 3 から",
      ]),
      displayMath(
        String.raw`\begin{aligned}
U S_1^{(-)} U^{-1}
&= \bigl(U\,(i(K_1)_{\mathbb{C}}H_1^{(-)})\bigr)U^{-1}
   \quad \left(\because\ \blkref{def_S1_minus}\right) \\
&= \bigl((i(K_1)_{\mathbb{C}})(UH_1^{(-)})\bigr)U^{-1}
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\right) \\
&= (i(K_1)_{\mathbb{C}})\bigl((UH_1^{(-)})U^{-1}\bigr)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\right) \\
&= (i(K_1)_{\mathbb{C}})\bigl(-H_1^{(-)}\bigr)
   \quad (\because\ \text{Step 3 の }UH_1^{(-)}U^{-1}=-H_1^{(-)}) \\
&= -\bigl((i(K_1)_{\mathbb{C}})H_1^{(-)}\bigr)
   \quad \left(\because\ \blkref{scalar_multiple_of_negated_matrix}\right) \\
&= -\,S_1^{(-)}
   \quad \left(\because\ \blkref{def_S1_minus}\right)
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の sign_flip_conjugation の Step 0〜Step 2（U の可逆性、1 因子ごとの共役、UY_mU^{-1} = Y_m・UZ_mU^{-1} = −Z_m）をそのまま写し、Step 3・Step 4 を H_1^{(-)}・S_1^{(-)} だけについて書いた。境界項が +Y_MZ_1 なので、差の主張（matrix_conjugation_preserves_difference・difference_of_negated_matrices）を和の主張（mat_conj の和を保つこと・negation_distributes_over_matrix_sum）に替えた。U(Y_jZ_k)U^{-1} = −Y_jZ_k は j, k によらないので、境界項も M_col の偶奇によらず符号を反転する。"] },
  },
  {
    id: "minus_sector_claim_V_minus_is_positive_definite",
    kind: "claim",
    title: {
      tex: String.raw`V^{(-)} \text{ は正定値}`,
    },
    labels: ["V_minus_is_positive_definite"],
    lean: ["Ising2D.VMinus_posDef", "Ising2D.VMinus_eq_smul"],
    statement: [
      paragraph([
        ref("def_S1_minus"),
        " の ",
        math(String.raw`S_1^{(-)} = i(K_1)_{\mathbb{C}}H_1^{(-)}`),
        "、",
        ref("def_S2"),
        " の ",
        math(String.raw`S_2 = i(K_2^*)_{\mathbb{C}}H_2`),
        " について、",
        ref("def_V_minus"),
        " の ",
        math(String.raw`V^{(-)} = \left(V_1^{(-)}\right)^{1/2}V_2\left(V_1^{(-)}\right)^{1/2}`),
        " は",
      ]),
      displayMath(
        String.raw`V^{(-)} = \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,
\exp\!\left(\tfrac12 S_1^{(-)}\right)\exp\!\left(S_2\right)
\exp\!\left(\tfrac12 S_1^{(-)}\right)`,
      ),
      paragraph([
        "と書ける（",
        math(String.raw`s_2 = \sinh 2K_2 \in \mathbb{R}_{>0}`),
        " は ",
        ref("def_transfer_matrix_symbols"),
        "、",
        math(String.raw`r_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記、",
        math(String.raw`\tfrac12 S_1^{(-)}`),
        " は ",
        math(String.raw`\bigl(\tfrac12\bigr)_{\mathbb{C}}S_1^{(-)}`),
        " の略記）。このとき ",
        math(String.raw`V^{(-)}`),
        " は正定値（",
        ref("def_hermitian_positive_definite"),
        " の意味）である。",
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
        " である。以下で行や列の数をこの値として引く定義と主張（行列の全体、エルミート、正定値）の前提は、これで満たされる。",
      ]),
      paragraph([
        "Step 1（表示）。二つの因子を順に書き直す（",
        ref("def_V_minus"),
        "、",
        ref("def_V1_minus_square_root"),
        "、",
        ref("V2_exponential_representation"),
        "、",
        ref("def_transfer_matrix_symbols"),
        "、",
        ref("def_S1_minus"),
        "、",
        ref("def_S2"),
        "）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(V_1^{(-)}\right)^{1/2}
&= \exp\!\left(\tfrac{i}{2}K_1H_1^{(-)}\right)
   \quad (\because \blkref{def_V1_minus_square_root}) \\
&= \exp\!\left(\Bigl(\tfrac{i}{2}(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)
   \quad (\because \blkref{def_V1_minus_square_root}\text{ の読み（}\mathbb{C}\text{ の元 }\tfrac{i}{2}(K_1)_{\mathbb{C}}\text{ によるスカラー倍）}) \\
&= \exp\!\left(\Bigl(\bigl(i\,2_{\mathbb{C}}^{-1}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)
   \quad (\because \blkref{def_V1_minus_square_root}\text{ の }\tfrac{i}{2} = i\,2_{\mathbb{C}}^{-1}) \\
&= \exp\!\left(\Bigl(\bigl(i\bigl(\tfrac12\bigr)_{\mathbb{C}}\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)
   \quad (\because \blkref{real_inclusion_of_one_half_is_inverse_of_two}\text{（右辺から左辺へ）}) \\
&= \exp\!\left(\Bigl(\bigl(\bigl(\tfrac12\bigr)_{\mathbb{C}}i\bigr)(K_1)_{\mathbb{C}}\Bigr)H_1^{(-)}\right)
   \quad (\because \mathbb{C}\text{ の積の交換律 }\blkref{complex_numbers_form_a_field}) \\
&= \exp\!\left(\Bigl(\bigl(\tfrac12\bigr)_{\mathbb{C}}\bigl(i(K_1)_{\mathbb{C}}\bigr)\Bigr)H_1^{(-)}\right)
   \quad (\because \mathbb{C}\text{ の積の結合律 }\blkref{complex_numbers_form_a_field}) \\
&= \exp\!\left(\bigl(\tfrac12\bigr)_{\mathbb{C}}\Bigl(\bigl(i(K_1)_{\mathbb{C}}\bigr)H_1^{(-)}\Bigr)\right)
   \quad (\because \blkref{scalar_multiple_is_associative}\text{（}m,n \to 2^{M_{\mathrm{col}}},\ a \to \bigl(\tfrac12\bigr)_{\mathbb{C}},\ b \to i(K_1)_{\mathbb{C}},\ A \to H_1^{(-)}\text{。右辺から左辺へ）}) \\
&= \exp\!\left(\bigl(\tfrac12\bigr)_{\mathbb{C}}S_1^{(-)}\right)
   \quad (\because \blkref{def_S1_minus}\text{ の }S_1^{(-)} = i(K_1)_{\mathbb{C}}H_1^{(-)}) \\
&= \exp\!\left(\tfrac12 S_1^{(-)}\right)
   \quad (\because \text{主張の略記 }\tfrac12 S_1^{(-)} = \bigl(\tfrac12\bigr)_{\mathbb{C}}S_1^{(-)})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
V_2
&= (2s_2)^{M_{\mathrm{col}}/2}\exp\!\left(iK_2^*H_2\right)
   \quad (\because \blkref{V2_exponential_representation}) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\exp\!\left(iK_2^*H_2\right)
   \quad (\because \text{係数の }(2s_2)^{M_{\mathrm{col}}/2}\in\mathbb{R}_{>0}\subset\mathbb{C}\text{ は }\blkref{inclusion_rr_to_cc}\text{ の包含}) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\exp\!\left(i(K_2^*)_{\mathbb{C}}H_2\right)
   \quad (\because \blkref{V2_exponential_representation}\text{ の }K_2^*\in\mathbb{R}_{>0}\subset\mathbb{C}\text{ は }\blkref{inclusion_rr_to_cc}\text{ の包含}) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\exp(S_2)
   \quad (\because \blkref{def_S2}\text{ の }S_2 = i(K_2^*)_{\mathbb{C}}H_2)
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`B := \exp\!\left(\tfrac12 S_1^{(-)}\right)`),
        "、",
        math(String.raw`A := \exp(S_2)`),
        "、",
        math(String.raw`c := \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}`),
        " と置くと、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}
&= \left(\left(V_1^{(-)}\right)^{1/2} V_2\right)\left(V_1^{(-)}\right)^{1/2}
   \quad (\because \blkref{def_V_minus}) \\
&= \bigl(B(cA)\bigr)B
   \quad (\because \text{上の二つの鎖}) \\
&= \bigl(c(BA)\bigr)B
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= c\bigl((BA)B\bigr)
   \quad (\because \blkref{scalar_multiple_factors_out_of_left_factor})
\end{aligned}`,
      ),
      paragraph([
        "であり、",
        ref("mat_mult_associative"),
        " より括弧を省くと statement の表示を得る。",
      ]),
      paragraph([
        "Step 2（各因子の性質）。",
        ref("iH_minus_is_real_symmetric"),
        " より ",
        math(String.raw`S_1^{(-)}`),
        " は実対称（",
        ref("def_real_symmetric_complex_matrix"),
        "）、したがって ",
        ref("real_symmetric_matrix_is_hermitian"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to S_1^{(-)}`),
        "）よりエルミートである。同じく ",
        ref("iH_is_real_symmetric"),
        " より ",
        math(String.raw`S_2`),
        " は実対称なので、",
        ref("real_symmetric_matrix_is_hermitian"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to S_2`),
        "）よりエルミートである。",
        math(String.raw`\tfrac12 S_1^{(-)}`),
        " もエルミート（実係数倍、",
        ref("real_multiple_of_hermitian_is_hermitian"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ \alpha \to \tfrac12,\ A \to S_1^{(-)}`),
        "））であり、",
        ref("exp_hermitian_is_positive_definite"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`S \to \tfrac12 S_1^{(-)}`),
        " と ",
        math(String.raw`S \to S_2`),
        "）と ",
        ref("exp_of_negative_is_left_inverse"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to \tfrac12 S_1^{(-)}`),
        "）より",
      ]),
      list([
        [
          math(String.raw`B`),
          " は正定値（",
          ref("def_hermitian_positive_definite"),
          " の正定値はエルミートな行列について定めるので、とくにエルミート）で、",
          math(String.raw`B' := \exp\!\left(-\tfrac12 S_1^{(-)}\right)`),
          " は ",
          math(String.raw`B'B = I`),
          "（",
          math(String.raw`I`),
          " は ",
          ref("def_identity_matrix"),
          " の単位行列 ",
          math(String.raw`I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`),
          "）を満たす",
        ],
        [math(String.raw`A`), " は正定値"],
      ]),
      paragraph(["Step 3（正定値性）。Step 1 の記号のもとで"]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}
&= c\bigl((BA)B\bigr)
   \quad (\because \text{Step 1 の最後の鎖}) \\
&= c\bigl(B(AB)\bigr)
   \quad (\because \blkref{mat_mult_associative}) \\
&= c\bigl(B^*(AB)\bigr)
   \quad (\because B \text{ はエルミート（Step 2）なので }B^* = B\text{。}\blkref{def_hermitian_positive_definite}\text{ のエルミートの定義})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        ref("congruence_preserves_positive_definite"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ A \to A,\ B \to B,\ B' \to B'`),
        "。",
        math(String.raw`A`),
        " は正定値、",
        math(String.raw`B'B = I`),
        " は Step 2）より ",
        math(String.raw`B^*(AB)`),
        " は正定値である。また",
      ]),
      displayMath(
        String.raw`(2s_2)^{M_{\mathrm{col}}/2} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}
   \quad (\because \text{等号は }\blkref{def_indexed_hyperbolic_abbreviations}\text{（添字 }i \to 2\text{）の }s_2 = \sinh 2K_2\text{、所属は }\blkref{def_second_transfer_matrix_prefactor})`,
      ),
      paragraph([
        "なので、",
        ref("positive_real_multiple_preserves_positive_definite"),
        "（",
        math(String.raw`n \to 2^{M_{\mathrm{col}}},\ \alpha \to (2s_2)^{M_{\mathrm{col}}/2},\ A \to B^*(AB)`),
        "）より ",
        math(String.raw`V^{(-)} = c\bigl(B^*(AB)\bigr)`),
        " は正定値である。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの note_evenEigen_008_…_015_claim_V_is_positive_definite を、(+) の側の V_plus_is_positive_definite と同じ証明（def_V_plus → def_V_minus、def_V1_plus_square_root → def_V1_minus_square_root、S_1^{(+)} の実対称性 → iH_minus_is_real_symmetric）で書いた。S_2 と V_2 は (+) の側と共通である。"] },
  },
  {
    id: "minus_sector_definition_R_minus",
    kind: "definition",
    title: { tex: String.raw`R^{(-)}\ \text{の定義}` },
    labels: ["def_R_minus"],
    lean: ["Ising2D.VMinusExplicitInv"],
    statement: [
      paragraph([
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 2}`),
        " とし、",
        ref("def_S1_minus"),
        " の ",
        math(String.raw`S_1^{(-)}`),
        "、",
        ref("def_S2"),
        " の ",
        math(String.raw`S_2`),
        "、",
        ref("def_inverse_of_second_transfer_matrix_prefactor"),
        " の ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2} \in \mathbb{R}`),
        " について",
      ]),
      displayMath(
        String.raw`R^{(-)} := \bigl((2s_2)^{-M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,
\exp\!\left(-\tfrac12 S_1^{(-)}\right)\exp(-S_2)
\exp\!\left(-\tfrac12 S_1^{(-)}\right)
\in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        "と定める（",
        math(String.raw`r_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記、",
        math(String.raw`\tfrac12 S_1^{(-)}`),
        " は ",
        math(String.raw`\bigl(\tfrac12\bigr)_{\mathbb{C}}S_1^{(-)}`),
        "（",
        ref("def_matrix_scalar_multiple"),
        "）の略記、",
        math(String.raw`-\tfrac12 S_1^{(-)} := -\bigl(\tfrac12 S_1^{(-)}\bigr)`),
        "・",
        math(String.raw`-S_2`),
        " は ",
        ref("def_matrix_negation"),
        " の符号反転、",
        math(String.raw`\exp`),
        " は ",
        ref("def_exp"),
        "）。",
      ]),
    ],
    proof: [],
    conversion: { status: "added", notes: ["2026-12-13: 主張 V_minus_is_invertible の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_claim_V_minus_is_invertible",
    kind: "claim",
    title: {
      tex: String.raw`V^{(-)} \text{ は可逆であり、左右逆は明示できる}`,
    },
    labels: ["V_minus_is_invertible"],
    lean: ["Ising2D.VMinus_isUnit_and_inv_eq", "Ising2D.VMinusExplicitInv_eq_smul", "Ising2D.VMinus_mul_explicitInv", "Ising2D.explicitInv_mul_VMinus"],
    statement: [
      paragraph([
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M`),
        " を ",
        math(String.raw`M_{\mathrm{col}}`),
        " に取った ",
        math(String.raw`R=\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " と、その可逆元の集合 ",
        math(String.raw`R^\times`),
        "・逆元 ",
        math(String.raw`g^{-1}`),
        " を用いる（下の ",
        math(String.raw`R^{(-)}`),
        " はこの ",
        math(String.raw`R`),
        " とは別の記号である）。",
        ref("V_minus_is_positive_definite"),
        " の表示の ",
        math(String.raw`V^{(-)}`),
        " と ",
        ref("def_R_minus"),
        " の ",
        math(String.raw`R^{(-)}`),
        " について、左右の積はそれぞれ",
      ]),
      displayMath(
        String.raw`V^{(-)}R^{(-)}=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})},
\qquad
R^{(-)}V^{(-)}=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}`,
      ),
      paragraph(["である。したがって ", math(String.raw`V^{(-)}\in R^\times`), " であり、"]),
      displayMath(
        String.raw`\left(V^{(-)}\right)^{-1}=R^{(-)}
=\bigl((2s_2)^{-M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,
\exp\!\left(-\tfrac12 S_1^{(-)}\right)\exp(-S_2)
\exp\!\left(-\tfrac12 S_1^{(-)}\right).`,
      ),
    ],
    proof: [
      paragraph([
        "Step 1（指数行列どうしの左右逆）。",
        math(String.raw`X_1:=\tfrac12S_1^{(-)}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        "（スカラー倍は ",
        ref("def_matrix_scalar_multiple"),
        "）、",
        math(String.raw`E_+:=\exp(X_1)`),
        "、",
        math(String.raw`E_-:=\exp(-X_1)`),
        "、",
        math(String.raw`A_+:=\exp(S_2)`),
        "、",
        math(String.raw`A_-:=\exp(-S_2)`),
        " と置く（",
        math(String.raw`-X_1`),
        "・",
        math(String.raw`-S_2`),
        " は ",
        ref("def_matrix_negation"),
        "、",
        math(String.raw`\exp`),
        " は ",
        ref("def_exp"),
        "。",
        math(String.raw`E_-`),
        " は主張の ",
        math(String.raw`\exp(-\tfrac12S_1^{(-)})`),
        " である）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
E_+E_-
&=\exp(X_1)\exp(-X_1)
&&(\because\ E_\pm\ \text{の置き方})\\
&=\exp(-(-X_1))\exp(-X_1)
&&\bigl(\because\ \blkref{matrix_double_negation}\ (m\to 2^{M_{\mathrm{col}}},\ n\to 2^{M_{\mathrm{col}}},\ A\to X_1)\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to -X_1)\bigr),\\[2mm]
E_-E_+
&=\exp(-X_1)\exp(X_1)
&&(\because\ E_\pm\ \text{の置き方})\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to X_1)\bigr),\\[2mm]
A_+A_-
&=\exp(S_2)\exp(-S_2)
&&(\because\ A_\pm\ \text{の置き方})\\
&=\exp(-(-S_2))\exp(-S_2)
&&\bigl(\because\ \blkref{matrix_double_negation}\ (m\to 2^{M_{\mathrm{col}}},\ n\to 2^{M_{\mathrm{col}}},\ A\to S_2)\bigr)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to -S_2)\bigr),\\[2mm]
A_-A_+
&=\exp(-S_2)\exp(S_2)
&&(\because\ A_\pm\ \text{の置き方})\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&\bigl(\because\ \blkref{exp_of_negative_is_left_inverse}\ (n\to 2^{M_{\mathrm{col}}},\ A\to S_2)\bigr).
\end{aligned}`,
      ),
      paragraph([
        "Step 2（右側の候補を掛ける）。",
        math(String.raw`a:=(2s_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}`),
        " と置く。",
        math(String.raw`a \in \mathbb{R}_{>0}`),
        "（",
        ref("def_second_transfer_matrix_prefactor"),
        "。",
        math(String.raw`s_2=\sinh 2K_2`),
        " は ",
        ref("def_indexed_hyperbolic_abbreviations"),
        "）なので ",
        math(String.raw`a \neq 0`),
        " であり、",
        math(String.raw`\mathbb{R}`),
        " の逆数 ",
        math(String.raw`a^{-1}=(2s_2)^{-M_{\mathrm{col}}/2} \in \mathbb{R}`),
        " がある（等号は ",
        ref("def_inverse_of_second_transfer_matrix_prefactor"),
        " の ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2}`),
        " の定義）。",
        ref("def_matrix_scalar_multiple"),
        " のスカラー倍は係数を ",
        math(String.raw`\mathbb{C}`),
        " に取るので、実数 ",
        math(String.raw`a`),
        "・",
        math(String.raw`a^{-1}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の ",
        math(String.raw`a_{\mathbb{C}}`),
        "・",
        math(String.raw`(a^{-1})_{\mathbb{C}}`),
        " として掛ける（",
        ref("V_minus_is_positive_definite"),
        " の表示の係数 ",
        math(String.raw`\bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}`),
        " は ",
        math(String.raw`a_{\mathbb{C}}`),
        " である）。",
        math(String.raw`V^{(-)}`),
        " と ",
        math(String.raw`R^{(-)}`),
        " の 3 つの因子の積は、左の 2 つを先に掛けたもの ",
        math(String.raw`V^{(-)}=a_{\mathbb{C}}\bigl((E_+A_+)E_+\bigr)`),
        "、",
        math(String.raw`R^{(-)}=(a^{-1})_{\mathbb{C}}\bigl((E_-A_-)E_-\bigr)`),
        " と読む。Step 1 を使って",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}R^{(-)}
&=(a_{\mathbb{C}}((E_+A_+)E_+))((a^{-1})_{\mathbb{C}}((E_-A_-)E_-))
&&(\because\ V^{(-)}\text{ の表示と }\blkref{def_R_minus})\\
&=a_{\mathbb{C}}\bigl(((E_+A_+)E_+)((a^{-1})_{\mathbb{C}}((E_-A_-)E_-))\bigr)
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\right)\\
&=a_{\mathbb{C}}\bigl((a^{-1})_{\mathbb{C}}\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)\bigr)
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\right)\\
&=\bigl(a_{\mathbb{C}}(a^{-1})_{\mathbb{C}}\bigr)\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)
&&\left(\because\ \blkref{scalar_multiple_is_associative}\right)\\
&=(aa^{-1})_{\mathbb{C}}\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)
&&\left(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to a^{-1})\right)\\
&=(1)_{\mathbb{C}}\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)
&&(\because\ \mathbb{R}\ \text{で}\ aa^{-1}=1)\\
&=1_{\mathbb{C}}\bigl(((E_+A_+)E_+)((E_-A_-)E_-)\bigr)
&&\left(\because\ 1_{\mathbb{C}}\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ r_{\mathbb{C}}\ \text{の}\ r=1\right)\\
&=((E_+A_+)E_+)((E_-A_-)E_-)
&&\left(\because\ \blkref{scalar_multiple_by_one}\right)\\
&=\bigl(((E_+A_+)E_+)(E_-A_-)\bigr)E_-
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_+A_+)(E_+(E_-A_-))\bigr)E_-
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_+A_+)((E_+E_-)A_-)\bigr)E_-
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_+A_+)(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}A_-)\bigr)E_-
&&(\because\ \text{Step 1 の第一の左右逆})\\
&=\bigl((E_+A_+)A_-\bigr)E_-
&&\left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{を }A_-\text{ へ適用}\right)\\
&=\bigl(E_+(A_+A_-)\bigr)E_-
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=(E_+I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})})E_-
&&(\because\ \text{Step 1 の第三の左右逆})\\
&=E_+E_-
&&\left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を }E_+\text{ へ適用}\right)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \text{Step 1 の第一の左右逆}).
\end{aligned}`,
      ),
      paragraph(["Step 3（左側の候補を掛ける）。Step 1 の残る二つの左右逆を使うと"]),
      displayMath(
        String.raw`\begin{aligned}
R^{(-)}V^{(-)}
&=((a^{-1})_{\mathbb{C}}((E_-A_-)E_-))(a_{\mathbb{C}}((E_+A_+)E_+))
&&(\because\ \blkref{def_R_minus}\text{ と }V^{(-)}\text{ の表示})\\
&=(a^{-1})_{\mathbb{C}}\bigl(((E_-A_-)E_-)(a_{\mathbb{C}}((E_+A_+)E_+))\bigr)
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\right)\\
&=(a^{-1})_{\mathbb{C}}\bigl(a_{\mathbb{C}}\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)\bigr)
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\right)\\
&=\bigl((a^{-1})_{\mathbb{C}}a_{\mathbb{C}}\bigr)\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)
&&\left(\because\ \blkref{scalar_multiple_is_associative}\right)\\
&=(a^{-1}a)_{\mathbb{C}}\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)
&&\left(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a^{-1},\ b \to a)\right)\\
&=(1)_{\mathbb{C}}\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)
&&(\because\ \mathbb{R}\ \text{で}\ a^{-1}a=1)\\
&=1_{\mathbb{C}}\bigl(((E_-A_-)E_-)((E_+A_+)E_+)\bigr)
&&\left(\because\ 1_{\mathbb{C}}\ \text{は}\ \blkref{inclusion_rr_to_cc}\ \text{の略記}\ r_{\mathbb{C}}\ \text{の}\ r=1\right)\\
&=((E_-A_-)E_-)((E_+A_+)E_+)
&&\left(\because\ \blkref{scalar_multiple_by_one}\right)\\
&=\bigl(((E_-A_-)E_-)(E_+A_+)\bigr)E_+
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_-A_-)(E_-(E_+A_+))\bigr)E_+
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_-A_-)((E_-E_+)A_+)\bigr)E_+
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=\bigl((E_-A_-)(I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}A_+)\bigr)E_+
&&(\because\ \text{Step 1 の第二の左右逆})\\
&=\bigl((E_-A_-)A_+\bigr)E_+
&&\left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{を }A_+\text{ へ適用}\right)\\
&=\bigl(E_-(A_-A_+)\bigr)E_+
&&\left(\because\ \blkref{mat_mult_associative}\right)\\
&=(E_-I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})})E_+
&&(\because\ \text{Step 1 の第四の左右逆})\\
&=E_-E_+
&&\left(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\ \text{を }E_-\text{ へ適用}\right)\\
&=I_{\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})}
&&(\because\ \text{Step 1 の第二の左右逆}).
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
&V^{(-)}\in R^\times
&&\bigl(\because\ \text{Step 2・Step 3 の二つの積},\ \blkref{def_invertible_elements_of_R}\ \text{の可逆の定義}\ (M\to M_{\mathrm{col}},\ g\to V^{(-)},\ h\to R^{(-)})\bigr)\\
&\left(V^{(-)}\right)^{-1}=R^{(-)}
&&\bigl(\because\ \text{Step 2・Step 3 の二つの積},\ \blkref{def_invertible_elements_of_R}\ \text{の逆元の一意性と記号}\ g^{-1}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の V_plus_is_invertible と同じ証明で、逆行列 R^{(-)} を明示した。V_minus_factors_invertible は V^{(-)} ∈ R^× だけを述べて逆行列の形を述べないが、constant_c_value_odd_sector の証明は tr((V^{(-)})^{-1}) を R^{(-)} の形で計算するので、この主張を置いた。"] },
  },
  {
    id: "minus_sector_claim_trace_V_minus_is_positive",
    kind: "claim",
    title: {
      tex: String.raw`\mathrm{tr}\!\left(V^{(-)}\right)\text{ は正}`,
    },
    labels: ["trace_V_minus_is_positive"],
    lean: ["Ising2D.trace_VMinus_pos"],
    statement: [
      paragraph([
        ref("def_V_minus"),
        " の ",
        math(String.raw`V^{(-)} \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " について",
      ]),
      displayMath(String.raw`\mathrm{tr}\!\left(V^{(-)}\right) \in \mathbb{R}_{>0}`),
      paragraph([
        "である。トレースは ",
        ref("def_trace"),
        "、",
        math(String.raw`z \in \mathbb{C}`),
        " について「",
        math(String.raw`z \in \mathbb{R}_{>0}`),
        "」は ",
        ref("def_hermitian_positive_definite"),
        " の略記（",
        math(String.raw`z = r_{\mathbb{C}}`),
        "（",
        ref("inclusion_rr_to_cc"),
        "）を満たす ",
        math(String.raw`r \in \mathbb{R}_{>0}`),
        " がある）による。",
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
        " である。以下で行や列の数をこの値として引く定義と主張（行列の全体、正定値、トレース）の前提は、これで満たされる。",
      ]),
      paragraph([
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        " と置く。",
        math(String.raw`M_{\mathrm{col}} \in \mathbb{Z}_{\geq 1}`),
        "（",
        ref("def_jordan_wigner_Z_matrices"),
        "）なので ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " であり、",
        math(String.raw`V^{(-)} \in \mathrm{Mat}(n,\mathbb{C})`),
        "（",
        ref("def_V_minus"),
        "）である。",
      ]),
      displayMath(String.raw`\begin{aligned}
&V^{(-)}\ \text{は正定値}
&&(\because\ \blkref{V_minus_is_positive_definite})\\
\Longrightarrow\ &\mathrm{tr}\!\left(V^{(-)}\right) \in \mathbb{R}_{>0}
&&\bigl(\because\ \blkref{trace_of_positive_definite_is_positive}\ \text{を}\ n = 2^{M_{\mathrm{col}}},\ A = V^{(-)}\ \text{へ}\bigr)
\end{aligned}`),
    ],
    conversion: { status: "added", notes: [ADDED_FOR_MINUS_SECTOR + " (+) の側の trace_V_plus_is_positive と同じ証明で書いた。"] },
  },
  {
    id: "minus_sector_claim_constant_c_value_odd_sector",
    kind: "claim",
    standing: "mainTheorem",
    title: { tex: String.raw`V^{(-)} = c\,\hat{V}' \text{ の } c = \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}` },
    labels: ["constant_c_value_odd_sector"],
    lean: ["Ising2D.constant_c_value_odd_sector", "Ising2D.constant_c_value_odd_sector_of_eq", "Ising2D.half_S1minus_eq", "Ising2D.V1minusHalf_as_half_S1minus", "Ising2D.trace_VMinus_eq_tauMinus", "Ising2D.trace_VMinusInv_eq_tauMinusPrime", "Ising2D.Uflip_conj_S1minus", "Ising2D.tauMinusPrime_eq_tauMinus", "Ising2D.VMinus_mul_constantCWOdd", "Ising2D.constantCWOdd_mul_VMinus", "Ising2D.VMinusExplicitInv_eq_constantCWOdd", "Ising2D.trace_VMinus_eq_c_mul", "Ising2D.trace_VMinusInv_eq_cinv_mul"],
    statement: [
      paragraph([
        ref("V_minus_eq_c_hat_Vprime"),
        " の ",
        math(String.raw`V^{(-)} = c\,\hat{V}'`),
        " を満たす ",
        math(String.raw`c \in \mathbb{C}^\times`),
        " は",
      ]),
      displayMath(
        String.raw`c = \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}} = \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}`,
      ),
      paragraph([
        "である（",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " は ",
        ref("def_second_transfer_matrix_prefactor"),
        "、",
        math(String.raw`s_2 = \sinh 2K_2`),
        " は ",
        ref("def_indexed_hyperbolic_abbreviations"),
        "（添字 ",
        math(String.raw`i \to 2`),
        "）",
        "、",
        math(String.raw`r_{\mathbb{C}}`),
        " は ",
        ref("inclusion_rr_to_cc"),
        " の略記）。すなわち",
      ]),
      displayMath(String.raw`V^{(-)} = \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,\hat{V}'`),
    ],
    proof: [
      paragraph([
        "準備。",
        math(String.raw`n := 2^{M_{\mathrm{col}}}`),
        "、",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        " と書く。",
        "行列の大きさ ",
        math(String.raw`n`),
        " は ",
        ref("power_of_two_in_integers_is_at_least_one"),
        " より 1 以上である。",
        ref("def_S1_minus"),
        " の ",
        math(String.raw`S_1 := S_1^{(-)}`),
        "、",
        ref("def_S2"),
        " の ",
        math(String.raw`S_2`),
        " を用い、",
        ref("V_minus_is_positive_definite"),
        " の表示の ",
        math(String.raw`\tfrac12 S_1^{(-)}`),
        " を ",
        math(String.raw`H := \left(\tfrac12\right)_{\mathbb{C}}S_1`),
        "（",
        ref("def_matrix_scalar_multiple"),
        "）と書く。",
        ref("def_R_minus"),
        " の ",
        math(String.raw`-\tfrac12 S_1^{(-)} := -\bigl(\tfrac12 S_1^{(-)}\bigr)`),
        " はこの ",
        math(String.raw`H`),
        " の符号反転 ",
        math(String.raw`-H`),
        "（",
        ref("def_matrix_negation"),
        "）である。",
        math(String.raw`a := (2s_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        "（",
        ref("def_second_transfer_matrix_prefactor"),
        "）、",
        math(String.raw`a^{-1} \in \mathbb{R}_{>0}`),
        " をその ",
        math(String.raw`\mathbb{R}`),
        " の逆数（",
        ref("def_inverse_of_second_transfer_matrix_prefactor"),
        " の ",
        math(String.raw`(2s_2)^{-M_{\mathrm{col}}/2}`),
        "）と書く。二乗 ",
        math(String.raw`a^2 \in \mathbb{R}`),
        " は ",
        ref("def_power_of_real_number"),
        " の冪（",
        math(String.raw`m = 2`),
        "）である。",
      ]),
      displayMath(String.raw`\tau := \mathrm{tr}\bigl(\exp(S_1)\exp(S_2)\bigr) \in \mathbb{C},
\qquad
\tau' := \mathrm{tr}\bigl(\exp(-S_1)\exp(-S_2)\bigr) \in \mathbb{C}`),
      paragraph([
        "と置く（",
        math(String.raw`\mathrm{tr}`),
        " は ",
        ref("def_trace"),
        "）。",
        math(String.raw`k, l \in \{1,\dots,n\}`),
        " について",
      ]),
      displayMath(String.raw`\begin{aligned}
(H+H)_{kl}
&= H_{kl} + H_{kl}
&&(\because\ \blkref{def_matrix_sum})\\
&= \left(\tfrac12\right)_{\mathbb{C}}(S_1)_{kl} + \left(\tfrac12\right)_{\mathbb{C}}(S_1)_{kl}
&&(\because\ \blkref{def_matrix_scalar_multiple})\\
&= \left(\left(\tfrac12\right)_{\mathbb{C}} + \left(\tfrac12\right)_{\mathbb{C}}\right)(S_1)_{kl}
&&(\because\ \text{分配律。}\blkref{complex_numbers_form_a_field})\\
&= \left(\left(\tfrac12, 0\right) + \left(\tfrac12, 0\right)\right)(S_1)_{kl}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= \left(\tfrac12 + \tfrac12,\ 0 + 0\right)(S_1)_{kl}
&&(\because\ \blkref{definition_of_cc}\ \text{の和})\\
&= (1, 0)\,(S_1)_{kl}
&&(\because\ \mathbb{R}\ \text{の四則})\\
&= 1_{\mathbb{C}}(S_1)_{kl}
&&(\because\ \blkref{inclusion_rr_to_cc})\\
&= (S_1)_{kl}
&&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field})
\end{aligned}`),
      paragraph(["なので ", math(String.raw`H + H = S_1`), " であり、"]),
      displayMath(String.raw`\begin{aligned}
\exp(H)\exp(H)
&= \exp(H + H)
&&(\because\ \blkref{theorem_exp_product}\ (K \to \mathbb{C},\ A \to H,\ B \to H)\ \text{と}\ HH = HH)\\
&= \exp(S_1)
&&(\because\ H + H = S_1)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\exp(-H)\exp(-H)
&= \exp\bigl((-H) + (-H)\bigr)
&&(\because\ \blkref{theorem_exp_product}\ (K \to \mathbb{C},\ A \to -H,\ B \to -H)\ \text{と}\ (-H)(-H) = (-H)(-H))\\
&= \exp\bigl(-(H + H)\bigr)
&&(\because\ \blkref{negation_distributes_over_matrix_sum}\ (A \to H,\ B \to H)\ \text{を右辺から左辺へ})\\
&= \exp(-S_1)
&&(\because\ H + H = S_1)
\end{aligned}`),
      paragraph([
        "である。",
        ref("V_minus_eq_c_hat_Vprime"),
        " の ",
        math(String.raw`c \in \mathbb{C}^\times`),
        " は ",
        math(String.raw`c \neq 0`),
        " なので、",
        ref("complex_numbers_form_a_field"),
        " の逆元 ",
        math(String.raw`c^{-1} \in \mathbb{C}`),
        " を持つ。二乗 ",
        math(String.raw`c^2 \in \mathbb{C}`),
        " は ",
        ref("def_power_of_complex_number"),
        " の冪（",
        math(String.raw`m = 2`),
        "）である。",
        ref("def_hat_Vprime"),
        " (2) より ",
        math(String.raw`\hat{V}' \in R^\times`),
        "（",
        math(String.raw`R := \mathrm{Mat}(n,\mathbb{C})`),
        "、",
        ref("def_invertible_elements_of_R"),
        " の ",
        math(String.raw`M \to M_{\mathrm{col}}`),
        "）であり、",
        ref("V_minus_is_invertible"),
        " より ",
        math(String.raw`V^{(-)} \in R^\times`),
        " である。",
        ref("trace_of_hat_Vprime"),
        " の右辺の正の実数を ",
        math(String.raw`t := \prod_{\mu=1}^{M_{\mathrm{col}}} 2\cosh\!\left(\hat\varepsilon_\mu/2\right) \in \mathbb{R}_{>0}`),
        "、",
        ref("trace_V_minus_is_positive"),
        " の ",
        math(String.raw`\mathrm{tr}\bigl(V^{(-)}\bigr)`),
        " を ",
        math(String.raw`\mathrm{tr}\bigl(V^{(-)}\bigr) = r_{\mathbb{C}}`),
        "（",
        math(String.raw`r \in \mathbb{R}_{>0}`),
        "）と書く。",
      ]),
      paragraph([
        "Step 1（",
        math(String.raw`\mathrm{tr}\bigl(V^{(-)}\bigr)`),
        " と ",
        math(String.raw`\mathrm{tr}\bigl((V^{(-)})^{-1}\bigr)`),
        " を ",
        math(String.raw`\tau`),
        "・",
        math(String.raw`\tau'`),
        " で表す）。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl(V^{(-)}\bigr)
&= \mathrm{tr}\Bigl(a_{\mathbb{C}}\bigl((\exp(H)\exp(S_2))\exp(H)\bigr)\Bigr)
   &&(\because\ \blkref{V_minus_is_positive_definite}\ \text{の表示}) \\
&= a_{\mathbb{C}}\,\mathrm{tr}\bigl((\exp(H)\exp(S_2))\exp(H)\bigr)
   &&(\because\ \blkref{trace_of_scalar_multiple}\ (\alpha \to a_{\mathbb{C}})) \\
&= a_{\mathbb{C}}\,\mathrm{tr}\bigl(\exp(H)(\exp(H)\exp(S_2))\bigr)
   &&(\because\ \blkref{trace_basic_properties}\ (2)\ (A \to \exp(H)\exp(S_2),\ B \to \exp(H))) \\
&= a_{\mathbb{C}}\,\mathrm{tr}\bigl((\exp(H)\exp(H))\exp(S_2)\bigr)
   &&(\because\ \blkref{mat_mult_associative}) \\
&= a_{\mathbb{C}}\,\mathrm{tr}\bigl(\exp(S_1)\exp(S_2)\bigr)
   &&(\because\ \text{準備の}\ \exp(H)\exp(H) = \exp(S_1)) \\
&= a_{\mathbb{C}}\,\tau
   &&(\because\ \tau\ \text{の定義})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl((V^{(-)})^{-1}\bigr)
&= \mathrm{tr}\Bigl((a^{-1})_{\mathbb{C}}\bigl((\exp(-H)\exp(-S_2))\exp(-H)\bigr)\Bigr)
   &&(\because\ \blkref{V_minus_is_invertible}\ \text{の}\ (V^{(-)})^{-1} = R^{(-)}) \\
&= (a^{-1})_{\mathbb{C}}\,\mathrm{tr}\bigl((\exp(-H)\exp(-S_2))\exp(-H)\bigr)
   &&(\because\ \blkref{trace_of_scalar_multiple}\ (\alpha \to (a^{-1})_{\mathbb{C}})) \\
&= (a^{-1})_{\mathbb{C}}\,\mathrm{tr}\bigl(\exp(-H)(\exp(-H)\exp(-S_2))\bigr)
   &&(\because\ \blkref{trace_basic_properties}\ (2)\ (A \to \exp(-H)\exp(-S_2),\ B \to \exp(-H))) \\
&= (a^{-1})_{\mathbb{C}}\,\mathrm{tr}\bigl((\exp(-H)\exp(-H))\exp(-S_2)\bigr)
   &&(\because\ \blkref{mat_mult_associative}) \\
&= (a^{-1})_{\mathbb{C}}\,\mathrm{tr}\bigl(\exp(-S_1)\exp(-S_2)\bigr)
   &&(\because\ \text{準備の}\ \exp(-H)\exp(-H) = \exp(-S_1)) \\
&= (a^{-1})_{\mathbb{C}}\,\tau'
   &&(\because\ \tau'\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "Step 2（",
        math(String.raw`\tau' = \tau`),
        "）。",
        ref("def_sign_flip_U"),
        " の ",
        math(String.raw`U \in \mathrm{Mat}(n,\mathbb{C})`),
        "（",
        ref("sign_flip_conjugation_minus"),
        " より可逆）と、",
        ref("def_matrix_conjugation"),
        " の共役写像 ",
        math(String.raw`T_U(A) := (UA)U^{-1}`),
        " を用いる。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\tau'
&= \mathrm{tr}\bigl(\exp(-S_1)\exp(-S_2)\bigr)
   &&(\because\ \tau'\ \text{の定義}) \\
&= \mathrm{tr}\Bigl(\exp\bigl(T_U(S_1)\bigr)\exp\bigl(T_U(S_2)\bigr)\Bigr)
   &&(\because\ \blkref{sign_flip_conjugation_minus}\ \text{の}\ US_1^{(-)}U^{-1} = -S_1^{(-)}\ \text{と}\ \blkref{sign_flip_conjugation}\ \text{の}\ US_2U^{-1} = -S_2\ \text{を右辺から左辺へ}) \\
&= \mathrm{tr}\Bigl(T_U\bigl(\exp(S_1)\bigr)\,T_U\bigl(\exp(S_2)\bigr)\Bigr)
   &&(\because\ \blkref{conjugation_commutes_with_matrix_exp}\ (B \to U,\ X \to S_1,\ S_2)\ \text{を右辺から左辺へ}) \\
&= \mathrm{tr}\Bigl(T_U\bigl(\exp(S_1)\exp(S_2)\bigr)\Bigr)
   &&(\because\ \blkref{conjugation_is_ring_homomorphism}\ \text{の乗法的}\ (B \to U,\ A \to \exp(S_1),\ C \to \exp(S_2))\ \text{を右辺から左辺へ}) \\
&= \mathrm{tr}\Bigl(\bigl(U(\exp(S_1)\exp(S_2))\bigr)U^{-1}\Bigr)
   &&(\because\ \blkref{def_matrix_conjugation}\ \text{の}\ T_U\ \text{の定義}) \\
&= \mathrm{tr}\Bigl(U\bigl((\exp(S_1)\exp(S_2))U^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{mat_mult_associative}) \\
&= \mathrm{tr}\bigl(\exp(S_1)\exp(S_2)\bigr)
   &&(\because\ \blkref{trace_basic_properties}\ (4)\ (P \to U,\ P' \to U^{-1},\ A \to \exp(S_1)\exp(S_2))\ \text{と}\ U^{-1}U = I) \\
&= \tau
   &&(\because\ \tau\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "Step 3（",
        math(String.raw`\mathrm{tr}\bigl(V^{(-)}\bigr)`),
        " と ",
        math(String.raw`\mathrm{tr}\bigl((V^{(-)})^{-1}\bigr)`),
        " を ",
        math(String.raw`c`),
        " と ",
        math(String.raw`t`),
        " で表す）。",
        math(String.raw`W := c^{-1}(\hat{V}')^{-1} \in R`),
        " と置くと、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}W
&= (c\hat{V}')\bigl(c^{-1}(\hat{V}')^{-1}\bigr)
   &&(\because\ \blkref{V_minus_eq_c_hat_Vprime}\ \text{と}\ W\ \text{の定義}) \\
&= c\Bigl(\hat{V}'\bigl(c^{-1}(\hat{V}')^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= c\Bigl(c^{-1}\bigl(\hat{V}'(\hat{V}')^{-1}\bigr)\Bigr)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (cc^{-1})\bigl(\hat{V}'(\hat{V}')^{-1}\bigr)
   &&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\bigl(\hat{V}'(\hat{V}')^{-1}\bigr)
   &&(\because\ c^{-1}\ \text{は}\ c\ \text{の逆元。}\blkref{complex_numbers_form_a_field}) \\
&= 1_{\mathbb{C}}I
   &&(\because\ \blkref{def_invertible_elements_of_R}\ \text{の}\ (\hat{V}')^{-1}) \\
&= I
   &&(\because\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
WV^{(-)}
&= \bigl(c^{-1}(\hat{V}')^{-1}\bigr)(c\hat{V}')
   &&(\because\ W\ \text{の定義と}\ \blkref{V_minus_eq_c_hat_Vprime}) \\
&= c^{-1}\Bigl((\hat{V}')^{-1}(c\hat{V}')\Bigr)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= c^{-1}\Bigl(c\bigl((\hat{V}')^{-1}\hat{V}'\bigr)\Bigr)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (c^{-1}c)\bigl((\hat{V}')^{-1}\hat{V}'\bigr)
   &&(\because\ \blkref{scalar_multiple_is_associative}) \\
&= 1_{\mathbb{C}}\bigl((\hat{V}')^{-1}\hat{V}'\bigr)
   &&(\because\ c^{-1}\ \text{は}\ c\ \text{の逆元。}\blkref{complex_numbers_form_a_field}) \\
&= 1_{\mathbb{C}}I
   &&(\because\ \blkref{def_invertible_elements_of_R}\ \text{の}\ (\hat{V}')^{-1}) \\
&= I
   &&(\because\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        "なので、",
        ref("def_invertible_elements_of_R"),
        " の逆元の一意性より ",
        math(String.raw`(V^{(-)})^{-1} = W`),
        " である。よって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl(V^{(-)}\bigr)
&= \mathrm{tr}\bigl(c\hat{V}'\bigr)
   &&(\because\ \blkref{V_minus_eq_c_hat_Vprime}) \\
&= c\,\mathrm{tr}\bigl(\hat{V}'\bigr)
   &&(\because\ \blkref{trace_of_scalar_multiple}\ (\alpha \to c)) \\
&= c\,t_{\mathbb{C}}
   &&(\because\ \blkref{trace_of_hat_Vprime}\ \text{と}\ t\ \text{の置き方})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\bigl((V^{(-)})^{-1}\bigr)
&= \mathrm{tr}\bigl(c^{-1}(\hat{V}')^{-1}\bigr)
   &&(\because\ (V^{(-)})^{-1} = W\ \text{と}\ W\ \text{の定義}) \\
&= c^{-1}\,\mathrm{tr}\bigl((\hat{V}')^{-1}\bigr)
   &&(\because\ \blkref{trace_of_scalar_multiple}\ (\alpha \to c^{-1})) \\
&= c^{-1}\,t_{\mathbb{C}}
   &&(\because\ \blkref{trace_of_hat_Vprime}\ \text{と}\ t\ \text{の置き方})
\end{aligned}`,
      ),
      paragraph([
        "Step 4（",
        math(String.raw`c^2 = (a^2)_{\mathbb{C}}`),
        "）。",
        math(String.raw`w := \mathrm{tr}\bigl((V^{(-)})^{-1}\bigr) \in \mathbb{C}`),
        " と置く。まず ",
        math(String.raw`w`),
        " を実数の像で表す。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
w
&= (a^{-1})_{\mathbb{C}}\,\tau'
   &&(\because\ \text{Step 1 の第二の鎖}) \\
&= (a^{-1})_{\mathbb{C}}\,\tau
   &&(\because\ \text{Step 2}) \\
&= (a^{-1})_{\mathbb{C}}\bigl(1_{\mathbb{C}}\tau\bigr)
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}) \\
&= (a^{-1})_{\mathbb{C}}\bigl((a^{-1}a)_{\mathbb{C}}\tau\bigr)
   &&(\because\ \mathbb{R}\ \text{で}\ a^{-1}a = 1) \\
&= (a^{-1})_{\mathbb{C}}\bigl(((a^{-1})_{\mathbb{C}}a_{\mathbb{C}})\tau\bigr)
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a^{-1},\ b \to a)\ \text{を右辺から左辺へ}) \\
&= (a^{-1})_{\mathbb{C}}\bigl((a^{-1})_{\mathbb{C}}(a_{\mathbb{C}}\tau)\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= (a^{-1})_{\mathbb{C}}\bigl((a^{-1})_{\mathbb{C}}\,\mathrm{tr}(V^{(-)})\bigr)
   &&(\because\ \text{Step 1 の第一の鎖を右辺から左辺へ}) \\
&= (a^{-1})_{\mathbb{C}}\bigl((a^{-1})_{\mathbb{C}}r_{\mathbb{C}}\bigr)
   &&(\because\ \text{準備の}\ \mathrm{tr}(V^{(-)}) = r_{\mathbb{C}}) \\
&= (a^{-1})_{\mathbb{C}}(a^{-1}r)_{\mathbb{C}}
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a^{-1},\ b \to r)) \\
&= \bigl(a^{-1}(a^{-1}r)\bigr)_{\mathbb{C}}
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a^{-1},\ b \to a^{-1}r))
\end{aligned}`,
      ),
      paragraph([
        math(String.raw`q := a^{-1}(a^{-1}r)`),
        " は正の実数 ",
        math(String.raw`a^{-1}, r`),
        " の積なので ",
        math(String.raw`q \in \mathbb{R}_{>0}`),
        "（",
        ref("real_inverse_of_positive_is_positive"),
        "、",
        ref("real_product_of_positives_is_positive"),
        "）であり、",
        math(String.raw`w = q_{\mathbb{C}} = (q, 0) \neq (0, 0)`),
        "（",
        ref("inclusion_rr_to_cc"),
        "、",
        ref("definition_of_cc"),
        " の元の等号は成分ごと）である。よって ",
        ref("complex_numbers_form_a_field"),
        " の逆元 ",
        math(String.raw`w^{-1} \in \mathbb{C}`),
        " がある。次に",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c^2w
&= (c^{1}c)\,w
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 1)) \\
&= \bigl((c^{0}c)\,c\bigr)\,w
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 0)) \\
&= \bigl((1_{\mathbb{C}}\,c)\,c\bigr)\,w
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{0} := 1_{\mathbb{C}}\ (z \to c)) \\
&= (cc)\,w
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}) \\
&= (cc)\bigl(c^{-1}t_{\mathbb{C}}\bigr)
   &&(\because\ \text{Step 3 の第二の鎖}) \\
&= c\bigl(c(c^{-1}t_{\mathbb{C}})\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= c\bigl((cc^{-1})t_{\mathbb{C}}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= c\bigl(1_{\mathbb{C}}t_{\mathbb{C}}\bigr)
   &&(\because\ c^{-1}\ \text{は}\ c\ \text{の逆元。}\blkref{complex_numbers_form_a_field}) \\
&= c\,t_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}) \\
&= \mathrm{tr}\bigl(V^{(-)}\bigr)
   &&(\because\ \text{Step 3 の第一の鎖を右辺から左辺へ}) \\
&= a_{\mathbb{C}}\,\tau
   &&(\because\ \text{Step 1 の第一の鎖}) \\
&= a_{\mathbb{C}}\bigl(1_{\mathbb{C}}\tau\bigr)
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}) \\
&= a_{\mathbb{C}}\bigl((aa^{-1})_{\mathbb{C}}\tau\bigr)
   &&(\because\ \mathbb{R}\ \text{で}\ aa^{-1} = 1) \\
&= a_{\mathbb{C}}\bigl((a_{\mathbb{C}}(a^{-1})_{\mathbb{C}})\tau\bigr)
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to a^{-1})\ \text{を右辺から左辺へ}) \\
&= a_{\mathbb{C}}\bigl(a_{\mathbb{C}}((a^{-1})_{\mathbb{C}}\tau)\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= a_{\mathbb{C}}\bigl(a_{\mathbb{C}}((a^{-1})_{\mathbb{C}}\tau')\bigr)
   &&(\because\ \text{Step 2 を右辺から左辺へ}) \\
&= a_{\mathbb{C}}\bigl(a_{\mathbb{C}}w\bigr)
   &&(\because\ \text{Step 1 の第二の鎖を右辺から左辺へ}) \\
&= (a_{\mathbb{C}}a_{\mathbb{C}})w
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= (aa)_{\mathbb{C}}\,w
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to a)) \\
&= (a^2)_{\mathbb{C}}\,w
   &&(\because\ \blkref{square_of_real_number_is_product}\ (r \to a)\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph(["であるから、"]),
      displayMath(
        String.raw`\begin{aligned}
c^2
&= c^2\,1_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}) \\
&= c^2\bigl(ww^{-1}\bigr)
   &&(\because\ w^{-1}\ \text{は}\ w\ \text{の逆元。}\blkref{complex_numbers_form_a_field}) \\
&= (c^2w)\,w^{-1}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= \bigl((a^2)_{\mathbb{C}}w\bigr)w^{-1}
   &&(\because\ \text{上の鎖}) \\
&= (a^2)_{\mathbb{C}}\bigl(ww^{-1}\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= (a^2)_{\mathbb{C}}\,1_{\mathbb{C}}
   &&(\because\ w^{-1}\ \text{は}\ w\ \text{の逆元。}\blkref{complex_numbers_form_a_field}) \\
&= (a^2)_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field})
\end{aligned}`,
      ),
      paragraph([
        "Step 5（符号の確定）。",
        math(String.raw`t \in \mathbb{R}_{>0}`),
        " の ",
        math(String.raw`\mathbb{R}`),
        " の逆数を ",
        math(String.raw`t^{-1} \in \mathbb{R}_{>0}`),
        " と書き、",
        math(String.raw`\rho := rt^{-1} \in \mathbb{R}_{>0}`),
        "（正の実数の積。",
        ref("real_inverse_of_positive_is_positive"),
        "、",
        ref("real_product_of_positives_is_positive"),
        "）と置く。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c
&= c\,1_{\mathbb{C}}
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}) \\
&= c\,(tt^{-1})_{\mathbb{C}}
   &&(\because\ \mathbb{R}\ \text{で}\ tt^{-1} = 1) \\
&= c\bigl(t_{\mathbb{C}}(t^{-1})_{\mathbb{C}}\bigr)
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to t,\ b \to t^{-1})\ \text{を右辺から左辺へ}) \\
&= \bigl(c\,t_{\mathbb{C}}\bigr)(t^{-1})_{\mathbb{C}}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{の積の結合律}) \\
&= \mathrm{tr}\bigl(V^{(-)}\bigr)(t^{-1})_{\mathbb{C}}
   &&(\because\ \text{Step 3 の第一の鎖を右辺から左辺へ}) \\
&= r_{\mathbb{C}}(t^{-1})_{\mathbb{C}}
   &&(\because\ \text{準備の}\ \mathrm{tr}(V^{(-)}) = r_{\mathbb{C}}) \\
&= (rt^{-1})_{\mathbb{C}}
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to r,\ b \to t^{-1})) \\
&= \rho_{\mathbb{C}}
   &&(\because\ \rho\ \text{の定義})
\end{aligned}`,
      ),
      paragraph(["であり、"]),
      displayMath(
        String.raw`\begin{aligned}
(\rho\rho, 0)
&= (\rho\rho)_{\mathbb{C}}
   &&(\because\ \blkref{inclusion_rr_to_cc}) \\
&= \rho_{\mathbb{C}}\,\rho_{\mathbb{C}}
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to \rho,\ b \to \rho)\ \text{を右辺から左辺へ}) \\
&= cc
   &&(\because\ \text{上の鎖の}\ c = \rho_{\mathbb{C}}) \\
&= (1_{\mathbb{C}}\,c)\,c
   &&(\because\ 1_{\mathbb{C}}\ \text{は乗法の単位元。}\blkref{complex_numbers_form_a_field}\ \text{を右辺から左辺へ}) \\
&= (c^{0}c)\,c
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{0} := 1_{\mathbb{C}}\ (z \to c)\ \text{を右辺から左辺へ}) \\
&= c^{1}c
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 0)\ \text{を右辺から左辺へ}) \\
&= c^2
   &&(\because\ \blkref{def_power_of_complex_number}\ \text{の}\ z^{m+1} := z^{m}z\ (z \to c,\ m \to 1)\ \text{を右辺から左辺へ}) \\
&= (a^2)_{\mathbb{C}}
   &&(\because\ \text{Step 4}) \\
&= (aa)_{\mathbb{C}}
   &&(\because\ \blkref{square_of_real_number_is_product}\ (r \to a)) \\
&= (aa, 0)
   &&(\because\ \blkref{inclusion_rr_to_cc})
\end{aligned}`,
      ),
      paragraph([
        "なので、",
        ref("definition_of_cc"),
        " の元の等号は成分ごとであることから ",
        math(String.raw`\rho\rho = aa`),
        " であり、",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\rho^2
&= \rho\rho
   &&(\because\ \blkref{square_of_real_number_is_product}\ (r \to \rho)) \\
&= aa
   &&(\because\ \text{上の}\ \rho\rho = aa) \\
&= a^2
   &&(\because\ \blkref{square_of_real_number_is_product}\ (r \to a)\ \text{を右辺から左辺へ})
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\rho, a \in \mathbb{R}_{>0}`),
        " なので ",
        ref("positive_real_square_injective"),
        "（",
        math(String.raw`a \to \rho,\ b \to a`),
        "）より ",
        math(String.raw`\rho = a`),
        " である。よって",
      ]),
      displayMath(
        String.raw`\begin{aligned}
c
&= \rho_{\mathbb{C}}
   &&(\because\ \text{上の鎖}) \\
&= a_{\mathbb{C}}
   &&(\because\ \rho = a) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}
   &&(\because\ a\ \text{の定義}) \\
&= \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{の}\ s_2 = \sinh 2K_2)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}
&= c\,\hat{V}'
   &&(\because\ \blkref{V_minus_eq_c_hat_Vprime}) \\
&= \bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\bigr)_{\mathbb{C}}\,\hat{V}'
   &&(\because\ \text{上の鎖})
\end{aligned}`,
      ),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの note_evenEigen_009_…_017_claim_constant_c_value を、(+) の側の constant_c_value_even_sector と同じ証明（tr(V)・tr(V^{-1}) を τ・τ′ で表し、符号反転共役 U で τ′ = τ を示して c^2 = (a^2)_C を出し、tr(V^{(-)}) > 0 と tr(V̂') > 0 から符号を決める）で書いた。U による S_1^{(-)} の符号反転は sign_flip_conjugation_minus、S_2 の符号反転は sign_flip_conjugation を引く。証明は θ̃_μ・θ_μ の個別の値も ε̂_μ の符号も使わず、trace_of_hat_Vprime の t = Π_μ 2cosh(ε̂_μ/2) > 0 だけを使うので、e(0) の符号によらず、臨界点 e(0) = 0 でも通る。"] },
  },
  {
    id: "minus_sector_definition_hat_Lambda_epsilon",
    kind: "definition",
    title: { tex: String.raw`\hat\Lambda_\epsilon` },
    labels: ["def_hat_Lambda_epsilon"],
    lean: ["Ising2D.HatFermiSetup.minusLambda", "Ising2D.HatFermiSetup.minusLambda_eq_explicit_sum"],
    statement: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " に対して",
      ]),
      displayMath(
        String.raw`\hat\Lambda_\epsilon := (2\sinh 2K_2)^{M_{\mathrm{col}}/2}
\exp\!\left(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu
\left(\epsilon_\mu - \tfrac{1}{2}\right)\right) \in \mathbb{R}`,
      ),
      paragraph([
        "と定める（",
        math(String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        " は ",
        ref("def_second_transfer_matrix_prefactor"),
        " のもの、",
        math(String.raw`\hat\varepsilon_\mu \in \mathbb{R}`),
        " は ",
        ref("def_hat_Vprime"),
        " の符号つきの値で、零モード ",
        math(String.raw`\mu = M_{\mathrm{col}}`),
        " では ",
        math(String.raw`e(0)`),
        " である）。",
      ]),
    ],
    proof: [],
    conversion: { status: "added", notes: ["2026-12-13: 主張 eigenvalues_of_V_minus の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。"] },
  },
  {
    id: "minus_sector_theorem_eigenvalues_of_V_minus",
    kind: "theorem",
    standing: "mainTheorem",
    title: { tex: String.raw`V^{(-)} \text{ の固有値}` },
    labels: ["eigenvalues_of_V_minus"],
    lean: ["Ising2D.HatFermiSetup.eigenvalues_VMinus", "Ising2D.HatFermiSetup.eigenvalues_VMinus_of_prefactor", "Ising2D.HatFermiSetup.minusLambda_smul_Qproj_mulVec_of_eigenvalue", "Ising2D.HatFermiSetup.Qproj_mulVec_eq_zero_of_ne_eigenvalue", "Ising2D.HatFermiSetup.colVec_eq_Qproj_mul_of_zero", "Ising2D.HatFermiSetup.exists_minusLambda_eq_of_eigenvalue", "Ising2D.HatFermiSetup.eigenvalues_VMinus_of_setup"],
    statement: [
      paragraph([
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " とし、",
        ref("def_hat_Lambda_epsilon"),
        " の ",
        math(String.raw`\hat\Lambda_\epsilon \in \mathbb{R}`),
        " と ",
        ref("def_hat_joint_eigenprojector"),
        " の ",
        math(String.raw`\hat{Q}_\epsilon`),
        " について",
      ]),
      displayMath(
        String.raw`V^{(-)}\hat{Q}_\epsilon
= \hat{Q}_\epsilon V^{(-)}
= \hat\Lambda_\epsilon \hat{Q}_\epsilon`,
      ),
      paragraph([
        "が成り立つ（左右どちらから掛けても同じ。右辺は、実数 ",
        math(String.raw`\hat\Lambda_\epsilon`),
        " を ",
        ref("inclusion_rr_to_cc"),
        " で ",
        math(String.raw`\mathbb{C}`),
        " の元 ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " にして掛けた行列である）。",
        math(String.raw`V^{(-)}`),
        " の固有値（",
        ref("def_eigenvalue"),
        "）はどれも、ある ",
        math(String.raw`\epsilon`),
        " の ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " に等しい。",
      ]),
    ],
    proof: [
      paragraph([
        math(String.raw`a := (2s_2)^{M_{\mathrm{col}}/2} \in \mathbb{R}_{>0}`),
        "（等号は ",
        ref("def_indexed_hyperbolic_abbreviations"),
        "（添字 ",
        math(String.raw`i \to 2`),
        "）の ",
        math(String.raw`s_2 = \sinh 2K_2`),
        " による ",
        math(String.raw`(2s_2)^{M_{\mathrm{col}}/2} = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}`),
        "、所属は ",
        ref("def_second_transfer_matrix_prefactor"),
        "）と書く。",
        math(String.raw`a > 0`),
        " なので ",
        math(String.raw`a \neq 0`),
        " であり、",
        ref("inclusion_rr_to_cc_is_injective"),
        " より ",
        math(String.raw`a_{\mathbb{C}} \neq 0_{\mathbb{C}}`),
        " である。",
        ref("constant_c_value_odd_sector"),
        " より ",
        math(String.raw`V^{(-)} = a_{\mathbb{C}}\hat{V}'`),
        " である。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
V^{(-)}\hat{Q}_\epsilon
&= (a_{\mathbb{C}}\hat{V}')\hat{Q}_\epsilon
   &&(\because\ \blkref{constant_c_value_odd_sector}) \\
&= a_{\mathbb{C}}(\hat{V}'\hat{Q}_\epsilon)
   &&(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (a \to a_{\mathbb{C}},\ A \to \hat{V}',\ B \to \hat{Q}_\epsilon)) \\
&= a_{\mathbb{C}}\bigl((\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\hat{Q}_\epsilon\bigr)
   &&(\because\ \blkref{eigenvalues_of_hat_Vprime}\ \text{の}\ \hat{V}'\hat{Q}_\epsilon = (\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\hat{Q}_\epsilon) \\
&= \bigl(a_{\mathbb{C}}(\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\bigr)\hat{Q}_\epsilon
   &&(\because\ \blkref{scalar_multiple_is_associative}\ (a \to a_{\mathbb{C}},\ b \to (\exp(\hat{g}(\epsilon)))_{\mathbb{C}},\ A \to \hat{Q}_\epsilon)) \\
&= \bigl(a\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to \exp(\hat{g}(\epsilon)))) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ a\ \text{の置き方}) \\
&= \Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ \blkref{def_hat_g_epsilon}\ \text{の}\ \hat{g}(\epsilon)\ \text{の定義}) \\
&= \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{の}\ s_2 = \sinh 2K_2) \\
&= (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ \blkref{def_hat_Lambda_epsilon}\ \text{の}\ \hat\Lambda_\epsilon\ \text{の定義})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon V^{(-)}
&= \hat{Q}_\epsilon(a_{\mathbb{C}}\hat{V}')
   &&(\because\ \blkref{constant_c_value_odd_sector}) \\
&= a_{\mathbb{C}}(\hat{Q}_\epsilon\hat{V}')
   &&(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (a \to a_{\mathbb{C}},\ A \to \hat{Q}_\epsilon,\ B \to \hat{V}')) \\
&= a_{\mathbb{C}}\bigl((\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\hat{Q}_\epsilon\bigr)
   &&(\because\ \blkref{eigenvalues_of_hat_Vprime}\ \text{の}\ \hat{Q}_\epsilon\hat{V}' = (\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\hat{Q}_\epsilon) \\
&= \bigl(a_{\mathbb{C}}(\exp(\hat{g}(\epsilon)))_{\mathbb{C}}\bigr)\hat{Q}_\epsilon
   &&(\because\ \blkref{scalar_multiple_is_associative}\ (a \to a_{\mathbb{C}},\ b \to (\exp(\hat{g}(\epsilon)))_{\mathbb{C}},\ A \to \hat{Q}_\epsilon)) \\
&= \bigl(a\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ \blkref{real_inclusion_preserves_product}\ (a \to a,\ b \to \exp(\hat{g}(\epsilon)))) \\
&= \bigl((2s_2)^{M_{\mathrm{col}}/2}\exp(\hat{g}(\epsilon))\bigr)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ a\ \text{の置き方}) \\
&= \Bigl((2s_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ \blkref{def_hat_g_epsilon}\ \text{の}\ \hat{g}(\epsilon)\ \text{の定義}) \\
&= \Bigl((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\Bigl(\sum_{\mu=1}^{M_{\mathrm{col}}} \hat\varepsilon_\mu\left(\epsilon_\mu - \tfrac{1}{2}\right)\Bigr)\Bigr)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ \blkref{def_indexed_hyperbolic_abbreviations}\ (i \to 2)\ \text{の}\ s_2 = \sinh 2K_2) \\
&= (\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon
   &&(\because\ \blkref{def_hat_Lambda_epsilon}\ \text{の}\ \hat\Lambda_\epsilon\ \text{の定義})
\end{aligned}`,
      ),
      paragraph([
        "固有値がどれもある ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}}`),
        " に等しいこと。",
        math(String.raw`\lambda \in \mathbb{C}`),
        " を ",
        math(String.raw`V^{(-)}`),
        " の固有値（",
        ref("def_eigenvalue"),
        "）とし、",
        math(String.raw`x`),
        " を ",
        math(String.raw`\lambda`),
        " に属する固有ベクトル（",
        ref("def_eigenvector"),
        "。",
        math(String.raw`x \neq O`),
        " かつ ",
        math(String.raw`V^{(-)}x = \lambda x`),
        "）とする。",
        math(String.raw`O \in \mathrm{Mat}(2^{M_{\mathrm{col}}},1,\mathbb{C})`),
        " は ",
        ref("def_zero_matrix"),
        " の零行列（零ベクトル）である。各 ",
        math(String.raw`\epsilon`),
        " について",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\hat\Lambda_\epsilon)_{\mathbb{C}}\left(\hat{Q}_\epsilon x\right)
&= \left((\hat\Lambda_\epsilon)_{\mathbb{C}}\hat{Q}_\epsilon\right)x
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ A \to \hat{Q}_\epsilon,\ B \to x)\ \text{を右辺から左辺へ}\right) \\
&= \left(\hat{Q}_\epsilon V^{(-)}\right)x
   \quad (\because \text{上の第二の鎖を右辺から左辺へ}) \\
&= \hat{Q}_\epsilon\left(V^{(-)}x\right)
   \quad \left(\because\ \blkref{mat_mult_associative}\ (m,n,p \to 2^{M_{\mathrm{col}}},\ q \to 1,\ A \to \hat{Q}_\epsilon,\ B \to V^{(-)},\ C \to x)\right) \\
&= \hat{Q}_\epsilon\left(\lambda x\right)
   \quad (\because V^{(-)}x = \lambda x) \\
&= \lambda\left(\hat{Q}_\epsilon x\right)
   \quad \left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ a \to \lambda,\ A \to \hat{Q}_\epsilon,\ B \to x)\right)
\end{aligned}`,
      ),
      paragraph([
        "である。全ての ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}} \neq \lambda`),
        " と仮定して矛盾を導く。",
        math(String.raw`\epsilon`),
        " を任意に取り、",
        math(String.raw`d_\epsilon := (\hat\Lambda_\epsilon)_{\mathbb{C}} - \lambda \in \mathbb{C}`),
        "（",
        ref("def_complex_difference"),
        "）とおく。",
        ref("complex_numbers_form_a_field"),
        " の加法の群構造より ",
        math(String.raw`d_\epsilon = 0`),
        " なら ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}} = d_\epsilon + \lambda = \lambda`),
        " となるので ",
        math(String.raw`d_\epsilon \neq 0`),
        " であり、同じ主張の逆元の存在より ",
        math(String.raw`d_\epsilon^{-1}d_\epsilon = 1_{\mathbb{C}}`),
        " を満たす ",
        math(String.raw`d_\epsilon^{-1} \in \mathbb{C}`),
        " がある。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
d_\epsilon\left(\hat{Q}_\epsilon x\right)
&= \left((\hat\Lambda_\epsilon)_{\mathbb{C}} - \lambda\right)\left(\hat{Q}_\epsilon x\right)
   \quad (\because d_\epsilon\text{ の置き方}) \\
&= (\hat\Lambda_\epsilon)_{\mathbb{C}}\left(\hat{Q}_\epsilon x\right) - \lambda\left(\hat{Q}_\epsilon x\right)
   \quad \left(\because\ \blkref{difference_of_scalar_multiples_of_one_matrix}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ a \to (\hat\Lambda_\epsilon)_{\mathbb{C}},\ b \to \lambda,\ A \to \hat{Q}_\epsilon x)\ \text{を右辺から左辺へ}\right) \\
&= \lambda\left(\hat{Q}_\epsilon x\right) - \lambda\left(\hat{Q}_\epsilon x\right)
   \quad (\because \text{上の鎖の両端の等式}\ (\hat\Lambda_\epsilon)_{\mathbb{C}}(\hat{Q}_\epsilon x) = \lambda(\hat{Q}_\epsilon x)) \\
&= O
   \quad \left(\because\ \blkref{matrix_difference_zero_iff_equal}\ \text{の}\ \Leftarrow\ (m \to 2^{M_{\mathrm{col}}},\ p \to 1,\ A, B \to \lambda(\hat{Q}_\epsilon x))\right)
\end{aligned}`,
      ),
      paragraph(["である。だから"]),
      displayMath(
        String.raw`\begin{aligned}
\hat{Q}_\epsilon x
&= 1_{\mathbb{C}}\left(\hat{Q}_\epsilon x\right)
   \quad \left(\because\ \blkref{scalar_multiple_by_one}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to \hat{Q}_\epsilon x)\ \text{を右辺から左辺へ}\right) \\
&= \left(d_\epsilon^{-1}d_\epsilon\right)\left(\hat{Q}_\epsilon x\right)
   \quad (\because d_\epsilon^{-1}d_\epsilon = 1_{\mathbb{C}}\ \text{を右辺から左辺へ}) \\
&= d_\epsilon^{-1}\left(d_\epsilon\left(\hat{Q}_\epsilon x\right)\right)
   \quad \left(\because\ \blkref{scalar_multiple_is_associative}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ a \to d_\epsilon^{-1},\ b \to d_\epsilon,\ A \to \hat{Q}_\epsilon x)\ \text{を右辺から左辺へ}\right) \\
&= d_\epsilon^{-1}O
   \quad (\because \text{上の鎖}\ d_\epsilon(\hat{Q}_\epsilon x) = O) \\
&= O
   \quad \left(\because\ \blkref{scalar_multiple_of_zero_matrix}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ a \to d_\epsilon^{-1})\right)
\end{aligned}`,
      ),
      paragraph([
        "である。",
        math(String.raw`\epsilon`),
        " は任意だったので、全ての ",
        math(String.raw`\epsilon`),
        " について ",
        math(String.raw`\hat{Q}_\epsilon x = O`),
        " である。",
        math(String.raw`\epsilon \in \{0,1\}^{\hat{\mathcal{M}}}`),
        " で添字付けられた和は ",
        ref("def_sum_over_binary_words"),
        "（",
        math(String.raw`m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}}`),
        "）による。",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x &= Ix
   \quad \left(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ A \to x)\ \text{を右辺から左辺へ}\right) \\
&= \left(\sum_{\epsilon}\hat{Q}_\epsilon\right)x
   \quad (\because \blkref{hat_joint_eigenspace_decomposition}\text{ (2) を右辺から左辺へ}) \\
&= \sum_{\epsilon}\hat{Q}_\epsilon x
   \quad \left(\because\ \blkref{sum_over_binary_words_distributes_in_left_factor}\ (m,n \to 2^{M_{\mathrm{col}}},\ p \to 1,\ r \to M_{\mathrm{col}},\ X_\epsilon \to \hat{Q}_\epsilon,\ C \to x)\right) \\
&= \hat{Q}_{(1,\dots,1)}x
   \quad \left(\because\ \blkref{sum_over_binary_words_with_one_nonzero_term}\ (m \to 2^{M_{\mathrm{col}}},\ n \to 1,\ r \to M_{\mathrm{col}},\ \epsilon' \to (1,\dots,1),\ B_\epsilon \to \hat{Q}_\epsilon x)\text{。前提は上で示した }\hat{Q}_\epsilon x = O\right) \\
&= O
   \quad (\because \text{上で示した}\ \hat{Q}_\epsilon x = O\ (\epsilon \to (1,\dots,1)))
\end{aligned}`,
      ),
      paragraph([
        "となり、",
        math(String.raw`x \neq O`),
        " に反する。よって ",
        math(String.raw`(\hat\Lambda_\epsilon)_{\mathbb{C}} = \lambda`),
        " を満たす ",
        math(String.raw`\epsilon`),
        " がある。",
      ]),
    ],
    conversion: { status: "added", notes: [MOVED_FROM_INTEGER_NOTE + " ノートの note_evenEigen_010_…_018_claim_eigenvalues_of_V（と、この経路の章の目的を述べた注意 note_evenEigen_010_…_000_remark_overview）を、(+) の側の eigenvalues_of_V_plus の (1) と同じ証明で書いた。(+) の側の (2)（最大・最小の固有値）は γ(θ̃_μ) > 0 を使うが、(−) の側の零モードの ε̂_{M_col} = e(0) は負にもなるので、ここには置かなかった。最大固有値と ε の固有値（選択則）は、後の章で扱う。"] },
  },
]);
