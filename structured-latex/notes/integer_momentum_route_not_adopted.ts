import { defineNotes, paragraph, math, displayMath, ref } from "../schema.ts";
import type { Label } from "../schema.ts";

// 整数運動量の経路のうち、本文に採らなかったもの。文書本体ではない。
//
// 整数運動量 θ_μ = 2πμ/M による Fourier 変換から、フェルミオン・V'・V の固有値へ進む経路は、境界項が +Y_M Z_1 の
// (−) セクターの対角化として本文に採った（章 eigenvalue_problem_minus_sector_diagonalization。μ = 1,…,M の記法で、
// def_theta_integer_momentum・def_integer_momentum_hatZ・def_integer_momentum_hatY から eigenvalues_of_V_minus まで）。
// (+) セクターは半整数運動量 θ̃_μ = 2π(μ−1/2)/M（e^{-iMθ̃_μ} = −1）の経路で本文に閉じている。
// 本文へ移したノートの、もとの本文にあったときの labels: anticommutator_of_hat_Z_and_hat_Y, recover_Z_Y_from_hatZ_hatY, def_fermi, anticommutator_of_psi, commutation_V_psi, def_Vprime, action_of_T_Vprime_on_psi, T_Vprime_fixes_hatZ_hatY_when_gamma2_zero, T_V_eq_T_Vprime_on_hatZ_hatY, T_V_eq_T_Vprime, V_eq_Vprime, def_number_operator, number_operator_idempotent, number_operators_commute, trace_of_number_operator_product, joint_eigenspace_decomposition, eigenvalues_of_Vprime, trace_of_Vprime, V_is_positive_definite, constant_c_value, eigenvalues_of_V
// 残りのノートの〔ラベル〕は、もとの本文にあったときのラベルの記録のままにしてある。
//
// このノートに残すのは、その章にも (+) の側の章にも同じ中身が無いブロックだけで、各ブロックの冒頭に残す理由を書いた。
// もとは content/ の 004・008・013 章にあった本文ブロックで、内容はそのまま運んだ。退避したラベルへの参照は〔ラベル〕
// という文字列に置き換えてあり、古い記法（μ ∈ {−M,…,−1,1,…,M}、j = 1 の係数だけ符号を変えた Ẑ^{(±)}_μ）のままである。
// 〔def_hatZ_pm〕・〔def_hatY〕は本文の def_integer_momentum_hatZ・def_integer_momentum_hatY に当たる（本文は境界の符号を
// Ẑ_μ に入れず、j = 1 の係数も +1 で定める）。各ノートの targets は、本文の半整数運動量側で対応するブロックである。

const NOT_ADOPTED = paragraph<Label>([
  "【本文に採らなかった、整数運動量の経路の残り。整数運動量の Fourier 変換は、境界項 +Y_M Z_1 をもつ (−) セクターの対角化として",
  "本文の章「ε の固有値 −1 の側の V^{(−)} とその対角化」に採った。ここに残すのは、その章にも (+) の側の章にも同じ中身が無いものである。】",
]);

const KEEP_H_VIA_FOURIER = paragraph<Label>([
  "残す理由: 本文は H_1^{(−)}, H_2 を Ẑ_μ, Ŷ_μ で書き直さず、サイトごとの交換関係から ",
  ref("commutator_of_H_minus_and_hat_Z_Y"),
  " を直接示す。(+) の側も同じで、H_1^{(+)}, H_2 を Fourier 変換した行列で表す主張は本文に無い。",
]);

const KEEP_CLIFFORD = paragraph<Label>([
  "残す理由: ",
  ref("def_T_g"),
  " の共役写像を定める行列を、クリフォード群に限らず可逆行列全体から取る理由の記録である。V_2 がクリフォード群に入らないので、",
  "限ると T_{V_2} が定義できない。本文は初めから可逆行列全体を取り、クリフォード群を使わない。",
]);

const KEEP_INJECTIVITY = paragraph<Label>([
  "残す理由: 本文の ",
  ref("V_plus_eq_c_check_Vprime"),
  "・",
  ref("V_minus_eq_c_hat_Vprime"),
  " は、共役作用が等しいことから V'^{-1}V がすべての行列と可換であることを出し、",
  ref("centralizer_is_scalar"),
  " で定数倍を得る。可逆行列全体と可換な可逆行列の主張と、T の定数倍を除いた単射性の一般の主張（両向き）は、本文のどの証明も使わない。",
]);

const KEEP_WHY_MINUS_ONLY = paragraph<Label>([
  "残す理由: (+) の側に整数運動量を採らない理由の記録である。(−) の側の [H_2, Ẑ_μ] = −2Ŷ_μ は本文の ",
  ref("commutator_of_H_minus_and_hat_Z_Y"),
  " (C) にあるが、境界の符号を変えた (+) の側でこの交換関係が閉じないことは本文に無い（(+) の側は ",
  ref("commutator_of_H_and_check_Z_Y"),
  " で半整数運動量を使う）。",
]);

export default defineNotes([
  {
    id: "note_evensector_007_claim_H1_H2_via_check_Z_Y_integer_route_transfer_matrix_012_claim_H1_H2_via_hatZ_hatY",
    targets: ["def_H1_plus", "def_H2"],
    title: { tex: String.raw`H_1^{(\pm)}, H_2 \text{ を } \hat{Z}, \hat{Y} \text{ で表す}` },
    origin: { path: "_old/typst/parts/004_転送行列/011_claim_H1_H2をZhat_Yhatで表す.typ", ordinal: 12 },
    body: [
      NOT_ADOPTED,
      KEEP_H_VIA_FOURIER,
      paragraph(["（もと content/004_transfer_matrix.ts の主張ブロック transfer_matrix_012_claim_H1_H2_via_hatZ_hatY。labels: H1_H2_via_hatZ_hatY。以下は本文にあったときの内容のまま。）"]),
      displayMath(String.raw`\begin{aligned}
H_1^{(\pm)} &= \frac{1}{M} \sum_{j=1}^{M}
  \hat{Y}_j\, \hat{Z}_{-j}^{(\pm)}\,
  \exp\!\left(-i\frac{2\pi j}{M}\right) \\
H_2 &= \frac{1}{M} \sum_{j=1}^{M} \hat{Z}_{-j}^{(-)}\, \hat{Y}_j
\end{aligned}`),
      paragraph(["証明."]),
      paragraph([math(String.raw`H_1^{(\pm)}`), " について、"]),
      displayMath(String.raw`\begin{aligned}
(\text{右辺})
&= \frac{1}{M}\sum_{j\in\{1,\dots,M\}}\hat{Y}_j\,\hat{Z}_{-j}^{(\pm)}\,\exp\!\left(-i\frac{2\pi j}{M}\right) &&(\because\ \text{主張の右辺を書き下したもの}) \\
&= \frac{1}{M}\sum_{j\in\{1,\dots,M\}}
\overbrace{\left(\sum_{k_1=1}^M \exp\!\left(-i k_1\frac{2\pi j}{M}\right)Y_{k_1}\right)}^{\hat{Y}_j}\,
\overbrace{\left(\sum_{k_2=1}^M\begin{cases}1 & (k_2\neq 1)\\ \mp 1 & (k_2=1)\end{cases}\exp\!\left(-i k_2\frac{2\pi(-j)}{M}\right)Z_{k_2}\right)}^{\hat{Z}_{-j}^{(\pm)}}\,
\exp\!\left(-i\frac{2\pi j}{M}\right) &&(\because\ \hat{Y}_j,\ \hat{Z}_{-j}^{(\pm)}\ \text{の定義 }\text{〔def\_hatY〕},\ \text{〔def\_hatZ\_pm〕}\text{ の展開}) \\
&= \frac{1}{M}\sum_{j\in\{1,\dots,M\}}\sum_{k_1,k_2=1}^M
\left(\exp\!\left(-i k_1\frac{2\pi j}{M}\right)Y_{k_1}\right)
\left(\begin{cases}1 & (k_2\neq 1)\\ \mp 1 & (k_2=1)\end{cases}\exp\!\left(-i k_2\frac{2\pi(-j)}{M}\right)Z_{k_2}\right)
\exp\!\left(-i\frac{2\pi j}{M}\right) &&(\because\ \text{有限和どうしの積は二重和である（分配律）}) \\
&= \frac{1}{M}\sum_{j\in\{1,\dots,M\}}\sum_{k_1,k_2=1}^M
\begin{cases}1 & (k_2\neq 1)\\ \mp 1 & (k_2=1)\end{cases}
\exp\!\left(-i k_1\frac{2\pi j}{M}\right)\exp\!\left(-i k_2\frac{2\pi(-j)}{M}\right)\exp\!\left(-i\frac{2\pi j}{M}\right)
(Y_{k_1}Z_{k_2}) &&(\because\ \text{複素数の積の可換性と結合律（符号と exp を前へ、}YZ\text{ を後ろへ移した）}) \\
&= \frac{1}{M}\sum_{j\in\{1,\dots,M\}}\sum_{k_1,k_2=1}^M
\begin{cases}1 & (k_2\neq 1)\\ \mp 1 & (k_2=1)\end{cases}
\exp\!\left(-i\frac{2\pi j}{M}(k_1-k_2+1)\right)(Y_{k_1}Z_{k_2}) &&(\because\ \exp a\cdot\exp b=\exp(a+b)) \\
&= \frac{1}{M}\sum_{k_1,k_2=1}^M
\begin{cases}1 & (k_2\neq 1)\\ \mp 1 & (k_2=1)\end{cases}
\left(\sum_{j\in\{1,\dots,M\}}\exp\!\left(-(k_1-k_2+1)\,i\frac{2\pi j}{M}\right)\right)(Y_{k_1}Z_{k_2}) &&(\because\ \text{有限和の順序交換と、}j\text{ に依らない因子を和の外へ出すこと}) \\
&= \frac{1}{M}\sum_{k_1,k_2=1}^M
\begin{cases}1 & (k_2\neq 1)\\ \mp 1 & (k_2=1)\end{cases}
M\,\delta^M_{-(k_1-k_2+1),\,0}(Y_{k_1}Z_{k_2}) &&(\because\ \blkref{exp_sum}) \\
&= \frac{1}{M}\sum_{\substack{k_1,k_2\in\{1,\dots,M\}\\ -(k_1-k_2+1)\equiv 0 \pmod{M}}}
\begin{cases}1 & (k_2\neq 1)\\ \mp 1 & (k_2=1)\end{cases}
M(Y_{k_1}Z_{k_2}) &&(\because\ \delta^M\ \text{が } 0 \text{ を与える項が落ちること}) \\
&= \frac{1}{M}\sum_{\substack{k_1\in\{1,\dots,M\}\\ k_2\in\{2,\dots,M\}\\ -(k_1-k_2+1)\equiv 0 \pmod{M}}} M(Y_{k_1}Z_{k_2})
+ \frac{1}{M}\sum_{\substack{k_1\in\{1,\dots,M\}\\ -k_1\equiv 0 \pmod{M}}} \mp M(Y_{k_1}Z_1) &&(\because\ k_2=1\ \text{の項とそれ以外（}k_2\in\{2,\dots,M\}\text{）の項へ和を分けた}) \\
&= (Y_1 Z_2 + Y_2 Z_3 + \cdots + Y_{M-1}Z_M) + (\mp Y_M Z_1) &&(\because\ \text{下記のとおり第 1 項は } k_1=k_2-1\text{、第 2 項は } k_1=M \text{ に限ること、および } \tfrac{1}{M}\cdot M=1) \\
&= H_1^{(\pm)} &&(\because\ \blkref{def_H1_plus}\ \text{（上の符号）と、その境界項の符号を反転した行列（下の符号）})
\end{aligned}`),
      paragraph(["ここで第 1 項は、", math(String.raw`k_1\in\{1,\dots,M\}`), "、", math(String.raw`k_2\in\{2,\dots,M\}`), "、", math(String.raw`-(k_1-k_2+1)\equiv 0 \pmod{M}`), " すなわち ", math(String.raw`k_1\equiv k_2-1 \pmod{M}`), " より ", math(String.raw`k_2-1\in\{1,\dots,M-1\}`), " かつ ", math(String.raw`k_1=k_2-1`), " に限る（", math(String.raw`\{1,\dots,M-1\}`), " の範囲で合同を満たす ", math(String.raw`k_1`), " は一意）。第 2 項は ", math(String.raw`-k_1\equiv 0 \pmod{M}`), " かつ ", math(String.raw`k_1\in\{1,\dots,M\}`), " より ", math(String.raw`k_1=M`), "。"]),
      paragraph([math(String.raw`H_2`), " について、"]),
      displayMath(String.raw`\begin{aligned}
(\text{右辺})
&= \frac{1}{M}\sum_{j\in\{1,\dots,M\}}\hat{Z}_{-j}^{(-)}\,\hat{Y}_j &&(\because\ \text{主張の右辺を書き下したもの}) \\
&= \frac{1}{M}\sum_{j\in\{1,\dots,M\}}
\overbrace{\left(\sum_{k_1=1}^M\begin{cases}1 & (k_1\neq 1)\\ +1 & (k_1=1)\end{cases}\exp\!\left(-i k_1\frac{2\pi(-j)}{M}\right)Z_{k_1}\right)}^{\hat{Z}_{-j}^{(-)}}\,
\overbrace{\left(\sum_{k_2=1}^M \exp\!\left(-i k_2\frac{2\pi j}{M}\right)Y_{k_2}\right)}^{\hat{Y}_j} &&(\because\ \hat{Z}_{-j}^{(-)},\ \hat{Y}_j\ \text{の定義 }\text{〔def\_hatZ\_pm〕},\ \text{〔def\_hatY〕}\text{ の展開}) \\
&= \frac{1}{M}\sum_{j\in\{1,\dots,M\}}\sum_{k_1,k_2=1}^M
\left(\exp\!\left(-i k_1\frac{2\pi(-j)}{M}\right)Z_{k_1}\right)\left(\exp\!\left(-i k_2\frac{2\pi j}{M}\right)Y_{k_2}\right) &&(\because\ \text{有限和どうしの積は二重和である（分配律）。}k_1=1\ \text{の場合の係数も }+1\text{ である}) \\
&= \frac{1}{M}\sum_{j\in\{1,\dots,M\}}\sum_{k_1,k_2=1}^M
\exp\!\left(-i k_1\frac{2\pi(-j)}{M}-i k_2\frac{2\pi j}{M}\right)Z_{k_1}Y_{k_2} &&(\because\ \text{複素数の積の可換性と結合律、および }\exp a\cdot\exp b=\exp(a+b)) \\
&= \frac{1}{M}\sum_{k_1,k_2=1}^M
\left(\sum_{j\in\{1,\dots,M\}}\exp\!\left((k_1-k_2)\,i\frac{2\pi j}{M}\right)\right)Z_{k_1}Y_{k_2} &&(\because\ \text{有限和の順序交換と、}j\text{ に依らない因子を和の外へ出すこと}) \\
&= \frac{1}{M}\sum_{k_1,k_2=1}^M M\,\delta^M_{(k_1-k_2,\,0)}Z_{k_1}Y_{k_2} &&(\because\ \blkref{exp_sum}) \\
&= \sum_{k_1,k_2=1}^M \delta^M_{(k_1-k_2,\,0)}Z_{k_1}Y_{k_2} &&(\because\ \tfrac{1}{M}\cdot M=1) \\
&= \sum_{\substack{k_1,k_2\in\{1,\dots,M\}\\ k_1-k_2\equiv 0 \pmod{M}}} Z_{k_1}Y_{k_2} &&(\because\ \delta^M\ \text{が } 0 \text{ を与える項が落ちること}) \\
&= \sum_{\substack{k_1,k_2\in\{1,\dots,M\}\\ k_1=k_2}} Z_{k_1}Y_{k_2} &&(\because\ k_1,k_2\in\{1,\dots,M\}\ \text{では } k_1-k_2\equiv 0 \pmod{M} \text{ と } k_1=k_2 \text{ が同値}) \\
&= Z_1 Y_1 + Z_2 Y_2 + \cdots + Z_M Y_M &&(\because\ \text{和の添字を } k_1=k_2 \text{ で走らせて書き下したもの}) \\
&= H_2 &&(\because\ \blkref{def_H2})
\end{aligned}`),
    ],
  },
  {
    id: "note_evenfermi_009_claim_V_plus_eq_c_Vprime_integer_route_TV1_hatZ_hatY_definition_pauli_group",
    targets: ["V_plus_eq_c_check_Vprime"],
    title: { text: "パウリ行列群" },
    origin: { path: "structured-latex/content/008_TV1_hatZ_hatY_part1.ts", ordinal: 10 },
    body: [
      NOT_ADOPTED,
      KEEP_CLIFFORD,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part1.ts の定義ブロック TV1_hatZ_hatY_definition_pauli_group。labels: def_pauli_group。以下は本文にあったときの内容のまま。ただし Pauli 行列と単位行列の成分の出典は、いまの本文の定義のラベルに替えた。）"]),
      paragraph([math(String.raw`M \in \mathbb{Z}_{\geq 1}`), " とし、", math(String.raw`R := \mathrm{Mat}(2^M,\mathbb{C})`), " と書く。", ref("def_pauli_matrices"), " の Pauli 行列 ", math(String.raw`\sigma^x, \sigma^y, \sigma^z`), " と単位行列 ", math(String.raw`\sigma^0 := I_{\mathrm{Mat}(2,\mathbb{C})}`), "（", ref("def_identity_matrix"), " で ", math(String.raw`n = 2`), "）を用い、", math(String.raw`\mathbb{A} := \{0, x, y, z\}`), " とおく。"]),
      paragraph([math(String.raw`M`), " 因子のパウリ行列群を"]),
      displayMath(String.raw`\mathcal{P}_M := \left\{\,i^{k}\,\sigma^{a_1}\boxtimes\sigma^{a_2}\boxtimes\cdots\boxtimes\sigma^{a_M}
\ \middle|\ k \in \{0,1,2,3\},\ (a_1,\dots,a_M) \in \mathbb{A}^M \right\} \subseteq R`),
      paragraph(["と定める。", math(String.raw`\mathcal{P}_M`), " は行列の積について群をなす（", ref("pauli_matrix_products"), " より各 ", math(String.raw`\sigma^a\sigma^b`), " は ", math(String.raw`i^k\sigma^c`), " の形になり、クロネッカー積どうしの積は各因子ごとの ", math(String.raw`2`), " 次の行列の積になる：", ref("kronecker_product_rule"), " (1)。スカラー倍を外へ出すのは ", ref("kronecker_multilinear"), "）。", math(String.raw`\#\mathcal{P}_M = 4\cdot 4^M`), " であり、とくに有限群である。"]),
    ],
  },
  {
    id: "note_evenfermi_009_claim_V_plus_eq_c_Vprime_integer_route_TV1_hatZ_hatY_010_definition_clifford_group",
    targets: ["V_plus_eq_c_check_Vprime"],
    title: { text: "クリフォード行列群" },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/009_definition_TODO_クリフォード群.typ", ordinal: 10 },
    body: [
      NOT_ADOPTED,
      KEEP_CLIFFORD,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part1.ts の定義ブロック TV1_hatZ_hatY_010_definition_clifford_group。labels: def_clifford_group。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`M \in \mathbb{Z}_{\geq 1}`), " とし、", math(String.raw`R := \mathrm{Mat}(2^M,\mathbb{C})`), " と書く。", "〔def_pauli_group〕", " のパウリ行列群を ", math(String.raw`\mathcal{P}_M`), " とする。"]),
      paragraph(["クリフォード群を、", math(String.raw`R`), " の可逆元全体（", ref("def_invertible_elements_of_R"), "）", math(String.raw`R^\times`), " の中で ", math(String.raw`\mathcal{P}_M`), " を保つ元全体、すなわち ", math(String.raw`\mathcal{P}_M`), " の ", math(String.raw`R^\times`), " における正規化群として"]),
      displayMath(String.raw`\mathcal{C}_M := \left\{\, g \in R^\times \ \middle|\ g\,\mathcal{P}_M\,g^{-1} = \mathcal{P}_M \right\}`),
      paragraph(["と定める。", math(String.raw`\mathcal{C}_M`), " は ", math(String.raw`R^\times`), " の部分群である。単位元については ", math(String.raw`I\,\mathcal{P}_M\,I^{-1} = \mathcal{P}_M`), " なので ", math(String.raw`I \in \mathcal{C}_M`), "。積については、", math(String.raw`g_1, g_2 \in \mathcal{C}_M`), " のとき"]),
      displayMath(String.raw`\begin{aligned}
(g_1g_2)\,\mathcal{P}_M\,(g_1g_2)^{-1}
&= g_1\left(g_2\,\mathcal{P}_M\,g_2^{-1}\right)g_1^{-1}
&&(\because\ (g_1g_2)^{-1} = g_2^{-1}g_1^{-1}\ \text{と行列の積の結合律})\\
&= g_1\,\mathcal{P}_M\,g_1^{-1}
&&(\because\ g_2 \in \mathcal{C}_M)\\
&= \mathcal{P}_M
&&(\because\ g_1 \in \mathcal{C}_M)
\end{aligned}`),
      paragraph(["なので ", math(String.raw`g_1g_2 \in \mathcal{C}_M`), "。逆元については、", math(String.raw`g\mathcal{P}_Mg^{-1} = \mathcal{P}_M`), " の両辺を左から ", math(String.raw`g^{-1}`), "、右から ", math(String.raw`g`), " で挟んで ", math(String.raw`g^{-1}\mathcal{P}_Mg = \mathcal{P}_M`), " なので ", math(String.raw`g^{-1} \in \mathcal{C}_M`), " である。"]),
    ],
  },
  {
    id: "note_evenfermi_009_claim_V_plus_eq_c_Vprime_integer_route_TV1_hatZ_hatY_010a_claim_V2_not_in_clifford_group",
    targets: ["V_plus_eq_c_check_Vprime"],
    title: { tex: String.raw`V_2 \notin \mathcal{C}_M` },
    origin: { path: "structured-latex/content/008_TV1_hatZ_hatY_part1.ts", ordinal: 10 },
    body: [
      NOT_ADOPTED,
      KEEP_CLIFFORD,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part1.ts の主張ブロック TV1_hatZ_hatY_010a_claim_V2_not_in_clifford_group。labels: V2_not_in_clifford_group。以下は本文にあったときの内容のまま。ただし Pauli 行列と単位行列の成分の出典は、いまの本文の定義のラベルに替えた。）"]),
      paragraph([ref("def_transfer_matrix_symbols"), " の ", math(String.raw`V_2 = (2s_2)^{M/2}\exp\!\left(K_2^*\sum_{k=1}^{M}\sigma_k^x\right)`), " は ", "〔def_clifford_group〕", " のクリフォード群 ", math(String.raw`\mathcal{C}_M`), " に属さない。"]),
      paragraph(["したがって ", ref("def_T_g"), " の ", math(String.raw`T_g`), " の定義域をクリフォード群に限定すると、本証明で必要な ", math(String.raw`T_{V_2}`), " およびその合成 ", math(String.raw`T_{(V)}`), " が定義できなくなる。"]),
      paragraph(["証明."]),
      paragraph(["Step 1: ", math(String.raw`\{\sigma^0, \sigma^x, \sigma^y, \sigma^z\}`), " が ", math(String.raw`\mathrm{Mat}(2,\mathbb{C})`), " の基底であること。", math(String.raw`a, b, c, d \in \mathbb{C}`), " について、", math(String.raw`\sigma^0`), " の成分（", ref("def_identity_matrix"), " で ", math(String.raw`n = 2`), "）と ", math(String.raw`\sigma^x, \sigma^y, \sigma^z`), " の成分（", ref("def_pauli_matrices"), "）より"]),
      displayMath(String.raw`a\sigma^0 + b\sigma^x + c\sigma^y + d\sigma^z
= \begin{pmatrix} a + d & b - ic \\ b + ic & a - d \end{pmatrix}`),
      paragraph(["が零行列なら、", math(String.raw`a+d = 0,\ a-d = 0`), " より ", math(String.raw`a = d = 0`), "、", math(String.raw`b - ic = 0,\ b + ic = 0`), " より辺々加えて ", math(String.raw`2b = 0`), " すなわち ", math(String.raw`b = 0`), "、したがって ", math(String.raw`c = 0`), "。よって 4 元は線型独立であり、", math(String.raw`\dim_\mathbb{C}\mathrm{Mat}(2,\mathbb{C}) = 4`), " なので基底である。", "〔tensor_basis のもとの (2)〕", " より ", math(String.raw`\{\sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_M} \mid (a_1,\dots,a_M)\in\mathbb{A}^M\}`), " は ", math(String.raw`R`), " の基底である。"]),
      paragraph(["Step 2: ", math(String.raw`t \in \mathbb{C}`), " について ", math(String.raw`\exp(t\sigma^x) = \cosh(t)\sigma^0 + \sinh(t)\sigma^x`), "。", math(String.raw`(\sigma^x)^2 = \sigma^0`), "（", ref("pauli_matrix_products"), "）より ", math(String.raw`(\sigma^x)^n = \sigma^0`), "（", math(String.raw`n`), " 偶数）、", math(String.raw`(\sigma^x)^n = \sigma^x`), "（", math(String.raw`n`), " 奇数）であるから、", ref("def_exp"), " の級数を偶数項・奇数項に分けて"]),
      displayMath(String.raw`\exp(t\sigma^x)
= \sum_{n=0}^{\infty}\frac{t^n}{n!}(\sigma^x)^n
= \left(\sum_{\substack{n\geq 0\\ n\text{ 偶数}}}\frac{t^n}{n!}\right)\sigma^0
+ \left(\sum_{\substack{n\geq 1\\ n\text{ 奇数}}}\frac{t^n}{n!}\right)\sigma^x
= \cosh(t)\sigma^0 + \sinh(t)\sigma^x`),
      paragraph(["（級数の絶対収束は ", ref("matrix_exp_series_converges"), " による。偶奇の分割と ", math(String.raw`\cosh, \sinh`), " の級数は ", ref("real_exp_series_converges"), " の実指数級数の並べ替えである。）"]),
      paragraph(["Step 3: ", math(String.raw`\sigma_1^z := \sigma^z\boxtimes\sigma^0\boxtimes\cdots\boxtimes\sigma^0 \in \mathcal{P}_M`), " の ", math(String.raw`V_2`), " による共役を計算する。", math(String.raw`k \neq l`), " のとき ", math(String.raw`\sigma_k^x`), " と ", math(String.raw`\sigma_l^x`), " はクロネッカー積の異なるサイトにのみ ", math(String.raw`\sigma^x`), " を置き（他のサイトは ", math(String.raw`\sigma^0 = I_{\mathrm{Mat}(2,\mathbb{C})}`), "）、", ref("kronecker_product_rule"), " (1) より積は各サイトごとの ", math(String.raw`2`), " 次の行列の積になるから可換であり、", ref("theorem_exp_product"), " より"]),
      displayMath(String.raw`\exp\!\left(K_2^*\sum_{k=1}^{M}\sigma_k^x\right)
= \prod_{k=1}^{M}\exp\!\left(K_2^*\sigma_k^x\right)`),
      paragraph(["また ", math(String.raw`k \neq 1`), " のとき ", math(String.raw`\exp(K_2^*\sigma_k^x)`), " は第 1 因子に ", math(String.raw`\sigma^0`), " をもつので ", math(String.raw`\sigma_1^z`), " と可換であり、共役の中で相殺する。スカラー ", math(String.raw`(2s_2)^{M/2}`), " も ", ref("scalar_identity_commutes"), " により相殺する。よって"]),
      displayMath(String.raw`V_2\,\sigma_1^z\,V_2^{-1}
= \exp\!\left(K_2^*\sigma_1^x\right)\sigma_1^z\exp\!\left(-K_2^*\sigma_1^x\right)
= \left(\exp\!\left(K_2^*\sigma^x\right)\sigma^z\exp\!\left(-K_2^*\sigma^x\right)\right)\boxtimes\sigma^0\boxtimes\cdots\boxtimes\sigma^0`),
      paragraph(["Step 4: 第 1 因子を計算する。", ref("pauli_matrix_products"), " の ", math(String.raw`\sigma^z\sigma^x = -\sigma^x\sigma^z`), " を ", math(String.raw`n`), " 回使うと ", math(String.raw`\sigma^z(\sigma^x)^n = (-\sigma^x)^n\sigma^z`), "、すなわち ", math(String.raw`(\sigma^x)^n\sigma^z = \sigma^z(-\sigma^x)^n`), " なので、級数の各項ごとに"]),
      displayMath(String.raw`\exp\!\left(K_2^*\sigma^x\right)\sigma^z
= \sum_{n=0}^{\infty}\frac{(K_2^*)^n}{n!}(\sigma^x)^n\sigma^z
= \sigma^z\sum_{n=0}^{\infty}\frac{(-K_2^*)^n}{n!}(\sigma^x)^n
= \sigma^z\exp\!\left(-K_2^*\sigma^x\right)`),
      paragraph(["また、", math(String.raw`c_2^* = \cosh 2K_2^*,\ s_2^* = \sinh 2K_2^*`), "（", ref("def_transfer_matrix_symbols"), "）と、Pauli 行列の成分（", ref("def_pauli_matrices"), "）と成分計算（", ref("mat_mult"), "）による"]),
      displayMath(String.raw`\sigma^z\sigma^x
= \begin{pmatrix}1&0\\0&-1\end{pmatrix}\begin{pmatrix}0&1\\1&0\end{pmatrix}
= \begin{pmatrix}0&1\\-1&0\end{pmatrix}
= i\begin{pmatrix}0&-i\\i&0\end{pmatrix}
= i\,\sigma^y
\quad (\because \blkref{def_pauli_matrices}\ \text{の成分、行列の積の成分計算とスカラー倍の定義})`),
      paragraph(["を使う。すると"]),
      displayMath(String.raw`\begin{aligned}
\exp\!\left(K_2^*\sigma^x\right)\sigma^z\exp\!\left(-K_2^*\sigma^x\right)
&= \sigma^z\exp\!\left(-K_2^*\sigma^x\right)\exp\!\left(-K_2^*\sigma^x\right)
   \quad (\because \text{直前の式 } \exp(K_2^*\sigma^x)\sigma^z = \sigma^z\exp(-K_2^*\sigma^x)) \\
&= \sigma^z\exp\!\left(-2K_2^*\sigma^x\right)
   \quad (\because \text{可換な行列の exp 積公式}) \\
&= \sigma^z\left(\cosh(2K_2^*)\sigma^0 - \sinh(2K_2^*)\sigma^x\right)
   \quad (\because \text{Step 2},\ \cosh(-t)=\cosh t,\ \sinh(-t)=-\sinh t) \\
&= \cosh(2K_2^*)\,\sigma^z - \sinh(2K_2^*)\,\sigma^z\sigma^x
   \quad (\because \text{行列の積の分配律と}\ \sigma^z\sigma^0 = \sigma^z) \\
&= c_2^*\,\sigma^z - i\,s_2^*\,\sigma^y
   \quad (\because \text{上で計算した}\ \sigma^z\sigma^x = i\,\sigma^y\ \text{と略記}\ c_2^*,\ s_2^*)
\end{aligned}`),
      paragraph(["Step 5: 結論。", math(String.raw`K_2^* > 0`), " より ", math(String.raw`c_2^* > 0`), " かつ ", math(String.raw`s_2^* > 0`), "（", ref("def_transfer_matrix_symbols"), "）なので、Step 3・Step 4 より"]),
      displayMath(String.raw`V_2\,\sigma_1^z\,V_2^{-1}
= c_2^*\left(\sigma^z\boxtimes\sigma^0\boxtimes\cdots\boxtimes\sigma^0\right)
- i\,s_2^*\left(\sigma^y\boxtimes\sigma^0\boxtimes\cdots\boxtimes\sigma^0\right)`),
      paragraph(["は Step 1 の基底に関して相異なる 2 つの基底元の係数がともに ", math(String.raw`0`), " でない。一方 ", math(String.raw`\mathcal{P}_M`), " の元 ", math(String.raw`i^k\sigma^{a_1}\boxtimes\cdots\boxtimes\sigma^{a_M}`), " は同じ基底に関して非零の係数をちょうど 1 つしかもたない。基底に関する表示の一意性より ", math(String.raw`V_2\sigma_1^zV_2^{-1} \notin \mathcal{P}_M`), "。したがって ", math(String.raw`V_2\mathcal{P}_MV_2^{-1} \neq \mathcal{P}_M`), " であり ", math(String.raw`V_2 \notin \mathcal{C}_M`), "。"]),
    ],
  },
  {
    id: "note_evenfermi_009_claim_V_plus_eq_c_Vprime_integer_route_TV1_hatZ_hatY_011a_claim_center_of_invertible_matrices_is_scalar",
    targets: ["V_plus_eq_c_check_Vprime"],
    title: { tex: String.raw`\mathrm{Mat}(2^M,\mathbb{C})^\times \text{ の全元と可換する可逆行列}` },
    origin: { path: "structured-latex/content/008_TV1_hatZ_hatY_part1.ts", ordinal: 11 },
    body: [
      NOT_ADOPTED,
      KEEP_INJECTIVITY,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part1.ts の主張ブロック TV1_hatZ_hatY_011a_claim_center_of_invertible_matrices_is_scalar。labels: center_of_multiplicative_group_is_scalar, invertible_matrix_centralizer_is_nonzero_scalar_identity。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`R := \mathrm{Mat}(2^M,\mathbb{C})`), "、", math(String.raw`I := I_{\mathrm{Mat}(2^M,\mathbb{C})}`), " とし、", math(String.raw`R^\times`), " を ", ref("def_invertible_elements_of_R"), " の可逆行列全体とする。さらに、", math(String.raw`R^\times`), " のすべての元と可換な ", math(String.raw`R^\times`), " の元全体を"]),
      displayMath(String.raw`C(R^\times) := \left\{\, W \in R^\times \;\middle|\; \forall h \in R^\times,\ W h = h W \,\right\}`),
      paragraph(["と書く。このとき"]),
      displayMath(String.raw`C(R^\times) = \{\, cI \mid c \in \mathbb{C}\setminus\{0\} \,\}`),
      paragraph(["である。すなわち、すべての可逆行列と可換する可逆行列は、非零複素数倍の単位行列に限る。"]),
      paragraph(["証明."]),
      paragraph(["まず右辺が左辺に含まれることを示す。", math(String.raw`c \in \mathbb{C}\setminus\{0\}`), " とする。", ref("def_invertible_elements_of_R"), " (iv) より ", math(String.raw`cI \in R^\times`), " であり、", ref("scalar_identity_commutes"), " より ", math(String.raw`cI`), " はすべての ", math(String.raw`h \in R^\times`), " と可換する。したがって ", math(String.raw`cI \in C(R^\times)`), " である。"]),
      paragraph(["次に左辺が右辺に含まれることを示す。", math(String.raw`W \in C(R^\times)`), " とする。", ref("tensor_basis"), " (1) の多重添字を使い、", math(String.raw`P,Q \in \mathcal{I}_M`), " に対応する行列単位を ", math(String.raw`E_{P,Q}`), " と書く。まず、この行列単位の積を確認する。"]),
      paragraph([math(String.raw`P=(p_1,\dots,p_M)`), "、", math(String.raw`Q=(q_1,\dots,q_M)`), "、", math(String.raw`K=(k_1,\dots,k_M)`), "、", math(String.raw`L=(l_1,\dots,l_M)`), " とする。また、", math(String.raw`q,k\in\{1,2\}`), " に対して ", math(String.raw`\delta_{qk}`), " を次のように定める。"]),
      displayMath(String.raw`\delta_{qk}:=
\begin{cases}
  1 & (q=k),\\
  0 & (q\neq k).
\end{cases}`),
      paragraph([ref("kronecker_product_rule"), " (1) と ", ref("kronecker_multilinear"), " を使うと、"]),
      displayMath(String.raw`\begin{aligned}
E_{P,Q}E_{K,L}
&= (E_{p_1q_1}E_{k_1l_1})\boxtimes\cdots\boxtimes(E_{p_Mq_M}E_{k_Ml_M})
&&\left(\because\ \text{クロネッカー積の積の規則}\right)\\
&= (\delta_{q_1k_1}E_{p_1l_1})\boxtimes\cdots\boxtimes(\delta_{q_Mk_M}E_{p_Ml_M})
&&\left(\because\ E_{pq}E_{kl}=\delta_{qk}E_{pl}\ \text{という }2\text{ 次行列の成分計算}\right)\\
&= \left(\prod_{r=1}^{M}\delta_{q_rk_r}\right)E_{P,L}
&&\left(\because\ \text{各因子についての複素スカラー倍の線型性}\right).
\end{aligned}`),
      paragraph([math(String.raw`\delta_{Q,K}:=\prod_{r=1}^{M}\delta_{q_rk_r}`), " と書けば、", math(String.raw`E_{P,Q}E_{K,L}=\delta_{Q,K}E_{P,L}`), " である。特に ", math(String.raw`E:=E_{P,Q}`), " とおくと、", math(String.raw`P\neq Q`), " なら ", math(String.raw`E^2=O`), "、", math(String.raw`P=Q`), " なら ", math(String.raw`E^2=E`), " である。"]),
      paragraph([math(String.raw`P\neq Q`), " の場合は ", math(String.raw`I+E`), " の逆行列が ", math(String.raw`I-E`), " である。実際、"]),
      displayMath(String.raw`\begin{aligned}
(I+E)(I-E)
&= I-E+E-E^2&&\left(\because\ \text{行列積の分配律}\right)\\
&= I&&\left(\because\ E^2=O\right),\\
(I-E)(I+E)
&= I+E-E-E^2&&\left(\because\ \text{行列積の分配律}\right)\\
&= I&&\left(\because\ E^2=O\right).
\end{aligned}`),
      paragraph([math(String.raw`P=Q`), " の場合は ", math(String.raw`I-2E`), " が自分自身を逆行列にもつ。実際、"]),
      displayMath(String.raw`\begin{aligned}
(I-2E)(I-2E)
&= I-2E-2E+4E^2&&\left(\because\ \text{行列積の分配律}\right)\\
&= I-4E+4E&&\left(\because\ E^2=E\right)\\
&= I&&\left(\because\ \text{同じ行列の差は零行列}\right).
\end{aligned}`),
      paragraph(["よって ", math(String.raw`P\neq Q`), " なら ", math(String.raw`U_{P,Q}:=I+E_{P,Q}`), "、", math(String.raw`P=Q`), " なら ", math(String.raw`U_{P,P}:=I-2E_{P,P}`), " とおけば、どちらも ", ref("def_invertible_elements_of_R"), " の定義により ", math(String.raw`R^\times`), " に属する。"]),
      paragraph([math(String.raw`P\neq Q`), " なら、", math(String.raw`WU_{P,Q}=U_{P,Q}W`), " を分配して両辺から ", math(String.raw`W`), " を引くと"]),
      displayMath(String.raw`\begin{aligned}
W+WE_{P,Q}
&= WU_{P,Q}&&\left(\because\ U_{P,Q}=I+E_{P,Q}\right)\\
&= U_{P,Q}W&&\left(\because\ W\in C(R^\times),\ U_{P,Q}\in R^\times\right)\\
&= W+E_{P,Q}W&&\left(\because\ U_{P,Q}=I+E_{P,Q}\right),
\end{aligned}`),
      paragraph(["したがって ", math(String.raw`WE_{P,Q}=E_{P,Q}W`), " である。", math(String.raw`P=Q`), " なら同様に ", math(String.raw`WU_{P,P}=U_{P,P}W`), " から"]),
      displayMath(String.raw`\begin{aligned}
W-2WE_{P,P}
&= WU_{P,P}&&\left(\because\ U_{P,P}=I-2E_{P,P}\right)\\
&= U_{P,P}W&&\left(\because\ W\in C(R^\times),\ U_{P,P}\in R^\times\right)\\
&= W-2E_{P,P}W&&\left(\because\ U_{P,P}=I-2E_{P,P}\right),
\end{aligned}`),
      paragraph(["を得る。両辺から ", math(String.raw`W`), " を引き、非零複素数 ", math(String.raw`-2`), " を消去すると ", math(String.raw`WE_{P,P}=E_{P,P}W`), " である。ゆえにすべての ", math(String.raw`P,Q\in\mathcal I_M`), " について ", math(String.raw`WE_{P,Q}=E_{P,Q}W`), " が成り立つ。"]),
      paragraph([ref("tensor_basis"), " (1) より、任意の ", math(String.raw`x\in R`), " は一意に ", math(String.raw`x=\sum_{P,Q\in\mathcal I_M}x_{P,Q}E_{P,Q}`), "（", math(String.raw`x_{P,Q}\in\mathbb C`), "）と書ける。したがって"]),
      displayMath(String.raw`\begin{aligned}
Wx
&= \sum_{P,Q}x_{P,Q}\,WE_{P,Q}
&&\left(\because\ x\ \text{の基底展開と行列積の分配律}\right)\\
&= \sum_{P,Q}x_{P,Q}\,E_{P,Q}W
&&\left(\because\ WE_{P,Q}=E_{P,Q}W\right)\\
&= xW
&&\left(\because\ x\ \text{の基底展開と行列積の分配律}\right).
\end{aligned}`),
      paragraph([math(String.raw`x\in R`), " は任意だったので、", ref("centralizer_is_scalar"), " より、ある ", math(String.raw`c\in\mathbb C`), " が存在して ", math(String.raw`W=cI`), " である。もし ", math(String.raw`c=0`), " なら、どの行列 ", math(String.raw`B`), " に対しても ", math(String.raw`WB=OB=O\neq I`), " となり ", math(String.raw`W`), " は可逆でない。ところが ", math(String.raw`W\in R^\times`), " なので ", math(String.raw`c\neq0`), " である。以上より ", math(String.raw`W\in\{cI\mid c\in\mathbb C\setminus\{0\}\}`), " を得た。"]),
    ],
  },
  {
    id: "note_evenfermi_009_claim_V_plus_eq_c_Vprime_integer_route_TV1_hatZ_hatY_011a_claim_injectivity_of_T",
    targets: ["V_plus_eq_c_check_Vprime"],
    title: { tex: String.raw`T \text{ の（定数倍を除いた）単射性}` },
    origin: { path: "structured-latex/content/008_TV1_hatZ_hatY_part1.ts", ordinal: 11 },
    body: [
      NOT_ADOPTED,
      KEEP_INJECTIVITY,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part1.ts の主張ブロック TV1_hatZ_hatY_011a_claim_injectivity_of_T。labels: injectivity_of_T_up_to_scalar。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`R := \mathrm{Mat}(2^M,\mathbb{C})`), "、", math(String.raw`I := I_{\mathrm{Mat}(2^M,\mathbb{C})}`), " とし、", math(String.raw`R^\times`), " を ", ref("def_invertible_elements_of_R"), " の可逆行列全体とする。これは ", ref("def_T_g"), " で共役写像を定める行列 ", math(String.raw`g`), " の許容範囲であり、各 ", math(String.raw`T_g`), " 自身の定義域は ", math(String.raw`R`), " である。このとき、"]),
      paragraph([math(String.raw`g,g'\in R^\times`), " について"]),
      displayMath(String.raw`T_g=T_{g'}\iff \exists c\in\mathbb C\setminus\{0\},\quad g'=c\,g`),
      paragraph(["が成り立つ。"]),
      paragraph(["証明."]),
      paragraph(["Step 1: ", math(String.raw`u:=g^{-1}g'`), " とおくと、", math(String.raw`u\in R^\times`), " かつ ", math(String.raw`gu=g'`), " である。"]),
      paragraph([ref("def_invertible_elements_of_R"), " (iii) より ", math(String.raw`g^{-1}\in R^\times`), " であり、同 (ii) より ", math(String.raw`u=g^{-1}g'\in R^\times`), " である。また、"]),
      displayMath(String.raw`\begin{aligned}
gu
&=g\left(g^{-1}g'\right)
&&\left(\because\ u=g^{-1}g'\right)\\
&=\left(gg^{-1}\right)g'
&&\left(\because\ \text{行列積の結合律}\right)\\
&=Ig'
&&\left(\because\ gg^{-1}=I\right)\\
&=g'
&&\left(\because\ I\ \text{は積の単位元}\right).
\end{aligned}`),
      paragraph(["Step 2: 任意の ", math(String.raw`h\in R`), " について、", math(String.raw`T_g(h)=T_{g'}(h)`), " と ", math(String.raw`hu=uh`), " は同値である。"]),
      paragraph([math(String.raw`h\in R`), " を固定する。", ref("def_T_g"), " と、可逆行列を左または右から掛ける操作が逆行列によって戻せることから、"]),
      displayMath(String.raw`\begin{aligned}
T_g(h)=T_{g'}(h)
&\iff ghg^{-1}=g'hg'^{-1}
&&\left(\because\ T_g,T_{g'}\ \text{の定め方}\right)\\
&\iff g^{-1}\left(ghg^{-1}\right)=g^{-1}\left(g'hg'^{-1}\right)
&&\left(\because\ \text{両辺に左から可逆行列 }g^{-1}\text{ を掛ける同値変形}\right)\\
&\iff \left(g^{-1}g\right)hg^{-1}=\left(g^{-1}g'\right)hg'^{-1}
&&\left(\because\ \text{行列積の結合律}\right)\\
&\iff Ihg^{-1}=\left(g^{-1}g'\right)hg'^{-1}
&&\left(\because\ g^{-1}g=I\right)\\
&\iff hg^{-1}=\left(g^{-1}g'\right)hg'^{-1}
&&\left(\because\ I\ \text{は積の単位元}\right)\\
&\iff \left(hg^{-1}\right)g'=\left(\left(g^{-1}g'\right)hg'^{-1}\right)g'
&&\left(\because\ \text{両辺に右から可逆行列 }g'\text{ を掛ける同値変形}\right)\\
&\iff h\left(g^{-1}g'\right)=\left(g^{-1}g'\right)h\left(g'^{-1}g'\right)
&&\left(\because\ \text{行列積の結合律}\right)\\
&\iff h\left(g^{-1}g'\right)=\left(g^{-1}g'\right)hI
&&\left(\because\ g'^{-1}g'=I\right)\\
&\iff h\left(g^{-1}g'\right)=\left(g^{-1}g'\right)h
&&\left(\because\ I\ \text{は積の単位元}\right)\\
&\iff hu=uh
&&\left(\because\ u=g^{-1}g'\right).
\end{aligned}`),
      paragraph(["Step 3: ", math(String.raw`T_g=T_{g'}`), " ならば、ある ", math(String.raw`c\in\mathbb C\setminus\{0\}`), " が存在して ", math(String.raw`g'=cg`), " である。"]),
      paragraph([math(String.raw`T_g=T_{g'}`), " とする。すべての ", math(String.raw`h\in R^\times`), " について ", math(String.raw`T_g(h)=T_{g'}(h)`), " なので、Step 2 より ", math(String.raw`uh=hu`), " である。Step 1 の ", math(String.raw`u\in R^\times`), " と合わせると、", "〔invertible_matrix_centralizer_is_nonzero_scalar_identity〕", " より、ある ", math(String.raw`c\in\mathbb C\setminus\{0\}`), " が存在して ", math(String.raw`u=cI`), " である。したがって、"]),
      displayMath(String.raw`\begin{aligned}
g'
&=gu
&&\left(\because\ \text{Step 1}\right)\\
&=g(cI)
&&\left(\because\ u=cI\right)\\
&=c(gI)
&&\left(\because\ \text{複素スカラー倍と行列積の結合律}\right)\\
&=cg
&&\left(\because\ gI=g\right).
\end{aligned}`),
      paragraph(["Step 4: ある ", math(String.raw`c\in\mathbb C\setminus\{0\}`), " について ", math(String.raw`g'=cg`), " ならば、", math(String.raw`T_g=T_{g'}`), " である。"]),
      paragraph([math(String.raw`g'=cg`), " とする。すると"]),
      displayMath(String.raw`\begin{aligned}
u
&=g^{-1}g'
&&\left(\because\ u=g^{-1}g'\right)\\
&=g^{-1}(cg)
&&\left(\because\ g'=cg\right)\\
&=c\left(g^{-1}g\right)
&&\left(\because\ \text{複素スカラー倍と行列積の結合律}\right)\\
&=cI
&&\left(\because\ g^{-1}g=I\right).
\end{aligned}`),
      paragraph(["任意の ", math(String.raw`h\in R`), " に対し、"]),
      displayMath(String.raw`\begin{aligned}
uh
&=(cI)h
&&\left(\because\ u=cI\right)\\
&=h(cI)
&&\left(\because\ \blkref{scalar_identity_commutes}\right)\\
&=hu
&&\left(\because\ u=cI\right)
\end{aligned}`),
      paragraph(["である（", ref("scalar_identity_commutes"), "）。Step 2 の逆向きにより ", math(String.raw`T_g(h)=T_{g'}(h)`), " であり、", math(String.raw`h\in R`), " は任意なので ", math(String.raw`T_g=T_{g'}`), " を得る。Step 3 と Step 4 を合わせて主張が成り立つ。"]),
    ],
  },
  {
    id: "note_evensector_004_claim_commutator_H_check_Z_Y_integer_route_evensector_001_claim_why_minus_only",
    targets: ["commutator_of_H_and_check_Z_Y"],
    title: { tex: String.raw`008 \text{ 章の議論が } (-) \text{ セクター専用である理由}` },
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 3 },
    body: [
      NOT_ADOPTED,
      KEEP_WHY_MINUS_ONLY,
      paragraph(["（もと content/013_even_sector_modes.ts の主張ブロック evensector_001_claim_why_minus_only。labels: why_008_applies_only_to_minus_sector。以下は本文にあったときの内容のまま。）"]),
      paragraph(["〔def_hatZ_pm〕", " の ", math(String.raw`\hat{Z}_\mu^{(\pm)}`), " と ", ref("def_transfer_matrix_symbols"), " の ", math(String.raw`H_2`), " について、", math(String.raw`\mu \in \mathcal{M}`), " で"]),
      displayMath(String.raw`\left[H_2,\ \hat{Z}_\mu^{(-)}\right] = -2\,\hat{Y}_\mu,
\qquad
\left[H_2,\ \hat{Z}_\mu^{(+)}\right] = -2\,\hat{Y}_\mu + 4\,\exp(-i\frac{2\pi\mu}{M})\,Y_1`),
      paragraph(["が成り立つ。とくに ", math(String.raw`Y_1 \neq 0`), " なので **", math(String.raw`\left[H_2, \hat{Z}_\mu^{(+)}\right] \neq -2\hat{Y}_\mu`), "** である。"]),
      paragraph(["〔commutator_of_H_and_Z_Y〕", " の (C) は ", math(String.raw`\hat{Z}_\mu^{(-)}`), " についての主張であり、008 章以降の議論（", "〔nesting_of_commutator_of_H_and_Z〕", " の (h2.z−) 以下すべて）はこの (C) を土台にしている。", "したがって **008 章以降は ", math(String.raw`(-)`), " セクター専用であり、", math(String.raw`V^{(+)}`), " にはそのまま適用できない。**"]),
      paragraph(["証明."]),
      paragraph(["Step 1（サイトごとの交換関係）。", math(String.raw`H_2 = \sum_{m=1}^{M} Z_mY_m`), " と ", ref("anticommutator_of_Z_and_Y"), " から、", math(String.raw`j \in \{1,\dots,M\}`), " について"]),
      displayMath(String.raw`\left[H_2,\ Z_j\right] = -2\,Y_j`),
      paragraph(["を示す。", math(String.raw`m \neq j`), " の項について、", ref("anticommutator_of_Z_and_Y"), " より ", math(String.raw`Z_mZ_j = -Z_jZ_m`), "、", math(String.raw`Y_mZ_j = -Z_jY_m`), " なので"]),
      displayMath(String.raw`\begin{aligned}
\left(Z_mY_m\right)Z_j
&= Z_m\left(Y_mZ_j\right)
   &&(\because \text{行列の積の結合法則}) \\
&= Z_m\left(-Z_jY_m\right)
   &&(\because \text{anticommutator\_of\_Z\_and\_Y}\ (m \neq j)) \\
&= -\left(Z_mZ_j\right)Y_m
   &&(\because \text{結合法則とスカラー倍}) \\
&= -\left(-Z_jZ_m\right)Y_m
   &&(\because \text{anticommutator\_of\_Z\_and\_Y}\ (m \neq j)) \\
&= Z_j\left(Z_mY_m\right)
   &&(\because -(-1) = 1 \text{ の符号の消去と行列の積の結合法則})
\end{aligned}`),
      paragraph(["すなわち ", math(String.raw`[Z_mY_m, Z_j] = 0`), "（符号が 2 回反転して戻る）。", math(String.raw`m = j`), " の項は、", math(String.raw`Y_jZ_j = -Z_jY_j`), " と ", math(String.raw`Z_jZ_j = I`), "（", ref("anticommutator_of_Z_and_Y"), " で ", math(String.raw`\mu=\nu=j`), " とすると ", math(String.raw`2Z_j^2 = 2I`), "）より"]),
      displayMath(String.raw`\begin{aligned}
\left[Z_jY_j,\ Z_j\right]
&= \left(Z_jY_j\right)Z_j - Z_j\left(Z_jY_j\right)
   &&(\because \text{交換子の定義}) \\
&= Z_j\left(Y_jZ_j\right) - \left(Z_jZ_j\right)Y_j
   &&(\because \text{行列の積の結合法則}) \\
&= Z_j\left(-Z_jY_j\right) - \left(Z_jZ_j\right)Y_j
   &&(\because \text{anticommutator\_of\_Z\_and\_Y}\ (Y_jZ_j = -Z_jY_j)) \\
&= -\left(Z_jZ_j\right)Y_j - \left(Z_jZ_j\right)Y_j
   &&(\because \text{結合法則とスカラー倍}) \\
&= -I\,Y_j - I\,Y_j
   &&(\because \text{anticommutator\_of\_Z\_and\_Y}\ (Z_jZ_j = I)) \\
&= -2Y_j
   &&(\because I\,Y_j = Y_j \text{（単位行列）と同じ行列の和})
\end{aligned}`),
      paragraph(["交換子は第 2 引数について線型なので、和をとって ", math(String.raw`[H_2, Z_j] = -2Y_j`), "。"]),
      paragraph(["Step 2（", math(String.raw`(-)`), " の場合）。", "〔def_hatZ_pm〕", " より ", math(String.raw`\hat{Z}_\mu^{(-)} = \sum_{j=1}^{M} \exp(-i\frac{2\pi j\mu}{M})Z_j`), "（", math(String.raw`j=1`), " の係数は ", math(String.raw`-(-1) = +1`), "）である。交換子の線型性と Step 1 より"]),
      displayMath(String.raw`\begin{aligned}
\left[H_2,\ \hat{Z}_\mu^{(-)}\right]
&= \left[H_2,\ \sum_{j=1}^{M} \exp(-i\frac{2\pi j\mu}{M})Z_j\right]
   &&(\because \text{def\_hatZ\_pm}) \\
&= \sum_{j=1}^{M} \exp(-i\frac{2\pi j\mu}{M})\left[H_2,\ Z_j\right]
   &&(\because \text{交換子の第 2 引数についての } \mathbb{C} \text{ 線型性}) \\
&= \sum_{j=1}^{M} \exp(-i\frac{2\pi j\mu}{M})\left(-2Y_j\right)
   &&(\because \text{Step 1}) \\
&= -2\sum_{j=1}^{M} \exp(-i\frac{2\pi j\mu}{M})\,Y_j
   &&(\because \text{スカラー倍を有限和の外へ出す（分配律）}) \\
&= -2\,\hat{Y}_\mu
   &&(\because \text{def\_hatY})
\end{aligned}`),
      paragraph(["（最初と最後の等号で使ったのは ", "〔def_hatZ_pm〕", " と ", "〔def_hatY〕", " の定義である。）"]),
      paragraph(["Step 3（", math(String.raw`(+)`), " の場合）。", "〔def_hatZ_pm〕", " より ", math(String.raw`\hat{Z}_\mu^{(+)}`), " は ", math(String.raw`j=1`), " の係数だけが ", math(String.raw`-1`), " なので"]),
      displayMath(String.raw`\hat{Z}_\mu^{(+)} = \hat{Z}_\mu^{(-)} - 2\,\exp(-i\frac{2\pi\mu}{M})\,Z_1`),
      paragraph(["（", math(String.raw`j=1`), " の係数が ", math(String.raw`+1`), " から ", math(String.raw`-1`), " へ変わる分を引いた）。交換子の線型性と Step 1・Step 2 より"]),
      displayMath(String.raw`\begin{aligned}
\left[H_2,\ \hat{Z}_\mu^{(+)}\right]
&= \left[H_2,\ \hat{Z}_\mu^{(-)} - 2\exp(-i\frac{2\pi\mu}{M})Z_1\right]
   &&(\because \text{直前の displayMath}) \\
&= \left[H_2,\ \hat{Z}_\mu^{(-)}\right] - 2\exp(-i\frac{2\pi\mu}{M})\left[H_2,\ Z_1\right]
   &&(\because \text{交換子の第 2 引数についての } \mathbb{C} \text{ 線型性}) \\
&= -2\hat{Y}_\mu - 2\exp(-i\frac{2\pi\mu}{M})\left[H_2,\ Z_1\right]
   &&(\because \text{Step 2}) \\
&= -2\hat{Y}_\mu - 2\exp(-i\frac{2\pi\mu}{M})\left(-2Y_1\right)
   &&(\because \text{Step 1 を } j = 1 \text{ に適用}) \\
&= -2\hat{Y}_\mu + 4\,\exp(-i\frac{2\pi\mu}{M})\,Y_1
   &&(\because (-2)\cdot(-2) = 4 \text{ のスカラーの計算})
\end{aligned}`),
      paragraph(["Step 4（", math(String.raw`Y_1 \neq 0`), "）。", ref("def_transfer_matrix_symbols"), " より ", math(String.raw`Y_1 = \sigma_1^y`), " であり、", ref("pauli_matrix_products"), " の ", math(String.raw`\sigma^y\sigma^y = I`), " より ", math(String.raw`Y_1`), " は可逆、とくに ", math(String.raw`Y_1 \neq 0`), "。また ", math(String.raw`\exp(-i2\pi\mu/M) \neq 0`), " なので ", math(String.raw`4\exp(-i2\pi\mu/M)Y_1 \neq 0`), " であり、2 つの交換子は一致しない。"]),
    ],
  },
]);
