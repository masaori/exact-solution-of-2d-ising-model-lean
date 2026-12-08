import { defineNotes, paragraph, math, displayMath, list, ref } from "../schema.ts";
import type { Label } from "../schema.ts";

// 整数運動量の経路（本文不採用）。文書本体ではない。
//
// 整数運動量 θ_μ = 2πμ/M による Fourier 変換 Ẑ^{(±)}_μ, Ŷ_μ（μ ∈ 𝓜 = {−M,…,−1,1,…,M}）から、
// フェルミオン ψ_μ・V'・V の固有値へ進む経路である。もとは content/ の 004・007・008・009 章と
// 013 章の一部にあった本文ブロックで、内容はそのまま運んだ。退避したラベルへの参照は〔ラベル〕
// という文字列に置き換えてある（ノートは実在する本文ラベルしか参照できないため）。
//
// **本文には採用しなかった。** 理由: この経路は境界項の符号が +Y_M Z_1 の (−) セクターでしか
// 閉じない（位相 e^{-iMθ_μ} = +1 が境界の符号を出さない）。自由エネルギーに必要なのは (+) セクター
// だけであり、それは半整数運動量 θ̃_μ = 2π(μ−1/2)/M（e^{-iMθ̃_μ} = −1）の経路で本文に閉じている。
// 各ノートの targets は、本文の半整数運動量側で対応するブロックである。
//
// Fourier 変換 Ẑ_μ, Ŷ_μ、A(θ_μ) への帰着と分解、γ_1・γ_2・γ の性質、A(θ_μ) の対角化、零モードの扱いのノートは、
// 2026-12-08 に (−) の側の本文として章「ε の固有値 −1 の側の V^{(−)} とその対角化」へ移したので、ここから外した。
// Ẑ・Ŷ の反交換関係と Ẑ・Ŷ から Z・Y を復元する式のノートも、同じ章の anticommutator_of_hat_Z_Y・recover_Z_Y_from_hat_Z_Y へ移したので外した。
// フェルミオン ψ_μ, ψ_μ^† の定義・ψ の反交換関係・V と ψ の交換関係のノートも、同じ章の def_hat_fermi・
// anticommutator_of_hat_psi・commutation_V_minus_hat_psi へ移したので外した。
// V' の定義・T_{(V')} の ψ への作用・γ_2(θ_μ) = 0 のときの T_{(V')} の不動・Ẑ, Ŷ 上と全体での T_{(V)} = T_{(V')}・
// V = cV' のノートも、同じ章の def_hat_Vprime・action_of_T_hat_Vprime_on_hat_psi・T_V_minus_eq_T_hat_Vprime_on_hat_Z_Y・
// T_V_minus_eq_T_hat_Vprime・V_minus_eq_c_hat_Vprime へ移したので外した（γ_2 = 0 の場合は、零モードの ψ̂ を
// e(0) の符号に依らない一次結合で定めたことで不要になった）。
// 本文へ移したノートの、もとの本文にあったときの labels: anticommutator_of_hat_Z_and_hat_Y, recover_Z_Y_from_hatZ_hatY, def_fermi, anticommutator_of_psi, commutation_V_psi, def_Vprime, action_of_T_Vprime_on_psi, T_Vprime_fixes_hatZ_hatY_when_gamma2_zero, T_V_eq_T_Vprime_on_hatZ_hatY, T_V_eq_T_Vprime, V_eq_Vprime
// 残りのノートの〔ラベル〕は、もとの本文にあったときのラベルの記録のままにしてある。

const NOT_ADOPTED = paragraph<Label>([
  "【本文不採用の整数運動量の経路。理由: 整数運動量の Fourier 変換は境界項 +Y_M Z_1 をもつ (−) セクターでしか閉じず、",
  "自由エネルギーに必要な (+) セクターは半整数運動量の経路で本文に閉じているため。】",
]);

export default defineNotes([
  {
    id: "note_evensector_007_claim_H1_H2_via_check_Z_Y_integer_route_transfer_matrix_012_claim_H1_H2_via_hatZ_hatY",
    targets: ["def_H1_plus", "def_H2"],
    title: { tex: String.raw`H_1^{(\pm)}, H_2 \text{ を } \hat{Z}, \hat{Y} \text{ で表す}` },
    origin: { path: "_old/typst/parts/004_転送行列/011_claim_H1_H2をZhat_Yhatで表す.typ", ordinal: 12 },
    body: [
      NOT_ADOPTED,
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
    id: "note_evenEigen_010_theorem_eigenvalues_of_V_plus_integer_route_eigenvalues_of_V_000_remark_overview",
    targets: ["eigenvalues_of_V_plus"],
    title: { text: "この章の目的" },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 2 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の注意ブロック eigenvalues_of_V_000_remark_overview。labels: なし。以下は本文にあったときの内容のまま。）"]),
      paragraph(["〔V_eq_Vprime〕", " により、ある ", math(String.raw`c \in \mathbb{C}^\times`), " が存在して ", math(String.raw`V = c V'`), " が成り立つ。しかし ", math(String.raw`c`), " の値そのものは決まっていない。この章では ", math(String.raw`c`), " を決定し、あわせて ", math(String.raw`V`), " の固有値をすべて求める。結論は"]),
      displayMath(String.raw`c = (2\sinh 2K_2)^{M/2}, \qquad
V = (2\sinh 2K_2)^{M/2}\,V'`),
      paragraph(["であり、", math(String.raw`V`), " の固有値は ", math(String.raw`\epsilon = (\epsilon_\mu)`), "（各 ", math(String.raw`\epsilon_\mu \in \{0,1\}`), "）でパラメトライズされた"]),
      displayMath(String.raw`\Lambda_\epsilon = (2\sinh 2K_2)^{M/2}
\exp\!\left(\sum_{\mu \in \mathcal{I}} \gamma(\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\right)`),
      paragraph(["である。ここで ", math(String.raw`\mathcal{I}`), " は ", "〔def_Vprime〕", " の和に現れる添字の集合である。"]),
      paragraph(["この章で用いる道具は、複素数を成分とする行列の積・和・スカラー倍、行列の指数関数（", ref("def_exp"), "）、および実数の ", math(String.raw`\cosh, \sinh, \mathrm{arccosh}`), " だけである。行列式は使わない。"]),
    ],
  },
  {
    id: "note_evenEigen_001_definition_check_number_operator_integer_route_eigenvalues_of_V_004_definition_number_operator",
    targets: ["def_check_number_operator"],
    title: { tex: String.raw`\text{フェルミオン数演算子 } n_\mu` },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 6 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の定義ブロック eigenvalues_of_V_004_definition_number_operator。labels: def_number_operator。以下は本文にあったときの内容のまま。）"]),
      paragraph(["〔def_fermi〕", " および ", "〔def_Vprime〕", " と同じく"]),
      displayMath(String.raw`\mathcal{M} := \{-M,\dots,-1,1,\dots,M\}, \qquad
\mathcal{I} := \{\mu \in \{1,\dots,M\} \mid \gamma_2(\theta_\mu) \neq 0\},
\qquad m := |\mathcal{I}|`),
      paragraph(["とおく（", math(String.raw`\mathcal{M}`), " は ", "〔def_fermi〕", " で ", math(String.raw`\psi_\mu, \psi_\mu^\dagger`), " の添字が走る集合、", math(String.raw`\mathcal{I}`), " は ", "〔def_Vprime〕", " の和に現れる添字の集合である）。定義から ", math(String.raw`\mathcal{I} \subseteq \{1,\dots,M\} \subset \mathcal{M}`), " であり、", math(String.raw`\mu \in \mathcal{I}`), " なら ", math(String.raw`-\mu \in \{-M,\dots,-1\} \subset \mathcal{M}`), " でもある。"]),
      paragraph([math(String.raw`\mu \in \mathcal{I}`), " について、", "〔relation_of_gamma_2〕", " より ", math(String.raw`\gamma_2(-\theta_\mu) \neq 0`), " すなわち ", math(String.raw`\gamma_2(\theta_{-\mu}) \neq 0`), " でもあるから、", "〔def_fermi〕", " により ", math(String.raw`\psi_\mu^\dagger`), " と ", math(String.raw`\psi_{-\mu}`), " がともに定義される。そこで"]),
      displayMath(String.raw`n_\mu := \psi_\mu^\dagger \psi_{-\mu} \in \mathrm{Mat}(2^M,\mathbb{C})
\qquad (\mu \in \mathcal{I})`),
      paragraph(["と定める。", "〔gamma_2_theta_is_0〕", " より ", math(String.raw`\gamma_2(\theta_\mu) = 0`), " となる ", math(String.raw`\mu \in \{1,\dots,M\}`), " は臨界条件下の ", math(String.raw`\mu = M`), " に限られるので、臨界点でなければ ", math(String.raw`\mathcal{I} = \{1,\dots,M\}`), "（", math(String.raw`m = M`), "）、臨界点では ", math(String.raw`\mathcal{I} = \{1,\dots,M-1\}`), "（", math(String.raw`m = M-1`), "）である。"]),
      paragraph(["なお ", "〔def_fermi〕", " の ", math(String.raw`\psi_\mu, \psi_\mu^\dagger`), " の係数に現れる平方根 ", math(String.raw`\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}`), " は ", ref("def_sqrt_cc"), " で定めた**単一値の写像** ", math(String.raw`\sqrt{\cdot}:\mathbb{C}\to\mathbb{C}`), " の値であり、添字 ", math(String.raw`\mu`), " ごとに ", math(String.raw`\pm`), " を選ぶ自由度は無い。この一意性は ", "〔anticommutator_of_psi〕", " の反交換関係の成立そのものに効いており（同 Claim の Step 0）、以下で ", "〔anticommutator_of_psi〕", " を添字対 ", math(String.raw`(\mu,\mu)`), "、", math(String.raw`(\mu,-\mu)`), "、", math(String.raw`(\mu,-\nu)`), "、", math(String.raw`(-\mu,\nu)`), " へ適用するときも、この単一の値をそのまま使う。"]),
      paragraph(["この記号のもとで ", "〔def_Vprime〕", " の ", math(String.raw`V'`), " は"]),
      displayMath(String.raw`V' = \exp(X), \qquad
X := \sum_{\mu \in \mathcal{I}} \gamma(\theta_\mu)\left(n_\mu - \tfrac{1}{2}
I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)`),
      paragraph(["と書ける。"]),
    ],
  },
  {
    id: "note_evenEigen_002_claim_check_number_operator_idempotent_integer_route_eigenvalues_of_V_005_claim_number_operator_idempotent",
    targets: ["check_number_operator_idempotent"],
    title: { tex: String.raw`n_\mu^2 = n_\mu` },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 7 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の主張ブロック eigenvalues_of_V_005_claim_number_operator_idempotent。labels: number_operator_idempotent。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\mu \in \mathcal{I}`), " について、"]),
      list([[math(String.raw`\text{(1)}\quad (\psi_\mu^\dagger)^2 = 0, \qquad (\psi_{-\mu})^2 = 0`)], [math(String.raw`\text{(2)}\quad \psi_{-\mu}\psi_\mu^\dagger = I_{\mathrm{Mat}(2^M,\mathbb{C})} - n_\mu`)], [math(String.raw`\text{(3)}\quad n_\mu^2 = n_\mu`)]]),
      paragraph(["以下、", math(String.raw`2^M`), " 次の単位行列 ", math(String.raw`I_{\mathrm{Mat}(2^M,\mathbb{C})}`), " を単に ", math(String.raw`I`), " と書く。"]),
      paragraph(["証明."]),
      paragraph(["(1) ", "〔anticommutator_of_psi〕", " の第 1 式 ", math(String.raw`[\psi_\mu^\dagger, \psi_\nu^\dagger]_+ = 0`), " において ", math(String.raw`\nu = \mu`), " と取ると、反交換子の定義 ", math(String.raw`[X,Y]_+ = XY + YX`), " より"]),
      displayMath(String.raw`\begin{aligned}
0
&= [\psi_\mu^\dagger, \psi_\mu^\dagger]_+
&&\bigl(\because\ \text{反交換関係の第 1 式}\bigr)\\
&= \psi_\mu^\dagger\psi_\mu^\dagger + \psi_\mu^\dagger\psi_\mu^\dagger
&&\bigl(\because\ \text{反交換子の定義}\bigr)\\
&= 2(\psi_\mu^\dagger)^2
&&\bigl(\because\ \text{同じ項の和}\bigr)
\end{aligned}`),
      paragraph([math(String.raw`2 \neq 0`), " なので ", math(String.raw`(\psi_\mu^\dagger)^2 = 0`), "。同じく第 3 式 ", math(String.raw`[\psi_\mu, \psi_\nu]_+ = 0`), " を ", math(String.raw`\mu = \nu = -\mu`), " すなわち添字 ", math(String.raw`-\mu`), " について適用して ", math(String.raw`(\psi_{-\mu})^2 = 0`), "（", "〔def_number_operator〕", " より ", math(String.raw`\mu \in \mathcal{I}`), " なので ", math(String.raw`-\mu \in \mathcal{M} = \{-M,\dots,-1,1,\dots,M\}`), " かつ ", math(String.raw`\gamma_2(\theta_{-\mu}) \neq 0`), " であり、", "〔anticommutator_of_psi〕", " の仮定「", math(String.raw`\gamma_2(\theta_\mu)\neq 0`), " かつ ", math(String.raw`\gamma_2(\theta_\nu)\neq 0`), " なる ", math(String.raw`\mu,\nu \in \mathcal{M}`), "」を満たす）。"]),
      paragraph(["(2) ", "〔anticommutator_of_psi〕", " の第 2 式 ", math(String.raw`[\psi_\mu^\dagger, \psi_\nu]_+ = \delta^M_{\mu+\nu,0}\,I`), " において ", math(String.raw`\nu = -\mu`), " と取る。", math(String.raw`\mu + (-\mu) = 0 \equiv 0 \pmod M`), " なので ", ref("def_delta_M"), " より ", math(String.raw`\delta^M_{\mu+(-\mu),0} = 1`), " であり、"]),
      displayMath(String.raw`\begin{aligned}
\psi_{-\mu}\psi_\mu^\dagger
&= I-\psi_\mu^\dagger\psi_{-\mu}
&&\left(\because\ [\psi_\mu^\dagger,\psi_{-\mu}]_+=I\ \text{と行列の加法。}\text{〔anticommutator\_of\_psi〕}\right)\\
&= I-n_\mu
&&\left(\because\ \text{フェルミオン数演算子 }n_\mu\text{ の定義。}\text{〔def\_number\_operator〕}\right)
\end{aligned}`),
      paragraph(["(3) (1)(2) を使って"]),
      displayMath(String.raw`\begin{aligned}
n_\mu^2
&= (\psi_\mu^\dagger\psi_{-\mu})(\psi_\mu^\dagger\psi_{-\mu})
&&\bigl(\because\ \text{フェルミオン数演算子 } n_\mu \text{ の定義}\bigr)\\
&= \psi_\mu^\dagger\left(\psi_{-\mu}\psi_\mu^\dagger\right)\psi_{-\mu}
&&\bigl(\because\ \text{行列の積の結合法則}\bigr)\\
&= \psi_\mu^\dagger\left(I - n_\mu\right)\psi_{-\mu}
&&\bigl(\because\ \text{(2)}\bigr)\\
&= \psi_\mu^\dagger\psi_{-\mu} - \psi_\mu^\dagger n_\mu \psi_{-\mu}
&&\bigl(\because\ \text{行列の積の分配法則}\bigr)\\
&= n_\mu - \psi_\mu^\dagger\left(\psi_\mu^\dagger\psi_{-\mu}\right)\psi_{-\mu}
&&\bigl(\because\ n_\mu = \psi_\mu^\dagger\psi_{-\mu}\bigr)\\
&= n_\mu - (\psi_\mu^\dagger)^2\,(\psi_{-\mu})^2
&&\bigl(\because\ \text{結合法則}\bigr)\\
&= n_\mu - 0 \cdot 0
&&\bigl(\because\ \text{(1)}\bigr)\\
&= n_\mu
&&\bigl(\because\ \text{零行列との積と差}\bigr)
\end{aligned}`),
    ],
  },
  {
    id: "note_evenEigen_003_claim_check_number_operators_commute_integer_route_eigenvalues_of_V_006_claim_number_operators_commute",
    targets: ["check_number_operators_commute"],
    title: { tex: String.raw`n_\mu n_\nu = n_\nu n_\mu` },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 8 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の主張ブロック eigenvalues_of_V_006_claim_number_operators_commute。labels: number_operators_commute。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\mu, \nu \in \mathcal{I}`), " が ", math(String.raw`\mu \neq \nu`), " を満たすとき、"]),
      list([[math(String.raw`\text{(1)}\quad \psi_\mu^\dagger n_\nu = n_\nu \psi_\mu^\dagger, \qquad
\psi_{-\mu} n_\nu = n_\nu \psi_{-\mu}`)], [math(String.raw`\text{(2)}\quad n_\mu n_\nu = n_\nu n_\mu`)]]),
      paragraph(["証明."]),
      paragraph(["Step 1（4 つの反交換関係）。", math(String.raw`\mu, \nu \in \mathcal{I} \subseteq \{1,\dots,M\}`), " かつ ", math(String.raw`\mu \neq \nu`), " なので ", math(String.raw`1 \leq |\mu - \nu| \leq M-1`), " であり、とくに ", math(String.raw`\mu - \nu \not\equiv 0 \pmod M`), "。よって ", ref("def_delta_M"), " より ", math(String.raw`\delta^M_{\mu-\nu,0} = \delta^M_{-\mu+\nu,0} = 0`), " である。準備として、同じ次数の正方行列 ", math(String.raw`X, Y`), " について"]),
      displayMath(String.raw`\begin{aligned}
[X,Y]_+
&=XY+YX
&& (\because\ \text{反交換子の定義})\\
&=YX+XY
&& (\because\ \text{行列の加法の交換法則})\\
&=[Y,X]_+
&& (\because\ \text{反交換子の定義})
\end{aligned}`),
      paragraph(["が成り立つ（反交換子の対称性）。", "〔anticommutator_of_psi〕", " を ", math(String.raw`(\mu,\nu)`), "、", math(String.raw`(\mu,-\nu)`), "、", math(String.raw`(\nu,-\mu)`), "、", math(String.raw`(-\mu,-\nu)`), " に適用すると"]),
      displayMath(String.raw`\begin{aligned}
{[\psi_\mu^\dagger, \psi_\nu^\dagger]_+}
&= 0
   \quad (\because \text{〔anticommutator\_of\_psi〕}\text{ の第 1 式}) \\
{[\psi_\mu^\dagger, \psi_{-\nu}]_+}
&= \delta^M_{\mu-\nu,0}\,I
   \quad (\because \text{〔anticommutator\_of\_psi〕}\text{ の第 2 式}) \\
&= 0
   \quad (\because \delta^M_{\mu-\nu,0}=0) \\
{[\psi_{-\mu}, \psi_\nu^\dagger]_+}
&= \delta^M_{-\mu+\nu,0}\,I
   \quad (\because \text{〔anticommutator\_of\_psi〕}\text{ の第 2 式を }(\nu,-\mu)\text{ へ適用し、上の反交換子の対称性}) \\
&= 0
   \quad (\because \delta^M_{-\mu+\nu,0}=0) \\
{[\psi_{-\mu}, \psi_{-\nu}]_+}
&= 0
   \quad (\because \text{〔anticommutator\_of\_psi〕}\text{ の第 3 式})
\end{aligned}`),
      paragraph(["すなわち、", math(String.raw`A \in \{\psi_\mu^\dagger, \psi_{-\mu}\}`), " と ", math(String.raw`B \in \{\psi_\nu^\dagger, \psi_{-\nu}\}`), " のどの組み合わせでも ", math(String.raw`AB = -BA`), " が成り立つ。"]),
      paragraph(["Step 2（(1) の証明）。", math(String.raw`A \in \{\psi_\mu^\dagger, \psi_{-\mu}\}`), " を取ると、Step 1 を 2 回使って"]),
      displayMath(String.raw`\begin{aligned}
A\,n_\nu
&= A\,\psi_\nu^\dagger \psi_{-\nu}
   \quad (\because \text{フェルミオン数演算子 } n_\nu \text{ の定義}) \\
&= (-\psi_\nu^\dagger A)\,\psi_{-\nu}
   \quad (\because A\psi_\nu^\dagger = -\psi_\nu^\dagger A) \\
&= -\psi_\nu^\dagger\,(A \psi_{-\nu})
   \quad (\because \text{結合法則}) \\
&= -\psi_\nu^\dagger\,(-\psi_{-\nu} A)
   \quad (\because A\psi_{-\nu} = -\psi_{-\nu}A) \\
&= \psi_\nu^\dagger \psi_{-\nu} A
   \quad (\because \text{符号の積 } (-1)(-1) = 1 \text{ と結合法則}) \\
&= n_\nu A
   \quad (\because \text{フェルミオン数演算子 } n_\nu \text{ の定義})
\end{aligned}`),
      paragraph(["符号は ", math(String.raw`(-1)^2 = 1`), " となって消える。", math(String.raw`A = \psi_\mu^\dagger`), " と ", math(String.raw`A = \psi_{-\mu}`), " の両方でこれが成り立つ。"]),
      paragraph(["Step 3（(2) の証明）。(1) を 2 回使って"]),
      displayMath(String.raw`\begin{aligned}
n_\mu n_\nu
&= \left(\psi_\mu^\dagger \psi_{-\mu}\right) n_\nu
   \quad (\because \text{フェルミオン数演算子 } n_\mu \text{ の定義}) \\
&= \psi_\mu^\dagger\left(\psi_{-\mu} n_\nu\right)
   \quad (\because \text{結合法則}) \\
&= \psi_\mu^\dagger\left(n_\nu \psi_{-\mu}\right)
   \quad (\because \text{(1) を } A = \psi_{-\mu} \text{ へ適用}) \\
&= \left(\psi_\mu^\dagger n_\nu\right)\psi_{-\mu}
   \quad (\because \text{結合法則}) \\
&= \left(n_\nu \psi_\mu^\dagger\right)\psi_{-\mu}
   \quad (\because \text{(1) を } A = \psi_\mu^\dagger \text{ へ適用}) \\
&= n_\nu\left(\psi_\mu^\dagger\psi_{-\mu}\right)
   \quad (\because \text{結合法則}) \\
&= n_\nu n_\mu
   \quad (\because \text{フェルミオン数演算子 } n_\mu \text{ の定義})
\end{aligned}`),
    ],
  },
  {
    id: "note_evenEigen_004_claim_trace_of_check_number_operator_product_integer_route_eigenvalues_of_V_007_claim_trace_of_number_operator_product",
    targets: ["trace_of_check_number_operator_product"],
    title: { tex: String.raw`\mathrm{tr}\bigl(R_{\mu_1}^{(e_1)}\cdots R_{\mu_k}^{(e_k)}\bigr) = 2^{M-k}` },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 9 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の主張ブロック eigenvalues_of_V_007_claim_trace_of_number_operator_product。labels: trace_of_number_operator_product。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\mu \in \mathcal{I}`), " と ", math(String.raw`e \in \{0,1\}`), " に対して"]),
      displayMath(String.raw`R_\mu^{(1)} := n_\mu, \qquad R_\mu^{(0)} := I - n_\mu
\qquad \left(I = I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)`),
      paragraph(["と書く。", math(String.raw`k \in \mathbb{Z}_{\geq 0}`), "、相異なる ", math(String.raw`\mu_1, \dots, \mu_k \in \mathcal{I}`), "、および ", math(String.raw`e_1,\dots,e_k \in \{0,1\}`), " について、"]),
      displayMath(String.raw`\mathrm{tr}\!\left(R_{\mu_1}^{(e_1)} R_{\mu_2}^{(e_2)}\cdots R_{\mu_k}^{(e_k)}\right)
= 2^{M-k}`),
      paragraph(["（", math(String.raw`k = 0`), " のときは空の積を ", math(String.raw`I`), " と読み、", math(String.raw`\mathrm{tr}(I) = 2^M`), " である。）とくに ", math(String.raw`\mathrm{tr}(n_\mu) = \mathrm{tr}(I - n_\mu) = 2^{M-1}`), " であり、値は指数 ", math(String.raw`e_1,\dots,e_k`), " の選び方に依らず、因子の個数 ", math(String.raw`k`), " だけで決まる。"]),
      paragraph(["証明."]),
      paragraph([math(String.raw`n_\mu \in \mathrm{Mat}(2^M,\mathbb{C})`), " であり ", math(String.raw`I = I_{\mathrm{Mat}(2^M,\mathbb{C})}`), " は ", math(String.raw`2^M`), " 次の単位行列なので、", "トレースの基本性質より ", math(String.raw`\mathrm{tr}(I) = 2^M`), " である。", math(String.raw`k`), " に関する帰納法で示す。"]),
      paragraph(["基底段階（", math(String.raw`k = 0`), "）。"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(I)
&= 2^M
   \quad (\because \text{トレースの基本性質 (3)。}\blkref{trace_basic_properties}) \\
&= 2^{M-0}
   \quad (\because M-0=M)
\end{aligned}`),
      paragraph(["帰納段階：", math(String.raw`k \geq 1`), " とし、相異なる ", math(String.raw`k-1`), " 個の添字については主張が成り立つと仮定する。相異なる ", math(String.raw`\mu_1,\dots,\mu_k \in \mathcal{I}`), " を取り、"]),
      displayMath(String.raw`P := R_{\mu_2}^{(e_2)} R_{\mu_3}^{(e_3)}\cdots R_{\mu_k}^{(e_k)}`),
      paragraph(["とおく。", math(String.raw`\mu_1 \neq \mu_j`), "（", math(String.raw`j = 2,\dots,k`), "）なので ", "〔number_operators_commute〕", " (1) より ", math(String.raw`\psi_{\mu_1}^\dagger`), " と ", math(String.raw`\psi_{-\mu_1}`), " はどの ", math(String.raw`n_{\mu_j}`), " とも可換である。ゆえに単位行列とも可換であることと分配法則から ", math(String.raw`I-n_{\mu_j}`), " とも可換であり、したがって各 ", math(String.raw`R_{\mu_j}^{(e_j)}`), " および積 ", math(String.raw`P`), " とも可換である。同じく ", "〔number_operators_commute〕", " (2) より ", math(String.raw`n_{\mu_1}`), " と ", math(String.raw`P`), " は可換である。"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\!\left(n_{\mu_1} P\right)
&= \mathrm{tr}\!\left(\psi_{\mu_1}^\dagger \psi_{-\mu_1} P\right)
   \quad (\because \text{フェルミオン数演算子 } n_{\mu_1} \text{ の定義。}\text{〔def\_number\_operator〕}) \\
&= \mathrm{tr}\!\left(\psi_{-\mu_1} P\, \psi_{\mu_1}^\dagger\right)
   \quad (\because \text{巡回性を } A = \psi_{\mu_1}^\dagger,\ B = \psi_{-\mu_1}P \text{ に適用。}\blkref{trace_basic_properties}) \\
&= \mathrm{tr}\!\left(P\, \psi_{-\mu_1}\psi_{\mu_1}^\dagger\right)
   \quad (\because \psi_{-\mu_1} \text{ と } P \text{ が可換}) \\
&= \mathrm{tr}\!\left(P\,(I - n_{\mu_1})\right)
   \quad (\because \text{数演算子の冪等性 (2)。}\text{〔number\_operator\_idempotent〕}) \\
&= \mathrm{tr}\!\left(P-P\,n_{\mu_1}\right)
   \quad (\because \text{分配法則と単位行列の性質}) \\
&= \mathrm{tr}(P) - \mathrm{tr}(P\,n_{\mu_1})
   \quad (\because \text{トレースの線型性。}\blkref{trace_basic_properties}) \\
&= \mathrm{tr}(P) - \mathrm{tr}(n_{\mu_1} P)
   \quad (\because n_{\mu_1} \text{ と } P \text{ が可換})
\end{aligned}`),
      paragraph(["したがって"]),
      displayMath(String.raw`\begin{aligned}
2\,\mathrm{tr}(n_{\mu_1}P)
&= \mathrm{tr}(P)
   \quad (\because \text{直前の等式を移項}) \\
\mathrm{tr}(n_{\mu_1}P)
&= \frac{1}{2}\,\mathrm{tr}(P)
   \quad (\because \text{両辺を }2\text{ で割る}) \\
&= \frac{1}{2}\cdot 2^{M-(k-1)}
   \quad (\because \text{帰納法の仮定}) \\
&= \frac{1}{2}\cdot 2^{M-k+1}
   \quad (\because M-(k-1)=M-k+1) \\
&= 2^{M-k}
   \quad (\because 2^{M-k+1}=2\cdot2^{M-k})
\end{aligned}`),
      paragraph(["まず ", math(String.raw`e_1=1`), " の場合は"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\!\left(R_{\mu_1}^{(1)}P\right)
&= \mathrm{tr}\!\left(n_{\mu_1}P\right)
   \quad (\because R_{\mu_1}^{(1)}=n_{\mu_1}) \\
&= \frac{1}{2}\,\mathrm{tr}(P)
   \quad (\because \text{直前に得た }\mathrm{tr}(n_{\mu_1}P)=\tfrac12\,\mathrm{tr}(P)) \\
&= \frac{1}{2}\cdot 2^{M-(k-1)}
   \quad (\because \text{帰納法の仮定}) \\
&= \frac{1}{2}\cdot 2^{M-k+1}
   \quad (\because M-(k-1)=M-k+1) \\
&= 2^{M-k}
   \quad (\because 2^{M-k+1}=2\cdot2^{M-k})
\end{aligned}`),
      paragraph(["である。次に ", math(String.raw`e_1=0`), " の場合は"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}\!\left(R_{\mu_1}^{(0)}P\right)
&= \mathrm{tr}\!\left((I-n_{\mu_1})P\right)
   \quad (\because R_{\mu_1}^{(0)}=I-n_{\mu_1}) \\
&= \mathrm{tr}\!\left(P-n_{\mu_1}P\right)
   \quad (\because \text{分配法則と単位行列の性質}) \\
&= \mathrm{tr}(P)-\mathrm{tr}(n_{\mu_1}P)
   \quad (\because \text{トレースの線型性。}\blkref{trace_basic_properties}) \\
&= \mathrm{tr}(P)-\frac{1}{2}\,\mathrm{tr}(P)
   \quad (\because \text{直前に得た }\mathrm{tr}(n_{\mu_1}P)=\tfrac12\,\mathrm{tr}(P)) \\
&= \frac{1}{2}\,\mathrm{tr}(P)
   \quad (\because \text{複素数の四則演算}) \\
&= \frac{1}{2}\cdot2^{M-(k-1)}
   \quad (\because \text{帰納法の仮定}) \\
&= \frac{1}{2}\cdot2^{M-k+1}
   \quad (\because M-(k-1)=M-k+1) \\
&= 2^{M-k}
   \quad (\because 2^{M-k+1}=2\cdot2^{M-k})
\end{aligned}`),
      paragraph([math(String.raw`e_1\in\{0,1\}`), " なので二つの場合は尽くされ、帰納段階が示された。したがって任意の ", math(String.raw`e_1,\dots,e_k\in\{0,1\}`), " について主張が成り立つ。"]),
    ],
  },
  {
    id: "note_evenEigen_005_claim_check_joint_eigenspace_decomposition_integer_route_eigenvalues_of_V_008_claim_joint_eigenspace_decomposition",
    targets: ["check_joint_eigenspace_decomposition"],
    title: { text: "数演算子の同時固有空間分解" },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 10 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の主張ブロック eigenvalues_of_V_008_claim_joint_eigenspace_decomposition。labels: joint_eigenspace_decomposition。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\epsilon = (\epsilon_\mu)_{\mu \in \mathcal{I}} \in \{0,1\}^{\mathcal{I}}`), " に対して"]),
      displayMath(String.raw`Q_\epsilon := \prod_{\mu \in \mathcal{I}} R_\mu^{(\epsilon_\mu)}
\in \mathrm{Mat}(2^M,\mathbb{C})`),
      paragraph(["と定める。ここで ", math(String.raw`R_\mu^{(1)} = n_\mu`), "、", math(String.raw`R_\mu^{(0)} = I - n_\mu`), " は ", "〔trace_of_number_operator_product〕", " の記号であり、因子は ", "〔number_operators_commute〕", " により互いに可換なので、積の順序は問わない。"]),
      paragraph([math(String.raw`Q_\epsilon`), " は、恒等式"]),
      displayMath(String.raw`I = \prod_{\mu \in \mathcal{I}}\left(R_\mu^{(1)} + R_\mu^{(0)}\right)`),
      paragraph(["の右辺を分配法則で展開したときに現れる項のうち、各 ", math(String.raw`\mu \in \mathcal{I}`), " について因子 ", math(String.raw`R_\mu^{(\epsilon_\mu)}`), " を選んで作られる項である。", math(String.raw`\epsilon_\mu = 1`), " は ", math(String.raw`n_\mu`), " が ", math(String.raw`1`), " として働く側を、", math(String.raw`\epsilon_\mu = 0`), " は ", math(String.raw`0`), " として働く側を選ぶことに当たる（下の (3)）。このとき、"]),
      list([[math(String.raw`\text{(1)}\quad Q_\epsilon Q_{\epsilon'} = 0 \quad (\epsilon \neq \epsilon'), \qquad Q_\epsilon^2 = Q_\epsilon`)], [math(String.raw`\text{(2)}\quad \sum_{\epsilon \in \{0,1\}^{\mathcal{I}}} Q_\epsilon = I`)], [math(String.raw`\text{(3)}\quad n_\nu Q_\epsilon = \epsilon_\nu Q_\epsilon \quad (\nu \in \mathcal{I})`)], [math(String.raw`\text{(4)}\quad \mathrm{tr}(Q_\epsilon) = 2^{M-m}, \qquad \dim_{\mathbb{C}} \mathrm{im}\,Q_\epsilon = 2^{M-m}`)], [math(String.raw`\text{(5)}\quad \mathbb{C}^{2^M} = \bigoplus_{\epsilon \in \{0,1\}^{\mathcal{I}}} \mathrm{im}\,Q_\epsilon`)]]),
      paragraph(["が成り立つ。とくに ", math(String.raw`m = M`), "（臨界点でない場合）には各 ", math(String.raw`\mathrm{im}\,Q_\epsilon`), " は 1 次元である。"]),
      paragraph(["証明."]),
      paragraph(["Step 0（1 つの添字についての関係）。", "〔number_operator_idempotent〕", " (3) の ", math(String.raw`n_\mu^2 = n_\mu`), " より"]),
      displayMath(String.raw`\begin{aligned}
R_\mu^{(1)}R_\mu^{(1)}
&= n_\mu^2
   \quad (\because R_\mu^{(1)} = n_\mu \text{ の定義と冪の記法}) \\
&= n_\mu
   \quad (\because \text{上に引いた } n_\mu^2 = n_\mu) \\
&= R_\mu^{(1)}
   \quad (\because R_\mu^{(1)} = n_\mu \text{ の定義})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
R_\mu^{(0)}R_\mu^{(0)}
&= (I-n_\mu)^2
   \quad (\because R_\mu^{(0)} = I - n_\mu \text{ の定義と冪の記法}) \\
&= I - 2n_\mu + n_\mu^2
   \quad (\because \text{分配法則と、単位行列との積}) \\
&= I - 2n_\mu + n_\mu
   \quad (\because \text{上に引いた } n_\mu^2 = n_\mu) \\
&= I - n_\mu
   \quad (\because -2n_\mu + n_\mu = -n_\mu) \\
&= R_\mu^{(0)}
   \quad (\because R_\mu^{(0)} = I - n_\mu \text{ の定義})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
R_\mu^{(1)}R_\mu^{(0)}
&= n_\mu(I - n_\mu)
   \quad (\because R_\mu^{(1)},\ R_\mu^{(0)} \text{ の定義}) \\
&= n_\mu - n_\mu^2
   \quad (\because \text{分配法則と、単位行列との積}) \\
&= n_\mu - n_\mu
   \quad (\because \text{上に引いた } n_\mu^2 = n_\mu) \\
&= 0
   \quad (\because \text{加法の逆元})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
R_\mu^{(0)}R_\mu^{(1)}
&= (I - n_\mu)n_\mu
   \quad (\because R_\mu^{(0)},\ R_\mu^{(1)} \text{ の定義}) \\
&= n_\mu - n_\mu^2
   \quad (\because \text{分配法則と、単位行列との積}) \\
&= n_\mu - n_\mu
   \quad (\because \text{上に引いた } n_\mu^2 = n_\mu) \\
&= 0
   \quad (\because \text{加法の逆元})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
R_\mu^{(1)} + R_\mu^{(0)}
&= n_\mu + (I - n_\mu)
   \quad (\because R_\mu^{(1)},\ R_\mu^{(0)} \text{ の定義}) \\
&= I
   \quad (\because n_\mu + (-n_\mu) = 0 \text{ と零元との和})
\end{aligned}`),
      paragraph(["また ", math(String.raw`\mu \neq \nu`), " のとき ", "〔number_operators_commute〕", " (2) より ", math(String.raw`n_\mu n_\nu = n_\nu n_\mu`), " であり、", math(String.raw`I`), " は任意の行列と可換だから、", math(String.raw`R_\mu^{(e)}`), " と ", math(String.raw`R_\nu^{(e')}`), " も可換である。"]),
      paragraph(["Step 1（(1) の証明）。", math(String.raw`\epsilon \neq \epsilon'`), " なら、ある ", math(String.raw`\nu \in \mathcal{I}`), " で ", math(String.raw`\epsilon_\nu \neq \epsilon'_\nu`), "。因子はすべて可換なので、", math(String.raw`Q_\epsilon Q_{\epsilon'}`), " の中で添字 ", math(String.raw`\nu`), " の 2 因子を隣接させられて"]),
      displayMath(String.raw`\begin{aligned}
Q_\epsilon Q_{\epsilon'}
&= \left(\prod_{\mu \neq \nu} R_\mu^{(\epsilon_\mu)}R_\mu^{(\epsilon'_\mu)}\right)
  R_\nu^{(\epsilon_\nu)}R_\nu^{(\epsilon'_\nu)}
   \quad (\because \text{因子の可換性により添字 }\nu\text{ の二因子を隣接させる}) \\
&= \left(\prod_{\mu \neq \nu} R_\mu^{(\epsilon_\mu)}R_\mu^{(\epsilon'_\mu)}\right)\cdot 0
   \quad (\because \epsilon_\nu\neq\epsilon'_\nu\text{ と Step 0 の直交性}) \\
&= 0
   \quad (\because \text{零行列との積})
\end{aligned}`),
      paragraph([math(String.raw`\epsilon = \epsilon'`), " のときは各因子が Step 0 より冪等なので"]),
      displayMath(String.raw`\begin{aligned}
Q_\epsilon^2
&= \prod_{\mu\in\mathcal I}R_\mu^{(\epsilon_\mu)}R_\mu^{(\epsilon_\mu)}
   \quad (\because \text{因子の可換性}) \\
&= \prod_{\mu\in\mathcal I}R_\mu^{(\epsilon_\mu)}
   \quad (\because \text{Step 0 の冪等性を各因子へ適用}) \\
&= Q_\epsilon
   \quad (\because Q_\epsilon\text{ の定義})
\end{aligned}`),
      paragraph(["Step 2（(2) の証明）。Step 0 の ", math(String.raw`R_\mu^{(1)} + R_\mu^{(0)} = I`), " を各因子に代入し、可換な有限個の因子の積を分配法則で展開すると"]),
      displayMath(String.raw`\begin{aligned}
I
&= \prod_{\mu \in \mathcal{I}}\left(R_\mu^{(1)} + R_\mu^{(0)}\right)
   \quad (\because \text{Step 0 の }R_\mu^{(1)}+R_\mu^{(0)}=I) \\
&= \sum_{\epsilon \in \{0,1\}^{\mathcal{I}}} \prod_{\mu \in \mathcal{I}} R_\mu^{(\epsilon_\mu)}
   \quad (\because \text{有限積を分配法則で展開}) \\
&= \sum_{\epsilon \in \{0,1\}^{\mathcal{I}}} Q_\epsilon
   \quad (\because Q_\epsilon\text{ の定義})
\end{aligned}`),
      paragraph(["（展開して現れる項は、各 ", math(String.raw`\mu`), " について ", math(String.raw`R_\mu^{(1)}`), " と ", math(String.raw`R_\mu^{(0)}`), " のどちらを選ぶかの全ての選び方に 1 対 1 に対応し、その選び方の全体が ", math(String.raw`\{0,1\}^{\mathcal{I}}`), " である。）"]),
      paragraph(["Step 3（(3) の証明）。", math(String.raw`\nu \in \mathcal{I}`), " を固定する。因子はすべて可換なので"]),
      displayMath(String.raw`n_\nu Q_\epsilon
= \left(\prod_{\mu \neq \nu} R_\mu^{(\epsilon_\mu)}\right) n_\nu R_\nu^{(\epsilon_\nu)}
\quad (\because Q_\epsilon\text{ の定義と因子の可換性})`),
      paragraph([math(String.raw`\epsilon_\nu = 1`), " なら"]),
      displayMath(String.raw`\begin{aligned}
n_\nu R_\nu^{(1)}
&= n_\nu n_\nu \quad (\because R_\nu^{(1)}\text{ の定義}) \\
&= n_\nu \quad (\because \text{Step 0 の冪等性}) \\
&= R_\nu^{(1)} \quad (\because R_\nu^{(1)}\text{ の定義}) \\
&= \epsilon_\nu R_\nu^{(\epsilon_\nu)} \quad (\because \epsilon_\nu=1)
\end{aligned}`),
      paragraph([math(String.raw`\epsilon_\nu = 0`), " なら"]),
      displayMath(String.raw`\begin{aligned}
n_\nu R_\nu^{(0)}
&= n_\nu(I-n_\nu) \quad (\because R_\nu^{(0)}\text{ の定義}) \\
&= 0 \quad (\because \text{Step 0 の直交性}) \\
&= \epsilon_\nu R_\nu^{(\epsilon_\nu)} \quad (\because \epsilon_\nu=0)
\end{aligned}`),
      paragraph(["いずれの場合も"]),
      displayMath(String.raw`\begin{aligned}
n_\nu Q_\epsilon
&= \left(\prod_{\mu\neq\nu}R_\mu^{(\epsilon_\mu)}\right)n_\nu R_\nu^{(\epsilon_\nu)}
   \quad (\because Q_\epsilon\text{ の定義と因子の可換性}) \\
&= \left(\prod_{\mu\neq\nu}R_\mu^{(\epsilon_\mu)}\right)\epsilon_\nu R_\nu^{(\epsilon_\nu)}
   \quad (\because \text{上の二つの場合}) \\
&= \epsilon_\nu Q_\epsilon
   \quad (\because Q_\epsilon\text{ の定義})
\end{aligned}`),
      paragraph(["Step 4（(4) の証明）。", math(String.raw`T := \{\mu \in \mathcal{I} \mid \epsilon_\mu = 1\}`), " とおくと"]),
      displayMath(String.raw`\begin{aligned}
Q_\epsilon
&= \prod_{\mu \in \mathcal{I}} R_\mu^{(\epsilon_\mu)}
   \quad (\because Q_\epsilon\text{ の定義}) \\
&= \left(\prod_{\mu \in T} R_\mu^{(1)}\right)\prod_{\mu \in \mathcal{I}\setminus T} R_\mu^{(0)}
   \quad (\because T\text{ の定義と因子の可換性}) \\
&= \left(\prod_{\mu \in T} n_\mu\right)\prod_{\mu \in \mathcal{I}\setminus T}(I - n_\mu)
   \quad (\because R_\mu^{(1)},\,R_\mu^{(0)}\text{ の定義})
\end{aligned}`),
      paragraph(["である。第 2 の積を分配法則で展開すると"]),
      displayMath(String.raw`\prod_{\mu \in \mathcal{I}\setminus T}(I - n_\mu)
= \sum_{S \subseteq \mathcal{I}\setminus T} (-1)^{|S|} \prod_{\mu \in S} n_\mu
\quad (\because \text{有限積を分配法則で展開})`),
      paragraph(["であるから、トレースの線型性（", ref("trace_basic_properties"), " (1)）と ", "〔trace_of_number_operator_product〕", "（", math(String.raw`T`), " と ", math(String.raw`S`), " は交わらないので ", math(String.raw`T \cup S`), " の元は相異なる ", math(String.raw`|T| + |S|`), " 個）より"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(Q_\epsilon)
&= \sum_{S \subseteq \mathcal{I}\setminus T} (-1)^{|S|}\,
   \mathrm{tr}\!\left(\prod_{\mu \in T \cup S} n_\mu\right)
   \quad (\because \text{上の展開とトレースの線型性}) \\
&= \sum_{S \subseteq \mathcal{I}\setminus T} (-1)^{|S|}\, 2^{M - |T| - |S|}
   \quad (\because \text{数演算子の積のトレース}) \\
&= 2^{M-|T|}\sum_{j=0}^{m-|T|}\binom{m-|T|}{j}(-1)^{j}\,2^{-j}
   \quad (\because |\mathcal{I}\setminus T| = m - |T| \text{ で、大きさ } j \text{ の部分集合は } \tbinom{m-|T|}{j} \text{ 個}) \\
&= 2^{M-|T|}\left(1 - \tfrac{1}{2}\right)^{m-|T|}
   \quad (\because \text{二項定理}) \\
&= 2^{M-|T|}\cdot 2^{-(m-|T|)}
   \quad (\because 1-\tfrac12=\tfrac12=2^{-1}\text{ と冪の法則}) \\
&= 2^{M-m}
   \quad (\because \text{同じ底の冪の積})
\end{aligned}`),
      paragraph([math(String.raw`Q_\epsilon`), " は Step 1 より冪等である。したがって"]),
      displayMath(String.raw`\begin{aligned}
\dim_{\mathbb{C}}\mathrm{im}\,Q_\epsilon
&= \mathrm{tr}(Q_\epsilon)
   \quad (\because \text{冪等行列のトレースは像の次元（}\blkref{trace_of_idempotent}\text{）。} Q_\epsilon \text{ は Step 1 より冪等}) \\
&= 2^{M-m}
   \quad (\because \text{上で計算した } \mathrm{tr}(Q_\epsilon))
\end{aligned}`),
      paragraph(["Step 5（(5) の証明）。(2) より任意の ", math(String.raw`x \in \mathbb{C}^{2^M}`), " について"]),
      displayMath(String.raw`\begin{aligned}
x
&= Ix
   \quad (\because I\text{ は単位行列}) \\
&= \left(\sum_\epsilon Q_\epsilon\right)x
   \quad (\because \text{(2)}) \\
&= \sum_\epsilon Q_\epsilon x
   \quad (\because \text{行列作用の線型性})
\end{aligned}`),
      paragraph(["であり、各 ", math(String.raw`Q_\epsilon x`), " は ", math(String.raw`\mathrm{im}\,Q_\epsilon`), " に属するので、これらの像の和は全体を張る。直和であることを見るために ", math(String.raw`\sum_\epsilon y_\epsilon = 0`), "（", math(String.raw`y_\epsilon \in \mathrm{im}\,Q_\epsilon`), "）とする。各 ", math(String.raw`\epsilon`), " に対して ", math(String.raw`y_\epsilon = Q_\epsilon x_\epsilon`), " となる ", math(String.raw`x_\epsilon\in\mathbb C^{2^M}`), " を取る。(1) より、各 ", math(String.raw`\epsilon,\epsilon'`), " について"]),
      displayMath(String.raw`\begin{aligned}
Q_{\epsilon'}y_\epsilon
&= Q_{\epsilon'}Q_\epsilon x_\epsilon
   \quad (\because y_\epsilon=Q_\epsilon x_\epsilon) \\
&=
\begin{cases}
0, & \epsilon\ne\epsilon', \\
Q_\epsilon x_\epsilon, & \epsilon=\epsilon'
\end{cases}
   \quad (\because \text{(1) の直交性と冪等性}) \\
&=
\begin{cases}
0, & \epsilon\ne\epsilon', \\
y_\epsilon, & \epsilon=\epsilon'
\end{cases}
   \quad (\because y_\epsilon=Q_\epsilon x_\epsilon)
\end{aligned}`),
      paragraph(["である。したがって各 ", math(String.raw`\epsilon'`), " について"]),
      displayMath(String.raw`\begin{aligned}
0
&= Q_{\epsilon'}0
   \quad (\because \text{線型写像は零ベクトルを零ベクトルへ写す}) \\
&= Q_{\epsilon'}\left(\sum_\epsilon y_\epsilon\right)
   \quad (\because \sum_\epsilon y_\epsilon=0) \\
&= \sum_\epsilon Q_{\epsilon'}y_\epsilon
   \quad (\because \text{行列作用の線型性}) \\
&= y_{\epsilon'}
   \quad (\because \text{(1) の直交性と冪等性})
\end{aligned}`),
      paragraph(["が成り立つので、和は直和である。"]),
      paragraph(["（次元の整合：", math(String.raw`\left|\{0,1\}^{\mathcal{I}}\right| = 2^m`), " 個の空間がそれぞれ ", math(String.raw`2^{M-m}`), " 次元で、合計 ", math(String.raw`2^m \cdot 2^{M-m} = 2^M`), " となり ", math(String.raw`\mathbb{C}^{2^M}`), " の次元に一致する。）"]),
    ],
  },
  {
    id: "note_evenEigen_006_claim_eigenvalues_of_check_Vprime_integer_route_eigenvalues_of_V_009_claim_eigenvalues_of_Vprime",
    targets: ["eigenvalues_of_check_Vprime"],
    title: { tex: String.raw`V' \text{ の固有値}` },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 11 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の主張ブロック eigenvalues_of_V_009_claim_eigenvalues_of_Vprime。labels: eigenvalues_of_Vprime。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\epsilon \in \{0,1\}^{\mathcal{I}}`), " に対して"]),
      displayMath(String.raw`g(\epsilon) := \sum_{\mu \in \mathcal{I}} \gamma(\theta_\mu)
\left(\epsilon_\mu - \tfrac{1}{2}\right) \in \mathbb{R}`),
      paragraph(["とおく。このとき"]),
      displayMath(String.raw`V' Q_\epsilon = \exp(g(\epsilon)) Q_\epsilon`),
      paragraph(["が成り立つ。すなわち ", math(String.raw`\mathrm{im}\,Q_\epsilon`), " の各元は ", math(String.raw`V'`), " の固有値 ", math(String.raw`\exp(g(\epsilon))`), " の固有ベクトルであり、", "〔joint_eigenspace_decomposition〕", " (5) より ", math(String.raw`V'`), " は対角化可能で、その固有値は重複度を込めて"]),
      displayMath(String.raw`\left\{\,\exp(g(\epsilon)) \ \text{（重複度 } 2^{M-m}\text{）} \ \middle|\ \epsilon \in \{0,1\}^{\mathcal{I}}\,\right\}`),
      paragraph(["で尽くされる（個数は重複度を込めて ", math(String.raw`2^m\cdot 2^{M-m} = 2^M`), "）。とくに ", math(String.raw`V'`), " の固有値はすべて正の実数である。"]),
      paragraph(["証明."]),
      paragraph(["Step 1（", math(String.raw`X Q_\epsilon = g(\epsilon) Q_\epsilon`), "）。", "〔def_number_operator〕", " の ", math(String.raw`X = \sum_{\mu\in\mathcal{I}}\gamma(\theta_\mu)(n_\mu - \tfrac12 I)`), " に ", "〔joint_eigenspace_decomposition〕", " (3) を代入して"]),
      displayMath(String.raw`\begin{aligned}
X Q_\epsilon
&= \sum_{\mu \in \mathcal{I}} \gamma(\theta_\mu)
   \left(n_\mu Q_\epsilon - \tfrac{1}{2} Q_\epsilon\right)
   \quad (\because \text{〔def\_number\_operator〕}\text{ と行列の積の分配法則}) \\
&= \sum_{\mu \in \mathcal{I}} \gamma(\theta_\mu)
   \left(\epsilon_\mu Q_\epsilon - \tfrac{1}{2} Q_\epsilon\right)
   \quad (\because \text{〔joint\_eigenspace\_decomposition〕}\text{ (3)}) \\
&= \left(\sum_{\mu \in \mathcal{I}} \gamma(\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\right) Q_\epsilon
   \quad (\because \text{有限和の線型性で } Q_\epsilon \text{ を右へくくり出す}) \\
&= g(\epsilon)\,Q_\epsilon
   \quad (\because g(\epsilon) \text{ の定義})
\end{aligned}`),
      paragraph(["Step 2（", math(String.raw`X^k Q_\epsilon = g(\epsilon)^k Q_\epsilon`), "）。", math(String.raw`k`), " に関する帰納法。", math(String.raw`k=0`), " は自明。", math(String.raw`X^k Q_\epsilon = g(\epsilon)^k Q_\epsilon`), " を仮定すると、Step 1 より"]),
      displayMath(String.raw`\begin{aligned}
X^{k+1}Q_\epsilon
&= X\left(X^k Q_\epsilon\right)
   \quad (\because \text{冪の定義 } X^{k+1} = X X^k \text{ と行列の積の結合法則}) \\
&= X\left(g(\epsilon)^k Q_\epsilon\right)
   \quad (\because \text{帰納法の仮定}) \\
&= g(\epsilon)^k\left(X Q_\epsilon\right)
   \quad (\because \text{スカラー倍と行列の積の交換}) \\
&= g(\epsilon)^{k+1} Q_\epsilon
   \quad (\because \text{Step 1 の } X Q_\epsilon = g(\epsilon) Q_\epsilon \text{ と冪の定義})
\end{aligned}`),
      paragraph(["Step 3（指数関数へ）。", ref("def_exp"), " より ", math(String.raw`V' = \exp(X) = \sum_{k=0}^{\infty}\frac{1}{k!}X^k`), " であり、この級数は ", ref("exp_converges"), " により ", ref("def_matrix_norm"), " のノルムについて収束する。部分和を ", math(String.raw`E_K := \sum_{k=0}^{K}\frac{1}{k!}X^k`), " と書くと、Step 2 と有限和の線型性から"]),
      displayMath(String.raw`\begin{aligned}
E_K Q_\epsilon
&= \sum_{k=0}^{K}\frac{1}{k!}X^k Q_\epsilon
   \quad (\because E_K \text{ の定義と行列の積の分配法則}) \\
&= \sum_{k=0}^{K}\frac{1}{k!}\,g(\epsilon)^k Q_\epsilon
   \quad (\because \text{Step 2 を各項へ適用}) \\
&= \left(\sum_{k=0}^{K}\frac{g(\epsilon)^k}{k!}\right) Q_\epsilon
   \quad (\because \text{有限和の線型性で } Q_\epsilon \text{ を右へくくり出す})
\end{aligned}`),
      paragraph([math(String.raw`K \to \infty`), " とすると、左辺は ", ref("matrix_multiplication_continuity"), " より ", math(String.raw`\exp(X) Q_\epsilon = V' Q_\epsilon`), " に収束し、右辺は ", ref("scalar_exp_is_limit_of_partial_sums"), " より ", math(String.raw`\exp(g(\epsilon))Q_\epsilon`), " に収束する。極限の一意性より"]),
      displayMath(String.raw`V' Q_\epsilon = \exp(g(\epsilon)) Q_\epsilon`),
      paragraph(["Step 4（固有値の言い換え）。", math(String.raw`y \in \mathrm{im}\,Q_\epsilon`), " なら ", math(String.raw`y = Q_\epsilon x`), " と書けて、", "〔joint_eigenspace_decomposition〕", " (1) より"]),
      displayMath(String.raw`\begin{aligned}
Q_\epsilon y
&= Q_\epsilon^2 x
   \quad (\because y = Q_\epsilon x) \\
&= Q_\epsilon x
   \quad (\because \text{〔joint\_eigenspace\_decomposition〕}\text{ (1) の冪等性}) \\
&= y
   \quad (\because y = Q_\epsilon x)
\end{aligned}`),
      paragraph(["だから"]),
      displayMath(String.raw`\begin{aligned}
V' y
&= V' Q_\epsilon y
   \quad (\because \text{上の } Q_\epsilon y = y) \\
&= \exp(g(\epsilon)) Q_\epsilon y
   \quad (\because \text{Step 3 の } V' Q_\epsilon = \exp(g(\epsilon)) Q_\epsilon) \\
&= \exp(g(\epsilon)) y
   \quad (\because \text{上の } Q_\epsilon y = y)
\end{aligned}`),
      paragraph(["〔joint_eigenspace_decomposition〕", " (5) より ", math(String.raw`\mathbb{C}^{2^M}`), " は ", math(String.raw`\mathrm{im}\,Q_\epsilon`), " たちの直和だから、各 ", math(String.raw`\mathrm{im}\,Q_\epsilon`), " の基底を合わせると ", math(String.raw`V'`), " の固有ベクトルからなる ", math(String.raw`\mathbb{C}^{2^M}`), " の基底が得られる。したがって ", math(String.raw`V'`), " は対角化可能で、固有値は ", math(String.raw`\exp(g(\epsilon))`), " が重複度 ", math(String.raw`\dim \mathrm{im}\,Q_\epsilon = 2^{M-m}`), " で現れるもので尽くされる。"]),
      paragraph([math(String.raw`g(\epsilon) \in \mathbb{R}`), "（", "〔def_gamma_theta_mu〕", " より ", math(String.raw`\gamma(\theta_\mu) \in \mathbb{R}_{\geq 0}`), "）なので ", math(String.raw`\exp(g(\epsilon)) > 0`), "（", ref("real_exp_positive"), "）である。"]),
    ],
  },
  {
    id: "note_evenEigen_007_claim_trace_of_check_Vprime_integer_route_eigenvalues_of_V_010_claim_trace_of_Vprime",
    targets: ["trace_of_check_Vprime"],
    title: { tex: String.raw`\mathrm{tr}(V') = \mathrm{tr}(V'^{-1}) > 0` },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 12 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の主張ブロック eigenvalues_of_V_010_claim_trace_of_Vprime。labels: trace_of_Vprime。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`V'`), " は可逆で ", math(String.raw`V'^{-1} = \exp(-X)`), " であり、"]),
      displayMath(String.raw`\mathrm{tr}(V') = \mathrm{tr}(V'^{-1})
= 2^{M-m}\prod_{\mu \in \mathcal{I}} 2\cosh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
\ \in \mathbb{R}_{>0}`),
      paragraph(["証明."]),
      paragraph(["Step 1（可逆性）。", math(String.raw`X`), " と ", math(String.raw`-X`), " は可換なので"]),
      displayMath(String.raw`\begin{aligned}
\exp(X)\exp(-X)
&= \exp\bigl(X+(-X)\bigr)
   \quad (\because \text{指数行列の積の定理}) \\
&= \exp(0)
   \quad (\because \text{加法の逆元}) \\
&= I
   \quad (\because \exp(0)=I)
\end{aligned}`),
      paragraph([ref("theorem_exp_product"), "、", ref("theorem_exp_zero"), "。同様に"]),
      displayMath(String.raw`\begin{aligned}
\exp(-X)\exp(X)
&= \exp\bigl((-X)+X\bigr)
   \quad (\because \text{指数行列の積の定理}) \\
&= \exp(0)
   \quad (\because \text{加法の逆元}) \\
&= I
   \quad (\because \exp(0)=I)
\end{aligned}`),
      paragraph(["だから ", math(String.raw`V' = \exp(X)`), " は可逆で ", math(String.raw`V'^{-1} = \exp(-X)`), "。"]),
      paragraph(["Step 2（トレースの計算）。", "〔joint_eigenspace_decomposition〕", " (2) と ", "〔eigenvalues_of_Vprime〕", "、および ", ref("trace_basic_properties"), " (1) より"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(V')
&= \mathrm{tr}\!\left(V' \sum_{\epsilon} Q_\epsilon\right)
   \quad (\because \textstyle\sum_\epsilon Q_\epsilon = I) \\
&= \sum_{\epsilon} \mathrm{tr}\!\left(V' Q_\epsilon\right)
   \quad (\because \text{トレースの線型性}) \\
&= \sum_{\epsilon} \exp(g(\epsilon))\,\mathrm{tr}(Q_\epsilon)
   \quad (\because V'Q_\epsilon = \exp(g(\epsilon))Q_\epsilon) \\
&= 2^{M-m}\sum_{\epsilon \in \{0,1\}^{\mathcal{I}}} \exp(g(\epsilon))
   \quad (\because \mathrm{tr}(Q_\epsilon) = 2^{M-m})
\end{aligned}`),
      paragraph(["Step 3（積への分解）。", math(String.raw`g(\epsilon) = \sum_{\mu}\gamma(\theta_\mu)(\epsilon_\mu - \tfrac12)`), " なので、", ref("scalar_exp_product"), " を繰り返し適用して"]),
      displayMath(String.raw`\exp(g(\epsilon)) = \prod_{\mu \in \mathcal{I}}
\exp\!\left(\gamma(\theta_\mu)\left(\epsilon_\mu - \tfrac{1}{2}\right)\right)
\quad (\because \text{実数の exp の積公式を有限回適用。}\blkref{scalar_exp_product})`),
      paragraph([math(String.raw`\epsilon`), " は各成分を独立に ", math(String.raw`0`), " か ", math(String.raw`1`), " から選ぶので、有限個の因子の積の展開（Step 2 の ", math(String.raw`\sum_\epsilon`), " と同じ 1 対 1 対応）により"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\epsilon \in \{0,1\}^{\mathcal{I}}} \exp(g(\epsilon))
&= \prod_{\mu \in \mathcal{I}}
   \left(\exp\!\left(-\tfrac{\gamma(\theta_\mu)}{2}\right)
   + \exp\!\left(+\tfrac{\gamma(\theta_\mu)}{2}\right)\right)
   \quad \left(\because \text{各 }\epsilon_\mu\in\{0,1\}\text{ の独立な選択による有限積の展開}\right) \\
&= \prod_{\mu \in \mathcal{I}} 2\cosh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
   \quad \left(\because \cosh x = \frac{\exp(x) + \exp(-x)}{2}\ \blkref{def_cosh_sinh}\right)
\end{aligned}`),
      paragraph(["Step 4（", math(String.raw`V'^{-1}`), " についても同じ値）。", math(String.raw`V'^{-1} = \exp(-X)`), " であり、", math(String.raw`-X = \sum_\mu(-\gamma(\theta_\mu))(n_\mu - \tfrac12 I)`), " だから、Step 1〜3 をそのまま ", math(String.raw`\gamma(\theta_\mu) \to -\gamma(\theta_\mu)`), " として適用でき"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(V'^{-1})
&= 2^{M-m}\prod_{\mu \in \mathcal{I}} 2\cosh\!\left(\frac{-\gamma(\theta_\mu)}{2}\right)
   \quad (\because \text{Steps 1--3 を }-X\text{ へ適用}) \\
&= 2^{M-m}\prod_{\mu \in \mathcal{I}} 2\cosh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
   \quad (\because \cosh\text{ は偶関数}) \\
&= \mathrm{tr}(V')
   \quad (\because \text{Steps 2--3 の }\mathrm{tr}(V')\text{ の計算})
\end{aligned}`),
      paragraph(["最後から 2 番目の等号は ", math(String.raw`\cosh`), " が偶関数であること（", ref("cosh_sinh_basic_properties"), "）による。"]),
      paragraph(["Step 5（正値性）。", "〔def_gamma_theta_mu〕", " より ", math(String.raw`\gamma(\theta_\mu) \in \mathbb{R}_{\geq 0}`), " であり、", ref("cosh_sinh_basic_properties"), " より ", math(String.raw`\cosh x \geq 1`), "。したがって"]),
      displayMath(String.raw`\begin{aligned}
2\cosh\!\left(\frac{\gamma(\theta_\mu)}{2}\right)
&\geq 2
   \quad (\because \cosh x\geq1) \\
&>0
   \quad (\because 2>0)
\end{aligned}`),
      paragraph(["である。さらに ", math(String.raw`2^{M-m}>0`), " なので、正の因子の有限積である Step 2--3 の表示から ", math(String.raw`\mathrm{tr}(V')>0`), " を得る。"]),
    ],
  },
  {
    id: "note_evenEigen_008_claim_V_plus_is_positive_definite_integer_route_eigenvalues_of_V_015_claim_V_is_positive_definite",
    targets: ["V_plus_is_positive_definite"],
    title: { tex: String.raw`V \text{ は正定値、とくに } \mathrm{tr}(V) > 0` },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 17 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の主張ブロック eigenvalues_of_V_015_claim_V_is_positive_definite。labels: V_is_positive_definite。以下は本文にあったときの内容のまま。）"]),
      paragraph(["〔V_eq_Vprime〕", " の ", math(String.raw`V := (V_1^{(\pm)})^{1/2}\,V_2\,(V_1^{(\pm)})^{1/2}`), " について（", math(String.raw`(V_1^{(\pm)})^{1/2} := \exp\!\left(\tfrac{1}{2}iK_1H_1^{(\pm)}\right) = \exp\!\left(\tfrac{1}{2}S_1^{(\pm)}\right)`), " は ", "〔ホロノミック量子場_p142下段_1〕", " の proof で用いられている規約）、"]),
      displayMath(String.raw`V = (2s_2)^{M/2}\,\exp\!\left(\tfrac{1}{2}S_1^{(\pm)}\right)
\exp\!\left(S_2\right)\exp\!\left(\tfrac{1}{2}S_1^{(\pm)}\right)`),
      paragraph(["であり、", math(String.raw`V`), " は可逆で正定値、", math(String.raw`V^{-1}`), " も正定値である。とくに"]),
      displayMath(String.raw`\mathrm{tr}(V) \in \mathbb{R}_{>0}, \qquad \mathrm{tr}(V^{-1}) \in \mathbb{R}_{>0}`),
      paragraph(["証明."]),
      paragraph(["Step 1（表示）。"]),
      displayMath(String.raw`\begin{aligned}
V
&= (V_1^{(\pm)})^{1/2}\,V_2\,(V_1^{(\pm)})^{1/2}
   \quad (\because V \text{ の定義}) \\
&= \exp\!\left(\tfrac12 S_1^{(\pm)}\right)V_2\,\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because (V_1^{(\pm)})^{1/2} \text{ の規約}) \\
&= \exp\!\left(\tfrac12 S_1^{(\pm)}\right)(2\sinh 2K_2)^{M/2}
   \exp\!\left(K_2^*\textstyle\sum_{m}\sigma_m^x\right)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because V_2 \text{ の記号の定義}) \\
&= \exp\!\left(\tfrac12 S_1^{(\pm)}\right)(2s_2)^{M/2}\exp(S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{実対称性の Step 1: 指数の中身は } S_2\text{。}s_2 := \sinh 2K_2) \\
&= (2s_2)^{M/2}\exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{スカラー行列は全行列と可換})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
V\,W
&= (2s_2)^{M/2}\exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   (2s_2)^{-M/2}\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{Step 1 の表示と } W \text{ の定義}) \\
&= (2s_2)^{M/2}(2s_2)^{-M/2}\exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)
   \exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{スカラー行列は全行列と可換}) \\
&= \exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)
   \exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)
   \quad (\because (2s_2)^{M/2}(2s_2)^{-M/2} = 1) \\
&= \exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)
   \exp\!\left(\tfrac12 S_1^{(\pm)}-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{可換行列の exp 積公式。}\tfrac12 S_1^{(\pm)} \text{ と }-\tfrac12 S_1^{(\pm)} \text{ は可換}) \\
&= \exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)\exp(-S_2)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \exp(O) = I) \\
&= \exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2-S_2)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{可換行列の exp 積公式。}S_2 \text{ と }-S_2 \text{ は可換}) \\
&= \exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \exp(O) = I) \\
&= \exp\!\left(\tfrac12 S_1^{(\pm)}-\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{可換行列の exp 積公式。}\tfrac12 S_1^{(\pm)} \text{ と }-\tfrac12 S_1^{(\pm)} \text{ は可換}) \\
&= I
   \quad (\because \exp(O) = I)
\end{aligned}`),
      paragraph(["これが statement の表示である（", math(String.raw`V_2`), " の記号の定義は ", ref("def_transfer_matrix_symbols"), "、指数の中身が ", math(String.raw`S_2`), " に等しいことは ", ref("iH_is_real_symmetric"), " の Step 1、スカラーを前へ出す操作は ", ref("scalar_identity_commutes"), "）。"]),
      paragraph(["Step 2（各因子の性質）。", ref("iH_is_real_symmetric"), " より ", math(String.raw`\tfrac12 S_1^{(\pm)}`), " と ", math(String.raw`S_2`), " はエルミートである。", ref("exp_hermitian_is_positive_definite"), " より"]),
      list([[math(String.raw`B := \exp\!\left(\tfrac12 S_1^{(\pm)}\right)`), " はエルミートかつ正定値、とくに可逆"], [math(String.raw`A := \exp(S_2)`), " は正定値"]]),
      paragraph(["Step 3（正定値性）。"]),
      displayMath(String.raw`\begin{aligned}
\exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
&= B A B
   \quad (\because A,\ B \text{ の定義}) \\
&= B^* A B
   \quad (\because B \text{ はエルミート: } B^* = B)
\end{aligned}`),
      paragraph([ref("congruence_preserves_positive_definite"), " より ", math(String.raw`B^*AB`), " は正定値。", math(String.raw`K_2 \in \mathbb{R}_{>0}`), " より ", math(String.raw`s_2 = \sinh 2K_2 > 0`), " なので ", math(String.raw`(2s_2)^{M/2} \in \mathbb{R}_{>0}`), " であり、", ref("positive_real_multiple_preserves_positive_definite"), " より ", math(String.raw`V = (2s_2)^{M/2}B^*AB`), " も正定値である。"]),
      paragraph(["Step 4（可逆性と ", math(String.raw`V^{-1}`), "）。", math(String.raw`W := (2s_2)^{-M/2}\,\exp\!\left(-\tfrac{1}{2}S_1^{(\pm)}\right)
\exp\!\left(-S_2\right)\exp\!\left(-\tfrac{1}{2}S_1^{(\pm)}\right)`), " と置く。"]),
      displayMath(String.raw`\begin{aligned}
W\,V
&= (2s_2)^{-M/2}\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2)\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)
   (2s_2)^{M/2}\exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because W \text{ の定義と Step 1 の表示}) \\
&= (2s_2)^{-M/2}(2s_2)^{M/2}\exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2)
   \exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{スカラー行列は全行列と可換}) \\
&= \exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2)
   \exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)\exp(S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because (2s_2)^{-M/2}(2s_2)^{M/2} = 1) \\
&= \exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2)
   \exp\!\left(-\tfrac12 S_1^{(\pm)} + \tfrac12 S_1^{(\pm)}\right)\exp(S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{可換行列の exp 積公式。} -\tfrac12 S_1^{(\pm)} \text{ と } \tfrac12 S_1^{(\pm)} \text{ は可換}) \\
&= \exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2)\exp(S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \exp(O) = I) \\
&= \exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp(-S_2 + S_2)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{可換行列の exp 積公式。} -S_2 \text{ と } S_2 \text{ は可換}) \\
&= \exp\!\left(-\tfrac12 S_1^{(\pm)}\right)\exp\!\left(\tfrac12 S_1^{(\pm)}\right)
   \quad (\because \exp(O) = I) \\
&= \exp\!\left(-\tfrac12 S_1^{(\pm)} + \tfrac12 S_1^{(\pm)}\right)
   \quad (\because \text{可換行列の exp 積公式。} -\tfrac12 S_1^{(\pm)} \text{ と } \tfrac12 S_1^{(\pm)} \text{ は可換}) \\
&= I
   \quad (\because \exp(O) = I)
\end{aligned}`),
      paragraph(["（スカラーを前へ出す操作は ", ref("scalar_identity_commutes"), "、可換行列の exp 積公式は ", ref("theorem_exp_product"), "、", math(String.raw`\exp(O) = I`), " は ", ref("theorem_exp_zero"), "。）以上の二つの鎖から ", math(String.raw`V\,W = I`), " と ", math(String.raw`W\,V = I`), " がともに成り立つから ", math(String.raw`V`), " は可逆で、"]),
      displayMath(String.raw`V^{-1} = W = (2s_2)^{-M/2}\,\exp\!\left(-\tfrac{1}{2}S_1^{(\pm)}\right)
\exp\!\left(-S_2\right)\exp\!\left(-\tfrac{1}{2}S_1^{(\pm)}\right)`),
      paragraph(["である。", math(String.raw`-\tfrac12 S_1^{(\pm)}`), " と ", math(String.raw`-S_2`), " もエルミートなので、Step 2〜3 をそのまま適用して ", math(String.raw`V^{-1}`), " も正定値である。"]),
      paragraph(["Step 5（トレース）。", ref("trace_of_positive_definite_is_positive"), " より ", math(String.raw`\mathrm{tr}(V) > 0`), "、", math(String.raw`\mathrm{tr}(V^{-1}) > 0`), "。"]),
    ],
  },
  {
    id: "note_evenEigen_009_claim_constant_c_value_even_sector_integer_route_eigenvalues_of_V_017_claim_constant_c_value",
    targets: ["constant_c_value_even_sector"],
    title: { tex: String.raw`c = (2\sinh 2K_2)^{M/2}` },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 19 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の主張ブロック eigenvalues_of_V_017_claim_constant_c_value。labels: constant_c_value。以下は本文にあったときの内容のまま。）"]),
      paragraph(["〔V_eq_Vprime〕", " の定数 ", math(String.raw`c \in \mathbb{C}^\times`), " は"]),
      displayMath(String.raw`c = (2\sinh 2K_2)^{M/2} = (2s_2)^{M/2} \in \mathbb{R}_{>0}`),
      paragraph(["である。すなわち"]),
      displayMath(String.raw`V = (2\sinh 2K_2)^{M/2}\,V'`),
      paragraph(["証明."]),
      paragraph(["以下 ", math(String.raw`S_1 := S_1^{(\pm)}`), "（符号の選択は固定する）、", math(String.raw`S_2`), " は ", ref("iH_is_real_symmetric"), " のもの、", math(String.raw`\tau := \mathrm{tr}\!\left(\exp(S_1)\exp(S_2)\right)`), " と書く。"]),
      paragraph(["Step 1（", math(String.raw`\mathrm{tr}(V)`), " と ", math(String.raw`\mathrm{tr}(V^{-1})`), " を ", math(String.raw`\tau`), " で表す）。", "〔V_is_positive_definite〕", " Step 1 の表示と ", ref("trace_basic_properties"), " (1)(2) より"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(V)
&= (2s_2)^{M/2}\,
   \mathrm{tr}\!\left(\exp\!\left(\tfrac12 S_1\right)\exp(S_2)\exp\!\left(\tfrac12 S_1\right)\right)
   \quad (\because \text{トレースの線型性}) \\
&= (2s_2)^{M/2}\,
   \mathrm{tr}\!\left(\exp\!\left(\tfrac12 S_1\right)\exp\!\left(\tfrac12 S_1\right)\exp(S_2)\right)
   \quad \left(\because \text{巡回性を } A = \exp\!\left(\tfrac12 S_1\right)\exp(S_2),\ B = \exp\!\left(\tfrac12 S_1\right) \text{ に適用}\right) \\
&= (2s_2)^{M/2}\,\mathrm{tr}\!\left(\exp(S_1)\exp(S_2)\right)
   \quad \left(\because \text{可換なので } \exp\!\left(\tfrac12 S_1\right)^2 = \exp(S_1)\right) \\
&= (2s_2)^{M/2}\,\tau
   \quad (\because\ \tau \text{ の定義})
\end{aligned}`),
      paragraph(["同じ計算を ", "〔V_is_positive_definite〕", " Step 4 の ", math(String.raw`V^{-1}`), " の表示に適用して"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(V^{-1})
&= (2s_2)^{-M/2}\,
   \mathrm{tr}\!\left(\exp\!\left(-\tfrac12 S_1\right)\exp(-S_2)\exp\!\left(-\tfrac12 S_1\right)\right)
   \quad (\because \text{トレースの線型性}) \\
&= (2s_2)^{-M/2}\,
   \mathrm{tr}\!\left(\exp\!\left(-\tfrac12 S_1\right)\exp\!\left(-\tfrac12 S_1\right)\exp(-S_2)\right)
   \quad (\because \text{トレースの巡回性}) \\
&= (2s_2)^{-M/2}\,\mathrm{tr}\!\left(\exp(-S_1)\exp(-S_2)\right)
   \quad \left(\because \exp\!\left(-\tfrac12 S_1\right)^2=\exp(-S_1)\right)
\end{aligned}`),
      paragraph(["Step 2（", math(String.raw`\mathrm{tr}(\exp(-S_1)\exp(-S_2)) = \tau`), "）。", ref("sign_flip_conjugation"), " の ", math(String.raw`U`), " について、共役は行列の積とスカラー倍を保ち、有限部分和の極限とも交換する（", math(String.raw`\|UXU^{-1} - UYU^{-1}\| = \|U(X-Y)U^{-1}\| \leq \|U\|\,\|U^{-1}\|\,\|X - Y\|`), "：", ref("matrix_norm_submultiplicativity"), "）から、", math(String.raw`U(S)^k U^{-1} = (USU^{-1})^k`), " と ", ref("def_exp"), " より"]),
      displayMath(String.raw`U\exp(S)U^{-1} = \exp\!\left(U S U^{-1}\right)
\qquad (S \in \mathrm{Mat}(2^M,\mathbb{C}))`),
      paragraph(["これを ", math(String.raw`S = S_1, S_2`), " に適用し、", ref("sign_flip_conjugation"), " と ", ref("trace_basic_properties"), " (4) を使って"]),
      displayMath(String.raw`\begin{aligned}
\tau
&= \mathrm{tr}\!\left(\exp(S_1)\exp(S_2)\right)
   \quad (\because\ \tau \text{ の定義}) \\
&= \mathrm{tr}\!\left(U\exp(S_1)\exp(S_2)U^{-1}\right)
   \quad (\because \text{トレースは共役で不変}) \\
&= \mathrm{tr}\!\left(\left(U\exp(S_1)U^{-1}\right)\left(U\exp(S_2)U^{-1}\right)\right)
   \quad (\because U^{-1}U = I) \\
&= \mathrm{tr}\!\left(\exp\!\left(US_1U^{-1}\right)\exp\!\left(US_2U^{-1}\right)\right)
   \quad \left(\because \text{上の等式 } U\exp(S)U^{-1} = \exp\!\left(USU^{-1}\right)\right) \\
&= \mathrm{tr}\!\left(\exp(-S_1)\exp(-S_2)\right)
   \quad (\because \text{符号反転共役})
\end{aligned}`),
      paragraph(["Step 3（", math(String.raw`c^2`), " の決定）。まず ", math(String.raw`V^{-1} = c^{-1}V'^{-1}`), " を確かめる。", "〔V_is_positive_definite〕", " Step 4 より ", math(String.raw`V`), " は可逆で逆行列 ", math(String.raw`V^{-1}`), " をもち、", "〔trace_of_Vprime〕", " Step 1 より ", math(String.raw`V'`), " も可逆で逆行列 ", math(String.raw`V'^{-1} = \exp(-X)`), " をもつ。", math(String.raw`c \in \mathbb{C}^\times`), " すなわち ", math(String.raw`c \neq 0`), " なので ", math(String.raw`c^{-1} \in \mathbb{C}`), " が取れて、", "〔V_eq_Vprime〕", " の ", math(String.raw`V = cV'`), " から"]),
      displayMath(String.raw`\begin{aligned}
\left(c^{-1}V'^{-1}\right)V
&= \left(c^{-1}V'^{-1}\right)\left(cV'\right)
   \quad (\because\ V = cV') \\
&= c^{-1}c\,\left(V'^{-1}V'\right)
   \quad (\because \text{スカラー倍は行列の積と可換に前へ出せる}) \\
&= 1\cdot\left(V'^{-1}V'\right)
   \quad (\because\ c^{-1}c = 1) \\
&= V'^{-1}V'
   \quad (\because \text{スカラー } 1 \text{ の積}) \\
&= I
   \quad (\because\ V'^{-1} \text{ は } V' \text{ の逆行列})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
V\left(c^{-1}V'^{-1}\right)
&= \left(cV'\right)\left(c^{-1}V'^{-1}\right)
   \quad (\because\ V = cV') \\
&= c\,c^{-1}\left(V'V'^{-1}\right)
   \quad (\because \text{スカラー倍は行列の積と可換に前へ出せる}) \\
&= 1\cdot\left(V'V'^{-1}\right)
   \quad (\because\ c\,c^{-1} = 1) \\
&= V'V'^{-1}
   \quad (\because \text{スカラー } 1 \text{ の積}) \\
&= I
   \quad (\because\ V'^{-1} \text{ は } V' \text{ の逆行列})
\end{aligned}`),
      paragraph(["（スカラー倍は行列の積と可換に前へ出せる：", ref("scalar_identity_commutes"), "。）よって ", math(String.raw`c^{-1}V'^{-1}`), " は ", math(String.raw`V`), " の左逆行列でも右逆行列でもある。逆行列は存在すれば一意である（", math(String.raw`AB = BA = I`), " かつ ", math(String.raw`AC = CA = I`), " なら次の鎖で一意である）。"]),
      displayMath(String.raw`\begin{aligned}
B
&=BI
   \quad (\because \text{単位行列}) \\
&=B(AC)
   \quad (\because AC=I) \\
&=(BA)C
   \quad (\because \text{結合律}) \\
&=IC
   \quad (\because BA=I) \\
&=C
   \quad (\because \text{単位行列})
\end{aligned}`),
      paragraph(["したがって"]),
      displayMath(String.raw`V^{-1} = c^{-1}V'^{-1}`),
      paragraph(["が従う。したがって ", ref("trace_basic_properties"), " (1) より"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{tr}(V)
&=c\,\mathrm{tr}(V')
   \quad (\because V=cV'\ \text{とトレースの線型性}), \\
\mathrm{tr}(V^{-1})
&=c^{-1}\,\mathrm{tr}(V'^{-1})
   \quad (\because V^{-1}=c^{-1}V'^{-1}\ \text{とトレースの線型性})
\end{aligned}`),
      paragraph(["〔trace_of_Vprime〕", " より ", math(String.raw`\mathrm{tr}(V') = \mathrm{tr}(V'^{-1}) > 0`), " なので、これらは ", math(String.raw`0`), " でなく、辺々割ることができて"]),
      displayMath(String.raw`\begin{aligned}
\frac{\mathrm{tr}(V)}{\mathrm{tr}(V^{-1})}
&=\frac{c\,\mathrm{tr}(V')}{c^{-1}\,\mathrm{tr}(V'^{-1})}
   \quad (\because \text{直前の二つの表示}) \\
&=c^2\,\frac{\mathrm{tr}(V')}{\mathrm{tr}(V'^{-1})}
   \quad (\because c\ne0) \\
&=c^2
   \quad (\because \mathrm{tr}(V')=\mathrm{tr}(V'^{-1}))
\end{aligned}`),
      paragraph(["一方 Step 1・Step 2 より（", "〔V_is_positive_definite〕", " より ", math(String.raw`\mathrm{tr}(V) > 0`), " なので ", math(String.raw`\tau = (2s_2)^{-M/2}\mathrm{tr}(V) \neq 0`), "）"]),
      displayMath(String.raw`\begin{aligned}
\frac{\mathrm{tr}(V)}{\mathrm{tr}(V^{-1})}
&=\frac{(2s_2)^{M/2}\,\tau}{(2s_2)^{-M/2}\,\tau}
   \quad (\because \text{Step 1 と Step 2}) \\
&=(2s_2)^M
   \quad (\because \tau\ne0\ \text{かつ指数法則})
\end{aligned}`),
      paragraph(["よって ", math(String.raw`c^2 = (2s_2)^{M}`), "。"]),
      paragraph(["Step 4（符号の確定）。", math(String.raw`c = \mathrm{tr}(V)/\mathrm{tr}(V')`), " であり、", "〔V_is_positive_definite〕", " より ", math(String.raw`\mathrm{tr}(V) \in \mathbb{R}_{>0}`), "、", "〔trace_of_Vprime〕", " より ", math(String.raw`\mathrm{tr}(V') \in \mathbb{R}_{>0}`), " なので ", math(String.raw`c \in \mathbb{R}_{>0}`), " である。"]),
      paragraph([math(String.raw`K_2 \in \mathbb{R}_{>0}`), " より ", math(String.raw`s_2 = \sinh 2K_2 > 0`), " なので ", math(String.raw`(2s_2)^{M/2} \in \mathbb{R}_{>0}`), " である。次の一続きで"]),
      displayMath(String.raw`\begin{aligned}
\left(c - (2s_2)^{M/2}\right)\left(c + (2s_2)^{M/2}\right)
&=c^2-\left((2s_2)^{M/2}\right)^2
   \quad (\because \text{和と差の積}) \\
&=c^2-(2s_2)^{M}
   \quad (\because \text{指数法則}\ \left((2s_2)^{M/2}\right)^2=(2s_2)^{M}) \\
&=(2s_2)^{M}-(2s_2)^{M}
   \quad (\because \text{Step 3 の}\ c^2=(2s_2)^{M}) \\
&=0
\end{aligned}`),
      paragraph(["である。"]),
      paragraph([math(String.raw`c > 0`), " かつ ", math(String.raw`(2s_2)^{M/2} > 0`), " より第 2 因子は正で ", math(String.raw`0`), " でない。よって第 1 因子が ", math(String.raw`0`), " であり ", math(String.raw`c = (2s_2)^{M/2}`), "。"]),
    ],
  },
  {
    id: "note_evenEigen_010_theorem_eigenvalues_of_V_plus_integer_route_eigenvalues_of_V_018_claim_eigenvalues_of_V",
    targets: ["eigenvalues_of_V_plus"],
    title: { tex: String.raw`V \text{ の固有値}` },
    origin: { path: "structured-latex/content/009_eigenvalues_of_V.ts", ordinal: 20 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/009_eigenvalues_of_V.ts の主張ブロック eigenvalues_of_V_018_claim_eigenvalues_of_V。labels: eigenvalues_of_V。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\epsilon \in \{0,1\}^{\mathcal{I}}`), " に対して"]),
      displayMath(String.raw`\Lambda_\epsilon := (2\sinh 2K_2)^{M/2}
\exp\!\left(\sum_{\mu \in \mathcal{I}} \gamma(\theta_\mu)
\left(\epsilon_\mu - \tfrac{1}{2}\right)\right) \in \mathbb{R}_{>0}`),
      paragraph(["とおく。このとき"]),
      list([[math(String.raw`\text{(1)}\quad V Q_\epsilon = \Lambda_\epsilon Q_\epsilon`), "。とくに ", math(String.raw`V`), " は対角化可能で、その固有値は重複度を込めて ", math(String.raw`\{\Lambda_\epsilon\ (\text{重複度 } 2^{M-m})\}_{\epsilon}`), " で尽くされる（総個数 ", math(String.raw`2^M`), "）。"], [math(String.raw`\text{(2)}`), " 固有値はすべて正の実数であり、最大のものは全ての ", math(String.raw`\epsilon_\mu = 1`), " を取ったとき、最小のものは全ての ", math(String.raw`\epsilon_\mu = 0`), " を取ったときである："]]),
      displayMath(String.raw`\Lambda_{\max} = (2\sinh 2K_2)^{M/2}
\exp\!\left(\frac{1}{2}\sum_{\mu \in \mathcal{I}} \gamma(\theta_\mu)\right), \qquad
\Lambda_{\min} = (2\sinh 2K_2)^{M/2}
\exp\!\left(-\frac{1}{2}\sum_{\mu \in \mathcal{I}} \gamma(\theta_\mu)\right)`),
      paragraph(["（したがって ", math(String.raw`\Lambda_{\max}\Lambda_{\min} = (2\sinh 2K_2)^{M} = c^2`), "。）"]),
      paragraph(["証明."]),
      paragraph(["(1) ", "〔constant_c_value〕", " より ", math(String.raw`V = (2s_2)^{M/2}V'`), " であり、", "〔eigenvalues_of_Vprime〕", " より ", math(String.raw`V'Q_\epsilon = \exp(g(\epsilon))Q_\epsilon`), " だから"]),
      displayMath(String.raw`\begin{aligned}
V Q_\epsilon
&= (2s_2)^{M/2}V'Q_\epsilon
   \quad (\because V=(2s_2)^{M/2}V') \\
&= (2s_2)^{M/2}\exp(g(\epsilon))Q_\epsilon
   \quad (\because V'Q_\epsilon=\exp(g(\epsilon))Q_\epsilon) \\
&= \Lambda_\epsilon Q_\epsilon
   \quad (\because \Lambda_\epsilon\ \text{の定義})
\end{aligned}`),
      paragraph(["対角化可能性・重複度・総個数は ", "〔eigenvalues_of_Vprime〕", " の Step 4 と同じ議論（", "〔joint_eigenspace_decomposition〕", " (5) による直和分解）で得られる。スカラー倍は固有ベクトルを変えない。"]),
      paragraph(["(2) ", math(String.raw`(2s_2)^{M/2} > 0`), " と ", math(String.raw`\exp(g(\epsilon)) > 0`), "（", ref("real_exp_positive"), "）より ", math(String.raw`\Lambda_\epsilon > 0`), "。"]),
      paragraph(["大小の比較。", math(String.raw`\Lambda_\epsilon = (2s_2)^{M/2}\exp(g(\epsilon))`), " で ", math(String.raw`(2s_2)^{M/2}`), " は ", math(String.raw`\epsilon`), " に依らない正の定数、", math(String.raw`t \mapsto \exp(t)`), " は実数上の狭義単調増加関数（", ref("real_exp_strictly_increasing"), "）なので、", math(String.raw`\Lambda_\epsilon`), " の大小は ", math(String.raw`g(\epsilon) = \sum_{\mu}\gamma(\theta_\mu)(\epsilon_\mu - \tfrac12)`), " の大小と一致する。", "〔def_gamma_theta_mu〕", " より ", math(String.raw`\gamma(\theta_\mu) \geq 0`), " なので、各項 ", math(String.raw`\gamma(\theta_\mu)(\epsilon_\mu - \tfrac12)`), " は ", math(String.raw`\epsilon_\mu = 1`), " のとき ", math(String.raw`+\tfrac12\gamma(\theta_\mu)`), "、", math(String.raw`\epsilon_\mu = 0`), " のとき ", math(String.raw`-\tfrac12\gamma(\theta_\mu)`), " であり、前者が後者以上である。各項は独立に選べるので、和が最大になるのは全ての ", math(String.raw`\epsilon_\mu = 1`), "、最小になるのは全ての ", math(String.raw`\epsilon_\mu = 0`), " のときである。それぞれ"]),
      displayMath(String.raw`\begin{aligned}
g(1,\dots,1)
&= \sum_{\mu \in \mathcal{I}}\gamma(\theta_\mu)\left(1 - \tfrac12\right)
   \quad (\because g\ \text{の定義に}\ \epsilon_\mu=1\ \text{を代入}) \\
&= \sum_{\mu \in \mathcal{I}}\gamma(\theta_\mu)\cdot\frac12
   \quad \left(\because 1-\tfrac12=\tfrac12\right) \\
&= \frac{1}{2}\sum_{\mu \in \mathcal{I}}\gamma(\theta_\mu)
   \quad \left(\because \text{和の線型性}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
g(0,\dots,0)
&= \sum_{\mu \in \mathcal{I}}\gamma(\theta_\mu)\left(0 - \tfrac12\right)
   \quad (\because g\ \text{の定義に}\ \epsilon_\mu=0\ \text{を代入}) \\
&= \sum_{\mu \in \mathcal{I}}\gamma(\theta_\mu)\cdot\left(-\frac12\right)
   \quad \left(\because 0-\tfrac12=-\tfrac12\right) \\
&= -\frac{1}{2}\sum_{\mu \in \mathcal{I}}\gamma(\theta_\mu)
   \quad \left(\because \text{和の線型性}\right)
\end{aligned}`),
      paragraph(["を代入して statement の ", math(String.raw`\Lambda_{\max}, \Lambda_{\min}`), " を得る。積は次の鎖で求まる。"]),
      displayMath(String.raw`\begin{aligned}
\Lambda_{\max}\Lambda_{\min}
&= (2s_2)^{M/2}\exp(g(1,\dots,1))\,(2s_2)^{M/2}\exp(g(0,\dots,0))
   \quad (\because \Lambda_{\max},\Lambda_{\min}\ \text{の表式}) \\
&= \left((2s_2)^{M/2}(2s_2)^{M/2}\right)
   \left(\exp(g(1,\dots,1))\exp(g(0,\dots,0))\right)
   \quad (\because \text{積の可換律と結合律}) \\
&= (2s_2)^{M}\left(\exp(g(1,\dots,1))\exp(g(0,\dots,0))\right)
   \quad (\because \text{冪の法則}) \\
&= (2s_2)^{M}\exp(g(1,\dots,1)+g(0,\dots,0))
   \quad (\because \text{実数の exp の積公式。}\blkref{scalar_exp_product}) \\
&= (2s_2)^{M}\exp(0)
   \quad (\because g(1,\dots,1)+g(0,\dots,0)=0) \\
&= (2s_2)^{M}
   \quad (\because \exp(0)=1\ \blkref{scalar_exp_zero})
\end{aligned}`),
    ],
  },
  {
    id: "note_evensector_004_claim_commutator_H_check_Z_Y_integer_route_evensector_001_claim_why_minus_only",
    targets: ["commutator_of_H_and_check_Z_Y"],
    title: { tex: String.raw`008 \text{ 章の議論が } (-) \text{ セクター専用である理由}` },
    origin: { path: "structured-latex/content/013_even_sector_modes.ts", ordinal: 3 },
    body: [
      NOT_ADOPTED,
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
