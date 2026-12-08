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
    id: "note_evensector_006_claim_recover_Z_Y_integer_route_transfer_matrix_014_claim_recover_Z_Y_from_hatZ_hatY",
    targets: ["recover_Z_Y_from_check_Z_Y"],
    title: { tex: String.raw`\hat{Z}, \hat{Y} \text{ から } Z, Y \text{ の復元}` },
    origin: { path: "_old/typst/parts/004_転送行列/013_claim_hatZ_hatYからZ_Yの復元.typ", ordinal: 14 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/004_transfer_matrix.ts の主張ブロック transfer_matrix_014_claim_recover_Z_Y_from_hatZ_hatY。labels: recover_Z_Y_from_hatZ_hatY。以下は本文にあったときの内容のまま。）"]),
      paragraph(["〔def_hatZ_pm〕", " と ", "〔def_hatY〕", " の記号のもと、", math(String.raw`\hat{Z}^{(-)}`), " は全 ", math(String.raw`j`), " について重み ", math(String.raw`+1`), "（uniform）であり、すなわち ", math(String.raw`\hat{Z}_\mu^{(-)} = \sum_{j=1}^M \exp\!\left(-i j\frac{2\pi\mu}{M}\right)Z_j`), " である。各 ", math(String.raw`m \in \{1,\dots,M\}`), " について、次が成り立つ。"]),
      displayMath(String.raw`\sum_{\mu=1}^M \hat{Y}_\mu \exp\!\left(i m\frac{2\pi\mu}{M}\right) = M Y_m`),
      displayMath(String.raw`\sum_{\mu=1}^M \hat{Z}_\mu^{(-)} \exp\!\left(i m\frac{2\pi\mu}{M}\right) = M Z_m`),
      paragraph(["ゆえに、"]),
      displayMath(String.raw`Y_m = \frac{1}{M}\sum_{\mu=1}^M \hat{Y}_\mu \exp\!\left(i m\frac{2\pi\mu}{M}\right)`),
      displayMath(String.raw`Z_m = \frac{1}{M}\sum_{\mu=1}^M \hat{Z}_\mu^{(-)} \exp\!\left(i m\frac{2\pi\mu}{M}\right)`),
      paragraph(["証明."]),
      paragraph([math(String.raw`m \in \{1,\dots,M\}`), " を任意に固定する。補題（", math(String.raw`\mu`), " についての指数和の直交性）: ", math(String.raw`j \in \{1,\dots,M\}`), " を固定し ", math(String.raw`k := m-j \in \mathbb{Z}`), " とおく。指数和の直交性で和の変数を ", math(String.raw`j \leftrightarrow \mu`), "、定数を ", math(String.raw`k = m-j`), " と読み替えることで、"]),
      displayMath(String.raw`\sum_{\mu=1}^M \exp\!\left((m-j)\cdot\frac{2\pi i\mu}{M}\right) = M\,\delta^M_{(m-j,\,0)} \quad (\because \text{指数和の直交性}\ \blkref{exp_sum})`),
      paragraph(["が成り立つ。さらに ", math(String.raw`m, j \in \{1,\dots,M\}`), " より ", math(String.raw`-(M-1)\leq m-j\leq M-1`), "、すなわち ", math(String.raw`|m-j|<M`), " であるから、", math(String.raw`m-j\equiv 0 \pmod{M}`), " と ", math(String.raw`m=j`), " は同値である。したがって、"]),
      displayMath(String.raw`\sum_{\mu=1}^M \exp\!\left((m-j)\cdot\frac{2\pi i\mu}{M}\right)
= \begin{cases} M & (j=m) \\ 0 & (j\neq m) \end{cases} \quad (\because \text{指数和の直交性}\ \blkref{exp_sum}\ \text{と }|m-j|<M)`),
      paragraph(["が成り立つ（以下この等式を ", math(String.raw`(\ast)`), " と呼ぶ）。"]),
      paragraph(["Step 1: ", math(String.raw`\hat{Y}`), " からの復元。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\mu=1}^M \hat{Y}_\mu \exp\!\left(i m\frac{2\pi\mu}{M}\right)
&= \sum_{\mu=1}^M \left(\sum_{j=1}^M \exp\!\left(-i j\frac{2\pi\mu}{M}\right)Y_j\right)\exp\!\left(i m\frac{2\pi\mu}{M}\right) \quad (\because \hat{Y}_\mu \text{ の定義}\ \text{〔def\_hatY〕}) \\
&= \sum_{\mu=1}^M \sum_{j=1}^M \exp\!\left(-i j\frac{2\pi\mu}{M}\right)Y_j\exp\!\left(i m\frac{2\pi\mu}{M}\right) \quad (\because \text{有限和への右からの分配律}) \\
&= \sum_{\mu=1}^M \sum_{j=1}^M \exp\!\left(-i j\frac{2\pi\mu}{M}\right)\exp\!\left(i m\frac{2\pi\mu}{M}\right)Y_j \quad (\because \text{複素スカラーは複素行列と可換に移せる}) \\
&= \sum_{\mu=1}^M \sum_{j=1}^M \exp\!\left(i(m-j)\frac{2\pi\mu}{M}\right)Y_j \quad (\because \text{指数法則}) \\
&= \sum_{j=1}^M \sum_{\mu=1}^M \exp\!\left((m-j)\cdot\frac{2\pi i\mu}{M}\right)Y_j \quad (\because \text{有限二重和の順序交換}) \\
&= \sum_{j=1}^M \begin{cases} M & (j=m) \\ 0 & (j\neq m) \end{cases}Y_j \quad (\because (\ast)) \\
&= M Y_m \quad (\because j\neq m \text{ の項は係数が } 0 \text{ なので落ち、残るのは } j=m \text{ の項だけである})
\end{aligned}`),
      paragraph(["Step 2: ", math(String.raw`\hat{Z}^{(-)}`), " からの復元。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{\mu=1}^M \hat{Z}_\mu^{(-)} \exp\!\left(i m\frac{2\pi\mu}{M}\right)
&= \sum_{\mu=1}^M \left(\sum_{j=1}^M \exp\!\left(-i j\frac{2\pi\mu}{M}\right)Z_j\right)\exp\!\left(i m\frac{2\pi\mu}{M}\right) \quad (\because \hat{Z}_\mu^{(-)} \text{ の定義}\ \text{〔def\_hatZ\_pm〕}) \\
&= \sum_{\mu=1}^M \sum_{j=1}^M \exp\!\left(-i j\frac{2\pi\mu}{M}\right)Z_j\exp\!\left(i m\frac{2\pi\mu}{M}\right) \quad (\because \text{有限和への右からの分配律}) \\
&= \sum_{\mu=1}^M \sum_{j=1}^M \exp\!\left(-i j\frac{2\pi\mu}{M}\right)\exp\!\left(i m\frac{2\pi\mu}{M}\right)Z_j \quad (\because \text{複素スカラーは複素行列と可換に移せる}) \\
&= \sum_{\mu=1}^M \sum_{j=1}^M \exp\!\left(i(m-j)\frac{2\pi\mu}{M}\right)Z_j \quad (\because \text{指数法則}) \\
&= \sum_{j=1}^M \sum_{\mu=1}^M \exp\!\left((m-j)\cdot\frac{2\pi i\mu}{M}\right)Z_j \quad (\because \text{有限二重和の順序交換}) \\
&= \sum_{j=1}^M \begin{cases} M & (j=m) \\ 0 & (j\neq m) \end{cases}Z_j \quad (\because (\ast)) \\
&= M Z_m \quad (\because j\neq m \text{ の項は係数が } 0 \text{ なので落ち、残るのは } j=m \text{ の項だけである})
\end{aligned}`),
      paragraph(["Step 3: 復元式。", math(String.raw`M \geq 1`), " なので ", math(String.raw`\frac{1}{M} \in \mathbb{C}`), " が取れる。"]),
      displayMath(String.raw`\begin{aligned}
Y_m
&= \frac{1}{M}\cdot M\,Y_m \quad (\because \tfrac{1}{M}\cdot M = 1) \\
&= \frac{1}{M}\sum_{\mu=1}^M \hat{Y}_\mu \exp\!\left(i m\frac{2\pi\mu}{M}\right) \quad (\because \text{Step 1 の等式})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
Z_m
&= \frac{1}{M}\cdot M\,Z_m \quad (\because \tfrac{1}{M}\cdot M = 1) \\
&= \frac{1}{M}\sum_{\mu=1}^M \hat{Z}_\mu^{(-)} \exp\!\left(i m\frac{2\pi\mu}{M}\right) \quad (\because \text{Step 2 の等式})
\end{aligned}`),
    ],
  },
  {
    id: "note_evensector_005_claim_anticommutator_check_Z_Y_integer_route_hatZ_hatY_anticommutation_001_claim_anticommutation_relations",
    targets: ["anticommutator_of_check_Z_Y"],
    title: { tex: String.raw`\hat{Z}\text{と}\hat{Y}\text{の反交換関係}` },
    origin: { path: "_old/typst/parts/007_hatZとhatYの反交換関係/000_claim_hatZ同士_hatZとhatY_hatY同士の反交換関係.typ", ordinal: 1 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/007_hatZ_hatY_anticommutation.ts の主張ブロック hatZ_hatY_anticommutation_001_claim_anticommutation_relations。labels: anticommutator_of_hat_Z_and_hat_Y。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\hat{Z}_\mu^{(\pm)}, \hat{Y}_\mu`), " は ", math(String.raw`Z_j, Y_j`), " の ", math(String.raw`\mathbb{C}`), "-線型結合であり、", ref("def_transfer_matrix_symbols"), " のとおり ", math(String.raw`Z_j, Y_j \in \mathrm{Mat}(2^M,\mathbb{C})`), " であるから、以下の等式はすべて ", math(String.raw`2^M`), " 次の複素行列の等式である。", math(String.raw`I_{\mathrm{Mat}(2^M,\mathbb{C})}`), " は ", math(String.raw`2^M`), " 次の単位行列を表す（", ref("def_kronecker"), "、", ref("kronecker_product_rule"), " (2)）。"]),
      displayMath(String.raw`[\hat{Z}_\mu^{(\pm)}, \hat{Z}_\nu^{(\pm)}]_+ = 2M\,\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})} \quad (\text{複合同順})`),
      displayMath(String.raw`[\hat{Z}_\mu^{(\pm)}, \hat{Z}_\nu^{(\mp)}]_+
= 2M\,\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}
+ \left(-2\exp\!\left(-i\frac{2\pi}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)
\quad (\text{複合同順})`),
      displayMath(String.raw`[\hat{Z}_\mu^{(\pm)}, \hat{Y}_\nu]_+ = 0`),
      displayMath(String.raw`[\hat{Y}_\mu, \hat{Y}_\nu]_+ = 2M\,\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}`),
      paragraph(["証明."]),
      paragraph(["はじめに記号を 1 つ置く。", math(String.raw`j \in \{1,\dots,M\}`), " について次のように置く。"]),
      displayMath(String.raw`\begin{aligned}
\varepsilon^{(\pm)}_j
&:=
\begin{cases}
  \mp 1 & (j=1),\\
  +1 & (j\neq 1)
\end{cases}
\in \{+1,-1\}
&& (\because\ \text{場合分けによる定義})
\end{aligned}`),
      paragraph(["〔def_hatZ_pm〕", " と ", "〔def_hatY〕", " の定義は ", math(String.raw`\hat{Z}_\mu^{(\pm)} = \sum_{j=1}^M \varepsilon^{(\pm)}_j\exp\!\left(-i\frac{2\pi j\mu}{M}\right)Z_j`), " と書ける。", math(String.raw`\varepsilon^{(\pm)}_j`), " は ", math(String.raw`\mathbb{C}`), " の元であり、行列の積と可換に動かせる。"]),
      paragraph([math(String.raw`[\hat{Z}_\mu^{(\pm)}, \hat{Z}_\nu^{(\pm)}]_+`), " の計算:"]),
      displayMath(String.raw`\begin{aligned}
[\hat{Z}_\mu^{(\pm)}, \hat{Z}_\nu^{(\pm)}]_+
&= \left[\sum_{j=1}^M \varepsilon^{(\pm)}_j\exp\!\left(-i \frac{2\pi j\mu}{M}\right)Z_j,\ \sum_{k=1}^M \varepsilon^{(\pm)}_k\exp\!\left(-i \frac{2\pi k\nu}{M}\right)Z_k\right]_+
&&(\because\ \text{〔def\_hatZ\_pm〕}\ \text{と上で置いた記号}) \\
&= \left(\sum_{j=1}^M \varepsilon^{(\pm)}_j\exp\!\left(-i \frac{2\pi j\mu}{M}\right)Z_j\right)\left(\sum_{k=1}^M \varepsilon^{(\pm)}_k\exp\!\left(-i \frac{2\pi k\nu}{M}\right)Z_k\right) \\
&\quad + \left(\sum_{k=1}^M \varepsilon^{(\pm)}_k\exp\!\left(-i \frac{2\pi k\nu}{M}\right)Z_k\right)\left(\sum_{j=1}^M \varepsilon^{(\pm)}_j\exp\!\left(-i \frac{2\pi j\mu}{M}\right)Z_j\right)
&&(\because\ \text{反交換子の定義}) \\
&= \sum_{j,k=1}^M \varepsilon^{(\pm)}_j\varepsilon^{(\pm)}_k\exp\!\left(-i\frac{2\pi}{M}(j\mu+k\nu)\right)Z_j Z_k \\
&\quad + \sum_{j,k=1}^M \varepsilon^{(\pm)}_k\varepsilon^{(\pm)}_j\exp\!\left(-i\frac{2\pi}{M}(k\nu+j\mu)\right)Z_k Z_j
&&(\because\ \text{有限和どうしの積を二重和へ開いた（分配律）}) \\
&= \sum_{j,k=1}^M \varepsilon^{(\pm)}_j\varepsilon^{(\pm)}_k\exp\!\left(-i\frac{2\pi}{M}(j\mu+k\nu)\right)(Z_j Z_k + Z_k Z_j)
&&(\because\ \text{2 つの二重和をまとめ、}\ \mathbb{C}\ \text{の係数を前へ出した}) \\
&= \sum_{j,k=1}^M \varepsilon^{(\pm)}_j\varepsilon^{(\pm)}_k\exp\!\left(-i\frac{2\pi}{M}(j\mu+k\nu)\right)[Z_j, Z_k]_+
&&(\because\ \text{反交換子の定義}) \\
&= \sum_{j,k=1}^M \varepsilon^{(\pm)}_j\varepsilon^{(\pm)}_k\exp\!\left(-i\frac{2\pi}{M}(j\mu+k\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}\,\delta^M_{(j,k)}
&&(\because\ \blkref{anticommutator_of_Z_and_Y}\ \text{の第 1 式}) \\
&= \sum_{j=1}^M \varepsilon^{(\pm)}_j\varepsilon^{(\pm)}_j\exp\!\left(-i\frac{2\pi}{M}(j\mu+j\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
&&(\because\ \blkref{def_delta_M}\ \text{により}\ k\neq j\ \text{の項が消える}) \\
&= \sum_{j=1}^M \exp\!\left(-i\frac{2\pi}{M}(j\mu+j\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
&&(\because\ \varepsilon^{(\pm)}_j \in \{+1,-1\}\ \text{なので}\ \varepsilon^{(\pm)}_j\varepsilon^{(\pm)}_j = 1) \\
&= \sum_{j=1}^M \exp\!\left(-i\frac{2\pi j}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
&&(\because\ j\mu+j\nu = j(\mu+\nu)) \\
&= 2M\,\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}
&&(\because\ \blkref{exp_sum}\ \text{を}\ k=-(\mu+\nu)\ \text{で使った})
\end{aligned}`),
      paragraph([math(String.raw`[\hat{Z}_\mu^{(\pm)}, \hat{Z}_\nu^{(\mp)}]_+`), " の計算に入る前に、2 つの符号の積の値を求めておく。", math(String.raw`j=1`), " のとき（複合同順）"]),
      displayMath(String.raw`\begin{aligned}
\varepsilon^{(\pm)}_1\varepsilon^{(\mp)}_1
&= (\mp 1)(\pm 1)
&&(\because\ \varepsilon^{(\pm)}_j\ \text{の定義の}\ j=1\ \text{の場合を 2 つの符号へ当てた}) \\
&= -1
&&(\because\ \text{実数の積}\ (-1)(+1) = (+1)(-1) = -1)
\end{aligned}`),
      paragraph(["であり、", math(String.raw`j\neq 1`), " のとき"]),
      displayMath(String.raw`\begin{aligned}
\varepsilon^{(\pm)}_j\varepsilon^{(\mp)}_j
&= (+1)(+1)
&&(\because\ \varepsilon^{(\pm)}_j\ \text{の定義の}\ j\neq 1\ \text{の場合を 2 つの符号へ当てた}) \\
&= +1
&&(\because\ \text{実数の積}\ 1\cdot 1 = 1)
\end{aligned}`),
      paragraph(["である。すなわち ", math(String.raw`j=1`), " の項だけ符号が反転する。"]),
      displayMath(String.raw`\begin{aligned}
[\hat{Z}_\mu^{(\pm)}, \hat{Z}_\nu^{(\mp)}]_+
&= \sum_{j=1}^M \varepsilon^{(\pm)}_j\varepsilon^{(\mp)}_j\exp\!\left(-i\frac{2\pi}{M}(j\mu+j\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
&&(\because\ \text{第 1 式の鎖の第 1 段から第 8 段までと同じ計算。第 2 の因子の符号だけが}\ \varepsilon^{(\mp)}\ \text{である}) \\
&= \varepsilon^{(\pm)}_1\varepsilon^{(\mp)}_1\exp\!\left(-i\frac{2\pi}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
 + \sum_{j=2}^M \varepsilon^{(\pm)}_j\varepsilon^{(\mp)}_j\exp\!\left(-i\frac{2\pi}{M}(j\mu+j\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
&&(\because\ \text{有限和から}\ j=1\ \text{の項を分けた}) \\
&= (-1)\exp\!\left(-i\frac{2\pi}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
 + \sum_{j=2}^M \exp\!\left(-i\frac{2\pi}{M}(j\mu+j\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
&&(\because\ \text{上で求めた符号の積の値}) \\
&= (-1)\exp\!\left(-i\frac{2\pi}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})} \\
&\quad + \left(\sum_{j=1}^M \exp\!\left(-i\frac{2\pi}{M}(j\mu+j\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
 - \exp\!\left(-i\frac{2\pi}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)
&&(\because\ j=1\ \text{の項を足して引いた}) \\
&= \sum_{j=1}^M \exp\!\left(-i\frac{2\pi}{M}(j\mu+j\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
 + \left(-2\exp\!\left(-i\frac{2\pi}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)
&&(\because\ \text{同じ項どうしをまとめた}) \\
&= \sum_{j=1}^M \exp\!\left(-i\frac{2\pi j}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}
 + \left(-2\exp\!\left(-i\frac{2\pi}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)
&&(\because\ j\mu+j\nu = j(\mu+\nu)) \\
&= 2M\,\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}
 + \left(-2\exp\!\left(-i\frac{2\pi}{M}(\mu+\nu)\right)\cdot 2I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)
&&(\because\ \blkref{exp_sum}\ \text{を}\ k=-(\mu+\nu)\ \text{で使い、}\blkref{def_delta_M}\text{ で書いた})
\end{aligned}`),
      paragraph([math(String.raw`[\hat{Z}_\mu^{(\pm)}, \hat{Y}_\nu]_+`), "、", math(String.raw`[\hat{Y}_\mu, \hat{Y}_\nu]_+`), " についても同様（原文もこの 2 つは「同様」として詳細を省いている）。"]),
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
    id: "note_evenfermi_001_definition_check_fermi_integer_route_TV1_hatZ_hatY_030_definition_fermi",
    targets: ["def_check_fermi"],
    title: { text: "フェルミオン" },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/029_definition_フェルミオン.typ", ordinal: 30 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part2.ts の定義ブロック TV1_hatZ_hatY_030_definition_fermi。labels: def_fermi。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\mathcal{M} := \{-M, \dots, -1, 1, \dots, M\}`), " とする。", math(String.raw`\gamma_2(\theta_\mu) \neq 0`), " なる ", math(String.raw`\mu \in \mathcal{M}`), " についてのみ、", math(String.raw`\psi_\mu, \psi_\mu^\dagger \in \mathrm{Mat}(2^M,\mathbb{C})`), " を"]),
      displayMath(String.raw`\begin{aligned}
\begin{pmatrix} \psi_\mu^\dagger & \psi_\mu \end{pmatrix}
&:= \bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr) \cdot P_\mu
&&\left(\because\ \text{定義「フェルミオン」}\right)\\
&= \bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr) \cdot \frac{1}{2\sqrt{M}\,\gamma_2(-\theta_\mu)}
\begin{pmatrix}
+i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)} & -i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)} \\
\gamma_2(-\theta_\mu) & \gamma_2(-\theta_\mu)
\end{pmatrix}
&&\left(\because\ \text{主張「}A(\theta_\mu)\text{ の対角化 }(P_\mu,D_\mu)\text{」の }P_\mu\text{ の表示}\right)
\end{aligned}`),
      paragraph(["すなわち"]),
      displayMath(String.raw`\psi_\mu^\dagger
= \frac{+i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}}{2\sqrt{M}\,\gamma_2(-\theta_\mu)}\hat{Z}_\mu^{(-)}
  + \frac{1}{2\sqrt{M}}\hat{Y}_\mu`),
      displayMath(String.raw`\psi_\mu
= \frac{-i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}}{2\sqrt{M}\,\gamma_2(-\theta_\mu)}\hat{Z}_\mu^{(-)}
  + \frac{1}{2\sqrt{M}}\hat{Y}_\mu`),
      paragraph(["と定める。"]),
      paragraph(["この定義は正規化因子 ", math(String.raw`\dfrac{1}{2\sqrt{M}\,\gamma_2(-\theta_\mu)}`), " を含むため、", math(String.raw`\gamma_2(-\theta_\mu) \neq 0`), " すなわち ", math(String.raw`\gamma_2(\theta_\mu) \neq 0`), "（", "〔relation_of_gamma_2〕", " より両者は同値）のときにのみ意味をもつ。", math(String.raw`\gamma_2(\theta_\mu) = 0`), " となる ", math(String.raw`\mu \in \mathcal{M}`), " については ", math(String.raw`P_\mu`), "（", "〔diagonalization_P_D〕", "）が定義されず、正規化因子 ", math(String.raw`\dfrac{1}{\gamma_2(-\theta_\mu)}`), " が ", math(String.raw`0`), " 除算となるため、", math(String.raw`\psi_\mu, \psi_\mu^\dagger`), " は定義されない（存在しない）。", "〔gamma_2_theta_is_0〕", " より ", math(String.raw`\gamma_2(\theta_\mu) = 0`), " となるのは ", math(String.raw`\mu = \pm M`), " かつ臨界条件 ", math(String.raw`c_1 = s_1 c_2`), "（", ref("critical_condition_c1_eq_s1_c2"), " より Ising 臨界点 ", math(String.raw`\sinh 2K_1 \sinh 2K_2 = 1`), " に対応）を満たす場合に限られる。特に臨界点では ", math(String.raw`\psi_M, \psi_M^\dagger`), " が存在しない。この ", math(String.raw`\mu`), " に対する ", math(String.raw`T_{(V)}, T_{(V')}`), " の作用は ", "〔T_Vprime_fixes_hatZ_hatY_when_gamma2_zero〕", " および ", "〔T_V_eq_T_Vprime_on_hatZ_hatY〕", " の場合 2 で、フェルミオンを経由せず直接扱う。"]),
    ],
  },
  {
    id: "note_evenfermi_004_claim_commutation_V_plus_psi_integer_route_TV1_hatZ_hatY_031_claim_V_psi_commutator",
    targets: ["commutation_V_plus_check_psi"],
    title: { tex: String.raw`V \text{ と } \psi \text{ の交換関係 (B.13)}` },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/030_claim_Vとpsiの交換関係.typ", ordinal: 31 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part2.ts の主張ブロック TV1_hatZ_hatY_031_claim_V_psi_commutator。labels: commutation_V_psi。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\gamma_2(\theta_\mu) \neq 0`), " なる ", math(String.raw`\mu \in \mathcal{M}`), " について（このとき ", "〔def_fermi〕", " より ", math(String.raw`\psi_\mu, \psi_\mu^\dagger`), " が定義される）、"]),
      displayMath(String.raw`T_{(V)}(\psi_\mu^\dagger)
= \Bigl(\gamma_1(\theta_\mu) + \sqrt{-\gamma_2(\theta_\mu)\,\gamma_2(-\theta_\mu)}\Bigr)\psi_\mu^\dagger`),
      displayMath(String.raw`T_{(V)}(\psi_\mu)
= \Bigl(\gamma_1(\theta_\mu) - \sqrt{-\gamma_2(\theta_\mu)\,\gamma_2(-\theta_\mu)}\Bigr)\psi_\mu`),
      paragraph(["証明."]),
      paragraph(["〔def_fermi〕", " より、"]),
      displayMath(String.raw`\begin{pmatrix} \psi_\mu^\dagger & \psi_\mu \end{pmatrix}
= \bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr) \cdot P_\mu`),
      paragraph([math(String.raw`T_{(V)}`), " は ", ref("mat_conj"), " より線型写像であり、", math(String.raw`P_\mu`), " の各成分は ", math(String.raw`\hat{Z}_\mu^{(-)}, \hat{Y}_\mu`), " に依らない複素数なので、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}\!\begin{pmatrix} \psi_\mu^\dagger & \psi_\mu \end{pmatrix}
&= T_{(V)}\!\bigl(\bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr)\cdot P_\mu\bigr)
\quad (\because\ \text{フェルミオンの定義}) \\
&= \begin{pmatrix} T_{(V)}(\hat{Z}_\mu^{(-)}) & T_{(V)}(\hat{Y}_\mu) \end{pmatrix}\cdot P_\mu
\quad (\because\ T_{(V)} \text{ の線形性}) \\
&= \bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr) A(\theta_\mu)\cdot P_\mu
\quad (\because\ T_{(V)}\ \text{の}\ \hat{Z}_\mu^{(-)}, \hat{Y}_\mu\ \text{への作用}) \\
&= \bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr)(P_\mu D_\mu P_\mu^{-1})\cdot P_\mu
\quad (\because\ A(\theta_\mu) = P_\mu D_\mu P_\mu^{-1}) \\
&= \bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr) P_\mu D_\mu
\quad (\because\ \text{行列の積の結合律と}\ P_\mu^{-1}P_\mu = I) \\
&= \begin{pmatrix} \psi_\mu^\dagger & \psi_\mu \end{pmatrix} D_\mu
\quad (\because\ \text{フェルミオンの定義}) \\
&= \begin{pmatrix} \psi_\mu^\dagger & \psi_\mu \end{pmatrix}\begin{pmatrix} \lambda_{+,\mu} & 0 \\ 0 & \lambda_{-,\mu} \end{pmatrix}
\quad (\because\ D_\mu\ \text{の成分}) \\
&= \begin{pmatrix} \lambda_{+,\mu}\psi_\mu^\dagger & \lambda_{-,\mu}\psi_\mu \end{pmatrix}
\quad (\because\ \text{行ベクトルと対角行列の積の成分計算}) \\
&= \begin{pmatrix} \bigl(\gamma_1(\theta_\mu) + \sqrt{-\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\bigr)\psi_\mu^\dagger & \bigl(\gamma_1(\theta_\mu) - \sqrt{-\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\bigr)\psi_\mu \end{pmatrix}
\quad (\because\ \lambda_{\pm,\mu}\ \text{の値})
\end{aligned}`),
      paragraph(["ここで、第 3 の等号の作用は ", "〔T_V_hatZ_hatY〕", "、第 4 の等号の対角化 ", math(String.raw`A(\theta_\mu) = P_\mu D_\mu P_\mu^{-1}`), " と第 7・第 9 の等号の ", math(String.raw`D_\mu`), " の成分・固有値 ", math(String.raw`\lambda_{\pm,\mu} = \gamma_1(\theta_\mu) \pm \sqrt{-\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}`), " は ", "〔eigenvector_of_A_theta〕", " および ", "〔diagonalization_P_D〕", "、第 1・第 6 の等号は ", "〔def_fermi〕", " による。両成分を比較して主張を得る。"]),
    ],
  },
  {
    id: "note_evenfermi_003_claim_anticommutator_integer_route_TV1_hatZ_hatY_032_claim_anticommutator_psi",
    targets: ["anticommutator_of_check_psi"],
    title: { tex: String.raw`\psi \text{ の反交換関係}` },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/031_claim_psiの反交換関係.typ", ordinal: 32 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part2.ts の主張ブロック TV1_hatZ_hatY_032_claim_anticommutator_psi。labels: anticommutator_of_psi。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\mathcal{M} := \{-M, \dots, -1, 1, \dots, M\}`), " とする。"]),
      paragraph([math(String.raw`\gamma_2(\theta_\mu) \neq 0`), " かつ ", math(String.raw`\gamma_2(\theta_\nu) \neq 0`), " なる ", math(String.raw`\mu, \nu \in \mathcal{M}`), " について（このとき ", "〔def_fermi〕", " より ", math(String.raw`\psi_\mu, \psi_\mu^\dagger, \psi_\nu, \psi_\nu^\dagger`), " が定義される）、"]),
      displayMath(String.raw`[\psi_\mu^\dagger, \psi_\nu^\dagger]_+ = 0, \quad
[\psi_\mu^\dagger, \psi_\nu]_+ = \delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}, \quad
[\psi_\mu, \psi_\nu]_+ = 0`),
      paragraph(["ここで ", math(String.raw`\sqrt{\cdot}`), "（", "〔def_fermi〕", " を通じて ", math(String.raw`\psi_\mu^\dagger, \psi_\mu`), " の係数に現れる）は ", ref("def_sqrt_cc"), " で定めた単一値の写像 ", math(String.raw`\sqrt{\cdot} : \mathbb{C} \to \mathbb{C}`), " である。すなわち、平方根は根号の中身だけで一意に定まる複素数であって、", math(String.raw`\mu`), " ごとに ", math(String.raw`\pm`), " を選ぶ自由度は無い。この一意性は主張の成立に不可欠であり、証明の Step 0 で明示的に使う。"]),
      paragraph(["証明."]),
      paragraph(["Step 0: 平方根の値が ", math(String.raw`\mu`), " と ", math(String.raw`\nu`), " で一致すること（分枝の一致）。以下 ", math(String.raw`t_\mu := \sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)} \in \mathbb{C}`), "、", math(String.raw`t_\nu := \sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)} \in \mathbb{C}`), " と略記する。"]),
      paragraph(["Step 0-1: ", math(String.raw`\gamma_2`), " は ", math(String.raw`2\pi`), " 周期である。実際 ", math(String.raw`k \in \mathbb{Z}`), " と ", math(String.raw`\theta \in \mathbb{R}`), " について ", math(String.raw`\cos(\theta + 2k\pi) = \cos\theta`), "、", math(String.raw`\sin(\theta + 2k\pi) = \sin\theta`), " であり、", ref("euler_formula_cos_sin"), " の Euler の公式 ", math(String.raw`\exp(i\theta) = \cos\theta + i\sin\theta`), " より ", math(String.raw`\exp(i(\theta + 2k\pi)) = \exp(i\theta)`), "。", math(String.raw`\gamma_2(\theta) = i \exp(i\theta) s_2^*(c_1\cos\theta - i\sin\theta - s_1 c_2)`), " は ", math(String.raw`\exp(i\theta), \cos\theta, \sin\theta`), " のみを通じて ", math(String.raw`\theta`), " に依存するから、"]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta+2k\pi)
&=i \exp(i(\theta+2k\pi))s_2^*\bigl(c_1\cos(\theta+2k\pi)-i\sin(\theta+2k\pi)-s_1c_2\bigr)
&& (\because\ \gamma_2\ \text{の定義})\\
&=i \exp(i\theta)s_2^*\bigl(c_1\cos\theta-i\sin\theta-s_1c_2\bigr)
&& (\because\ \exp(i\theta),\cos\theta,\sin\theta\ \text{の}\ 2\pi\ \text{周期性})\\
&=\gamma_2(\theta)
&& (\because\ \gamma_2\ \text{の定義})
\end{aligned}`),
      paragraph(["Step 0-2: ", math(String.raw`\delta^M_{\mu+\nu,0} \neq 0`), " のとき ", math(String.raw`\mu + \nu \equiv 0 \pmod{M}`), " すなわち ", math(String.raw`\nu = -\mu + kM`), " なる ", math(String.raw`k \in \mathbb{Z}`), " が存在する。このとき"]),
      displayMath(String.raw`\begin{aligned}
\theta_\nu
&=\dfrac{2\pi\nu}{M}
&& (\because\ \theta_\nu\ \text{の定義})\\
&=\dfrac{2\pi(-\mu+kM)}{M}
&& (\because\ \nu=-\mu+kM)\\
&=-\dfrac{2\pi\mu}{M}+2k\pi
&& (\because\ \mathbb{R}\ \text{の分配律と約分})\\
&=-\theta_\mu+2k\pi
&& (\because\ \theta_\mu\ \text{の定義})
\end{aligned}`),
      paragraph(["であるから、Step 0-1 より"]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta_\nu)
&=\gamma_2(-\theta_\mu+2k\pi)
&& (\because\ \theta_\nu=-\theta_\mu+2k\pi)\\
&=\gamma_2(-\theta_\mu)
&& (\because\ \gamma_2\ \text{の}\ 2\pi\ \text{周期性}),\\[3pt]
\gamma_2(-\theta_\nu)
&=\gamma_2(\theta_\mu-2k\pi)
&& (\because\ \theta_\nu=-\theta_\mu+2k\pi)\\
&=\gamma_2(\theta_\mu)
&& (\because\ \gamma_2\ \text{の}\ 2\pi\ \text{周期性})
\end{aligned}`),
      paragraph(["（", math(String.raw`\theta_\nu = -\theta_\mu + 2k\pi`), " は ", math(String.raw`\mathbb{R}`), " における等式であって ", math(String.raw`\theta_\nu = -\theta_\mu`), " とは限らない。両者が ", math(String.raw`\gamma_2`), " の値として一致するのは、Step 0-1 の周期性による。）したがって根号の中身は ", math(String.raw`\mathbb{C}`), " の元として一致する："]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)
&=\gamma_2(-\theta_\mu)\gamma_2(\theta_\mu)
&& (\because\ \text{上の二つの等式})\\
&=\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
&& (\because\ \mathbb{C}\ \text{の積の可換律})
\end{aligned}`),
      paragraph(["Step 0-3: ", ref("def_sqrt_cc"), " の ", math(String.raw`\sqrt{\cdot}`), " は ", math(String.raw`\mathbb{C}`), " から ", math(String.raw`\mathbb{C}`), " への写像である。写像は等しい入力に等しい値を返すから、Step 0-2 の等式より"]),
      displayMath(String.raw`\begin{aligned}
t_\nu
&=\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}
&& (\because\ t_\nu\ \text{の定義})\\
&=\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}
&& (\because\ \text{根号の中身について上で得た等式})\\
&=t_\mu
&& (\because\ t_\mu\ \text{の定義})
\end{aligned}`),
      paragraph(["すなわち ", math(String.raw`t_\nu`), " と ", math(String.raw`t_\mu`), " は同一の複素数である（", math(String.raw`t_\nu = -t_\mu`), " という可能性は残らない）。"]),
      paragraph(["Step 0-4: この一致は結論に不可欠である。", "〔relation_of_gamma_2〕", " より ", math(String.raw`\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu) = -|\gamma_2(\theta_\mu)|^2`), " であり、仮定 ", math(String.raw`\gamma_2(\theta_\mu) \neq 0`), " より ", math(String.raw`|\gamma_2(\theta_\mu)|^2 > 0`), " であるから"]),
      displayMath(String.raw`\begin{aligned}
t_\mu^2
&=\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
&& (\because\ t_\mu\ \text{の定義と}\ (\sqrt{z})^2=z)\\
&=-|\gamma_2(\theta_\mu)|^2
&& (\because\ \gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)=-|\gamma_2(\theta_\mu)|^2)\\
&\neq0_{\mathbb{C}}
&& (\because\ \gamma_2(\theta_\mu)\neq0\ \text{より}\ |\gamma_2(\theta_\mu)|^2>0),\\
t_\mu&\neq0_{\mathbb{C}}
&& (\because\ t_\mu=0_{\mathbb{C}}\ \text{ならば}\ t_\mu^2=0_{\mathbb{C}})
\end{aligned}`),
      paragraph(["後述の a) の係数の括弧は ", "次の一続きの式変形により因数分解できる。"]),
      displayMath(String.raw`\begin{aligned}
-t_\mu t_\nu+\gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)
&=-t_\mu t_\nu+\gamma_2(-\theta_\mu)\gamma_2(\theta_\mu)
&& (\because\ \text{Step 0-2})\\
&=t_\mu^2-t_\mu t_\nu
&& (\because\ t_\mu^2=\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu))\\
&=t_\mu(t_\mu-t_\nu)
&& (\because\ \mathbb{C}\ \text{の分配律})
\end{aligned}`),
      paragraph(["Step 0-3 の ", math(String.raw`t_\nu = t_\mu`), " によってのみ ", math(String.raw`0`), " になる。仮に ", math(String.raw`t_\nu = -t_\mu`), " であれば括弧は ", math(String.raw`2t_\mu^2 \neq 0`), " となり第 1 の等式は偽になる（同様に b) の括弧は ", math(String.raw`t_\mu t_\nu + t_\mu^2`), " で、", math(String.raw`t_\nu = -t_\mu`), " なら ", math(String.raw`0`), " となって第 2 の等式も偽になる）。"]),
      paragraph(["〔def_fermi〕", " より、", math(String.raw`c_\mu := \frac{1}{2\sqrt{M}\,\gamma_2(-\theta_\mu)}`), " とおくと"]),
      displayMath(String.raw`\begin{aligned}
\psi_\mu^\dagger &= c_\mu\bigl(+i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\,\hat{Z}_\mu^{(-)} + \gamma_2(-\theta_\mu)\hat{Y}_\mu\bigr)
&&\left(\because\ \text{定義「フェルミオン」の}\ \psi_\mu^\dagger\ \text{の表示式で}\ c_\mu\ \text{を括り出した}\right)\\
\psi_\mu &= c_\mu\bigl(-i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\,\hat{Z}_\mu^{(-)} + \gamma_2(-\theta_\mu)\hat{Y}_\mu\bigr)
&&\left(\because\ \text{定義「フェルミオン」の}\ \psi_\mu\ \text{の表示式で}\ c_\mu\ \text{を括り出した}\right)
\end{aligned}`),
      paragraph(["である。また、", "〔anticommutator_of_hat_Z_and_hat_Y〕", " より、"]),
      displayMath(String.raw`[\hat{Z}_\mu^{(-)}, \hat{Z}_\nu^{(-)}]_+ = 2M\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}, \quad
[\hat{Z}_\mu^{(-)}, \hat{Y}_\nu]_+ = 0, \quad
[\hat{Y}_\mu, \hat{Y}_\nu]_+ = 2M\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}`),
      paragraph(["である。"]),
      paragraph(["a) ", math(String.raw`[\psi_\mu^\dagger, \psi_\nu^\dagger]_+`), " について、反交換子の双線型性より"]),
      displayMath(String.raw`\begin{aligned}
[\psi_\mu^\dagger, \psi_\nu^\dagger]_+
&= c_\mu c_\nu\Bigl(
(i)(i)\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}[\hat{Z}_\mu^{(-)}, \hat{Z}_\nu^{(-)}]_+ \\
&\quad + i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\,\gamma_2(-\theta_\nu)[\hat{Z}_\mu^{(-)}, \hat{Y}_\nu]_+ \\
&\quad + \gamma_2(-\theta_\mu)\,i\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}[\hat{Y}_\mu, \hat{Z}_\nu^{(-)}]_+ \\
&\quad + \gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)[\hat{Y}_\mu, \hat{Y}_\nu]_+
\Bigr)
&& (\because\ \text{反交換子の双線型性と}\ \psi_\mu^\dagger,\psi_\nu^\dagger\ \text{の定義})\\
&= c_\mu c_\nu\bigl(-\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)} + \gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)\bigr)\cdot 2M\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}
&& (\because\ \text{二つの交差項の反交換子は零であり、}\ i^2=-1)
\end{aligned}`),
      paragraph([math(String.raw`\delta^M_{\mu+\nu,0} \neq 0`), " のとき、Step 0-3 の ", math(String.raw`t_\nu = t_\mu`), "（平方根が単一値であることから従う分枝の一致）を使うと"]),
      displayMath(String.raw`\begin{aligned}
\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}
&=t_\mu t_\nu
&& (\because\ t_\mu,t_\nu\ \text{の定義})\\
&=t_\mu^2
&& (\because\ \text{Step 0-3 の}\ t_\nu=t_\mu)\\
&=\bigl(\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\bigr)^2
&& (\because\ t_\mu\ \text{の定義})\\
&=\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
&& (\because\ (\sqrt{z})^2=z)
\end{aligned}`),
      paragraph(["（第 2 の等号が Step 0-3 の ", math(String.raw`t_\nu = t_\mu`), " である。ここを ", math(String.raw`t_\nu = \pm t_\mu`), " までしか言えないと結論は得られない。）また Step 0-2 の ", math(String.raw`\gamma_2(-\theta_\nu) = \gamma_2(\theta_\mu)`), " より"]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)
&=\gamma_2(-\theta_\mu)\gamma_2(\theta_\mu)
&& (\because\ \text{Step 0-2 の}\ \gamma_2(-\theta_\nu)=\gamma_2(\theta_\mu))\\
&=\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
&& (\because\ \mathbb{C}\ \text{の積の可換律})
\end{aligned}`),
      paragraph(["したがって係数の和は"]),
      displayMath(String.raw`\begin{aligned}
&-\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}
+\gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)\\
&=-\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
+\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
&& (\because\ \text{上の二つの式変形})\\
&=0
&& (\because\ \mathbb{C}\ \text{の加法逆元})
\end{aligned}`),
      paragraph([math(String.raw`\delta^M_{\mu+\nu,0} = 0`), " のときは、先に得た反交換子の式の因子が零なので、同じ結論を得る。以上から ", math(String.raw`[\psi_\mu^\dagger, \psi_\nu^\dagger]_+ = 0`), "。"]),
      paragraph(["b) ", math(String.raw`[\psi_\mu^\dagger, \psi_\nu]_+`), " について、反交換子の双線型性より"]),
      displayMath(String.raw`\begin{aligned}
[\psi_\mu^\dagger, \psi_\nu]_+
&= c_\mu c_\nu\Bigl(
(i)(-i)\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}[\hat{Z}_\mu^{(-)}, \hat{Z}_\nu^{(-)}]_+ \\
&\quad + i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\,\gamma_2(-\theta_\nu)[\hat{Z}_\mu^{(-)}, \hat{Y}_\nu]_+ \\
&\quad + \gamma_2(-\theta_\mu)\,(-i)\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}[\hat{Y}_\mu, \hat{Z}_\nu^{(-)}]_+ \\
&\quad + \gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)[\hat{Y}_\mu, \hat{Y}_\nu]_+
\Bigr)
&& (\because\ \text{反交換子の双線型性と}\ \psi_\mu^\dagger,\psi_\nu\ \text{の定義})\\
&= c_\mu c_\nu\bigl(\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)} + \gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)\bigr)\cdot 2M\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}
&& (\because\ \text{二つの交差項の反交換子は零であり、}\ (i)(-i)=1)
\end{aligned}`),
      paragraph([math(String.raw`\delta^M_{\mu+\nu,0} \neq 0`), " のとき、a) で示した平方根の積の式変形と ", math(String.raw`\gamma_2`), " の積の式変形を使うと、係数の括弧は"]),
      displayMath(String.raw`\begin{aligned}
&\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)} + \gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)\\
&=\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu) + \gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)
&& (\because\ \text{a) の平方根の積の式変形})\\
&=\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu) + \gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
&& (\because\ \text{a) の}\ \gamma_2\ \text{の積の式変形})\\
&=2\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
&& (\because\ \text{同じ項の和})
\end{aligned}`),
      paragraph(["である。また係数の積は"]),
      displayMath(String.raw`\begin{aligned}
c_\mu c_\nu
&=\frac{1}{4M\gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)}
&& (\because\ c_\mu,c_\nu\ \text{の定義と分数の積})\\
&=\frac{1}{4M\gamma_2(-\theta_\mu)\gamma_2(\theta_\mu)}
&& (\because\ \text{Step 0-2 の}\ \gamma_2(-\theta_\nu)=\gamma_2(\theta_\mu))\\
&=\frac{1}{4M\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}
&& (\because\ \mathbb{C}\ \text{の積の可換律})
\end{aligned}`),
      paragraph(["であるから、"]),
      displayMath(String.raw`\begin{aligned}
[\psi_\mu^\dagger, \psi_\nu]_+
&= \frac{1}{4M\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\cdot 2\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)\cdot 2M\cdot\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}
&& (\because\ \text{上の三つの式変形})\\
&= \delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}
&& (\because\ \text{約分})
\end{aligned}`),
      paragraph([math(String.raw`\delta^M_{\mu+\nu,0} = 0`), " のときは、先に得た反交換子の式の因子が零なので、全体が ", math(String.raw`0`), " となり、同じ結論を得る。以上から ", math(String.raw`[\psi_\mu^\dagger, \psi_\nu]_+ = \delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}`), "。"]),
      paragraph(["c) ", math(String.raw`[\psi_\mu, \psi_\nu]_+`), " について、反交換子の双線型性より"]),
      displayMath(String.raw`\begin{aligned}
[\psi_\mu, \psi_\nu]_+
&= c_\mu c_\nu\Bigl(
(-i)(-i)\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}[\hat{Z}_\mu^{(-)}, \hat{Z}_\nu^{(-)}]_+ \\
&\quad + (-i)\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\,\gamma_2(-\theta_\nu)[\hat{Z}_\mu^{(-)}, \hat{Y}_\nu]_+ \\
&\quad + \gamma_2(-\theta_\mu)\,(-i)\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}[\hat{Y}_\mu, \hat{Z}_\nu^{(-)}]_+ \\
&\quad + \gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)[\hat{Y}_\mu, \hat{Y}_\nu]_+
\Bigr)
&& (\because\ \text{反交換子の双線型性と}\ \psi_\mu,\psi_\nu\ \text{の定義})\\
&= c_\mu c_\nu\bigl(-\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)} + \gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)\bigr)\cdot 2M\delta^M_{\mu+\nu,0}\,I_{\mathrm{Mat}(2^M,\mathbb{C})}
&& (\because\ \text{二つの交差項の反交換子は零であり、}\ (-i)(-i)=-1)
\end{aligned}`),
      paragraph([math(String.raw`\delta^M_{\mu+\nu,0} \neq 0`), " のとき、a) で示した二つの式変形を当てると、係数の括弧は"]),
      displayMath(String.raw`\begin{aligned}
&-\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}
+\gamma_2(-\theta_\mu)\gamma_2(-\theta_\nu)\\
&=-\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
+\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)
&& (\because\ \text{a) の平方根の積と}\ \gamma_2\ \text{の積の式変形})\\
&=0
&& (\because\ \mathbb{C}\ \text{の加法逆元})
\end{aligned}`),
      paragraph([math(String.raw`\delta^M_{\mu+\nu,0} = 0`), " のときは、先に得た反交換子の式の因子が零なので、全体が ", math(String.raw`0`), " となる。以上から ", math(String.raw`[\psi_\mu, \psi_\nu]_+ = 0`), "。"]),
    ],
  },
  {
    id: "note_evenfermi_005_definition_check_Vprime_integer_route_TV1_hatZ_hatY_033_definition_Vprime",
    targets: ["def_check_Vprime"],
    title: { tex: String.raw`V' \text{ の定義}` },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/032_definition_Vprimeの定義.typ", ordinal: 33 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part2.ts の定義ブロック TV1_hatZ_hatY_033_definition_Vprime。labels: def_Vprime。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\mathcal{M} := \{-M, \dots, -1, 1, \dots, M\}`), " とする。"]),
      displayMath(String.raw`V' := \exp\!\Biggl(+\sum_{\substack{\mu \in \{1,\dots,M\} \\ \gamma_2(\theta_\mu) \neq 0}} \gamma(\theta_\mu)\Bigl(\psi_\mu^\dagger \psi_{-\mu} - \tfrac{1}{2}\Bigr)\Biggr)`),
      paragraph(["ここで和は ", math(String.raw`\gamma_2(\theta_\mu) \neq 0`), " を満たす ", math(String.raw`\mu \in \{1,\dots,M\}`), " にわたる。この ", math(String.raw`\mu`), " に対しては ", "〔def_fermi〕", " と ", "〔relation_of_gamma_2〕", "（", math(String.raw`\gamma_2(\theta_\mu) \neq 0 \iff \gamma_2(-\theta_\mu) \neq 0`), "）より ", math(String.raw`\psi_\mu^\dagger, \psi_{-\mu}`), " がともに定義されるため、和の各項は well-defined である。"]),
    ],
  },
  {
    id: "note_evenfermi_006_claim_action_T_check_Vprime_integer_route_TV1_hatZ_hatY_038_claim_action_T_Vprime_psi",
    targets: ["action_of_T_check_Vprime_on_check_psi"],
    title: { tex: String.raw`T_{(V')} \text{ の } \psi \text{ への作用}` },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/037_claim_T_Vprimeのpsiへの作用.typ", ordinal: 38 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part2.ts の主張ブロック TV1_hatZ_hatY_038_claim_action_T_Vprime_psi。labels: action_of_T_Vprime_on_psi。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\gamma_2(\theta_\mu) \neq 0`), " なる ", math(String.raw`\mu \in \mathcal{M}`), " について（このとき ", "〔def_fermi〕", " より ", math(String.raw`\psi_\mu, \psi_\mu^\dagger`), " が定義される）、"]),
      displayMath(String.raw`T_{(V')}(\psi_\mu^\dagger) = \exp(+\gamma(\theta_\mu))\psi_\mu^\dagger,
\quad
T_{(V')}(\psi_\mu) = \exp(-\gamma(\theta_\mu))\psi_\mu`),
      paragraph(["証明."]),
      paragraph(["〔def_Vprime〕", " より ", math(String.raw`V' = \exp(X)`), " ただし"]),
      displayMath(String.raw`X := +\sum_{\substack{\nu \in \{1,\dots,M\} \\ \gamma_2(\theta_\nu) \neq 0}} \gamma(\theta_\nu)\Bigl(\psi_\nu^\dagger \psi_{-\nu} - \tfrac{1}{2}\Bigr)`),
      paragraph(["である（", "〔def_Vprime〕", " の和と同じく ", math(String.raw`\gamma_2(\theta_\nu) \neq 0`), " なる ", math(String.raw`\nu \in \{1,\dots,M\}`), " にわたる。この ", math(String.raw`\nu`), " については ", "〔def_fermi〕", " と ", "〔relation_of_gamma_2〕", " より ", math(String.raw`\psi_\nu^\dagger, \psi_{-\nu}`), " がともに定義される）。"]),
      paragraph([math(String.raw`X`), " と ", math(String.raw`-X`), " について"]),
      displayMath(String.raw`\begin{aligned}
X(-X)
&=-X^2
&&(\because\ \text{スカラー }-1\text{ を積の外へ出す})\\
&=(-X)X
&&(\because\ \text{同じ }X\text{ どうしの積})
\end{aligned}`),
      paragraph(["なので可換である。したがって ", ref("theorem_exp_product"), " より"]),
      displayMath(String.raw`\begin{aligned}
\exp(X)\exp(-X)
&=\exp(X+(-X))
&&(\because\ \text{指数行列の積の定理})\\
&=\exp(O)
&&(\because\ X+(-X)=O)\\
&=I
&&(\because\ \text{零行列の指数行列})
\end{aligned}`),
      paragraph(["故に ", math(String.raw`V'^{-1} = \exp(-X)`), " であり、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V')}(\psi_\mu^\dagger)
&=V'\psi_\mu^\dagger V'^{-1}
&&(\because\ T_{(V')}\ \text{の定義})\\
&=\exp(X)\psi_\mu^\dagger\exp(-X)
&&(\because\ V'=\exp(X),\ V'^{-1}=\exp(-X))
\end{aligned}`),
      paragraph(["Step 1: ", math(String.raw`[\psi_\nu^\dagger \psi_{-\nu},\, \psi_\mu^\dagger] = \delta^M_{\mu-\nu,0}\,\psi_\nu^\dagger`), "。"]),
      displayMath(String.raw`\begin{aligned}
\psi_\nu^\dagger \psi_{-\nu}\psi_\mu^\dagger
&= \psi_\nu^\dagger(\delta^M_{\mu-\nu,0}\,I - \psi_\mu^\dagger\psi_{-\nu})
&& (\because [\psi_{-\nu}, \psi_\mu^\dagger]_+ = \delta^M_{\mu-\nu,0}\,I) \\
&= \delta^M_{\mu-\nu,0}\,\psi_\nu^\dagger I
   - \psi_\nu^\dagger\psi_\mu^\dagger\psi_{-\nu}
&& (\because \text{分配律}) \\
&= \delta^M_{\mu-\nu,0}\,\psi_\nu^\dagger
   - \psi_\nu^\dagger\psi_\mu^\dagger\psi_{-\nu}
&& (\because \psi_\nu^\dagger I=\psi_\nu^\dagger) \\
&= \delta^M_{\mu-\nu,0}\,\psi_\nu^\dagger
   - (-\psi_\mu^\dagger\psi_\nu^\dagger)\psi_{-\nu}
&& (\because [\psi_\nu^\dagger, \psi_\mu^\dagger]_+ = 0) \\
&= \delta^M_{\mu-\nu,0}\,\psi_\nu^\dagger
   + \psi_\mu^\dagger\psi_\nu^\dagger\psi_{-\nu}
&& (\because \text{加法逆元の符号則})
\end{aligned}`),
      paragraph(["（反交換関係は ", "〔anticommutator_of_psi〕", " による）。ゆえに"]),
      displayMath(String.raw`\begin{aligned}
[\psi_\nu^\dagger \psi_{-\nu},\, \psi_\mu^\dagger]
&= \psi_\nu^\dagger \psi_{-\nu}\psi_\mu^\dagger
   - \psi_\mu^\dagger\psi_\nu^\dagger\psi_{-\nu}
&& (\because \text{交換子の定義}) \\
&= (\delta^M_{\mu-\nu,0}\,\psi_\nu^\dagger
   + \psi_\mu^\dagger\psi_\nu^\dagger\psi_{-\nu})
   - \psi_\mu^\dagger\psi_\nu^\dagger\psi_{-\nu}
&& (\because \text{直前の式変形}) \\
&= \delta^M_{\mu-\nu,0}\,\psi_\nu^\dagger
&& (\because \text{加法逆元による相殺})
\end{aligned}`),
      paragraph(["Step 2: ", math(String.raw`[X, \psi_\mu^\dagger] = +\gamma(\theta_\mu)\psi_\mu^\dagger`), "。"]),
      displayMath(String.raw`\begin{aligned}
[X, \psi_\mu^\dagger]
&= +\sum_{\substack{\nu \in \{1,\dots,M\} \\ \gamma_2(\theta_\nu) \neq 0}} \gamma(\theta_\nu)\,[\psi_\nu^\dagger \psi_{-\nu},\, \psi_\mu^\dagger]
&&(\because\ \text{scalar\_identity\_commutes})\\
&= +\sum_{\substack{\nu \in \{1,\dots,M\} \\ \gamma_2(\theta_\nu) \neq 0}} \gamma(\theta_\nu)\,\delta^M_{\mu-\nu,0}\,\psi_\nu^\dagger
&&(\because\ \text{Step 1})
\end{aligned}`),
      paragraph([math(String.raw`\delta^M_{\mu-\nu,0} \neq 0`), " となる ", math(String.raw`\nu \in \{1,\dots,M\}`), " を ", math(String.raw`\mu`), " の場合分けで特定する。特定される ", math(String.raw`\nu`), " はいずれも ", math(String.raw`\theta_\nu \equiv \pm\theta_\mu \pmod{2\pi}`), " を満たし、", math(String.raw`\gamma_2`), " は ", math(String.raw`\theta`), " の ", math(String.raw`\cos, \sin, \exp(i\theta)`), " のみに依存するから ", math(String.raw`\gamma_2(\theta_\nu) = \gamma_2(\pm\theta_\mu)`), "。", math(String.raw`\gamma_2(\theta_\mu) \neq 0`), " と ", "〔relation_of_gamma_2〕", "（", math(String.raw`\gamma_2(-\theta_\mu) = -\overline{\gamma_2(\theta_\mu)}`), "）より ", math(String.raw`\gamma_2(\pm\theta_\mu) \neq 0`), " であるから、特定される ", math(String.raw`\nu`), " は和の添字集合に属する。"]),
      paragraph(["a) ", math(String.raw`\mu \in \{1,\dots,M\}`), " のとき: ", math(String.raw`\mu \equiv \nu \pmod{M}`), " かつ ", math(String.raw`\nu \in \{1,\dots,M\}`), " を満たす ", math(String.raw`\nu`), " は ", math(String.raw`\nu = \mu`), " のみ。よって ", math(String.raw`[X, \psi_\mu^\dagger] = \gamma(\theta_\mu)\psi_\mu^\dagger`), "。"]),
      paragraph(["b) ", math(String.raw`\mu = -k`), "（", math(String.raw`k \in \{1,\dots,M-1\}`), "）のとき: ", math(String.raw`-k \equiv \nu \pmod{M}`), " かつ ", math(String.raw`\nu \in \{1,\dots,M\}`), " を満たす ", math(String.raw`\nu`), " は ", math(String.raw`\nu = M - k`), " のみ。", math(String.raw`\theta_{M-k} = 2\pi - \theta_k`), " より ", math(String.raw`\exp(i\theta_{M-k}) = \exp(-i\theta_k)`), "、", math(String.raw`\cos\theta_{M-k} = \cos\theta_k`), "、", math(String.raw`\sin\theta_{M-k} = -\sin\theta_k`), "。また ", "〔def_hatZ_pm〕", " と ", "〔def_hatY〕", " より ", math(String.raw`\hat{Z}_{M-k}^{(-)} = \hat{Z}_{-k}^{(-)}`), "、", math(String.raw`\hat{Y}_{M-k} = \hat{Y}_{-k}`), "。", ref("def_A_theta"), " より"]),
      displayMath(String.raw`\begin{aligned}
\gamma_2(\theta_{M-k})
&= i\,\exp(i\theta_{M-k})s_2^*(c_1\cos\theta_{M-k} - i\sin\theta_{M-k} - s_1 c_2)
&&(\because\ \gamma_2\ \text{の定義})\\
&= i\,\exp(-i\theta_k)s_2^*(c_1\cos\theta_k + i\sin\theta_k - s_1 c_2)
&&(\because\ \exp(i\theta_{M-k}) = \exp(-i\theta_k),\ \cos\theta_{M-k} = \cos\theta_k,\ \sin\theta_{M-k} = -\sin\theta_k)\\
&= \gamma_2(-\theta_k)
&&(\because\ \gamma_2\ \text{の定義に}\ -\theta_k\ \text{を代入した形})\\
&= \gamma_2(\theta_{-k})
&&(\because\ \theta_{-k} = -\theta_k)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\gamma_2(-\theta_{M-k})
&= i\,\exp(-i\theta_{M-k})s_2^*(c_1\cos\theta_{M-k} + i\sin\theta_{M-k} - s_1 c_2)
&&(\because\ \gamma_2\ \text{の定義に}\ -\theta_{M-k}\ \text{を代入した形})\\
&= i\,\exp(i\theta_k)s_2^*(c_1\cos\theta_k - i\sin\theta_k - s_1 c_2)
&&(\because\ \exp(-i\theta_{M-k}) = \exp(i\theta_k),\ \cos\theta_{M-k} = \cos\theta_k,\ \sin\theta_{M-k} = -\sin\theta_k)\\
&= \gamma_2(\theta_k)
&&(\because\ \gamma_2\ \text{の定義})\\
&= \gamma_2(-\theta_{-k})
&&(\because\ -\theta_{-k} = \theta_k)
\end{aligned}`),
      paragraph(["これらと ", "〔def_fermi〕", " より ", math(String.raw`\psi_{M-k}^\dagger = \psi_{-k}^\dagger`), "、また ", math(String.raw`\cos\theta_{M-k} = \cos\theta_k = \cos\theta_{-k}`), " より ", math(String.raw`\gamma_1(\theta_{M-k}) = \gamma_1(\theta_{-k})`), " ゆえ ", math(String.raw`\gamma(\theta_{M-k}) = \gamma(\theta_{-k})`), "。よって ", math(String.raw`[X, \psi_{-k}^\dagger] = \gamma(\theta_{-k})\psi_{-k}^\dagger`), "。"]),
      paragraph(["c) ", math(String.raw`\mu = -M`), " のとき: ", math(String.raw`\nu = M`), " のみ。", "〔hatZ_hatY_M_periodicity〕", " より ", math(String.raw`\hat{Z}_M^{(-)} = \hat{Z}_{-M}^{(-)}`), "、", math(String.raw`\hat{Y}_M = \hat{Y}_{-M}`), "、", "〔gamma2_theta_M_periodicity〕", " より ", math(String.raw`\gamma_2(\theta_M) = \gamma_2(\theta_{-M})`), "、", math(String.raw`\gamma_2(-\theta_M) = \gamma_2(-\theta_{-M})`), "。ゆえ ", "〔def_fermi〕", " より ", math(String.raw`\psi_M^\dagger = \psi_{-M}^\dagger`), "、", math(String.raw`\gamma(\theta_M) = \gamma(\theta_{-M})`), " であり ", math(String.raw`[X, \psi_{-M}^\dagger] = \gamma(\theta_{-M})\psi_{-M}^\dagger`), "。"]),
      paragraph(["a)〜c) より全 ", math(String.raw`\mu \in \mathcal{M}`), " について ", math(String.raw`[X, \psi_\mu^\dagger] = \gamma(\theta_\mu)\psi_\mu^\dagger`), " である。したがって"]),
      displayMath(String.raw`\begin{aligned}
X\psi_\mu^\dagger
&=\psi_\mu^\dagger X+\gamma(\theta_\mu)\psi_\mu^\dagger
&&(\because\ [X,\psi_\mu^\dagger]=\gamma(\theta_\mu)\psi_\mu^\dagger\ \text{と交換子の定義})\\
&=\psi_\mu^\dagger X+\psi_\mu^\dagger\gamma(\theta_\mu)I
&&(\because\ \gamma(\theta_\mu)\ \text{はスカラー})\\
&=\psi_\mu^\dagger\bigl(X+\gamma(\theta_\mu)I\bigr)
&&(\because\ \text{分配律})
\end{aligned}`),
      paragraph(["Step 3: 帰納法で ", math(String.raw`X^n \psi_\mu^\dagger = \psi_\mu^\dagger (X + \gamma(\theta_\mu)I)^n`), " を示す。", math(String.raw`n = 0`), " のときは"]),
      displayMath(String.raw`\begin{aligned}
X^0\psi_\mu^\dagger
&= I\psi_\mu^\dagger
&&(\because\ \text{冪の定義}\ X^0 = I)\\
&= \psi_\mu^\dagger
&&(\because\ \text{単位行列との積})\\
&= \psi_\mu^\dagger I
&&(\because\ \text{単位行列との積})\\
&= \psi_\mu^\dagger(X + \gamma(\theta_\mu)I)^0
&&(\because\ \text{冪の定義}\ (X + \gamma(\theta_\mu)I)^0 = I)
\end{aligned}`),
      paragraph(["で成立する。", math(String.raw`n`), " で成立すると仮定すると"]),
      displayMath(String.raw`\begin{aligned}
X^{n+1}\psi_\mu^\dagger
&= (X\cdot X^n)\psi_\mu^\dagger
&&(\because\ \text{冪の定義})\\
&= X\cdot(X^n\psi_\mu^\dagger)
&&(\because\ \text{積の結合律})\\
&= X\cdot\bigl(\psi_\mu^\dagger(X + \gamma(\theta_\mu)I)^n\bigr)
&&(\because\ \text{帰納法の仮定})\\
&= (X\psi_\mu^\dagger)\cdot(X + \gamma(\theta_\mu)I)^n
&&(\because\ \text{積の結合律})\\
&= \bigl(\psi_\mu^\dagger(X + \gamma(\theta_\mu)I)\bigr)\cdot(X + \gamma(\theta_\mu)I)^n
&&(\because\ \text{Step 2 のまとめ})\\
&= \psi_\mu^\dagger\bigl((X + \gamma(\theta_\mu)I)\cdot(X + \gamma(\theta_\mu)I)^n\bigr)
&&(\because\ \text{積の結合律})\\
&= \psi_\mu^\dagger(X + \gamma(\theta_\mu)I)^{n+1}
&&(\because\ \text{冪の定義})
\end{aligned}`),
      paragraph(["となるから、全 ", math(String.raw`n \geq 0`), " で成立する。"]),
      paragraph(["Step 4: ", math(String.raw`\exp(X)\psi_\mu^\dagger = \psi_\mu^\dagger \exp(X + \gamma(\theta_\mu)I)`), "。"]),
      displayMath(String.raw`\begin{aligned}
\sum_{n=0}^N \frac{X^n}{n!}\,\psi_\mu^\dagger
&= \sum_{n=0}^N \frac{X^n\psi_\mu^\dagger}{n!}
&& (\because\ \text{有限和の各項へ右から }\psi_\mu^\dagger\text{ を掛ける})\\
&= \sum_{n=0}^N \frac{\psi_\mu^\dagger(X + \gamma(\theta_\mu)I)^n}{n!}
&& (\because\ \text{Step 3})\\
&= \psi_\mu^\dagger \sum_{n=0}^N \frac{(X + \gamma(\theta_\mu)I)^n}{n!}
&& (\because\ \text{有限和に対する分配律})
\end{aligned}`),
      paragraph([math(String.raw`N \to \infty`), " の極限で ", ref("exp_converges"), " より右辺は ", math(String.raw`\psi_\mu^\dagger\exp(X + \gamma(\theta_\mu)I)`), " に収束し（", ref("matrix_multiplication_continuity"), "）、", math(String.raw`\exp(X)\psi_\mu^\dagger = \psi_\mu^\dagger\exp(X + \gamma(\theta_\mu)I)`), "。"]),
      paragraph(["Step 5: 結論。", math(String.raw`(X + \gamma(\theta_\mu)I)`), " と ", math(String.raw`(-X)`), " は可換だから ", ref("theorem_exp_product"), " より、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V')}(\psi_\mu^\dagger)
&= \exp(X)\psi_\mu^\dagger\exp(-X)
&&(\because\ \text{証明冒頭の鎖})\\
&= \psi_\mu^\dagger\exp(X + \gamma(\theta_\mu)I)\exp(-X)
&&(\because\ \text{Step 4})\\
&= \psi_\mu^\dagger\exp((X + \gamma(\theta_\mu)I) + (-X))
&&(\because\ \text{指数行列の積の定理})\\
&= \psi_\mu^\dagger\exp(\gamma(\theta_\mu)I)
&&(\because\ (X + \gamma(\theta_\mu)I) + (-X) = \gamma(\theta_\mu)I)\\
&= \psi_\mu^\dagger\cdot \exp(\gamma(\theta_\mu))I
&&(\because\ (\gamma(\theta_\mu)I)^n = (\gamma(\theta_\mu))^n I)\\
&= \exp(+\gamma(\theta_\mu))\psi_\mu^\dagger
&&(\because\ \text{単位行列とのスカラー倍の積})
\end{aligned}`),
      paragraph([math(String.raw`T_{(V')}(\psi_\mu) = \exp(-\gamma(\theta_\mu))\psi_\mu`), " について。"]),
      paragraph(["Step 1': ", math(String.raw`[\psi_\nu^\dagger \psi_{-\nu},\, \psi_\mu] = -\delta^M_{\nu+\mu,0}\,\psi_{-\nu}`), "。"]),
      displayMath(String.raw`\begin{aligned}
\psi_\nu^\dagger \psi_{-\nu}\psi_\mu
&= \psi_\nu^\dagger(-\psi_\mu\psi_{-\nu})
&&(\because\ [\psi_{-\nu},\psi_\mu]_+=0)\\
&= -\psi_\nu^\dagger\psi_\mu\psi_{-\nu}
&&(\because\ \text{スカラー倍と行列の積の結合律})\\
&= -(\delta^M_{\nu+\mu,0}\,I-\psi_\mu\psi_\nu^\dagger)\psi_{-\nu}
&&(\because\ [\psi_\nu^\dagger,\psi_\mu]_+=\delta^M_{\nu+\mu,0}\,I)\\
&= -\delta^M_{\nu+\mu,0}\,I\psi_{-\nu}+\psi_\mu\psi_\nu^\dagger\psi_{-\nu}
&&(\because\ \text{分配律})\\
&= -\delta^M_{\nu+\mu,0}\,\psi_{-\nu}+\psi_\mu\psi_\nu^\dagger\psi_{-\nu}
&&(\because\ I\psi_{-\nu}=\psi_{-\nu})
\end{aligned}`),
      paragraph(["（反交換関係は ", "〔anticommutator_of_psi〕", " による）。ゆえに ", math(String.raw`[\psi_\nu^\dagger \psi_{-\nu},\, \psi_\mu] = -\delta^M_{\nu+\mu,0}\,\psi_{-\nu}`), "。"]),
      paragraph(["Step 2': ", math(String.raw`[X, \psi_\mu] = -\gamma(\theta_\mu)\psi_\mu`), "。"]),
      displayMath(String.raw`\begin{aligned}
[X,\psi_\mu]
&=\left[\sum_{\substack{\nu\in\{1,\dots,M\}\\\gamma_2(\theta_\nu)\neq0}}
\gamma(\theta_\nu)\psi_\nu^\dagger\psi_{-\nu},\,\psi_\mu\right]
&&(\because\ X\ \text{の定義})\\
&=\sum_{\substack{\nu\in\{1,\dots,M\}\\\gamma_2(\theta_\nu)\neq0}}
\gamma(\theta_\nu)[\psi_\nu^\dagger\psi_{-\nu},\psi_\mu]
&&(\because\ \text{交換子の有限和とスカラー倍への分配律})\\
&=-\sum_{\substack{\nu\in\{1,\dots,M\}\\\gamma_2(\theta_\nu)\neq0}}
\gamma(\theta_\nu)\delta^M_{\nu+\mu,0}\psi_{-\nu}
&&(\because\ \text{Step 1'})
\end{aligned}`),
      paragraph([math(String.raw`\delta^M_{\nu+\mu,0} \neq 0`), " となる ", math(String.raw`\nu \in \{1,\dots,M\}`), " を ", math(String.raw`\mu`), " の場合分けで特定し ", math(String.raw`\psi_{-\nu} = \psi_\mu`), " を確認する（周期性の計算は Step 2 と対称的で、特定される ", math(String.raw`\nu`), " が和の添字集合に属することも同様）："]),
      list([[math(String.raw`\mu \in \{1,\dots,M-1\}`), ": ", math(String.raw`\nu = M-\mu`), "、", math(String.raw`\psi_{-(M-\mu)} = \psi_{\mu-M} = \psi_\mu`), "、", math(String.raw`\gamma(\theta_{M-\mu}) = \gamma(\theta_\mu)`), "。"], [math(String.raw`\mu = M`), ": ", math(String.raw`\nu = M`), "、", math(String.raw`\psi_{-M} = \psi_M`), "。"], [math(String.raw`\mu = -k\ (k \in \{1,\dots,M-1\})`), ": ", math(String.raw`\nu = k`), "、", math(String.raw`\psi_{-k} = \psi_\mu`), "、", math(String.raw`\gamma(\theta_k) = \gamma(\theta_{-k})`), "。"], [math(String.raw`\mu = -M`), ": ", math(String.raw`\nu = M`), "、", math(String.raw`\psi_{-M} = \psi_{-M}`), "、", math(String.raw`\gamma(\theta_M) = \gamma(\theta_{-M})`), "。"]]),
      paragraph(["以上より全 ", math(String.raw`\mu \in \mathcal{M}`), " について ", math(String.raw`[X, \psi_\mu] = -\gamma(\theta_\mu)\psi_\mu`), "、すなわち ", math(String.raw`X\psi_\mu = \psi_\mu(X - \gamma(\theta_\mu)I)`), "。Steps 3'〜5' は ", math(String.raw`\psi_\mu^\dagger`), " の証明と ", math(String.raw`\gamma(\theta_\mu) \to -\gamma(\theta_\mu)`), "（符号反転）のみ異なり同様に成立し、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V')}(\psi_\mu)
&= \exp(X)\psi_\mu\exp(-X)
&&(\because\ \text{証明冒頭の鎖})\\
&= \psi_\mu\exp(X-\gamma(\theta_\mu)I)\exp(-X)
&&(\because\ \text{Steps 3'--4'})\\
&= \psi_\mu\exp((X-\gamma(\theta_\mu)I)+(-X))
&&(\because\ \text{指数行列の積の定理})\\
&= \psi_\mu\exp(-\gamma(\theta_\mu)I)
&&(\because\ (X-\gamma(\theta_\mu)I)+(-X)=-\gamma(\theta_\mu)I)\\
&= \psi_\mu\cdot \exp(-\gamma(\theta_\mu))I
&&(\because\ (-\gamma(\theta_\mu)I)^n=(-\gamma(\theta_\mu))^nI)\\
&= \exp(-\gamma(\theta_\mu))\psi_\mu
&&(\because\ \text{単位行列とのスカラー倍の積})
\end{aligned}`),
    ],
  },
  {
    id: "note_evenfermi_007_claim_T_eq_on_check_Z_Y_integer_route_TV1_hatZ_hatY_042_claim_T_Vprime_fixes_hatZ_hatY_gamma2_zero",
    targets: ["T_V_plus_eq_T_check_Vprime_on_check_Z_Y"],
    title: { tex: String.raw`\gamma_2(\theta_\mu) = 0 \text{ のとき } T_{(V')} \text{ は } \hat{Z}_\mu^{(-)}, \hat{Y}_\mu \text{ を固定する}` },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/041_claim_T_VprimeのhatZ_hatYへの作用_gamma2が0の場合.typ", ordinal: 42 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part2.ts の主張ブロック TV1_hatZ_hatY_042_claim_T_Vprime_fixes_hatZ_hatY_gamma2_zero。labels: T_Vprime_fixes_hatZ_hatY_when_gamma2_zero。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\mathcal{M} := \{-M, \dots, -1, 1, \dots, M\}`), " とする。"]),
      paragraph([math(String.raw`\mu \in \mathcal{M}`), " が ", math(String.raw`\gamma_2(\theta_\mu) = 0`), " を満たすとき、"]),
      displayMath(String.raw`T_{(V')}(\hat{Z}_\mu^{(-)}) = \hat{Z}_\mu^{(-)}, \quad T_{(V')}(\hat{Y}_\mu) = \hat{Y}_\mu`),
      paragraph(["証明."]),
      paragraph([math(String.raw`\gamma_2(\theta_\mu) = 0`), " を満たす ", math(String.raw`\mu \in \mathcal{M}`), " を固定する。", "〔def_Vprime〕", " より ", math(String.raw`V' = \exp(X)`), "、ただし"]),
      displayMath(String.raw`X := \sum_{\substack{\nu \in \{1,\dots,M\} \\ \gamma_2(\theta_\nu) \neq 0}} \gamma(\theta_\nu)\Bigl(\psi_\nu^\dagger \psi_{-\nu} - \tfrac{1}{2}\Bigr)`),
      paragraph(["である。", "〔def_Vprime〕", " の定義により、", math(String.raw`X`), " の和は最初から ", math(String.raw`\gamma_2(\theta_\nu) \neq 0`), " となる ", math(String.raw`\nu \in \{1,\dots,M\}`), " のみにわたる。この ", math(String.raw`\nu`), " については ", "〔def_fermi〕", " と ", "〔relation_of_gamma_2〕", " より ", math(String.raw`\psi_\nu^\dagger, \psi_{-\nu}`), " がともに定義されるので、", math(String.raw`X`), " の各項は well-defined である（", math(String.raw`\gamma_2(\theta_\nu) = 0`), " となる ", math(String.raw`\nu`), " ははじめから和に含まれない）。"]),
      paragraph(["〔action_of_T_Vprime_on_psi〕", " の証明冒頭と同様に ", math(String.raw`V'^{-1} = \exp(-X)`), " であり、", math(String.raw`T_g`), " の定義（", ref("def_T_g"), "）より ", math(String.raw`T_{(V')}(W) = V'W V'^{-1} = \exp(X)W\exp(-X)`), "（", math(String.raw`W \in \mathrm{Mat}(2^M,\mathbb{C})`), "）である。"]),
      paragraph(["Step 1: ", math(String.raw`\gamma_2(\theta_\nu) = 0 \Rightarrow \gamma(\theta_\nu) = 0`), "。"]),
      paragraph([math(String.raw`\gamma_2(\theta_\nu) = 0`), " とする。", "〔det_A_theta〕", " より ", math(String.raw`\gamma_1(\theta_\nu)^2 + \gamma_2(\theta_\nu)\gamma_2(-\theta_\nu) = 1`), " であるから、"]),
      displayMath(String.raw`\begin{aligned}
\gamma_1(\theta_\nu)^2
&= 1 - \gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)
&& (\because\ \det A(\theta_\nu)=1) \\
&= 1 - 0\cdot\gamma_2(-\theta_\nu)
&& (\because\ \gamma_2(\theta_\nu)=0) \\
&= 1
&& (\because\ 0\cdot\gamma_2(-\theta_\nu)=0)
\end{aligned}`),
      paragraph(["〔gamma1_geq_1〕", " より ", math(String.raw`\gamma_1(\theta_\nu) \geq 1 > 0`), " であるから ", math(String.raw`\gamma_1(\theta_\nu) = 1`), "。ここで ", math(String.raw`\gamma(\theta_\nu)`), " の定義は ", "〔def_gamma_theta_mu〕", " であるから、"]),
      displayMath(String.raw`\begin{aligned}
\gamma(\theta_\nu)
&= \mathrm{arccosh}(\gamma_1(\theta_\nu))
&& (\because\ \gamma(\theta_\nu)\text{ の定義}) \\
&= \mathrm{arccosh}(1)
&& (\because\ \gamma_1(\theta_\nu)=1) \\
&= 0
&& (\because\ \blkref{arccosh_properties}\text{ (4)})
\end{aligned}`),
      paragraph(["である。"]),
      paragraph(["Step 2: ", math(String.raw`\gamma_2(\theta_\mu) = 0`), " かつ ", math(String.raw`\delta^M_{\mu\pm\nu,0} \neq 0`), " ならば ", math(String.raw`\gamma_2(\theta_\nu) = 0`), "（ゆえに ", math(String.raw`\gamma(\theta_\nu) = 0`), "）。"]),
      paragraph([math(String.raw`\nu \in \{1,\dots,M\}`), " とし、", math(String.raw`\delta^M_{\mu-\nu,0} \neq 0`), " または ", math(String.raw`\delta^M_{\mu+\nu,0} \neq 0`), " と仮定する。すなわち ", math(String.raw`\mu \equiv \nu \pmod{M}`), " または ", math(String.raw`\mu \equiv -\nu \pmod{M}`), "。", "〔gamma_2_theta_is_0〕", " より ", math(String.raw`\gamma_2(\theta_\mu) = 0`), " は ", math(String.raw`\sin\theta_\mu = 0`), " かつ ", math(String.raw`c_1\cos\theta_\mu = s_1 c_2`), " と同値である。", math(String.raw`\theta_\kappa = \tfrac{2\pi\kappa}{M}`), " であるから ", math(String.raw`\mu \equiv \nu \pmod{M}`), " のとき、ある ", math(String.raw`\ell \in \mathbb{Z}`), " で ", math(String.raw`\nu = \mu + \ell M`), " と書け ", math(String.raw`\theta_\nu = \theta_\mu + 2\pi\ell`), "、", math(String.raw`\mu \equiv -\nu \pmod{M}`), " のときは ", math(String.raw`\theta_\nu = -\theta_\mu + 2\pi\ell`), " である。"]),
      paragraph(["いずれの場合も、"]),
      displayMath(String.raw`\begin{aligned}
\cos\theta_\nu
&= \cos\theta_\mu
&& (\because\ \text{三角関数の周期性と偶奇性}) \\
\sin\theta_\nu
&= \pm\sin\theta_\mu
&& (\because\ \text{三角関数の周期性と偶奇性}) \\
&= 0
&& (\because\ \sin\theta_\mu=0) \\
c_1\cos\theta_\nu
&= c_1\cos\theta_\mu
&& (\because\ \cos\theta_\nu=\cos\theta_\mu) \\
&= s_1c_2
&& (\because\ c_1\cos\theta_\mu=s_1c_2) \\
\gamma_2(\theta_\nu)
&= 0
&& (\because\ \text{〔gamma\_2\_theta\_is\_0〕}) \\
\gamma(\theta_\nu)
&= 0
&& (\because\ \text{Step 1})
\end{aligned}`),
      paragraph(["Step 3: ", math(String.raw`\gamma_2(\theta_\mu) = 0`), " のとき ", math(String.raw`[X, \hat{Z}_\mu^{(-)}] = O`), " かつ ", math(String.raw`[X, \hat{Y}_\mu] = O`), "。"]),
      paragraph(["各 ", math(String.raw`\nu \in \{1,\dots,M\}`), "（", math(String.raw`\gamma_2(\theta_\nu) \neq 0`), "）について ", math(String.raw`c_\nu := \frac{1}{2\sqrt{M}\,\gamma_2(-\theta_\nu)}`), " とおくと ", "〔def_fermi〕", " より"]),
      displayMath(String.raw`\begin{aligned}
\psi_\nu^\dagger
&= c_\nu\bigl(+i\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}\,\hat{Z}_\nu^{(-)} + \gamma_2(-\theta_\nu)\hat{Y}_\nu\bigr)
&& (\because\ \text{フェルミオンの定義と }c_\nu\text{ の定義}) \\
\psi_{-\nu}
&= c_{-\nu}\bigl(-i\sqrt{\gamma_2(\theta_{-\nu})\gamma_2(-\theta_{-\nu})}\,\hat{Z}_{-\nu}^{(-)} + \gamma_2(-\theta_{-\nu})\hat{Y}_{-\nu}\bigr)
&& (\because\ \text{フェルミオンの定義と }c_{-\nu}\text{ の定義})
\end{aligned}`),
      paragraph(["である。", "〔anticommutator_of_hat_Z_and_hat_Y〕", " と反交換子の双線型性、", math(String.raw`[\hat{Z}_\kappa^{(-)}, \hat{Y}_\lambda]_+ = 0`), " より（", math(String.raw`\delta^M_{\nu+\mu,0} = \delta^M_{\mu+\nu,0}`), "、", math(String.raw`\delta^M_{-\nu+\mu,0} = \delta^M_{\mu-\nu,0}`), "）"]),
      displayMath(String.raw`\begin{aligned}
[\psi_\nu^\dagger, \hat{Z}_\mu^{(-)}]_+
&= c_\nu\bigl(+i\sqrt{\gamma_2(\theta_\nu)\gamma_2(-\theta_\nu)}\bigr)\cdot 2M\delta^M_{\mu+\nu,0}\,I
&& (\because\ \text{フェルミオンの表示、反交換子の双線型性、}\ [\hat Z_\nu^{(-)},\hat Y_\mu]_+=0) \\
[\psi_{-\nu}, \hat{Z}_\mu^{(-)}]_+
&= c_{-\nu}\bigl(-i\sqrt{\gamma_2(\theta_{-\nu})\gamma_2(-\theta_{-\nu})}\bigr)\cdot 2M\delta^M_{\mu-\nu,0}\,I
&& (\because\ \text{フェルミオンの表示、反交換子の双線型性、}\ [\hat Z_{-\nu}^{(-)},\hat Y_\mu]_+=0) \\
[\psi_\nu^\dagger, \hat{Y}_\mu]_+
&= c_\nu\,\gamma_2(-\theta_\nu)\cdot 2M\delta^M_{\mu+\nu,0}\,I
&& (\because\ \text{フェルミオンの表示、反交換子の双線型性、}\ [\hat Z_\nu^{(-)},\hat Y_\mu]_+=0) \\
[\psi_{-\nu}, \hat{Y}_\mu]_+
&= c_{-\nu}\,\gamma_2(-\theta_{-\nu})\cdot 2M\delta^M_{\mu-\nu,0}\,I
&& (\because\ \text{フェルミオンの表示、反交換子の双線型性、}\ [\hat Z_{-\nu}^{(-)},\hat Y_\mu]_+=0)
\end{aligned}`),
      paragraph([math(String.raw`W \in \{\hat{Z}_\mu^{(-)}, \hat{Y}_\mu\}`), " を固定する。いま ", math(String.raw`\gamma_2(\theta_\mu) = 0`), " かつ ", math(String.raw`\gamma_2(\theta_\nu) \neq 0`), " であるから、Step 2 の対偶より ", math(String.raw`\delta^M_{\mu+\nu,0} = 0`), " かつ ", math(String.raw`\delta^M_{\mu-\nu,0} = 0`), "。よって上の反交換子はすべて ", math(String.raw`O`), " となる: ", math(String.raw`[\psi_\nu^\dagger, W]_+ = O`), "、", math(String.raw`[\psi_{-\nu}, W]_+ = O`), "。したがって ", ref("commutator_via_anticommutators"), " より"]),
      displayMath(String.raw`\begin{aligned}
[\psi_\nu^\dagger \psi_{-\nu}, W]
&= \psi_\nu^\dagger[\psi_{-\nu}, W]_+ - [\psi_\nu^\dagger, W]_+\psi_{-\nu}
&& (\because\ \text{積の交換子を反交換子で表す恒等式}) \\
&= \psi_\nu^\dagger O - O\psi_{-\nu}
&& (\because\ [\psi_{-\nu},W]_+=O,\ [\psi_\nu^\dagger,W]_+=O) \\
&= O
&& (\because\ AO=OA=O)
\end{aligned}`),
      paragraph(["また、"]),
      displayMath(String.raw`\begin{aligned}
[\tfrac{1}{2}I,W]
&=O
&& (\because\ \blkref{scalar_identity_commutes}) \\
[\psi_\nu^\dagger\psi_{-\nu}-\tfrac{1}{2}I,W]
&=[\psi_\nu^\dagger\psi_{-\nu},W]-[\tfrac{1}{2}I,W]
&& (\because\ \text{交換子の加法性}) \\
&=O-O
&& (\because\ [\psi_\nu^\dagger\psi_{-\nu},W]=O,\ [\tfrac{1}{2}I,W]=O) \\
&=O
&& (\because\ O-O=O) \\
[\gamma(\theta_\nu)(\psi_\nu^\dagger\psi_{-\nu}-\tfrac{1}{2}I),W]
&=\gamma(\theta_\nu)[\psi_\nu^\dagger\psi_{-\nu}-\tfrac{1}{2}I,W]
&& (\because\ \text{交換子の斉次性}) \\
&=\gamma(\theta_\nu)O
&& (\because\ [\psi_\nu^\dagger\psi_{-\nu}-\tfrac{1}{2}I,W]=O) \\
&=O
&& (\because\ zO=O\ (z\in\mathbb C)) \\
[X,W]
&=\sum_{\substack{\nu=1\\\gamma_2(\theta_\nu)\ne0}}^M
[\gamma(\theta_\nu)(\psi_\nu^\dagger\psi_{-\nu}-\tfrac{1}{2}I),W]
&& (\because\ X\text{ の定義と交換子の加法性}) \\
&=\sum_{\substack{\nu=1\\\gamma_2(\theta_\nu)\ne0}}^M O
&& (\because\ \text{各 }\nu\text{ に対する直前の等式}) \\
&=O
&& (\because\ \text{零行列の有限和})
\end{aligned}`),
      paragraph([math(String.raw`W`), " は ", math(String.raw`\hat{Z}_\mu^{(-)}, \hat{Y}_\mu`), " いずれでもよいから ", math(String.raw`[X, \hat{Z}_\mu^{(-)}] = O`), "、", math(String.raw`[X, \hat{Y}_\mu] = O`), "。"]),
      paragraph(["Step 4: ", math(String.raw`[X, W] = O \Rightarrow \exp(X)W\exp(-X) = W`), "。"]),
      paragraph([math(String.raw`[X, W] = O`), " すなわち ", math(String.raw`XW = WX`), " とする。帰納法で ", math(String.raw`X^n W = W X^n`), "（", math(String.raw`n \geq 0`), "）を示す。"]),
      displayMath(String.raw`\begin{aligned}
X^{n+1}W
&= X\cdot X^n W
&& (\because\ X^{n+1}=X\cdot X^n) \\
&= X\cdot W X^n
&& (\because\ X^nW=WX^n) \\
&= (XW)X^n
&& (\because\ \text{行列積の結合律}) \\
&= (WX)X^n
&& (\because\ XW=WX) \\
&= W X^{n+1}
&& (\because\ \text{行列積の結合律と }X^{n+1}=X\cdot X^n)
\end{aligned}`),
      paragraph([math(String.raw`n = 0`), " で ", math(String.raw`X^0 W = W = W X^0`), " だから全 ", math(String.raw`n \geq 0`), " で成立する。よって"]),
      displayMath(String.raw`\begin{aligned}
\left(\sum_{n=0}^N \frac{X^n}{n!}\right)W
&= \sum_{n=0}^N \frac{X^n W}{n!}
&& (\because\ \text{行列積の有限和に関する分配律}) \\
&= \sum_{n=0}^N \frac{W X^n}{n!}
&& (\because\ X^nW=WX^n) \\
&= W\left(\sum_{n=0}^N \frac{X^n}{n!}\right)
&& (\because\ \text{行列積の有限和に関する分配律})
\end{aligned}`),
      paragraph([math(String.raw`N \to \infty`), " の極限で ", ref("exp_converges"), "・", ref("matrix_multiplication_continuity"), " より ", math(String.raw`\exp(X)W = W\exp(X)`), "。", math(String.raw`X`), " と ", math(String.raw`-X`), " は可換だから ", ref("theorem_exp_product"), " より ", math(String.raw`\exp(X)\exp(-X) = \exp(O) = I`), "（", ref("theorem_exp_zero"), "）であり、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V')}(W)
&= \exp(X)W\exp(-X)
&& (\because\ T_{(V')}\text{ の定義}) \\
&= W\exp(X)\exp(-X)
&& (\because\ \exp(X)W=W\exp(X)) \\
&= WI
&& (\because\ \exp(X)\exp(-X)=I) \\
&= W
&& (\because\ I\text{ は単位行列})
\end{aligned}`),
      paragraph(["Step 3 より ", math(String.raw`[X, \hat{Z}_\mu^{(-)}] = O`), " かつ ", math(String.raw`[X, \hat{Y}_\mu] = O`), " であるから ", math(String.raw`T_{(V')}(\hat{Z}_\mu^{(-)}) = \hat{Z}_\mu^{(-)}`), "、", math(String.raw`T_{(V')}(\hat{Y}_\mu) = \hat{Y}_\mu`), "。"]),
    ],
  },
  {
    id: "note_evenfermi_007_claim_T_eq_on_check_Z_Y_integer_route_TV1_hatZ_hatY_043_claim_T_V_eq_T_Vprime_on_hatZ_hatY",
    targets: ["T_V_plus_eq_T_check_Vprime_on_check_Z_Y"],
    title: { tex: String.raw`T_{(V)} \text{ と } T_{(V')} \text{ は } \hat{Z}^{(-)}, \hat{Y} \text{ 上で一致する}` },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/042_claim_T_VとT_VprimeはhatZ_hatY上で一致.typ", ordinal: 43 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part2.ts の主張ブロック TV1_hatZ_hatY_043_claim_T_V_eq_T_Vprime_on_hatZ_hatY。labels: T_V_eq_T_Vprime_on_hatZ_hatY。以下は本文にあったときの内容のまま。）"]),
      paragraph([math(String.raw`\mathcal{M} := \{-M, \dots, -1, 1, \dots, M\}`), " とする。すべての ", math(String.raw`\mu \in \mathcal{M}`), " について、"]),
      displayMath(String.raw`T_{(V)}(\hat{Z}_\mu^{(-)}) = T_{(V')}(\hat{Z}_\mu^{(-)}), \quad T_{(V)}(\hat{Y}_\mu) = T_{(V')}(\hat{Y}_\mu)`),
      paragraph(["証明."]),
      paragraph([math(String.raw`\mu \in \mathcal{M}`), " を固定する。", math(String.raw`T_{(V)}`), " はその定義（", "〔def_T_V〕", "）より 3 つの写像 ", math(String.raw`T_{(V_1^{(\pm)})^{1/2}}, T_{(V_2)}, T_{(V_1^{(\pm)})^{1/2}}`), " の合成であり、各写像は ", math(String.raw`T_g`), "（", ref("def_T_g"), "）の形で ", ref("mat_conj"), " より線型写像であるから、合成として ", math(String.raw`T_{(V)}`), " も線型写像である。", math(String.raw`T_{(V')}`), " は ", math(String.raw`T_g`), " の ", math(String.raw`g = V'`), " の場合であり、", "〔def_Vprime〕", " より ", math(String.raw`V'`), " は可逆であるから ", ref("mat_conj"), " より線型写像である。", math(String.raw`\gamma_2(\theta_\mu)`), " が ", math(String.raw`0`), " であるか否かで場合分けする。"]),
      paragraph(["場合 1: ", math(String.raw`\gamma_2(\theta_\mu) \neq 0`), "。このとき ", "〔def_fermi〕", " より ", math(String.raw`\psi_\mu^\dagger, \psi_\mu`), " が定義され、"]),
      displayMath(String.raw`\begin{pmatrix} \psi_\mu^\dagger & \psi_\mu \end{pmatrix} = \bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr) P_\mu`),
      paragraph(["が成り立つ。ここで ", math(String.raw`P_\mu`), " は ", "〔diagonalization_P_D〕", " で与えられる ", math(String.raw`2 \times 2`), " 複素行列"]),
      displayMath(String.raw`P_\mu = \frac{1}{2\sqrt{M}\,\gamma_2(-\theta_\mu)}
\begin{pmatrix}
+i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)} & -i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)} \\
\gamma_2(-\theta_\mu) & \gamma_2(-\theta_\mu)
\end{pmatrix}`),
      paragraph(["である。まず ", math(String.raw`P_\mu`), " が可逆であることを示す。準備として、", "〔relation_of_gamma_2〕", " より ", math(String.raw`\gamma_2(\theta_\mu) \neq 0 \iff \gamma_2(-\theta_\mu) \neq 0`), "、ゆえ ", math(String.raw`\gamma_2(-\theta_\mu) \neq 0`), " かつ ", math(String.raw`\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu) \neq 0`), " かつ ", math(String.raw`\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)} \neq 0`), "（", "〔square_of_sqrt〕", " より ", math(String.raw`(\sqrt{z})^2 = z \neq 0`), " ゆえ ", math(String.raw`\sqrt{z} \neq 0`), "）である。行列式は"]),
      displayMath(String.raw`\begin{aligned}
\det P_\mu
&= \frac{1}{(2\sqrt{M}\,\gamma_2(-\theta_\mu))^2}\Bigl((+i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)})\gamma_2(-\theta_\mu) - (-i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)})\gamma_2(-\theta_\mu)\Bigr)
\quad (\because P_\mu \text{ \u306e\u5b9a\u7fa9\u3068 }2\times2\text{ \u884c\u5217\u306e\u884c\u5217\u5f0f}) \\
&= \frac{1}{(2\sqrt{M}\,\gamma_2(-\theta_\mu))^2}\cdot 2i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\,\gamma_2(-\theta_\mu)
\quad (\because \text{\u5206\u914d\u5f8b\u3068\u7b26\u53f7\u306e\u8a08\u7b97}) \\
&= \frac{2i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}\,\gamma_2(-\theta_\mu)}{4M\,\gamma_2(-\theta_\mu)^2}
\quad (\because (2\sqrt{M}\,\gamma_2(-\theta_\mu))^2 = 4M\,\gamma_2(-\theta_\mu)^2\text{。}(\sqrt{M})^2 = M\text{ は }\text{square\_of\_sqrt}) \\
&= \frac{i\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)}}{2M\,\gamma_2(-\theta_\mu)}
\quad (\because \gamma_2(-\theta_\mu)\neq0\text{ による共通因子 }2\gamma_2(-\theta_\mu)\text{ の約分})
\end{aligned}`),
      paragraph(["である。分子は ", math(String.raw`i \neq 0`), " と ", math(String.raw`\sqrt{\gamma_2(\theta_\mu)\gamma_2(-\theta_\mu)} \neq 0`), "（準備）の積なので零でなく、分母 ", math(String.raw`2M\,\gamma_2(-\theta_\mu)`), " も零でない。よって ", math(String.raw`\det P_\mu \neq 0`), " であり ", math(String.raw`P_\mu`), " は可逆である。"]),
      paragraph([math(String.raw`P_\mu^{-1} = \begin{pmatrix} q_{11} & q_{12} \\ q_{21} & q_{22} \end{pmatrix}`), "（各 ", math(String.raw`q_{ij} \in \mathbb{C}`), "）とおくと、"]),
      displayMath(String.raw`\begin{aligned}
\bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr)
&= \bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr) I
\quad (\because \text{単位行列との積}) \\
&= \bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr) (P_\mu P_\mu^{-1})
\quad (\because P_\mu P_\mu^{-1}=I) \\
&= \left(\bigl(\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu\bigr) P_\mu\right) P_\mu^{-1}
\quad (\because \text{行列の積の結合律}) \\
&= \begin{pmatrix} \psi_\mu^\dagger & \psi_\mu \end{pmatrix} P_\mu^{-1}
\quad (\because \text{def\_fermi}) \\
&= \begin{pmatrix} q_{11}\psi_\mu^\dagger + q_{21}\psi_\mu & q_{12}\psi_\mu^\dagger + q_{22}\psi_\mu \end{pmatrix}
\quad (\because 1\times2\text{ 行列と }2\times2\text{ 行列の積の定義})
\end{aligned}`),
      paragraph(["すなわち ", math(String.raw`\hat{Z}_\mu^{(-)} = q_{11}\psi_\mu^\dagger + q_{21}\psi_\mu`), "、", math(String.raw`\hat{Y}_\mu = q_{12}\psi_\mu^\dagger + q_{22}\psi_\mu`), " である。一方、", "〔commutation_V_psi〕", " と ", "〔lambda_eq_exp_gamma〕", " より"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(\psi_\mu^\dagger)
&= \lambda_{+,\mu}\psi_\mu^\dagger
\quad (\because \text{フェルミオン生成演算子への作用}) \\
&= \exp(\gamma(\theta_\mu))\psi_\mu^\dagger
\quad (\because \lambda_{+,\mu}=\exp(\gamma(\theta_\mu))), \\
T_{(V)}(\psi_\mu)
&= \lambda_{-,\mu}\psi_\mu
\quad (\because \text{フェルミオン消滅演算子への作用}) \\
&= \exp(-\gamma(\theta_\mu))\psi_\mu
\quad (\because \lambda_{-,\mu}=\exp(-\gamma(\theta_\mu))).
\end{aligned}`),
      paragraph(["であり、", "〔action_of_T_Vprime_on_psi〕", " より"]),
      displayMath(String.raw`T_{(V')}(\psi_\mu^\dagger) = \exp(\gamma(\theta_\mu))\psi_\mu^\dagger, \quad T_{(V')}(\psi_\mu) = \exp(-\gamma(\theta_\mu))\psi_\mu`),
      paragraph(["である。したがって"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(\psi_\mu^\dagger)
&= \exp(\gamma(\theta_\mu))\psi_\mu^\dagger
\quad (\because \text{直前の }T_{(V)}\text{ の作用}) \\
&= T_{(V')}(\psi_\mu^\dagger)
\quad (\because \text{直前の }T_{(V')}\text{ の作用}), \\
T_{(V)}(\psi_\mu)
&= \exp(-\gamma(\theta_\mu))\psi_\mu
\quad (\because \text{直前の }T_{(V)}\text{ の作用}) \\
&= T_{(V')}(\psi_\mu)
\quad (\because \text{直前の }T_{(V')}\text{ の作用}).
\end{aligned}`),
      paragraph(["が成り立つ。これより、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(\hat{Z}_\mu^{(-)})
&= T_{(V)}(q_{11}\psi_\mu^\dagger + q_{21}\psi_\mu)
\quad (\because \hat{Z}_\mu^{(-)}=q_{11}\psi_\mu^\dagger+q_{21}\psi_\mu) \\
&= q_{11}T_{(V)}(\psi_\mu^\dagger) + q_{21}T_{(V)}(\psi_\mu) \quad (\because T_{(V)} \text{ の線型性}) \\
&= q_{11}T_{(V')}(\psi_\mu^\dagger) + q_{21}T_{(V')}(\psi_\mu) \quad (\because \text{直前の二つの作用の一致}) \\
&= T_{(V')}(q_{11}\psi_\mu^\dagger + q_{21}\psi_\mu) \quad (\because T_{(V')} \text{ の線型性}) \\
&= T_{(V')}(\hat{Z}_\mu^{(-)})
\quad (\because q_{11}\psi_\mu^\dagger+q_{21}\psi_\mu=\hat{Z}_\mu^{(-)})
\end{aligned}`),
      paragraph(["が成り立つ。また、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(\hat{Y}_\mu)
&= T_{(V)}(q_{12}\psi_\mu^\dagger + q_{22}\psi_\mu)
\quad (\because \hat{Y}_\mu=q_{12}\psi_\mu^\dagger+q_{22}\psi_\mu) \\
&= q_{12}T_{(V)}(\psi_\mu^\dagger) + q_{22}T_{(V)}(\psi_\mu)
\quad (\because T_{(V)} \text{ の線型性}) \\
&= q_{12}T_{(V')}(\psi_\mu^\dagger) + q_{22}T_{(V')}(\psi_\mu)
\quad (\because \text{直前の二つの作用の一致}) \\
&= T_{(V')}(q_{12}\psi_\mu^\dagger + q_{22}\psi_\mu)
\quad (\because T_{(V')} \text{ の線型性}) \\
&= T_{(V')}(\hat{Y}_\mu)
\quad (\because q_{12}\psi_\mu^\dagger+q_{22}\psi_\mu=\hat{Y}_\mu).
\end{aligned}`),
      paragraph(["場合 2: ", math(String.raw`\gamma_2(\theta_\mu) = 0`), "。", math(String.raw`T_{(V)}`), " について、", "〔T_V_hatZ_hatY〕", " と ", "〔A_theta_is_identity_when_gamma2_zero〕", " より"]),
      displayMath(String.raw`\begin{aligned}
(T_{(V)}(\hat{Z}_\mu^{(-)}),\, T_{(V)}(\hat{Y}_\mu))
&= (\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu)A(\theta_\mu)
\quad (\because \text{T\_V\_hatZ\_hatY}) \\
&= (\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu)I
\quad (\because \gamma_2(\theta_\mu)=0\text{ のとき }A(\theta_\mu)=I\text{：A\_theta\_is\_identity\_when\_gamma2\_zero}) \\
&= (\hat{Z}_\mu^{(-)},\, \hat{Y}_\mu)
\quad (\because \text{単位行列との積})
\end{aligned}`),
      paragraph(["すなわち ", math(String.raw`T_{(V)}(\hat{Z}_\mu^{(-)}) = \hat{Z}_\mu^{(-)}`), "、", math(String.raw`T_{(V)}(\hat{Y}_\mu) = \hat{Y}_\mu`), "。", math(String.raw`T_{(V')}`), " について ", "〔T_Vprime_fixes_hatZ_hatY_when_gamma2_zero〕", " より ", math(String.raw`T_{(V')}(\hat{Z}_\mu^{(-)}) = \hat{Z}_\mu^{(-)}`), "、", math(String.raw`T_{(V')}(\hat{Y}_\mu) = \hat{Y}_\mu`), "。したがって両者は一致する。"]),
      paragraph(["結論: 場合 1, 2 いずれでも ", math(String.raw`T_{(V)}(\hat{Z}_\mu^{(-)}) = T_{(V')}(\hat{Z}_\mu^{(-)})`), "、", math(String.raw`T_{(V)}(\hat{Y}_\mu) = T_{(V')}(\hat{Y}_\mu)`), " が成り立つ。", math(String.raw`\mu \in \mathcal{M}`), " は任意であったから、主張が示された。"]),
    ],
  },
  {
    id: "note_evenfermi_008_claim_T_eq_integer_route_TV1_hatZ_hatY_039_claim_T_V_eq_T_Vprime",
    targets: ["T_V_plus_eq_T_check_Vprime"],
    title: { tex: String.raw`T_{(V)} = T_{(V')}` },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/038_claim_T_V_eq_T_Vprime.typ", ordinal: 39 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part2.ts の主張ブロック TV1_hatZ_hatY_039_claim_T_V_eq_T_Vprime。labels: T_V_eq_T_Vprime。以下は本文にあったときの内容のまま。）"]),
      displayMath(String.raw`T_{(V)} = T_{(V')}`),
      paragraph(["すなわち、任意の ", math(String.raw`x \in \mathrm{Mat}(2^M,\mathbb{C})`), " に対して ", math(String.raw`T_{(V)}(x) = T_{(V')}(x)`), " である。"]),
      paragraph(["証明."]),
      paragraph(["Step 1: ", math(String.raw`T_{(V)}`), " と ", math(String.raw`T_{(V')}`), " は単位的環準同型かつ線型である。"]),
      paragraph(["〔def_T_V〕", " より、任意の ", math(String.raw`X \in \mathrm{Mat}(2^M,\mathbb{C})`), " について"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(X)
&= T_{(V_1^{(\pm)})^{1/2}}\!\left(T_{V_2}\!\left(T_{(V_1^{(\pm)})^{1/2}}(X)\right)\right)
&&\bigl(\because\ \text{\cref{lab:def_T_V}}\bigr)
\end{aligned}`),
      paragraph(["である。すなわち ", math(String.raw`T_{(V)} = T_{(V_1^{(\pm)})^{1/2}} \circ T_{V_2} \circ T_{(V_1^{(\pm)})^{1/2}}`), " である。各因子 ", math(String.raw`T_{(V_1^{(\pm)})^{1/2}},\ T_{V_2}`), " は ", math(String.raw`T_g`), "（", ref("def_T_g"), "）の形であり、", "〔def_T_V〕", " で ", math(String.raw`T_g`), " が用いられている時点で ", math(String.raw`(V_1^{(\pm)})^{1/2},\ V_2`), " は可逆である。"]),
      displayMath(String.raw`V := (V_1^{(\pm)})^{1/2}\, V_2\, (V_1^{(\pm)})^{1/2}`),
      paragraph(["とおく。可逆行列の積は可逆だから ", math(String.raw`V`), " は可逆である。", ref("conjugation_is_ring_homomorphism"), " の合成則を 2 回適用すると、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}
&= T_{(V_1^{(\pm)})^{1/2}} \circ T_{V_2} \circ T_{(V_1^{(\pm)})^{1/2}}
   \quad (\because \text{def\_T\_V}) \\
&= T_{(V_1^{(\pm)})^{1/2} V_2} \circ T_{(V_1^{(\pm)})^{1/2}}
   \quad (\because \text{conjugation\_is\_ring\_homomorphism}) \\
&= T_{(V_1^{(\pm)})^{1/2} V_2 (V_1^{(\pm)})^{1/2}}
   \quad (\because \text{conjugation\_is\_ring\_homomorphism}) \\
&= T_V
   \quad (\because V=(V_1^{(\pm)})^{1/2}V_2(V_1^{(\pm)})^{1/2})
\end{aligned}`),
      paragraph(["が成り立つ。よって ", math(String.raw`T_{(V)} = T_V`), " であり、", math(String.raw`V`), " は可逆だから ", ref("conjugation_is_ring_homomorphism"), " より ", math(String.raw`T_{(V)}`), " は乗法的かつ単位的（", math(String.raw`T_{(V)}(I) = I`), "）であり、", ref("mat_conj"), " より線型である。"]),
      paragraph([math(String.raw`T_{(V')}`), " は ", math(String.raw`T_g`), "（", ref("def_T_g"), "）の ", math(String.raw`g = V'`), " の場合であり、", "〔def_Vprime〕", " より ", math(String.raw`V'`), " は可逆である。したがって ", ref("conjugation_is_ring_homomorphism"), " より ", math(String.raw`T_{(V')}`), " は乗法的かつ単位的であり、", ref("mat_conj"), " より線型である。"]),
      paragraph(["Step 2: ", math(String.raw`T_{(V)}`), " と ", math(String.raw`T_{(V')}`), " は各 ", math(String.raw`Z_m, Y_m`), " 上で一致する。"]),
      paragraph(["各 ", math(String.raw`m \in \{1,\dots,M\}`), " について、", "〔recover_Z_Y_from_hatZ_hatY〕", " より"]),
      displayMath(String.raw`\begin{aligned}
Z_m
&= \frac{1}{M}\sum_{\mu=1}^M \hat{Z}_\mu^{(-)}\exp\!\left(i\,m\frac{2\pi\mu}{M}\right)
&&\bigl(\because\ \text{\cref{lab:recover_Z_Y_from_hatZ_hatY}}\bigr) \\
Y_m
&= \frac{1}{M}\sum_{\mu=1}^M \hat{Y}_\mu\exp\!\left(i\,m\frac{2\pi\mu}{M}\right)
&&\bigl(\because\ \text{\cref{lab:recover_Z_Y_from_hatZ_hatY}}\bigr)
\end{aligned}`),
      paragraph(["が成り立つ。", math(String.raw`T_{(V)}, T_{(V')}`), " は線型（Step 1）であり、", "〔T_V_eq_T_Vprime_on_hatZ_hatY〕", " より各 ", math(String.raw`\mu \in \mathcal{M}`), " で ", math(String.raw`T_{(V)}(\hat{Z}_\mu^{(-)}) = T_{(V')}(\hat{Z}_\mu^{(-)})`), " かつ ", math(String.raw`T_{(V)}(\hat{Y}_\mu) = T_{(V')}(\hat{Y}_\mu)`), " であるから、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(Z_m)
&= T_{(V)}\!\left(\frac{1}{M}\sum_{\mu=1}^M \hat{Z}_\mu^{(-)}\exp\!\left(i\,m\frac{2\pi\mu}{M}\right)\right)
   \quad (\because \text{recover\_Z\_Y\_from\_hatZ\_hatY}) \\
&= \frac{1}{M}\sum_{\mu=1}^M \exp\!\left(i\,m\frac{2\pi\mu}{M}\right) T_{(V)}(\hat{Z}_\mu^{(-)})
   \quad (\because T_{(V)}\text{ の線型性}) \\
&= \frac{1}{M}\sum_{\mu=1}^M \exp\!\left(i\,m\frac{2\pi\mu}{M}\right) T_{(V')}(\hat{Z}_\mu^{(-)})
   \quad (\because \text{T\_V\_eq\_T\_Vprime\_on\_hatZ\_hatY}) \\
&= T_{(V')}\!\left(\frac{1}{M}\sum_{\mu=1}^M \hat{Z}_\mu^{(-)}\exp\!\left(i\,m\frac{2\pi\mu}{M}\right)\right)
   \quad (\because T_{(V')}\text{ の線型性}) \\
&= T_{(V')}(Z_m)
   \quad (\because \text{recover\_Z\_Y\_from\_hatZ\_hatY})
\end{aligned}`),
      paragraph(["が成り立つ。同様に、"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(Y_m)
&= T_{(V)}\!\left(\frac{1}{M}\sum_{\mu=1}^M \hat{Y}_\mu\exp\!\left(i\,m\frac{2\pi\mu}{M}\right)\right)
   \quad (\because \text{recover\_Z\_Y\_from\_hatZ\_hatY}) \\
&= \frac{1}{M}\sum_{\mu=1}^M \exp\!\left(i\,m\frac{2\pi\mu}{M}\right) T_{(V)}(\hat{Y}_\mu)
   \quad (\because T_{(V)}\text{ の線型性}) \\
&= \frac{1}{M}\sum_{\mu=1}^M \exp\!\left(i\,m\frac{2\pi\mu}{M}\right) T_{(V')}(\hat{Y}_\mu)
   \quad (\because \text{T\_V\_eq\_T\_Vprime\_on\_hatZ\_hatY}) \\
&= T_{(V')}\!\left(\frac{1}{M}\sum_{\mu=1}^M \hat{Y}_\mu\exp\!\left(i\,m\frac{2\pi\mu}{M}\right)\right)
   \quad (\because T_{(V')}\text{ の線型性}) \\
&= T_{(V')}(Y_m)
   \quad (\because \text{recover\_Z\_Y\_from\_hatZ\_hatY})
\end{aligned}`),
      paragraph(["が成り立つ。よってすべての ", math(String.raw`m \in \{1,\dots,M\}`), " について"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(Z_m)
&= T_{(V')}(Z_m)
   \quad (\because \text{直前の }Z_m\text{ に対する式変形}) \\
T_{(V)}(Y_m)
&= T_{(V')}(Y_m)
   \quad (\because \text{直前の }Y_m\text{ に対する式変形})
\end{aligned}`),
      paragraph(["である。"]),
      paragraph(["Step 3: 一致する元の集合は、和・スカラー倍・積で閉じ、単位元を含む。"]),
      paragraph(["集合"]),
      displayMath(String.raw`\mathcal{E} := \left\{\, x \in \mathrm{Mat}(2^M,\mathbb{C}) \;:\; T_{(V)}(x) = T_{(V')}(x) \,\right\}`),
      paragraph(["を考える。", math(String.raw`\mathcal{E}`), " が ", math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`), " の部分集合として、和・スカラー倍・積について閉じ、単位元を含むことを示す。"]),
      paragraph(["（加法・スカラー倍について閉じる）", math(String.raw`x, y \in \mathcal{E}`), " と ", math(String.raw`\alpha, \beta \in \mathbb{C}`), " について、", math(String.raw`T_{(V)}, T_{(V')}`), " は線型（Step 1）であるから"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(\alpha x + \beta y)
&= \alpha T_{(V)}(x) + \beta T_{(V)}(y)
   \quad (\because T_{(V)}\text{ の線型性}) \\
&= \alpha T_{(V')}(x) + \beta T_{(V')}(y)
   \quad (\because x, y \in \mathcal{E}) \\
&= T_{(V')}(\alpha x + \beta y)
   \quad (\because T_{(V')}\text{ の線型性})
\end{aligned}`),
      displayMath(String.raw`\alpha x + \beta y \in \mathcal{E}
\quad (\because\ \mathcal{E}\ \text{の定義と直前の等式})`),
      paragraph(["（積について閉じる）", math(String.raw`x, y \in \mathcal{E}`), " について、", math(String.raw`T_{(V)}, T_{(V')}`), " は乗法的（Step 1）であるから"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(x y)
&= T_{(V)}(x)\, T_{(V)}(y)
   \quad (\because T_{(V)}\text{ の乗法性、conjugation\_is\_ring\_homomorphism}) \\
&= T_{(V')}(x)\, T_{(V')}(y)
   \quad (\because x, y \in \mathcal{E}) \\
&= T_{(V')}(x y)
   \quad (\because T_{(V')}\text{ の乗法性、conjugation\_is\_ring\_homomorphism})
\end{aligned}`),
      displayMath(String.raw`x y \in \mathcal{E}
\quad (\because\ \mathcal{E}\ \text{の定義と直前の等式})`),
      paragraph(["（単位元を含む）Step 1 の単位性より"]),
      displayMath(String.raw`\begin{aligned}
T_{(V)}(I)
&= I
\quad (\because T_{(V)}\text{ の単位性}) \\
&= T_{(V')}(I)
\quad (\because T_{(V')}\text{ の単位性})
\end{aligned}`),
      displayMath(String.raw`I \in \mathcal{E}
\quad (\because\ \mathcal{E}\ \text{の定義と直前の等式})`),
      paragraph(["以上より ", math(String.raw`\mathcal{E}`), " は単位元を含み、和・スカラー倍・積について閉じる ", math(String.raw`\mathrm{Mat}(2^M,\mathbb{C})`), " の部分集合である。"]),
      paragraph(["Step 4: 結論。"]),
      paragraph(["Step 2 より ", math(String.raw`Z_1,\dots,Z_M, Y_1,\dots,Y_M \in \mathcal{E}`), " である。", math(String.raw`\mathcal{E}`), " は ", math(String.raw`S := \{Z_1,\dots,Z_M, Y_1,\dots,Y_M\}`), " を含み、和・スカラー倍・積について閉じ、単位元を含む（Step 3）。したがって、", math(String.raw`S`), " を含み和・スカラー倍・積について閉じ単位元を含む最小の部分集合 ", math(String.raw`\mathcal{A}`), "（", ref("Z_Y_generate_algebra"), " の ", math(String.raw`\mathcal{A}`), "）について ", math(String.raw`\mathcal{A} \subseteq \mathcal{E}`), " である。", ref("Z_Y_generate_algebra"), " より ", math(String.raw`\mathcal{A} = \mathrm{Mat}(2^M,\mathbb{C})`), " であるから、"]),
      displayMath(String.raw`\begin{aligned}
\mathrm{Mat}(2^M,\mathbb{C})
&= \mathcal{A}
&& (\because \text{Z\_Y\_generate\_algebra}) \\
&\subseteq \mathcal{E}
&& (\because \mathcal{E}\ \text{は生成元を含み、和・スカラー倍・積について閉じ、単位元を含む}) \\
&\subseteq \mathrm{Mat}(2^M,\mathbb{C})
&& (\because \mathcal{E}\ \text{の定義})
\end{aligned}`),
      paragraph(["したがって"]),
      displayMath(String.raw`\mathcal{E} = \mathrm{Mat}(2^M,\mathbb{C})
\quad (\because\ \text{二つの包含による集合の相等})`),
      paragraph(["である。任意の ", math(String.raw`x \in \mathrm{Mat}(2^M,\mathbb{C})`), " について"]),
      displayMath(String.raw`T_{(V)}(x) = T_{(V')}(x)
\quad (\because\ x\in\mathcal{E}\ \text{と}\ \mathcal{E}\ \text{の定義})`),
      paragraph(["なので"]),
      displayMath(String.raw`T_{(V)} = T_{(V')}
\quad (\because\ \text{写像の相等は全ての入力での値の相等})`),
      paragraph(["が成り立つことを意味する。"]),
    ],
  },
  {
    id: "note_evenfermi_009_claim_V_plus_eq_c_Vprime_integer_route_TV1_hatZ_hatY_040_claim_V_eq_cVprime",
    targets: ["V_plus_eq_c_check_Vprime"],
    title: { tex: String.raw`V = c V' \text{（定数倍を除いて一致）}` },
    origin: { path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/039_claim_V_eq_Vprime.typ", ordinal: 40 },
    body: [
      NOT_ADOPTED,
      paragraph(["（もと content/008_TV1_hatZ_hatY_part2.ts の主張ブロック TV1_hatZ_hatY_040_claim_V_eq_cVprime。labels: V_eq_Vprime。以下は本文にあったときの内容のまま。）"]),
      paragraph(["ある ", math(String.raw`c \in \mathbb{C}^\times`), " が存在して、"]),
      displayMath(String.raw`V = c \cdot V'`),
      paragraph(["ここで ", math(String.raw`V := (V_1^{(\pm)})^{1/2}\, V_2\, (V_1^{(\pm)})^{1/2}`), "（", "〔def_T_V〕", " で導入され、", "〔T_V_eq_T_Vprime〕", " の Step 1 で ", math(String.raw`T_{(V)} = T_V`), " が示された行列）とする。"]),
      paragraph(["証明."]),
      paragraph(["Step 1: ", math(String.raw`W := V'^{-1} V`), " は可逆である。"]),
      paragraph(["〔T_V_eq_T_Vprime〕", " の Step 1 より、", math(String.raw`V := (V_1^{(\pm)})^{1/2}\, V_2\, (V_1^{(\pm)})^{1/2}`), " は可逆である。また ", "〔def_Vprime〕", " より ", math(String.raw`V'`), " は可逆であり、可逆行列の逆行列 ", math(String.raw`V'^{-1}`), " も可逆である。"]),
      displayMath(String.raw`W := V'^{-1} V`),
      paragraph(["とおく。可逆行列の積は可逆であるから ", math(String.raw`W`), " は可逆である。特に ", math(String.raw`W`), " の逆行列 ", math(String.raw`W^{-1}`), " が存在する。"]),
      paragraph(["左から ", math(String.raw`V'`), " を掛けると"]),
      displayMath(String.raw`\begin{aligned}
V' W
&= V'(V'^{-1} V)
   \quad (\because W = V'^{-1} V) \\
&= (V' V'^{-1}) V
   \quad (\because \text{行列の積の結合法則}) \\
&= I_{\mathrm{Mat}(2^M,\mathbb{C})}\, V
   \quad (\because V' V'^{-1} = I_{\mathrm{Mat}(2^M,\mathbb{C})}) \\
&= V
   \quad (\because \text{単位元の性質})
\end{aligned}`),
      paragraph(["すなわち"]),
      displayMath(String.raw`V = V' W`),
      paragraph(["を得る。"]),
      paragraph(["Step 2: ", math(String.raw`W`), " はすべての ", math(String.raw`x \in \mathrm{Mat}(2^M,\mathbb{C})`), " と可換である。"]),
      paragraph(["〔T_V_eq_T_Vprime〕", " より ", math(String.raw`T_{(V)} = T_{(V')}`), " であり、", "〔T_V_eq_T_Vprime〕", " の Step 1 で示された ", math(String.raw`T_{(V)} = T_V`), " と合わせると、任意の ", math(String.raw`x \in \mathrm{Mat}(2^M,\mathbb{C})`), " について"]),
      displayMath(String.raw`\begin{aligned}
T_V(x)
&= T_{(V)}(x)
   \quad (\because \text{T\_V\_eq\_T\_Vprime の Step 1: } T_{(V)} = T_V) \\
&= T_{(V')}(x)
   \quad (\because \text{T\_V\_eq\_T\_Vprime}: T_{(V)} = T_{(V')})
\end{aligned}`),
      paragraph(["が成り立つ。両辺を ", ref("mat_conj"), " の共役写像の定義で書き下すと、任意の ", math(String.raw`x`), " について"]),
      displayMath(String.raw`\begin{aligned}
V x V^{-1}
&= T_V(x)
   \quad (\because \text{mat\_conj}) \\
&= T_{(V')}(x)
   \quad (\because \text{上の等式}) \\
&= V' x V'^{-1}
   \quad (\because \text{mat\_conj})
\end{aligned}`),
      paragraph(["すなわち"]),
      displayMath(String.raw`V x V^{-1} = V' x V'^{-1}`),
      paragraph(["である。"]),
      paragraph(["ここで Step 1 の ", math(String.raw`V = V' W`), " を代入する。まず逆行列について、", ref("conjugation_is_ring_homomorphism"), " の Step 3 で確認された積の逆元の公式 ", math(String.raw`(AB)^{-1} = B^{-1}A^{-1}`), " より"]),
      displayMath(String.raw`\begin{aligned}
V^{-1}
&= (V' W)^{-1}
   \quad (\because V = V' W) \\
&= W^{-1} V'^{-1}
   \quad (\because (AB)^{-1} = B^{-1}A^{-1})
\end{aligned}`),
      paragraph(["が成り立つ。これらを上の等式 ", math(String.raw`V x V^{-1} = V' x V'^{-1}`), " の左辺に代入すると、任意の ", math(String.raw`x`), " について"]),
      displayMath(String.raw`\begin{aligned}
V'\left(W x W^{-1}\right)V'^{-1}
&= (V' W)\, x\, (W^{-1} V'^{-1})
   \quad (\because \text{行列の積の結合法則}) \\
&= V x V^{-1}
   \quad (\because V = V' W,\ V^{-1} = W^{-1}V'^{-1}) \\
&= V' x V'^{-1}
   \quad (\because V x V^{-1} = V' x V'^{-1})
\end{aligned}`),
      paragraph(["が成り立つ。両辺に左から ", math(String.raw`V'^{-1}`), "、右から ", math(String.raw`V'`), " を掛けると、任意の ", math(String.raw`x`), " について"]),
      displayMath(String.raw`\begin{aligned}
W x W^{-1}
&= V'^{-1}\left(V'\left(W x W^{-1}\right)V'^{-1}\right)V'
   \quad (\because V'^{-1}V' = V'V'^{-1} = I_{\mathrm{Mat}(2^M,\mathbb{C})}) \\
&= V'^{-1}\left(V' x V'^{-1}\right)V'
   \quad (\because V'(W x W^{-1})V'^{-1} = V' x V'^{-1}) \\
&= x
   \quad (\because V'^{-1}V' = V'V'^{-1} = I_{\mathrm{Mat}(2^M,\mathbb{C})})
\end{aligned}`),
      paragraph(["すなわち ", math(String.raw`W x W^{-1} = x`), " である。両辺に右から ", math(String.raw`W`), " を掛けると、任意の ", math(String.raw`x \in \mathrm{Mat}(2^M,\mathbb{C})`), " について"]),
      displayMath(String.raw`\begin{aligned}
W x
&= (W x W^{-1}) W
   \quad (\because W^{-1}W = I_{\mathrm{Mat}(2^M,\mathbb{C})}) \\
&= x W
   \quad (\because W x W^{-1} = x)
\end{aligned}`),
      paragraph(["が成り立つ。したがって ", math(String.raw`W`), " はすべての ", math(String.raw`x \in \mathrm{Mat}(2^M,\mathbb{C})`), " と可換である。"]),
      paragraph(["Step 3: ", math(String.raw`W`), " はスカラーである。"]),
      paragraph(["Step 2 より ", math(String.raw`W`), " はすべての ", math(String.raw`x \in \mathrm{Mat}(2^M,\mathbb{C})`), " と可換であるから、", ref("centralizer_is_scalar"), " より、ある ", math(String.raw`c \in \mathbb{C}`), " が存在して"]),
      displayMath(String.raw`W = c \cdot I_{\mathrm{Mat}(2^M,\mathbb{C})}
\quad (\because \text{centralizer\_is\_scalar})`),
      paragraph(["が成り立つ。"]),
      paragraph(["Step 4: ", math(String.raw`c \neq 0`), " であること。"]),
      paragraph(["Step 1 より ", math(String.raw`W`), " は可逆である。仮に ", math(String.raw`c = 0`), " ならば ", math(String.raw`W = 0\cdot I_{\mathrm{Mat}(2^M,\mathbb{C})} = O`), "（零行列）となるが、零行列は可逆でない（任意の ", math(String.raw`A`), " について ", math(String.raw`O A = O \neq I_{\mathrm{Mat}(2^M,\mathbb{C})}`), "）から、", math(String.raw`W`), " が可逆であることに矛盾する。よって ", math(String.raw`c \neq 0`), "、すなわち ", math(String.raw`c \in \mathbb{C}^\times`), " である。"]),
      paragraph(["Step 5: 結論。"]),
      paragraph(["Step 1 の ", math(String.raw`V = V' W`), " に Step 3 の ", math(String.raw`W = c \cdot I_{\mathrm{Mat}(2^M,\mathbb{C})}`), " を代入すると"]),
      displayMath(String.raw`\begin{aligned}
V
&= V' W
   \quad (\because \text{Step 1}) \\
&= V'\left(c \cdot I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)
   \quad (\because \text{Step 3}) \\
&= c \cdot \left(V' I_{\mathrm{Mat}(2^M,\mathbb{C})}\right)
   \quad (\because \text{スカラー倍と行列積の可換性}) \\
&= c \cdot V'
   \quad (\because \text{単位元の性質})
\end{aligned}`),
      paragraph(["が成り立つ。Step 4 より ", math(String.raw`c \in \mathbb{C}^\times`), " であるから、求める ", math(String.raw`c \in \mathbb{C}^\times`), " が存在して ", math(String.raw`V = c \cdot V'`), " である。"]),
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
