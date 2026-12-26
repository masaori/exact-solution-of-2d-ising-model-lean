import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

/**
 * Part "Partition function", chapter "Representation by the transfer matrix". The items that the chapter plan (`tools/chapter-plan.ts`)
 * assigns to this chapter are arranged in dependency order within the chapter. The last block of the chapter claims the goal formula of this chapter.
 */

const SYMBOL_NOTE =
  "2026-09-26: 記号を列数 M_col・行数 N_row・結合定数 K_1, K_2 に統一し、行列の添字の番号付け ord を明示した。";
const SINGLE_DEFINITION_NOTE =
  "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。";

export default defineBlocks([
  {
    id: "heading_part_partition_function",
    kind: "heading",
    level: 1,
    title: { text: "Partition function" },
    labels: [],
  },
  {
    id: "heading_chapter_transfer_matrix_representation",
    kind: "heading",
    level: 2,
    title: { text: "Representation by the transfer matrix" },
    labels: [],
  },
  {
    id: "partition_function_2d_ising_001_definition_lattice_size",
    kind: "definition",
    origin: { path: "_old/typst/parts/001_2次元ising模型の分配関数/000_definition_格子サイズ.typ", ordinal: 1 },
    title: { text: "Lattice size" },
    labels: ["def_lattice_size"],
    lean: ["Ising2D.LatticeSites"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}, N_{\mathrm{row}} \in \mathbb{Z}_{\geq 1}`),
        " be the sizes of the lattice. The lattice consists of ",
        math(String.raw`N_{\mathrm{row}}`),
        " rows and ",
        math(String.raw`M_{\mathrm{col}}`),
        " columns. That is, ",
        math(String.raw`M_{\mathrm{col}}`),
        " is the number of sites lying in one row (the number of columns), and ",
        math(String.raw`N_{\mathrm{row}}`),
        " is the number of rows.",
      ]),
    ],
    conversion: { status: "converted", notes: [SYMBOL_NOTE] },
  },
  {
    id: "partition_function_2d_ising_002_definition_partition_function",
    kind: "definition",
    origin: {
      path: "_old/typst/parts/001_2次元ising模型の分配関数/001_definition_2次元ising模型の分配関数.typ",
      ordinal: 2,
    },
    title: { text: "Partition function of the two-dimensional Ising model" },
    labels: ["def_partition_function_2d_ising"],
    lean: ["Ising2D.partitionFunction"],
    statement: [
      paragraph([
        "Fix the number of columns ",
        math(String.raw`M_{\mathrm{col}}`),
        " and the number of rows ",
        math(String.raw`N_{\mathrm{row}}`),
        " of ",
        ref("def_lattice_size"),
        ". We define ",
        math(String.raw`Z : \mathbb{R}_{>0} \times \mathbb{R}_{>0} \to \mathbb{R}_{>0}`),
        " as follows.",
      ]),
      paragraph([
        "We set",
      ]),
      displayMath(
        String.raw`\mathfrak{S} := \mathrm{Map}(\{1,\dots,N_{\mathrm{row}}\}\times\{1,\dots,M_{\mathrm{col}}\},\{-1,1\})`,
      ),
      paragraph([
        "to be the set of all spin configurations. For ",
        math(String.raw`s \in \mathfrak{S}`),
        ", in the value ",
        math(String.raw`s(i,j)`),
        ", the first argument ",
        math(String.raw`i\in\{1,\dots,N_{\mathrm{row}}\}`),
        " indicates the row and the second argument ",
        math(String.raw`j\in\{1,\dots,M_{\mathrm{col}}\}`),
        " indicates the column.",
      ]),
      paragraph([
        "The domain of ",
        math(String.raw`s`),
        " is ",
        math(String.raw`\{1,\dots,N_{\mathrm{row}}\}\times\{1,\dots,M_{\mathrm{col}}\}`),
        ", so ",
        math(String.raw`s(N_{\mathrm{row}}+1,j)`),
        " and ",
        math(String.raw`s(i,M_{\mathrm{col}}+1)`),
        " are not defined as they stand. In what follows we use the periodic extension of ",
        math(String.raw`s`),
        " in both directions (the periodic boundary condition). That is, for ",
        math(String.raw`i\in\{1,\dots,N_{\mathrm{row}}\}`),
        " and ",
        math(String.raw`j\in\{1,\dots,M_{\mathrm{col}}\}`),
        " we set",
      ]),
      displayMath(
        String.raw`s(N_{\mathrm{row}}+1, j) := s(1, j), \qquad s(i, M_{\mathrm{col}}+1) := s(i, 1)`,
      ),
      paragraph([
        "Of the coupling constants ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", ",
        math(String.raw`K_1`),
        " couples the pair ",
        math(String.raw`s(i,j)\,s(i,j+1)`),
        " of adjacent sites in the same row, and ",
        math(String.raw`K_2`),
        " couples the pair ",
        math(String.raw`s(i,j)\,s(i+1,j)`),
        " of sites in the same column of adjacent rows.",
      ]),
      displayMath(
        String.raw`Z(K_1, K_2) := \sum_{s \in \mathfrak{S}} \exp\!\left(\sum_{\substack{i\in\{1,\dots,N_{\mathrm{row}}\}\\j\in\{1,\dots,M_{\mathrm{col}}\}}} \bigl(K_1\,s(i,j)\,s(i,j+1) + K_2\,s(i,j)\,s(i+1,j)\bigr)\right)`,
      ),
      paragraph([
        "Under the periodic boundary condition, all the exponents of the summands are determined as elements of ",
        math(String.raw`\mathbb{R}`),
        ". Since ",
        math(String.raw`\mathfrak{S}`),
        " is a finite set (",
        math(String.raw`|\mathfrak{S}| = 2^{M_{\mathrm{col}} N_{\mathrm{row}}}`),
        ") and each term is an element of ",
        math(String.raw`\mathbb{R}_{>0}`),
        ", the right-hand side is determined unconditionally as a finite sum (no discussion of convergence is needed).",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文は周期境界条件（s(M+1,j)=s(1,j), s(i,N+1)=s(i,1)）を明示していないが、" +
          "これが無いと総和の被加数 s(M+1,j), s(i,N+1) が未定義になり定義自体が成立しない。" +
          "定義が意味をもつために必要な規約なので statement に明記した。",
        SYMBOL_NOTE +
          "旧版の Z(J, J') は第 1 引数（周期 M）方向に J、第 2 引数（周期 N）方向に J' を置いていた。" +
          "新しい記号では第 1 引数を行 i（周期 N_row）、第 2 引数を列 j（周期 M_col）とし、" +
          "同じ行の隣接に K_1（旧 J'）、隣接行の同じ列に K_2（旧 J）を置く。すなわち Z(K_1, K_2) は旧版の Z(J, J') で J = K_2、J' = K_1 としたものに等しい。",
      ],
    },
  },
  {
    id: "partition_function_2d_ising_definition_row_configurations",
    kind: "definition",
    origin: { path: "structured-latex/content/001_partition_function_2d_ising.ts", ordinal: 3 },
    title: { text: "The set of row configurations" },
    labels: ["def_row_configurations"],
    lean: ["Ising2D.SpinConf"],
    statement: [
      paragraph([
        "For the number of columns ",
        math(String.raw`M_{\mathrm{col}}`),
        " of ",
        ref("def_lattice_size"),
        ", consider the ",
        math(String.raw`M_{\mathrm{col}}`),
        " sites lying in one row. We define",
      ]),
      displayMath(String.raw`\mathfrak{M} := \mathrm{Map}(\{1,\dots,M_{\mathrm{col}}\},\{-1,1\})`),
      paragraph(["to be the set of all spin configurations of these sites."]),
    ],
    conversion: { status: "added", notes: [SYMBOL_NOTE] },
  },
  {
    id: "partition_function_2d_ising_definition_row_configuration_numbering",
    kind: "definition",
    origin: { path: "structured-latex/content/001_partition_function_2d_ising.ts", ordinal: 4 },
    title: { text: "Enumeration of row configurations" },
    labels: ["def_row_configuration_numbering"],
    lean: ["Ising2D.rowConfigOrd"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mathfrak{M}`),
        " of ",
        ref("def_row_configurations"),
        ", we define the map ",
        math(String.raw`\mathrm{ord} : \mathfrak{M} \to \mathbb{Z}`),
        " by",
      ]),
      displayMath(
        String.raw`\mathrm{ord}(\mu) := 1 + \sum_{m=1}^{M_{\mathrm{col}}} \frac{1-\mu(m)}{2}\cdot 2^{M_{\mathrm{col}}-m}
\qquad (\mu \in \mathfrak{M})`,
      ),
      paragraph([
        "Since ",
        math(String.raw`\mu(m) \in \{-1,1\}`),
        ", ",
        math(String.raw`\tfrac{1-\mu(m)}{2}`),
        " is ",
        math(String.raw`0`),
        " when ",
        math(String.raw`\mu(m)=1`),
        " and ",
        math(String.raw`1`),
        " when ",
        math(String.raw`\mu(m)=-1`),
        ", so the right-hand side is a finite sum of integers.",
      ]),
    ],
    conversion: { status: "added", notes: [SYMBOL_NOTE] },
  },
  {
    id: "partition_function_2d_ising_claim_row_configuration_numbering_bijective",
    kind: "claim",
    origin: { path: "structured-latex/content/001_partition_function_2d_ising.ts", ordinal: 5 },
    title: { text: "The enumeration of row configurations is a bijection" },
    labels: ["row_configuration_numbering_bijective"],
    lean: ["Ising2D.row_configuration_numbering_bijective"],
    statement: [
      paragraph([
        "All values of ",
        math(String.raw`\mathrm{ord}`),
        " of ",
        ref("def_row_configuration_numbering"),
        " belong to ",
        math(String.raw`\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        ", and ",
        math(String.raw`\mathrm{ord} : \mathfrak{M} \to \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " is a bijection.",
      ]),
    ],
    proof: [
      paragraph([
        "Within this proof only, we write ",
        math(String.raw`b_m(\mu) := \tfrac{1-\mu(m)}{2} \in \{0,1\}`),
        " (",
        math(String.raw`\mu\in\mathfrak{M}`),
        ", ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        "). We have ",
        math(String.raw`b_m(\mu)=0 \iff \mu(m)=1`),
        ".",
      ]),
      paragraph([
        "As a preparation, we show ",
        math(String.raw`\sum_{t=0}^{n-1}2^{t}=2^{n}-1`),
        " for ",
        math(String.raw`n\in\mathbb{Z}_{\ge 0}`),
        " by induction on ",
        math(String.raw`n`),
        ". For ",
        math(String.raw`n=0`),
        ", the sum is empty and ",
        math(String.raw`0=2^0-1`),
        ". Assume that it holds for ",
        math(String.raw`n`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sum_{t=0}^{n}2^t
&=\sum_{t=0}^{n-1}2^t+2^n
   &&(\because \text{splitting off the last term of the finite sum}) \\
&=(2^n-1)+2^n
   &&(\because \text{induction hypothesis}) \\
&=2\cdot 2^n-1
   &&(\because \text{associativity of addition and }2^n+2^n=2\cdot 2^n) \\
&=2^{n+1}-1
   &&(\because \text{law of exponents}\ 2\cdot 2^n=2^{n+1})
\end{aligned}`,
      ),
      paragraph(["Intermediate goal: the range. Take any ", math(String.raw`\mu\in\mathfrak{M}`), "."]),
      displayMath(
        String.raw`\begin{aligned}
0
&\le \sum_{m=1}^{M_{\mathrm{col}}} b_m(\mu)\,2^{M_{\mathrm{col}}-m}
   &&(\because \text{each term is the product of }b_m(\mu)\ge 0\text{ and }2^{M_{\mathrm{col}}-m}>0\text{, hence nonnegative}) \\
&\le \sum_{m=1}^{M_{\mathrm{col}}} 2^{M_{\mathrm{col}}-m}
   &&(\because \text{in each term, }b_m(\mu)\le 1\text{ and }2^{M_{\mathrm{col}}-m}>0) \\
&= \sum_{t=0}^{M_{\mathrm{col}}-1}2^{t}
   &&(\because \text{change of index }t:=M_{\mathrm{col}}-m) \\
&= 2^{M_{\mathrm{col}}}-1
   &&(\because \text{the geometric sum of the preparation with }n:=M_{\mathrm{col}}\text{ substituted})
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`1 \le \mathrm{ord}(\mu) \le 2^{M_{\mathrm{col}}}`),
        ", and since ",
        math(String.raw`\mathrm{ord}(\mu)\in\mathbb{Z}`),
        ", we get ",
        math(String.raw`\mathrm{ord}(\mu)\in\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        ".",
      ]),
      paragraph([
        "Intermediate goal: injectivity. Let ",
        math(String.raw`\mu,\mu'\in\mathfrak{M}`),
        " with ",
        math(String.raw`\mu\neq\mu'`),
        ", and take the smallest ",
        math(String.raw`k\in\{1,\dots,M_{\mathrm{col}}\}`),
        " such that ",
        math(String.raw`\mu(k)\neq\mu'(k)`),
        ". Interchanging ",
        math(String.raw`\mu`),
        " and ",
        math(String.raw`\mu'`),
        " if necessary, we may assume ",
        math(String.raw`\mu(k)=-1,\ \mu'(k)=1`),
        ", that is, ",
        math(String.raw`b_k(\mu)=1,\ b_k(\mu')=0`),
        ". For ",
        math(String.raw`l<k`),
        " we have ",
        math(String.raw`b_l(\mu)=b_l(\mu')`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{ord}(\mu)-\mathrm{ord}(\mu')
&= \sum_{l=1}^{M_{\mathrm{col}}}\bigl(b_l(\mu)-b_l(\mu')\bigr)2^{M_{\mathrm{col}}-l}
   &&(\because \blkref{def_row_configuration_numbering}\text{: taking the difference term by term}) \\
&= \sum_{l=k}^{M_{\mathrm{col}}}\bigl(b_l(\mu)-b_l(\mu')\bigr)2^{M_{\mathrm{col}}-l}
   &&(\because l<k\text{: the terms are }0) \\
&= 2^{M_{\mathrm{col}}-k} + \sum_{l=k+1}^{M_{\mathrm{col}}}\bigl(b_l(\mu)-b_l(\mu')\bigr)2^{M_{\mathrm{col}}-l}
   &&(\because l=k\text{: splitting off this term; }b_k(\mu)-b_k(\mu')=1)
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`b_l(\mu)-b_l(\mu')\in\{-1,0,1\}`),
        ", the following holds for the remaining sum.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left|\sum_{l=k+1}^{M_{\mathrm{col}}}\bigl(b_l(\mu)-b_l(\mu')\bigr)2^{M_{\mathrm{col}}-l}\right|
&\le \sum_{l=k+1}^{M_{\mathrm{col}}}\bigl|b_l(\mu)-b_l(\mu')\bigr|\,2^{M_{\mathrm{col}}-l}
   &&(\because \text{triangle inequality and }2^{M_{\mathrm{col}}-l}>0) \\
&\le \sum_{l=k+1}^{M_{\mathrm{col}}}2^{M_{\mathrm{col}}-l}
   &&(\because \text{in each term, }|b_l(\mu)-b_l(\mu')|\le 1) \\
&= \sum_{t=0}^{M_{\mathrm{col}}-k-1}2^{t}
   &&(\because \text{change of index }t:=M_{\mathrm{col}}-l) \\
&= 2^{M_{\mathrm{col}}-k}-1
   &&(\because \text{the geometric sum of the preparation with }n:=M_{\mathrm{col}}-k\text{ substituted}) \\
&< 2^{M_{\mathrm{col}}-k}
   &&(\because 2^{M_{\mathrm{col}}-k}-1<2^{M_{\mathrm{col}}-k})
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`\mathrm{ord}(\mu)-\mathrm{ord}(\mu')\neq 0`),
        ", and ",
        math(String.raw`\mathrm{ord}`),
        " is injective.",
      ]),
      paragraph([
        "Intermediate goal: bijectivity. An element of ",
        math(String.raw`\mathfrak{M}`),
        " independently assigns to each of the ",
        math(String.raw`M_{\mathrm{col}}`),
        " sites one of the 2 values in ",
        math(String.raw`\{-1,1\}`),
        ", so ",
        math(String.raw`|\mathfrak{M}| = 2^{M_{\mathrm{col}}} = |\{1,\dots,2^{M_{\mathrm{col}}}\}|`),
        ". An injection between finite sets with the same number of elements is also a surjection (the image is a subset of ",
        math(String.raw`\{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " with ",
        math(String.raw`2^{M_{\mathrm{col}}}`),
        " elements, that is, the whole set). Therefore ",
        math(String.raw`\mathrm{ord}`),
        " is a bijection.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        SYMBOL_NOTE +
          "旧版は行・列の番号と 𝔐 の間の全単射を「ひとつ固定して同一視する（取り方に依らない）」としていた。" +
          "その全単射を 2 進展開の式 ord として明示し、全単射であることをこの主張で示した。論法は <def_kronecker> の番号付け ν の証明と同じである。",
      ],
    },
  },
  {
    id: "partition_function_2d_ising_003_definition_transfer_matrix",
    kind: "definition",
    origin: { path: "_old/typst/parts/001_2次元ising模型の分配関数/002_definition_転送行列.typ", ordinal: 3 },
    title: { text: "Transfer matrix" },
    labels: ["def_transfer_matrix"],
    lean: ["Ising2D.V1", "Ising2D.V2", "Ising2D.V1_apply_configBasisIso", "Ising2D.V2_apply_configBasisIso", "Ising2D.V1_apply_ordIndex", "Ising2D.V2_apply_ordIndex"],
    statement: [
      paragraph([
        "We use the coupling constants ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " of ",
        ref("def_partition_function_2d_ising"),
        ", ",
        math(String.raw`\mathfrak{M}`),
        " of ",
        ref("def_row_configurations"),
        ", and ",
        math(String.raw`\mathrm{ord}`),
        " of ",
        ref("def_row_configuration_numbering"),
        ". The domain of ",
        math(String.raw`\mu \in \mathfrak{M}`),
        " is ",
        math(String.raw`\{1,\dots,M_{\mathrm{col}}\}`),
        ", so ",
        math(String.raw`\mu(M_{\mathrm{col}}+1)`),
        " is not defined as it stands; therefore, as in ",
        ref("def_partition_function_2d_ising"),
        ", we extend periodically and set",
      ]),
      displayMath(String.raw`\mu(M_{\mathrm{col}}+1) := \mu(1)`),
      paragraph([
        "We define ",
        math(String.raw`V_1, V_2 \in \mathrm{Mat}(2^{M_{\mathrm{col}}}, \mathbb{C})`),
        " by setting, for ",
        math(String.raw`\mu, \mu' \in \mathfrak{M}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(V_1)_{\mathrm{ord}(\mu),\,\mathrm{ord}(\mu')} &:= \delta_{\mu=\mu'} \exp\!\left(K_1\sum_{m=1}^{M_{\mathrm{col}}} \mu(m)\,\mu(m+1)\right) \\
(V_2)_{\mathrm{ord}(\mu),\,\mathrm{ord}(\mu')} &:= \exp\!\left(K_2\sum_{m=1}^{M_{\mathrm{col}}} \mu(m)\,\mu'(m)\right)
\end{aligned}`,
      ),
      paragraph([
        "By ",
        ref("row_configuration_numbering_bijective"),
        ", ",
        math(String.raw`\mathrm{ord} : \mathfrak{M} \to \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " is a bijection, so each ",
        math(String.raw`(k,l)\in\{1,\dots,2^{M_{\mathrm{col}}}\}^2`),
        " can be written as ",
        math(String.raw`(k,l)=(\mathrm{ord}(\mu),\mathrm{ord}(\mu'))`),
        " for exactly one ",
        math(String.raw`(\mu,\mu')\in\mathfrak{M}\times\mathfrak{M}`),
        ". Hence these formulas determine every entry in exactly one way.",
      ]),
      paragraph([
        "Here ",
        math(String.raw`\delta_{\mu=\mu'} \in \{0,1\}`),
        " is ",
        math(String.raw`1`),
        " if ",
        math(String.raw`\mu = \mu'`),
        " (equality as maps, that is, ",
        math(String.raw`\forall m\in\{1,\dots,M_{\mathrm{col}}\},\ \mu(m)=\mu'(m)`),
        ") and ",
        math(String.raw`0`),
        " otherwise.",
      ]),
      paragraph([
        "The exponents are finite sums of finitely many products of ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        " and ",
        math(String.raw`\mu(m),\mu'(m)\in\{-1,1\}\subset\mathbb{R}`),
        ", so they are elements of ",
        math(String.raw`\mathbb{R}`),
        ", and the values of ",
        math(String.raw`\exp`),
        " belong to ",
        math(String.raw`\mathbb{R}_{>0} \subset \mathbb{C}`),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文は (V_1) の行内相互作用に J、(V_2) の行間相互作用に J' を割り当てているが、" +
          "def_partition_function_2d_ising の Z(J,J') では J が第1引数方向（周期 M）、J' が第2引数方向（周期 N）の" +
          "結合定数である。tr((V_1V_2)^M) では転送の回数が M（第1引数方向）、各 μ の成分数が N（第2引数方向）に" +
          "対応するため、原文どおりでは J と J' が入れ替わり、M≠N のとき Z(J,J') と一致しない" +
          "（成立するのは Z(J',J) との一致）。主張 Z(J,J')=tr((V_1V_2)^M) が成り立つよう、" +
          "補助的な定義である V_1, V_2 の側で J と J' を入れ替えて訂正した。" +
          "原文は周期境界条件 μ(N+1)=μ(1) と添え字集合の 2^N 次元との同一視も明示していないため、" +
          "定義が意味をもつために必要な事項として補った。",
        SYMBOL_NOTE +
          "旧版の「行・列の番号と 𝔐 の間の全単射をひとつ固定して同一視する（取り方に依らない）」を、" +
          "<def_row_configuration_numbering> の ord による成分の指定へ置き換えた。",
        SINGLE_DEFINITION_NOTE,
      ],
    },
  },
  {
    id: "partition_function_2d_ising_004_claim_partition_function_via_transfer_matrix",
    kind: "claim",
    standing: "mainTheorem",
    origin: {
      path: "_old/typst/parts/001_2次元ising模型の分配関数/003_claim_転送行列による分配関数の表式.typ",
      ordinal: 4,
    },
    title: { text: "Expression of the partition function by the transfer matrix" },
    labels: ["partition_function_via_transfer_matrix"],
    lean: ["Ising2D.partition_function_via_transfer_matrix"],
    statement: [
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
        " below is that of ",
        ref("def_trace"),
        " (",
        math(String.raw`n \to 2_{\mathbb{Z}}^{\,M_{\mathrm{col}}}`),
        ").",
      ]),
      paragraph([
        "For ",
        math(String.raw`Z`),
        " of ",
        ref("def_partition_function_2d_ising"),
        " and ",
        math(String.raw`V_1, V_2 \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_transfer_matrix"),
        ", if ",
        math(String.raw`K_1, K_2 \in \mathbb{R}_{>0}`),
        ", then",
      ]),
      displayMath(String.raw`\bigl(Z(K_1, K_2)\bigr)_{\mathbb{C}} = \mathrm{tr}\!\left((V_1 V_2)^{N_{\mathrm{row}}}\right)`),
      paragraph([
        "holds. Since ",
        math(String.raw`Z(K_1,K_2) \in \mathbb{R}_{>0}`),
        " and the right-hand side is an element of ",
        math(String.raw`\mathbb{C}`),
        ", the left-hand side is sent to ",
        math(String.raw`\mathbb{C}`),
        " by the shorthand ",
        math(String.raw`r_{\mathbb{C}}`),
        " from ",
        ref("inclusion_rr_to_cc"),
        " and then compared.",
      ]),
    ],
    proof: [
      paragraph([
        "In what follows we use ",
        math(String.raw`\mathfrak{M}`),
        " of ",
        ref("def_row_configurations"),
        ", ",
        math(String.raw`\mathrm{ord}`),
        " of ",
        ref("def_row_configuration_numbering"),
        ", and the periodicity convention ",
        math(String.raw`\mu(M_{\mathrm{col}}+1)=\mu(1)`),
        " of ",
        ref("def_transfer_matrix"),
        ", and we set ",
        math(String.raw`A := V_1 V_2 \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        ". As the periodicity convention in the row direction, for ",
        math(String.raw`(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})})\in\mathfrak{M}^{N_{\mathrm{row}}}`),
        " we put ",
        math(String.raw`\mu^{(N_{\mathrm{row}}+1)} := \mu^{(1)}`),
        ".",
      ]),
      paragraph([
        "All sums appearing in this proof are sums over finite sets, and their values are elements of ",
        math(String.raw`\mathbb{C}`),
        ". Therefore interchanging the order of summation, associativity, and distributivity for these sums follow from the axioms of ",
        math(String.raw`\mathbb{C}`),
        " as a commutative ring by finite induction, and no discussion of convergence or limits is needed at all.",
      ]),
      paragraph([
        "As a preparation, for a map ",
        math(String.raw`g : \{1,\dots,2^{M_{\mathrm{col}}}\} \to \mathbb{C}`),
        " we have",
      ]),
      displayMath(
        String.raw`\sum_{k=1}^{2^{M_{\mathrm{col}}}} g(k) = \sum_{\nu\in\mathfrak{M}} g(\mathrm{ord}(\nu))
\qquad \bigl(\because\ \blkref{row_configuration_numbering_bijective}\text{: reindexing the finite sum by the bijection}\bigr)
\tag{R}`,
      ),

      paragraph(["Intermediate goal: the entries of the product of the transfer matrices."]),
      paragraph([
        "Take any ",
        math(String.raw`\mu, \mu' \in \mathfrak{M}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
A_{\mathrm{ord}(\mu),\mathrm{ord}(\mu')}
&= \sum_{k=1}^{2^{M_{\mathrm{col}}}} (V_1)_{\mathrm{ord}(\mu),k}\,(V_2)_{k,\mathrm{ord}(\mu')}
&&(\because\ \blkref{mat_mult}) \\
&= \sum_{\nu \in \mathfrak{M}} (V_1)_{\mathrm{ord}(\mu),\mathrm{ord}(\nu)}\,(V_2)_{\mathrm{ord}(\nu),\mathrm{ord}(\mu')}
&&(\because\ (\mathrm{R})) \\
&= \sum_{\nu \in \mathfrak{M}} \delta_{\mu=\nu}
   \exp\!\left(K_1\sum_{m=1}^{M_{\mathrm{col}}} \mu(m)\mu(m+1)\right)
   \exp\!\left(K_2\sum_{m=1}^{M_{\mathrm{col}}} \nu(m)\mu'(m)\right)
&&(\because\ \blkref{def_transfer_matrix}) \\
&= \exp\!\left(K_1\sum_{m=1}^{M_{\mathrm{col}}} \mu(m)\mu(m+1)\right)
   \exp\!\left(K_2\sum_{m=1}^{M_{\mathrm{col}}} \mu(m)\mu'(m)\right)
&&(\because\ \blkref{finite_sum_with_single_nonzero_term}\text{: }\delta_{\mu=\nu}\ \text{is, only for}\ \nu=\mu\ \text{, equal to}\ 1\ \text{and otherwise equal to}\ 0\ \text{, and for }\nu\neq\mu\ \text{the terms are, by}\ \blkref{real_zero_times_is_zero}\ \text{and}\ \blkref{complex_zero_times_is_zero}\ \text{, equal to}\ 0) \\
&= \exp\!\left(K_1\sum_{m=1}^{M_{\mathrm{col}}} \mu(m)\mu(m+1) + K_2\sum_{m=1}^{M_{\mathrm{col}}} \mu(m)\mu'(m)\right)
&&(\because\ \blkref{theorem_exp_product}\ \text{applied with}\ n=1,\ K=\mathbb{R}\ \text{substituted; gathering the product in}\ \mathbb{C}\ \text{into the inclusion of the product of real numbers is done by}\ \blkref{real_inclusion_preserves_product}) \\
&= \exp\!\left(\sum_{m=1}^{M_{\mathrm{col}}} K_1\,\mu(m)\mu(m+1) + \sum_{m=1}^{M_{\mathrm{col}}} K_2\,\mu(m)\mu'(m)\right)
&&(\because\ \blkref{finite_sum_of_real_scalar_multiples}\ \text{applied to the two sums}) \\
&= \exp\!\left(\sum_{m=1}^{M_{\mathrm{col}}} \bigl(K_1\,\mu(m)\mu(m+1) + K_2\,\mu(m)\mu'(m)\bigr)\right)
&&(\because\ \blkref{finite_sum_of_real_sums})
\end{aligned}`,
      ),
      paragraph(["Intermediate goal: the entries of the powers of the matrix."]),
      paragraph([
        "We show by induction on ",
        math(String.raw`r`),
        " that the following holds for any ",
        math(String.raw`r \in \mathbb{Z}_{\ge 1}`),
        " and ",
        math(String.raw`\mu^{(1)}, \mu^{(r+1)} \in \mathfrak{M}`),
        ".",
      ]),
      displayMath(
        String.raw`\left(A^r\right)_{\mathrm{ord}(\mu^{(1)}),\mathrm{ord}(\mu^{(r+1)})}
= \sum_{(\mu^{(2)},\dots,\mu^{(r)}) \in \mathfrak{M}^{r-1}} \ \prod_{k=1}^{r} A_{\mathrm{ord}(\mu^{(k)}),\mathrm{ord}(\mu^{(k+1)})}
\tag{*}`,
      ),
      paragraph([
        "The case ",
        math(String.raw`r = 1`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(A^1\right)_{\mathrm{ord}(\mu^{(1)}),\mathrm{ord}(\mu^{(2)})}
&= A_{\mathrm{ord}(\mu^{(1)}),\mathrm{ord}(\mu^{(2)})}
&&(\because\ A^1=A^0A=IA=A\text{; }\blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \prod_{k=1}^{1} A_{\mathrm{ord}(\mu^{(k)}),\mathrm{ord}(\mu^{(k+1)})}
&&(\because\ \text{a finite product with}\ 1\ \text{factor is that factor}) \\
&= \sum_{(\ ) \in \mathfrak{M}^{0}} \ \prod_{k=1}^{1} A_{\mathrm{ord}(\mu^{(k)}),\mathrm{ord}(\mu^{(k+1)})}
&&(\because\ \mathfrak{M}^{0}\ \text{is a set of}\ 1\ \text{element, consisting only of the empty sequence})
\end{aligned}`,
      ),
      paragraph([
        "Assume that ",
        math(String.raw`(\ast)`),
        " holds for ",
        math(String.raw`r`),
        ", and take any ",
        math(String.raw`\mu^{(1)}, \mu^{(r+2)} \in \mathfrak{M}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(A^{r+1}\right)_{\mathrm{ord}(\mu^{(1)}),\mathrm{ord}(\mu^{(r+2)})}
&= \sum_{l=1}^{2^{M_{\mathrm{col}}}} \left(A^{r}\right)_{\mathrm{ord}(\mu^{(1)}),l} \, A_{l,\mathrm{ord}(\mu^{(r+2)})}
&&(\because\ A^{r+1}=A^r A\ \text{and}\ \blkref{mat_mult}) \\
&= \sum_{\mu^{(r+1)} \in \mathfrak{M}} \left(A^{r}\right)_{\mathrm{ord}(\mu^{(1)}),\mathrm{ord}(\mu^{(r+1)})} \, A_{\mathrm{ord}(\mu^{(r+1)}),\mathrm{ord}(\mu^{(r+2)})}
&&(\because\ (\mathrm{R})) \\
&= \sum_{\mu^{(r+1)} \in \mathfrak{M}} \left(
     \sum_{(\mu^{(2)},\dots,\mu^{(r)}) \in \mathfrak{M}^{r-1}} \prod_{k=1}^{r} A_{\mathrm{ord}(\mu^{(k)}),\mathrm{ord}(\mu^{(k+1)})}
   \right) A_{\mathrm{ord}(\mu^{(r+1)}),\mathrm{ord}(\mu^{(r+2)})}
&&(\because\ \text{induction hypothesis}\ (\ast)) \\
&= \sum_{\mu^{(r+1)} \in \mathfrak{M}} \ \sum_{(\mu^{(2)},\dots,\mu^{(r)}) \in \mathfrak{M}^{r-1}}
   \left( \prod_{k=1}^{r} A_{\mathrm{ord}(\mu^{(k)}),\mathrm{ord}(\mu^{(k+1)})} \right) A_{\mathrm{ord}(\mu^{(r+1)}),\mathrm{ord}(\mu^{(r+2)})}
&&(\because\ \blkref{finite_sum_of_complex_numbers_times_complex_number}\ \text{:}\ \left(\textstyle\sum_\lambda x_\lambda\right) y = \textstyle\sum_\lambda x_\lambda y) \\
&= \sum_{(\mu^{(2)},\dots,\mu^{(r+1)}) \in \mathfrak{M}^{r}} \ \prod_{k=1}^{r+1} A_{\mathrm{ord}(\mu^{(k)}),\mathrm{ord}(\mu^{(k+1)})}
&&(\because\ \mathfrak{M} \times \mathfrak{M}^{r-1} \to \mathfrak{M}^{r}\ \text{: reindexing by this bijection, and putting the last factor into the finite product})
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`(\ast)`),
        " holds for all ",
        math(String.raw`r \in \mathbb{Z}_{\ge 1}`),
        ".",
      ]),

      paragraph(["Intermediate goal: expansion of the trace."]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left(A^{N_{\mathrm{row}}}\right)
&= \sum_{k=1}^{2^{M_{\mathrm{col}}}} \left(A^{N_{\mathrm{row}}}\right)_{k,k}
&&(\because\ \blkref{def_trace}) \\
&= \sum_{\mu^{(1)} \in \mathfrak{M}} \left(A^{N_{\mathrm{row}}}\right)_{\mathrm{ord}(\mu^{(1)}),\mathrm{ord}(\mu^{(1)})}
&&(\because\ (\mathrm{R})) \\
&= \sum_{\mu^{(1)} \in \mathfrak{M}} \ \sum_{(\mu^{(2)},\dots,\mu^{(N_{\mathrm{row}})}) \in \mathfrak{M}^{N_{\mathrm{row}}-1}} \ \prod_{k=1}^{N_{\mathrm{row}}} A_{\mathrm{ord}(\mu^{(k)}),\mathrm{ord}(\mu^{(k+1)})}
&&(\because\ (\ast)\ \text{with}\ r=N_{\mathrm{row}},\ \mu^{(N_{\mathrm{row}}+1)}=\mu^{(1)}\ \text{substituted}) \\
&= \sum_{(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})}) \in \mathfrak{M}^{N_{\mathrm{row}}}} \ \prod_{k=1}^{N_{\mathrm{row}}} A_{\mathrm{ord}(\mu^{(k)}),\mathrm{ord}(\mu^{(k+1)})}
&&(\because\ \mathfrak{M} \times \mathfrak{M}^{N_{\mathrm{row}}-1} \to \mathfrak{M}^{N_{\mathrm{row}}}\ \text{: reindexing by this bijection})
\end{aligned}`,
      ),

      paragraph(["Intermediate goal: from a product of exponentials to an exponential of a sum."]),
      paragraph([
        "As a preparation, we show ",
        math(String.raw`\prod_{k=1}^{n} \exp(x_k) = \exp\!\left(\sum_{k=1}^{n} x_k\right)`),
        " for any ",
        math(String.raw`n \in \mathbb{Z}_{\ge 1}`),
        " and ",
        math(String.raw`x_1,\dots,x_n \in \mathbb{R}`),
        " by induction on ",
        math(String.raw`n`),
        ". For ",
        math(String.raw`n = 1`),
        ", both sides are ",
        math(String.raw`\exp(x_1)`),
        ". Assume that it holds for ",
        math(String.raw`n`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{k=1}^{n+1} \exp(x_k)
&= \left(\prod_{k=1}^{n} \exp(x_k)\right)\exp(x_{n+1})
&&(\because\ \text{splitting off the last factor of the finite product}) \\
&= \exp\!\left(\sum_{k=1}^{n} x_k\right)\exp(x_{n+1})
&&(\because\ \text{induction hypothesis}) \\
&= \exp\!\left(\sum_{k=1}^{n+1} x_k\right)
&&(\because\ \blkref{theorem_exp_product}\ \text{applied with}\ n=1,\ K=\mathbb{R}\ \text{substituted})
\end{aligned}`,
      ),
      paragraph([
        "Take any ",
        math(String.raw`(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})}) \in \mathfrak{M}^{N_{\mathrm{row}}}`),
        " (and set ",
        math(String.raw`\mu^{(N_{\mathrm{row}}+1)} = \mu^{(1)}`),
        ").",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\prod_{k=1}^{N_{\mathrm{row}}} A_{\mathrm{ord}(\mu^{(k)}),\mathrm{ord}(\mu^{(k+1)})}
&= \prod_{k=1}^{N_{\mathrm{row}}} \exp\!\left(\sum_{m=1}^{M_{\mathrm{col}}} \bigl(K_1\,\mu^{(k)}(m)\mu^{(k)}(m+1) + K_2\,\mu^{(k)}(m)\mu^{(k+1)}(m)\bigr)\right)
&&(\because\ \text{the entries of the product of the transfer matrices shown above}) \\
&= \exp\!\left(\sum_{k=1}^{N_{\mathrm{row}}} \ \sum_{m=1}^{M_{\mathrm{col}}} \bigl(K_1\,\mu^{(k)}(m)\mu^{(k)}(m+1) + K_2\,\mu^{(k)}(m)\mu^{(k+1)}(m)\bigr)\right)
&&(\because\ \text{the law for products of exponentials just shown; gathering the product in}\ \mathbb{C}\ \text{into the inclusion of the product of real numbers is done by}\ \blkref{real_inclusion_preserves_finite_product}\ (m \to N_{\mathrm{row}}\text{, }r_j \to \text{the value of the exponent of the factor with index}\ j\ \text{on the first line})) \\
&= \exp\!\left(\sum_{\substack{k\in\{1,\dots,N_{\mathrm{row}}\}\\m\in\{1,\dots,M_{\mathrm{col}}\}}} \bigl(K_1\,\mu^{(k)}(m)\mu^{(k)}(m+1) + K_2\,\mu^{(k)}(m)\mu^{(k+1)}(m)\bigr)\right)
&&(\because\ \text{rewriting the sum over the finite set}\ \{1,\dots,N_{\mathrm{row}}\}\times\{1,\dots,M_{\mathrm{col}}\}\ \text{as a double sum})
\end{aligned}`,
      ),

      paragraph([
        "Intermediate goal: a bijection between ",
        math(String.raw`\mathfrak{M}^{N_{\mathrm{row}}}`),
        " and ",
        math(String.raw`\mathfrak{S}`),
        ". Since this is the construction of a bijection, we do not write it as a single chain of equalities.",
      ]),
      paragraph([
        "We define the map ",
        math(String.raw`\Phi : \mathfrak{M}^{N_{\mathrm{row}}} \to \mathfrak{S}`),
        " for ",
        math(String.raw`(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})}) \in \mathfrak{M}^{N_{\mathrm{row}}}`),
        " by",
      ]),
      displayMath(
        String.raw`\Phi(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})}) := s, \qquad
s(i,j) := \mu^{(i)}(j) \quad (i\in\{1,\dots,N_{\mathrm{row}}\},\ j\in\{1,\dots,M_{\mathrm{col}}\})`,
      ),
      paragraph([
        "That is, the spin configuration of row ",
        math(String.raw`i`),
        " is ",
        math(String.raw`\mu^{(i)}`),
        ".",
      ]),
      paragraph([
        "(Well-definedness) Each ",
        math(String.raw`\mu^{(i)}`),
        " is a map ",
        math(String.raw`\{1,\dots,M_{\mathrm{col}}\} \to \{-1,1\}`),
        ", so ",
        math(String.raw`s`),
        " assigns to each element of ",
        math(String.raw`\{1,\dots,N_{\mathrm{row}}\}\times\{1,\dots,M_{\mathrm{col}}\}`),
        " exactly one element of ",
        math(String.raw`\{-1,1\}`),
        ". Hence ",
        math(String.raw`s \in \mathfrak{S}`),
        ".",
      ]),
      paragraph([
        "(Injectivity) Suppose ",
        math(String.raw`\Phi(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})}) = \Phi(\nu^{(1)},\dots,\nu^{(N_{\mathrm{row}})})`),
        ". Then ",
        math(String.raw`\mu^{(i)}(j) = \nu^{(i)}(j)`),
        " for all ",
        math(String.raw`i\in\{1,\dots,N_{\mathrm{row}}\}`),
        " and ",
        math(String.raw`j\in\{1,\dots,M_{\mathrm{col}}\}`),
        ". By extensionality of maps, ",
        math(String.raw`\mu^{(i)} = \nu^{(i)}`),
        " for each ",
        math(String.raw`i`),
        ", and hence, as tuples, ",
        math(String.raw`(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})}) = (\nu^{(1)},\dots,\nu^{(N_{\mathrm{row}})})`),
        ".",
      ]),
      paragraph([
        "(Surjectivity) Take any ",
        math(String.raw`s \in \mathfrak{S}`),
        ", and for each ",
        math(String.raw`i\in\{1,\dots,N_{\mathrm{row}}\}`),
        " define ",
        math(String.raw`\mu^{(i)} : \{1,\dots,M_{\mathrm{col}}\} \to \{-1,1\}`),
        " by ",
        math(String.raw`\mu^{(i)}(j) := s(i,j)`),
        ". Then ",
        math(String.raw`\mu^{(i)} \in \mathfrak{M}`),
        " and ",
        math(String.raw`\Phi(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})}) = s`),
        ".",
      ]),
      paragraph([
        "Hence ",
        math(String.raw`\Phi`),
        " is a bijection.",
      ]),
      paragraph([
        "(Consistency of the periodicity conventions) Let ",
        math(String.raw`s = \Phi(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})})`),
        ", and extend ",
        math(String.raw`s`),
        " periodically by the convention of ",
        ref("def_partition_function_2d_ising"),
        ". For ",
        math(String.raw`j\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", at the end in the row direction we have",
      ]),
      displayMath(String.raw`\begin{aligned}
s(N_{\mathrm{row}}+1,j)
&=s(1,j)
&&\bigl(\because\ \blkref{def_partition_function_2d_ising}\text{: the periodic boundary condition}\bigr)\\
&=\mu^{(1)}(j)
&&\bigl(\because\ \Phi\text{: definition}\bigr)\\
&=\mu^{(N_{\mathrm{row}}+1)}(j)
&&\bigl(\because\ \mu^{(N_{\mathrm{row}}+1)}=\mu^{(1)}\text{ (the periodicity convention in the row direction)}\bigr)
\end{aligned}`),
      paragraph([
        "and, for ",
        math(String.raw`i\in\{1,\dots,N_{\mathrm{row}}\}`),
        ", at the end in the column direction we have",
      ]),
      displayMath(String.raw`\begin{aligned}
s(i,M_{\mathrm{col}}+1)
&=s(i,1)
&&\bigl(\because\ \blkref{def_partition_function_2d_ising}\text{: the periodic boundary condition}\bigr)\\
&=\mu^{(i)}(1)
&&\bigl(\because\ \Phi\text{: definition}\bigr)\\
&=\mu^{(i)}(M_{\mathrm{col}}+1)
&&\bigl(\because\ \blkref{def_transfer_matrix}\text{: the periodicity convention}\ \mu(M_{\mathrm{col}}+1)=\mu(1)\bigr)
\end{aligned}`),
      paragraph([
        "For indices not at the ends, this is the definition of ",
        math(String.raw`\Phi`),
        " itself. Hence, for all ",
        math(String.raw`i\in\{1,\dots,N_{\mathrm{row}}\}`),
        " and ",
        math(String.raw`j\in\{1,\dots,M_{\mathrm{col}}\}`),
        ",",
      ]),
      displayMath(
        String.raw`s(i,j)=\mu^{(i)}(j),\qquad s(i,j+1)=\mu^{(i)}(j+1),\qquad s(i+1,j)=\mu^{(i+1)}(j)
\tag{P}`,
      ),
      paragraph(["holds."]),

      paragraph(["Intermediate goal: agreement with the partition function."]),
      displayMath(
        String.raw`\begin{aligned}
\mathrm{tr}\!\left((V_1V_2)^{N_{\mathrm{row}}}\right)
&= \sum_{(\mu^{(1)},\dots,\mu^{(N_{\mathrm{row}})}) \in \mathfrak{M}^{N_{\mathrm{row}}}}
   \Bigl(\exp\!\left(\sum_{\substack{k\in\{1,\dots,N_{\mathrm{row}}\}\\m\in\{1,\dots,M_{\mathrm{col}}\}}} \bigl(K_1\,\mu^{(k)}(m)\mu^{(k)}(m+1) + K_2\,\mu^{(k)}(m)\mu^{(k+1)}(m)\bigr)\right)\Bigr)_{\mathbb{C}}
&&(\because\ \text{the expansion of the trace shown above, and the expression of the product just shown.}) \\
&= \sum_{s \in \mathfrak{S}}
   \Bigl(\exp\!\left(\sum_{\substack{i\in\{1,\dots,N_{\mathrm{row}}\}\\j\in\{1,\dots,M_{\mathrm{col}}\}}} \bigl(K_1\,s(i,j)\,s(i,j+1) + K_2\,s(i,j)\,s(i+1,j)\bigr)\right)\Bigr)_{\mathbb{C}}
&&(\because\ \Phi\ \text{is a bijection: reindexing by it, and}\ (\mathrm{P})) \\
&= \Bigl(\sum_{s \in \mathfrak{S}}
   \exp\!\left(\sum_{\substack{i\in\{1,\dots,N_{\mathrm{row}}\}\\j\in\{1,\dots,M_{\mathrm{col}}\}}} \bigl(K_1\,s(i,j)\,s(i,j+1) + K_2\,s(i,j)\,s(i+1,j)\bigr)\right)\Bigr)_{\mathbb{C}}
&&(\because\ \blkref{real_inclusion_preserves_finite_sum}\ (m \to 2^{M_{\mathrm{col}}N_{\mathrm{row}}}\text{; the elements of }\mathfrak{S}\ \text{are arranged in one order with indices}\ 1,\dots,m\ \text{and the same order is used for the sums on both sides})) \\
&= \bigl(Z(K_1,K_2)\bigr)_{\mathbb{C}}
&&(\because\ \blkref{def_partition_function_2d_ising})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "原文の proof は (V_1 V_2) の (μ,μ') 成分の計算までで、trace 展開による Z との一致は原文自体が未記載（TODO）だった。" +
          "成分計算は原文の全ステップを保ったうえで（def_transfer_matrix で訂正した J↔J' の入れ替えを反映）、" +
          "A^m の成分公式の帰納法・トレースの展開・指数の積の和への変換・𝔐^M と 𝔖 の全単射・有限和の添え字付け替えを新規に補い、証明を完成させた。",
        "2026-08-09: 式変形の書き方を統一した。Step 1〜Step 6 という番号での区切りを" +
          "それぞれの中間目標の名前（転送行列の積の成分・行列の冪の成分・トレースの展開・" +
          "指数の積を指数の和へ・𝔐^M と 𝔖 の全単射・分配関数との一致）へ変え、" +
          "各式変形の後ろに置かれていた「3行目では…」「4行目は…」という日本語の説明を、" +
          "各行の行末の (∵ …) へ移した。m=1 の場合と冪の成分の帰納法の出発点も" +
          "一続きの鎖にした。式変形の段は減っていない（m=1 の場合で 3 段に分けたぶん増えている）。" +
          "他の Step を「Step 3 の規約」のように番号で指していた箇所は、" +
          "規約を証明の冒頭の準備へ移して名前で指すようにした。",
        SYMBOL_NOTE +
          "行列の成分を ord(μ) で指すため、行列の積とトレースの和を ord の全単射で 𝔐 上の和へ付け替える段 (R) を加えた。" +
          "格子の第 1 引数を行にしたため、旧版の最後の加法の交換律の段は不要になった。" +
          "周期規約の整合は、延長後の s について s(i,j+1)=μ^{(i)}(j+1), s(i+1,j)=μ^{(i+1)}(j) を端で確かめる形に直した。",
        "2026-09-26: 旧 <partition_function_in_pauli_form>（分配関数をパウリ行列表示の転送行列で書く主張）はこの主張と同一になったため削除し、参照をこの主張へ付け替えた。",
        "2026-11-06（Lean の通しの証明のゴールラインの確認）: 主張の左辺 Z(K_1,K_2) は def_partition_function_2d_ising で ℝ_{>0} の元、右辺のトレースは ℂ の元で、二つを等号で結んでいた。左辺を inclusion_rr_to_cc の (Z(K_1,K_2))_ℂ と書き、分配関数との一致の鎖の各項を (exp(…))_ℂ と書いて、最後に real_inclusion_preserves_finite_sum で包含を和の外へ出す行を足した（Lean の partition_function_via_transfer_matrix は元から ((Z : ℝ) : ℂ) = tr(…) の形である）。def_transfer_matrix が成分 exp(…) ∈ ℝ_{>0} を ℂ の元として書いていること（ℝ_{>0} ⊂ ℂ の包含の同一視）は、論文全体の実数の帰属の件として残っている。そのため、転送行列の積の成分と指数の積を指数の和へ書く二つの鎖は exp の値を ℂ の元として掛けており、成分を (exp(…))_ℂ と書いて real_inclusion_preserves_product で積の包含へまとめる段は、鎖の 1 行目の根拠に名前で挙げるだけになっている（Lean は ← Complex.ofReal_prod で書いている）。同一視を直すときに段として開く。𝔖 の上の和は本文に定義が無く（有限集合の添字の付け方の件）、1..m に並べて読む。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 実数の値の包含を積の外へ出す根拠の置き場を Lean の段に揃えた。上の 2026-11-06 の記録の「分配関数との一致の鎖の 1 行目に real_inclusion_preserves_product を因子ごとに挙げる」をやめ、N_row 個の因子の積の包含は「指数の積を指数の和へ」の鎖の 2 行目に有限積の real_inclusion_preserves_finite_product（m → N_row）で、2 因子の積の包含は「転送行列の積の成分」の鎖の 5 行目に real_inclusion_preserves_product で挙げた。Lean は ← Complex.ofReal_prod・← Complex.ofReal_mul をやめ、具体版 real_inclusion_preserves_finite_product・real_inclusion_mul を引く。exp の値を ℂ の元として掛けている同一視は残っているので、どちらも根拠に名前で挙げる形のままである。",
      ],
    },
  },
  {
    id: "transfer_matrix_000_definition_site_pauli_matrices",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    title: { text: "Site-wise family of Pauli matrices" },
    labels: ["def_site_pauli_matrices"],
    lean: ["Ising2D.sigmaX", "Ising2D.sigmaY", "Ising2D.sigmaZ", "Ising2D.siteOp"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ". We use the Pauli matrices of order 2 ",
        math(String.raw`\sigma^x,\sigma^y,\sigma^z`),
        " defined in ",
        ref("def_pauli_matrices"),
        ", the identity matrix ",
        math(String.raw`I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " of ",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        ", and the Kronecker product of ",
        ref("def_kronecker"),
        ".",
      ]),
      paragraph([
        "For ",
        math(String.raw`1\leq k\leq M_{\mathrm{col}}`),
        " and ",
        math(String.raw`a\in\{x,y,z\}`),
        ", we define the matrix that places ",
        math(String.raw`\sigma^a`),
        " only at the site ",
        math(String.raw`k`),
        " by",
      ]),
      displayMath(
        String.raw`\sigma_k^a := I_{\mathrm{Mat}(2,\mathbb{C})}\boxtimes\cdots\boxtimes\overbrace{\sigma^a}^{k\text{th}}\boxtimes\cdots\boxtimes I_{\mathrm{Mat}(2,\mathbb{C})}\in\mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`,
      ),
      paragraph([
        ". This determines ",
        math(String.raw`(\sigma_k^a)_{\substack{1\leq k\leq M_{\mathrm{col}}\\ a\in\{x,y,z\}}}`),
        " as a single indexed family of matrices.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧来の複合定義から、サイトごとの三つの Pauli 行列を一つの添字つき行列族として分離した。旧ラベルからの後続参照は、残した複合定義が本定義を明示参照することで意味を保つ。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 定義の文で二次の Pauli 行列と単位行列を引く出典を、pauli_matrix_products（Pauli 行列の積の主張）から、Pauli 行列は定義 def_pauli_matrices、I_{Mat(2,C)} は def_identity_matrix（n = 2）に替えた（Pauli 行列の定義を主張から分けたため）。定めた行列族は不変。",
      ],
    },
  },
  {
    id: "transfer_matrix_definition_site_pauli_periodic_extension",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 2 },
    title: { text: "Periodic extension of the site-wise family of Pauli matrices" },
    labels: ["def_site_pauli_periodic_extension"],
    lean: ["Ising2D.nextSite", "Ising2D.sigmaZ_nextSite_of_last", "Ising2D.finIndexToZZ_nextSite_of_lt", "Ising2D.finIndexToZZ_nextSite_of_last"],
    statement: [
      paragraph([
        "The indices of the site-wise family of Pauli matrices ",
        math(String.raw`(\sigma_k^z)_{1\leq k\leq M_{\mathrm{col}}}`),
        " of ",
        ref("def_site_pauli_matrices"),
        " are restricted to ",
        math(String.raw`\{1,\dots,M_{\mathrm{col}}\}`),
        ", and ",
        math(String.raw`\sigma_{M_{\mathrm{col}}+1}^z`),
        " is not defined as it stands. In the same way as the periodicity convention ",
        math(String.raw`\mu(M_{\mathrm{col}}+1):=\mu(1)`),
        " of ",
        ref("def_transfer_matrix"),
        ", we extend periodically and set",
      ]),
      displayMath(String.raw`\sigma_{M_{\mathrm{col}}+1}^z := \sigma_1^z \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
      paragraph(["."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。旧 <def_first_transfer_matrix_pauli> の中にあった周期規約 σ^z_{M_col+1} := σ^z_1 を独立した定義にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_distinct_site_pauli_matrices_commute",
    kind: "claim",
    title: { text: "Pauli matrices placed at distinct sites commute" },
    labels: ["distinct_site_pauli_matrices_commute"],
    lean: ["Ising2D.siteOp_mul_comm"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M_{\mathrm{col}}\in\mathbb{Z}_{\geq 1}`),
        ", and use the site-wise Pauli matrices ",
        math(String.raw`\sigma_k^a \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_site_pauli_matrices"),
        ". If ",
        math(String.raw`j,k\in\{1,\dots,M_{\mathrm{col}}\}`),
        " satisfy ",
        math(String.raw`j\neq k`),
        ", and ",
        math(String.raw`a,b\in\{x,y,z\}`),
        ", then",
      ]),
      displayMath(String.raw`\sigma_j^a\,\sigma_k^b = \sigma_k^b\,\sigma_j^a`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "As preparation, we write ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " and, for ",
        math(String.raw`i\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", set ",
        math(String.raw`x_i, y_i \in \mathrm{Mat}(2,\mathbb{C})`),
        " to be",
      ]),
      displayMath(
        String.raw`x_i := \begin{cases} \sigma^a & (i = j) \\ I & (i \neq j) \end{cases},
\qquad
y_i := \begin{cases} \sigma^b & (i = k) \\ I & (i \neq k) \end{cases}`,
      ),
      paragraph(["."]),
      displayMath(
        String.raw`\sigma_j^a = x_1\boxtimes\cdots\boxtimes x_{M_{\mathrm{col}}},\qquad
\sigma_k^b = y_1\boxtimes\cdots\boxtimes y_{M_{\mathrm{col}}}
\quad (\because \blkref{def_site_pauli_matrices})`,
      ),
      paragraph([
        "We show ",
        math(String.raw`y_ix_i = x_iy_i`),
        " for each ",
        math(String.raw`i\in\{1,\dots,M_{\mathrm{col}}\}`),
        " by a case distinction on ",
        math(String.raw`i`),
        ". When ",
        math(String.raw`i = j`),
        " (so ",
        math(String.raw`i\neq k`),
        " since ",
        math(String.raw`j\neq k`),
        "),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
y_ix_i
&= I\,\sigma^a
   \quad (\because x_i,\ y_i \text{: definition}) \\
&= \sigma^a
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m \to 2,\ n \to 2,\ A \to \sigma^a)) \\
&= \sigma^a\,I
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m \to 2,\ n \to 2,\ A \to \sigma^a)\ \text{from the right-hand side to the left-hand side}) \\
&= x_iy_i
   \quad (\because x_i,\ y_i \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`i = k`),
        " (so ",
        math(String.raw`i\neq j`),
        " since ",
        math(String.raw`j\neq k`),
        "),",
      ]),
      displayMath(
        String.raw`\begin{aligned}
y_ix_i
&= \sigma^b\,I
   \quad (\because x_i,\ y_i \text{: definition}) \\
&= \sigma^b
   \quad (\because \blkref{identity_matrix_is_right_unit_of_mat_mult}\ (m \to 2,\ n \to 2,\ A \to \sigma^b)) \\
&= I\,\sigma^b
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\ (m \to 2,\ n \to 2,\ A \to \sigma^b)\ \text{from the right-hand side to the left-hand side}) \\
&= x_iy_i
   \quad (\because x_i,\ y_i \text{: definition})
\end{aligned}`,
      ),
      paragraph([
        "When ",
        math(String.raw`i\neq j`),
        " and ",
        math(String.raw`i\neq k`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
y_ix_i
&= I\,I
   \quad (\because x_i,\ y_i \text{: definition}) \\
&= x_iy_i
   \quad (\because x_i,\ y_i \text{: definition})
\end{aligned}`,
      ),
      paragraph(["Using these,"]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_j^a\,\sigma_k^b
&= (x_1\boxtimes\cdots\boxtimes x_{M_{\mathrm{col}}})(y_1\boxtimes\cdots\boxtimes y_{M_{\mathrm{col}}})
   \quad (\because \text{the expressions of}\ \sigma_j^a,\ \sigma_k^b\ \text{in the preparation}) \\
&= (y_1\boxtimes\cdots\boxtimes y_{M_{\mathrm{col}}})(x_1\boxtimes\cdots\boxtimes x_{M_{\mathrm{col}}})
   \quad (\because \blkref{tensor_commutation_from_all_sites}\ (M \to M_{\mathrm{col}})\ \text{and, for all}\ i\ \text{,}\ y_ix_i = x_iy_i) \\
&= \sigma_k^b\,\sigma_j^a
   \quad (\because \text{the expressions of}\ \sigma_j^a,\ \sigma_k^b\ \text{in the preparation})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-03（Lean の通しの証明のゴールラインの確認）: 原文（Typst）に対応ブロックは無い。iH_is_real_symmetric の Step 0 が「相異なるサイトに置かれた σ_j^a と σ_k^b は可換である」を、kronecker_product_rule (1) と「各サイトでは一方が I」の散文で述べていたので、tensor_commutation_from_all_sites で引ける主張として足した。",
      ],
    },
  },
  {
    id: "bridge_001_definition_config_basis",
    kind: "definition",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 3 },
    title: { text: "Map from spin configurations to multi-indices" },
    labels: ["def_config_basis_iso"],
    lean: ["Ising2D.configBasisIso"],
    statement: [
      paragraph([
        "We use ",
        math(String.raw`\mathfrak{M} = \mathrm{Map}(\{1,\dots,M_{\mathrm{col}}\},\{-1,1\})`),
        " of ",
        ref("def_row_configurations"),
        ", and the set of multi-indices ",
        math(String.raw`\mathcal{I} = \{1,2\}^{M_{\mathrm{col}}}`),
        " and the basis ",
        math(String.raw`f_I = e_{i_1}\boxtimes\cdots\boxtimes e_{i_{M_{\mathrm{col}}}} \in \mathcal{F} = \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " obtained when ",
        ref("def_end_iso"),
        " is used with ",
        math(String.raw`M := M_{\mathrm{col}}`),
        ". We define the map ",
        math(String.raw`\iota : \mathfrak{M} \to \mathcal{I}`),
        " by",
      ]),
      displayMath(
        String.raw`\iota(\mu) := (i_1,\dots,i_{M_{\mathrm{col}}}), \qquad
i_m := \begin{cases} 1 & (\mu(m) = +1) \\ 2 & (\mu(m) = -1) \end{cases}
\qquad (m\in\{1,\dots,M_{\mathrm{col}}\})`,
      ),
      paragraph([
        ". In what follows, we write ",
        math(String.raw`f_{\iota(\mu)}`),
        " for the basis vector of ",
        math(String.raw`\mathcal{F}`),
        " corresponding to the spin configuration ",
        math(String.raw`\mu\in\mathfrak{M}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。A_1⊗⋯⊗A_M 型の積を <def_kronecker> のクロネッカー積 A_1⊠⋯⊠A_M へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。" +
          "分配関数の転送行列の章から転送行列の章へ移した。旧版の「転送行列の定義の全単射として ι を取る（取り方に依らない）」という同一視は、" +
          "<def_transfer_matrix> が番号付け ord を明示したため不要になり削除した。ord と ι の関係は <config_numbering_equals_kronecker_numbering> で示す。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_config_numbering_equals_kronecker_numbering",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 3 },
    title: { text: "The enumeration of spin configurations agrees with the enumeration of the Kronecker product" },
    labels: ["config_numbering_equals_kronecker_numbering"],
    lean: ["Ising2D.config_numbering_equals_kronecker_numbering"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mathrm{ord}`),
        " of ",
        ref("def_row_configuration_numbering"),
        ", the enumeration ",
        math(String.raw`\nu : \{1,2\}^{M_{\mathrm{col}}} \to \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " obtained when ",
        ref("def_kronecker"),
        " is used with ",
        math(String.raw`M := M_{\mathrm{col}}`),
        ", and ",
        math(String.raw`\iota`),
        " of ",
        ref("def_config_basis_iso"),
        ", for every ",
        math(String.raw`\mu\in\mathfrak{M}`),
      ]),
      displayMath(String.raw`\mathrm{ord}(\mu) = \nu(\iota(\mu))`),
      paragraph(["holds."]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`\iota(\mu) = (i_1,\dots,i_{M_{\mathrm{col}}})`),
        ". For each ",
        math(String.raw`m\in\{1,\dots,M_{\mathrm{col}}\}`),
        ", if ",
        math(String.raw`\mu(m)=1`),
        " then ",
        math(String.raw`i_m-1 = 0 = \tfrac{1-\mu(m)}{2}`),
        ", and if ",
        math(String.raw`\mu(m)=-1`),
        " then ",
        math(String.raw`i_m-1 = 1 = \tfrac{1-\mu(m)}{2}`),
        " (",
        ref("def_config_basis_iso"),
        "); hence ",
        math(String.raw`i_m - 1 = \tfrac{1-\mu(m)}{2}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\nu(\iota(\mu))
&= 1 + \sum_{m=1}^{M_{\mathrm{col}}} (i_m - 1)\,2^{M_{\mathrm{col}}-m}
   &&(\because \blkref{def_kronecker}\text{: the definition of }\nu\text{ there}) \\
&= 1 + \sum_{m=1}^{M_{\mathrm{col}}} \frac{1-\mu(m)}{2}\cdot 2^{M_{\mathrm{col}}-m}
   &&(\because \text{for each }m\text{, }i_m-1=\tfrac{1-\mu(m)}{2}) \\
&= \mathrm{ord}(\mu)
   &&(\because \blkref{def_row_configuration_numbering})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。" +
          "成分で定義した V_1, V_2 の番号 ord(μ) と、クロネッカー積で作るパウリ行列の番号 ν(ι(μ)) が同じ番号であることを主張として置いた。",
      ],
    },
  },
  {
    id: "bridge_002_claim_sigma_z_diagonal_action",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 4 },
    title: { tex: String.raw`\sigma_m^z \text{: action on the basis vector } f_{\iota(\mu)} \text{}` },
    labels: ["sigma_z_diagonal_action"],
    lean: ["Ising2D.sigmaZ_mulVec_basisVec_spin", "Ising2D.sigmaZ_mulVec_basisVec"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mu \in \mathfrak{M}`),
        " and ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ",",
      ]),
      displayMath(String.raw`\sigma_m^z\, f_{\iota(\mu)} = \mu(m)_{\mathbb{C}}\, f_{\iota(\mu)}`),
      paragraph([
        "holds. Here ",
        math(String.raw`\mu(m)\in\{-1,1\}\subset\mathbb{R}`),
        ", ",
        math(String.raw`\mu(m)_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(\mu(m))`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ", the right-hand side is the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        ", and the product on the left-hand side is the action on column vectors of ",
        ref("mat_mult"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For ",
        math(String.raw`\sigma^z = \begin{pmatrix}1&0\\0&-1\end{pmatrix}`),
        " of ",
        ref("def_pauli_matrices"),
        " and ",
        math(String.raw`e_1 = (1,0),\ e_2 = (0,1)`),
        " of ",
        ref("def_end_iso"),
        " (the entries ",
        math(String.raw`1, 0, -1`),
        " are ",
        math(String.raw`1_{\mathbb{C}}, 0_{\mathbb{C}}, -1_{\mathbb{C}}`),
        " in the shorthand from ",
        ref("inclusion_rr_to_cc"),
        "), we have in ",
        math(String.raw`\mathbb{C}^2`),
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z e_1
&=
\begin{pmatrix}
  1 & 0 \\
  0 & -1
\end{pmatrix}
\begin{pmatrix}
  1 \\
  0
\end{pmatrix}
\quad (\because \blkref{def_pauli_matrices},\blkref{def_end_iso}) \\
&=
\begin{pmatrix}
  1\cdot 1 + 0\cdot 0 \\
  0\cdot 1 + (-1)\cdot 0
\end{pmatrix}
\quad (\because \blkref{mat_mult}) \\
&=
\begin{pmatrix}
  1 + 0 \\
  0 + 0
\end{pmatrix}
\quad (\because \blkref{complex_numbers_form_a_field}\text{: multiplicative identity},\ \blkref{complex_zero_times_is_zero},\ \blkref{complex_times_zero_is_zero}) \\
&=
\begin{pmatrix}
  1 \\
  0
\end{pmatrix}
\quad (\because \blkref{complex_numbers_form_a_field}\text{: additive identity}) \\
&= e_1
\quad (\because \blkref{def_end_iso}),
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z e_2
&=
\begin{pmatrix}
  1 & 0 \\
  0 & -1
\end{pmatrix}
\begin{pmatrix}
  0 \\
  1
\end{pmatrix}
\quad (\because \blkref{def_pauli_matrices},\blkref{def_end_iso}) \\
&=
\begin{pmatrix}
  1\cdot 0 + 0\cdot 1 \\
  0\cdot 0 + (-1)\cdot 1
\end{pmatrix}
\quad (\because \blkref{mat_mult}) \\
&=
\begin{pmatrix}
  0 + 0 \\
  0 + (-1)
\end{pmatrix}
\quad (\because \blkref{complex_times_zero_is_zero},\ \blkref{complex_zero_times_is_zero},\ \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}) \\
&=
\begin{pmatrix}
  0 \\
  0 + (-1)
\end{pmatrix}
\quad (\because \blkref{complex_numbers_form_a_field}\text{: additive identity}) \\
&=
\begin{pmatrix}
  0 \\
  -1
\end{pmatrix}
\quad (\because \blkref{complex_zero_plus_is_original}\ (z \to -1_{\mathbb{C}})) \\
&=
\begin{pmatrix}
  (-1_{\mathbb{C}})\,0_{\mathbb{C}} \\
  (-1_{\mathbb{C}})\,1_{\mathbb{C}}
\end{pmatrix}
\quad (\because \blkref{complex_times_zero_is_zero},\ \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}) \\
&=
\begin{pmatrix}
  -(0_{\mathbb{C}}) \\
  -(1_{\mathbb{C}})
\end{pmatrix}
\quad (\because \blkref{multiply_by_minus_one}) \\
&= -e_2
\quad (\because \blkref{def_end_iso},\blkref{def_matrix_negation}).
\end{aligned}`,
      ),
      paragraph([
        "For the ",
        math(String.raw`m`),
        "-th component ",
        math(String.raw`i_m`),
        " of ",
        math(String.raw`\iota(\mu) = (i_1,\dots,i_{M_{\mathrm{col}}})`),
        " of ",
        ref("def_config_basis_iso"),
        ", we distinguish two cases. When ",
        math(String.raw`\mu(m) = 1`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z e_{i_m}
&= \sigma^z e_1
\quad (\because \blkref{def_config_basis_iso}\text{ gives } i_m = 1) \\
&= e_1
\quad (\because \text{the above }\sigma^z e_1 = e_1) \\
&= 1_{\mathbb{C}}\,e_1
\quad (\because \blkref{scalar_multiple_by_one}) \\
&= \mu(m)_{\mathbb{C}}\,e_{i_m}
\quad (\because \mu(m) = 1\text{ gives }\mu(m)_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(1) = 1_{\mathbb{C}}\ \blkref{inclusion_rr_to_cc},\ i_m = 1).
\end{aligned}`,
      ),
      paragraph(["When ", math(String.raw`\mu(m) = -1`), ","]),
      displayMath(
        String.raw`\begin{aligned}
\sigma^z e_{i_m}
&= \sigma^z e_2
\quad (\because \blkref{def_config_basis_iso}\text{ gives } i_m = 2) \\
&= -e_2
\quad (\because \text{the above }\sigma^z e_2 = -e_2) \\
&= (-1_{\mathbb{C}})\,e_2
\quad (\because \blkref{negation_is_scalar_multiple_by_minus_one}) \\
&= \mu(m)_{\mathbb{C}}\,e_{i_m}
\quad (\because \mu(m) = -1\text{ gives }\mu(m)_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1) = -1_{\mathbb{C}}\ \blkref{inclusion_rr_to_cc},\ i_m = 2).
\end{aligned}`,
      ),
      paragraph([
        "In both cases ",
        math(String.raw`\sigma^z e_{i_m} = \mu(m)_{\mathbb{C}}\,e_{i_m}`),
        ". Using this,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\sigma_m^z\, f_{\iota(\mu)}
&= \left(I \boxtimes\cdots\boxtimes \sigma^z \boxtimes\cdots\boxtimes I\right)
   f_{\iota(\mu)}
   \quad (\because \blkref{def_site_pauli_matrices}) \\
&= \left(I \boxtimes\cdots\boxtimes \sigma^z \boxtimes\cdots\boxtimes I\right)
   \left(e_{i_1}\boxtimes\cdots\boxtimes e_{i_m}\boxtimes\cdots\boxtimes e_{i_{M_{\mathrm{col}}}}\right)
   \quad (\because \blkref{def_config_basis_iso}) \\
&= (I e_{i_1})\boxtimes\cdots\boxtimes(\sigma^z e_{i_m})\boxtimes\cdots\boxtimes(I e_{i_{M_{\mathrm{col}}}})
   \quad (\because \blkref{kronecker_product_rule}\ (3)) \\
&= e_{i_1}\boxtimes\cdots\boxtimes(\sigma^z e_{i_m})\boxtimes\cdots\boxtimes e_{i_{M_{\mathrm{col}}}}
   \quad (\because \blkref{identity_matrix_is_left_unit_of_mat_mult}\text{ applied simultaneously to all factors other than the }m\text{-th}) \\
&= e_{i_1}\boxtimes\cdots\boxtimes\left(\mu(m)_{\mathbb{C}}\,e_{i_m}\right)\boxtimes\cdots\boxtimes e_{i_{M_{\mathrm{col}}}}
   \quad (\because \text{the above }\sigma^z e_{i_m}=\mu(m)_{\mathbb{C}}\,e_{i_m}) \\
&= \mu(m)_{\mathbb{C}}\,\left(e_{i_1}\boxtimes\cdots\boxtimes e_{i_{M_{\mathrm{col}}}}\right)
   \quad (\because \blkref{kronecker_multilinear}\text{, the case of column vectors, with }c = \mu(m)_{\mathbb{C}}\text{}) \\
&= \mu(m)_{\mathbb{C}}\, f_{\iota(\mu)}
   \quad (\because \blkref{def_config_basis_iso})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。A_1⊗⋯⊗A_M 型の積を <def_kronecker> のクロネッカー積 A_1⊠⋯⊠A_M へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。分配関数の転送行列の章から転送行列の章へ移した。",
        "2026-11-02: SageMath の検算（sagemath/check/sigma_z_diagonal_action/）のレビューで、1 ブロックに 4 つの主張（σ_m^z の固有ベクトルの等式・積の等式・二つの対角性）があったので、" +
          "この主張を σ_m^z f_{ι(μ)} = μ(m)_C f_{ι(μ)} だけにし、ほかを sigma_z_product_action・site_sigma_z_is_diagonal・site_sigma_z_product_is_diagonal に分けた。" +
          "スカラーを inclusion_rr_to_cc の μ(m)_C と書き、場合分けを (∵) 付きの鎖に、ラベルの無かった根拠（行列と列ベクトルの積・恒等行列の作用）をラベル参照にした。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 証明の準備で σ^z の成分を引く段落と、σ^z e_1・σ^z e_2 の鎖の 1 行目の根拠（2 行）の出典を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替えた（Pauli 行列の定義を主張から分けたため）。式は不変。",
        "2026-11-14（Lean の通しの証明のゴールラインの確認）: σ^z e_2 の鎖の (0+0, 0+(-1)) を 1 行で (0, -1) にしていた行を、右から足す 0_C（第 1 成分。complex_numbers_form_a_field の加法の単位元）と左から足す 0_C（第 2 成分。complex_zero_plus_is_original）の 2 行に分けた。complex_numbers_form_a_field が示すのは z + 0_C = z だけであるため。式の両端は不変。σ^z e_1 の鎖の (1+0, 0+0) はどちらも右から足す形なので 1 行のままにした。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_sigma_z_product_action",
    kind: "claim",
    title: { tex: String.raw`\sigma_m^z\sigma_{m'}^z \text{: action on the basis vector } f_{\iota(\mu)} \text{}` },
    labels: ["sigma_z_product_action"],
    lean: ["Ising2D.sigmaZ_mul_sigmaZ_mulVec_basisVec"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mu \in \mathfrak{M}`),
        " and ",
        math(String.raw`m, m' \in \{1,\dots,M_{\mathrm{col}}\}`),
        ",",
      ]),
      displayMath(String.raw`\sigma_m^z\sigma_{m'}^z\, f_{\iota(\mu)} = \mu(m)_{\mathbb{C}}\,\mu(m')_{\mathbb{C}}\, f_{\iota(\mu)}`),
      paragraph([
        "holds. The notation is that of ",
        ref("sigma_z_diagonal_action"),
        ".",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
\sigma_m^z\sigma_{m'}^z f_{\iota(\mu)}
&= \sigma_m^z\left(\sigma_{m'}^z f_{\iota(\mu)}\right)
   \quad (\because \blkref{mat_mult_associative}) \\
&= \sigma_m^z\left(\mu(m')_{\mathbb{C}}\,f_{\iota(\mu)}\right)
   \quad (\because \blkref{sigma_z_diagonal_action}\text{ with }m'\text{}) \\
&= \mu(m')_{\mathbb{C}}\left(\sigma_m^z f_{\iota(\mu)}\right)
   \quad (\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= \mu(m')_{\mathbb{C}}\left(\mu(m)_{\mathbb{C}}\,f_{\iota(\mu)}\right)
   \quad (\because \blkref{sigma_z_diagonal_action}\text{ with }m\text{}) \\
&= \left(\mu(m')_{\mathbb{C}}\,\mu(m)_{\mathbb{C}}\right)f_{\iota(\mu)}
   \quad (\because \blkref{scalar_multiple_is_associative}) \\
&= \mu(m)_{\mathbb{C}}\,\mu(m')_{\mathbb{C}}\,f_{\iota(\mu)}
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: commutativity of multiplication}).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: sigma_z_diagonal_action の「とくに」の積の等式を独立の主張にした（1 ブロック 1 主張）。結合律の行を足し、ラベルの無かった根拠（行列作用の線型性・スカラー倍の結合律）をラベル参照にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_site_sigma_z_is_diagonal",
    kind: "claim",
    title: { tex: String.raw`\sigma_m^z \text{ is a diagonal matrix}` },
    labels: ["site_sigma_z_is_diagonal"],
    lean: ["Ising2D.sigmaZ_eq_diagonal"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", the matrix ",
        math(String.raw`\sigma_m^z \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " of ",
        ref("def_site_pauli_matrices"),
        " is a diagonal matrix (",
        ref("def_diagonal_matrix"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For ",
        math(String.raw`s, t \in \{1,2\}`),
        " with ",
        math(String.raw`s \neq t`),
        ", we have ",
        math(String.raw`(I_{\mathrm{Mat}(2,\mathbb{C})})_{st} = \delta_{st} = 0_{\mathbb{C}}`),
        " (",
        ref("def_identity_matrix"),
        ", ",
        ref("def_kronecker_delta"),
        ") and ",
        math(String.raw`(\sigma^z)_{st} = 0_{\mathbb{C}}`),
        " (",
        ref("def_pauli_matrices"),
        "). Setting the ",
        math(String.raw`p`),
        "-th factor (",
        math(String.raw`p \in \{1,\dots,M_{\mathrm{col}}\}`),
        ") to be ",
        math(String.raw`A_p := \sigma^z`),
        " (",
        math(String.raw`p = m`),
        ") and ",
        math(String.raw`A_p := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        math(String.raw`p \neq m`),
        "), we have ",
        math(String.raw`s \neq t \Rightarrow (A_p)_{st} = 0_{\mathbb{C}}`),
        " for every ",
        math(String.raw`p`),
        ".",
      ]),
      paragraph([
        "Take ",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " with ",
        math(String.raw`k \neq l`),
        ". Since ",
        math(String.raw`\nu`),
        " of ",
        ref("def_kronecker"),
        " is a bijection, there exist ",
        math(String.raw`K = (k_1,\dots,k_{M_{\mathrm{col}}}),\ L = (l_1,\dots,l_{M_{\mathrm{col}}}) \in \mathcal{I}`),
        " such that ",
        math(String.raw`k = \nu(K)`),
        " and ",
        math(String.raw`l = \nu(L)`),
        ". From ",
        math(String.raw`k \neq l`),
        " we get ",
        math(String.raw`K \neq L`),
        ", so there exists ",
        math(String.raw`n \in \{1,\dots,M_{\mathrm{col}}\}`),
        " such that ",
        math(String.raw`k_n \neq l_n`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\sigma_m^z)_{kl}
&= \left(A_1\boxtimes\cdots\boxtimes A_{M_{\mathrm{col}}}\right)_{\nu(K),\nu(L)}
   \quad (\because \blkref{def_site_pauli_matrices}) \\
&= \prod_{p=1}^{M_{\mathrm{col}}}(A_p)_{k_p l_p}
   \quad (\because \blkref{def_kronecker}\ (2)) \\
&= 0_{\mathbb{C}}
   \quad (\because \blkref{finite_product_with_zero_factor_is_zero}\text{ with }(A_n)_{k_n l_n} = 0_{\mathbb{C}}\ (k_n \neq l_n)\text{ from the preparation}).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: sigma_z_diagonal_action の「これらはすべて基底 (f_I) に関して対角行列である」を、対角行列の定義（def_diagonal_matrix）に沿って成分で述べる独立の主張にした。" +
          "旧い証明は「基底の各元が固有ベクトルなので」と書いていたが、f_I の成分が δ であることを経ずに成分の意味の対角性へ渡していたので、クロネッカー積の成分から直接示す形にした。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 証明の準備で (σ^z)_{st} = 0_C（s ≠ t）を引く出典を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替えた（Pauli 行列の定義を主張から分けたため）。式は不変。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_site_sigma_z_product_is_diagonal",
    kind: "claim",
    title: { tex: String.raw`\sigma_m^z\sigma_{m'}^z \text{ is a diagonal matrix}` },
    labels: ["site_sigma_z_product_is_diagonal"],
    lean: ["Ising2D.sigmaZ_mul_sigmaZ_apply_of_ne"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, m' \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", the matrix ",
        math(String.raw`\sigma_m^z\sigma_{m'}^z \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (the product of ",
        ref("mat_mult"),
        ") is a diagonal matrix (",
        ref("def_diagonal_matrix"),
        ").",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " with ",
        math(String.raw`k \neq l`),
        ". For ",
        math(String.raw`q \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        ": if ",
        math(String.raw`q \neq k`),
        ", then ",
        math(String.raw`(\sigma_m^z)_{kq} = 0_{\mathbb{C}}`),
        " (",
        ref("site_sigma_z_is_diagonal"),
        "), so ",
        math(String.raw`(\sigma_m^z)_{kq}(\sigma_{m'}^z)_{ql} = 0_{\mathbb{C}}\,(\sigma_{m'}^z)_{ql} = 0_{\mathbb{C}}`),
        " (",
        ref("complex_zero_times_is_zero"),
        "); if ",
        math(String.raw`q = k`),
        ", then ",
        math(String.raw`(\sigma_{m'}^z)_{ql} = (\sigma_{m'}^z)_{kl} = 0_{\mathbb{C}}`),
        " (",
        ref("site_sigma_z_is_diagonal"),
        " with ",
        math(String.raw`m'`),
        "), so ",
        math(String.raw`(\sigma_m^z)_{kq}(\sigma_{m'}^z)_{ql} = (\sigma_m^z)_{kq}\,0_{\mathbb{C}} = 0_{\mathbb{C}}`),
        " (",
        ref("complex_times_zero_is_zero"),
        "). Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\sigma_m^z\sigma_{m'}^z)_{kl}
&= \sum_{q=1}^{2^{M_{\mathrm{col}}}}(\sigma_m^z)_{kq}(\sigma_{m'}^z)_{ql}
   \quad (\because \blkref{mat_mult}) \\
&= \sum_{q=1}^{2^{M_{\mathrm{col}}}} 0_{\mathbb{C}}
   \quad (\because \text{each term above being }0_{\mathbb{C}}\text{, applied to each }q\text{ simultaneously}) \\
&= 0_{\mathbb{C}}
   \quad (\because \blkref{finite_sum_of_complex_zeros}).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: sigma_z_diagonal_action の「これらはすべて基底 (f_I) に関して対角行列である」のうち積の側を、対角行列の定義（def_diagonal_matrix）に沿って成分で述べる独立の主張にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_config_basis_vector_own_component",
    kind: "claim",
    title: { tex: String.raw`f_I \text{: its } \nu(I) \text{-th entry is } 1` },
    labels: ["config_basis_vector_own_component"],
    lean: ["Ising2D.basisVec_apply_self"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`f_I \in \mathbb{C}^{2^{M_{\mathrm{col}}}}`),
        " obtained when ",
        ref("def_end_iso"),
        " is used with ",
        math(String.raw`M := M_{\mathrm{col}}`),
        ", and for the enumeration ",
        math(String.raw`\nu`),
        " of ",
        ref("def_kronecker"),
        ", if ",
        math(String.raw`I = (i_1,\dots,i_{M_{\mathrm{col}}}) \in \mathcal{I}`),
        ", then",
      ]),
      displayMath(String.raw`(f_I)_{\nu(I)} = 1_{\mathbb{C}}`),
      paragraph([
        "holds. Here ",
        math(String.raw`1_{\mathbb{C}}`),
        " is the shorthand from ",
        ref("inclusion_rr_to_cc"),
        ".",
      ]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
(f_I)_{\nu(I)}
&= \left(e_{i_1}\boxtimes\cdots\boxtimes e_{i_{M_{\mathrm{col}}}}\right)_{\nu(I)}
   \quad (\because \blkref{def_end_iso}) \\
&= \prod_{k=1}^{M_{\mathrm{col}}} (e_{i_k})_{i_k}
   \quad (\because \blkref{def_kronecker}\ (1)) \\
&= \prod_{k=1}^{M_{\mathrm{col}}} 1_{\mathbb{C}}
   \quad (\because \blkref{def_end_iso}\text{: }e_1 = (1,0),\ e_2 = (0,1)\text{ give }(e_1)_1 = (e_2)_2 = 1_{\mathbb{C}}\text{, applied to each factor simultaneously}) \\
&= 1_{\mathbb{C}}
   \quad (\because \blkref{finite_product_of_complex_ones}).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。同じ計算は tensor_basis の証明の Step 1 の中にあったが主張ではなかった。site_sigma_z_product_diagonal_entry の証明が引くので足した。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_site_sigma_z_product_diagonal_entry",
    kind: "claim",
    title: { tex: String.raw`\sigma_m^z\sigma_{m'}^z \text{: diagonal entries}` },
    labels: ["site_sigma_z_product_diagonal_entry"],
    lean: ["Ising2D.sigmaZ_mul_sigmaZ_apply_configBasisIso_self"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`\mu \in \mathfrak{M}`),
        " and ",
        math(String.raw`m, m' \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", set ",
        math(String.raw`k := \nu(\iota(\mu)) \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " (",
        math(String.raw`\nu`),
        " of ",
        ref("def_kronecker"),
        ", ",
        math(String.raw`\iota`),
        " of ",
        ref("def_config_basis_iso"),
        "). Then",
      ]),
      displayMath(String.raw`(\sigma_m^z\sigma_{m'}^z)_{kk} = \mu(m)_{\mathbb{C}}\,\mu(m')_{\mathbb{C}}`),
      paragraph([
      "holds. Here ",
      math(String.raw`\sigma_m^z`),
      " is the site Pauli matrix of ",
      ref("def_site_pauli_matrices"),
      ", ",
      math(String.raw`\mathfrak{M}`),
      " is the set of row configurations of ",
      ref("def_row_configurations"),
      ", ",
      math(String.raw`\mu(m)_{\mathbb{C}}`),
      " is the image of ",
      math(String.raw`\mu(m)\in\{-1,1\}\subset\mathbb{R}`),
      " under ",
      ref("inclusion_rr_to_cc"),
      ", and the product on the left-hand side is the matrix product of ",
      ref("mat_mult"),
      ".",
      ]),
    ],
    proof: [
      paragraph([
        "Preparation. For ",
        math(String.raw`l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " with ",
        math(String.raw`l \neq k`),
        ", we have ",
        math(String.raw`(\sigma_m^z\sigma_{m'}^z)_{kl} = 0_{\mathbb{C}}`),
        " by ",
        ref("site_sigma_z_product_is_diagonal"),
        ", so ",
        math(String.raw`(\sigma_m^z\sigma_{m'}^z)_{kl}\,(f_{\iota(\mu)})_l = 0_{\mathbb{C}}`),
        " by ",
        ref("complex_zero_times_is_zero"),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(\sigma_m^z\sigma_{m'}^z)_{kk}
&= (\sigma_m^z\sigma_{m'}^z)_{kk}\,1_{\mathbb{C}}
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}) \\
&= (\sigma_m^z\sigma_{m'}^z)_{kk}\,(f_{\iota(\mu)})_{k}
   \quad (\because \blkref{config_basis_vector_own_component}\text{ with }I = \iota(\mu)\text{}) \\
&= \sum_{l=1}^{2^{M_{\mathrm{col}}}} (\sigma_m^z\sigma_{m'}^z)_{kl}\,(f_{\iota(\mu)})_{l}
   \quad (\because \blkref{finite_sum_with_single_nonzero_term}\text{, since by the preparation the terms with }l \neq k\text{ are }0_{\mathbb{C}}\text{}) \\
&= \left(\sigma_m^z\sigma_{m'}^z\, f_{\iota(\mu)}\right)_{k}
   \quad (\because \blkref{mat_mult}) \\
&= \left(\mu(m)_{\mathbb{C}}\,\mu(m')_{\mathbb{C}}\, f_{\iota(\mu)}\right)_{k}
   \quad (\because \blkref{sigma_z_product_action}) \\
&= \mu(m)_{\mathbb{C}}\,\mu(m')_{\mathbb{C}}\, (f_{\iota(\mu)})_{k}
   \quad (\because \blkref{def_matrix_scalar_multiple}) \\
&= \mu(m)_{\mathbb{C}}\,\mu(m')_{\mathbb{C}}\, 1_{\mathbb{C}}
   \quad (\because \blkref{config_basis_vector_own_component}\text{ with }I = \iota(\mu)\text{}) \\
&= \mu(m)_{\mathbb{C}}\,\mu(m')_{\mathbb{C}}
   \quad (\because \blkref{complex_numbers_form_a_field}\text{: multiplicative identity}).
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: 原文（Typst）に対応ブロックは無い。first_transfer_matrix_pauli_form の証明が「D の対角成分は d(μ)」を、固有ベクトルの等式から f_I の成分を経ずに読んでいたので、成分で述べる主張にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_first_transfer_matrix_pauli_form",
    kind: "claim",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 4 },
    title: { tex: String.raw`V_1 \text{: Pauli-matrix form}` },
    labels: ["first_transfer_matrix_pauli_form"],
    lean: ["Ising2D.first_transfer_matrix_pauli_form"],
    statement: [
      paragraph([
        "The matrix ",
        math(String.raw`V_1 \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " defined by its entries in ",
        ref("def_transfer_matrix"),
        " (with coupling constant ",
        math(String.raw`K_1\in\mathbb{R}_{>0}`),
        ") can be expressed, using the site-wise family of Pauli matrices of ",
        ref("def_site_pauli_matrices"),
        " and the periodic extension of ",
        ref("def_site_pauli_periodic_extension"),
        ", as",
      ]),
      displayMath(
        String.raw`V_1 = \exp\!\left(K_1 \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z\right)
= \exp\!\left(K_1 \left(\sigma_1^z\sigma_2^z + \sigma_2^z\sigma_3^z + \cdots + \sigma_{M_{\mathrm{col}}}^z\sigma_1^z\right)\right)`,
      ),
      paragraph([
        ". The ",
        math(String.raw`\exp`),
        " appearing here is the matrix exponential defined entrywise by a series in ",
        ref("def_exp"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Set ",
        math(String.raw`D := \sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^z\sigma_{m+1}^z \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " (the finite sum of ",
        ref("def_finite_sum_of_matrices"),
        "). For ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ", set ",
        math(String.raw`m^{+} := m+1`),
        " (",
        math(String.raw`m \leq M_{\mathrm{col}}-1`),
        ") and ",
        math(String.raw`m^{+} := 1`),
        " (",
        math(String.raw`m = M_{\mathrm{col}}`),
        "). Then ",
        math(String.raw`m^{+} \in \{1,\dots,M_{\mathrm{col}}\}`),
        "; we have ",
        math(String.raw`\sigma_{m+1}^z = \sigma_{m^{+}}^z`),
        " by ",
        ref("def_site_pauli_periodic_extension"),
        ", and we have ",
        math(String.raw`\mu(m+1) = \mu(m^{+})`),
        " by the periodicity convention ",
        math(String.raw`\mu(M_{\mathrm{col}}+1) := \mu(1)`),
        " of ",
        ref("def_transfer_matrix"),
        ". For ",
        math(String.raw`\mu \in \mathfrak{M}`),
        ", set ",
        math(String.raw`d(\mu) := \sum_{m=1}^{M_{\mathrm{col}}}\mu(m)\mu(m+1) \in \mathbb{R}`),
        ".",
      ]),
      paragraph([
        "Intermediate goal: ",
        math(String.raw`D`),
        " is a diagonal matrix (",
        ref("def_diagonal_matrix"),
        "). Take ",
        math(String.raw`k, l \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " with ",
        math(String.raw`k \neq l`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
D_{kl}
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^z\sigma_{m+1}^z\right)_{kl}
   &&(\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^z\sigma_{m^{+}}^z\right)_{kl}
   &&(\because \sigma_{m+1}^z = \sigma_{m^{+}}^z\text{ applied to each term simultaneously}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}} 0_{\mathbb{C}}
   &&(\because \blkref{site_sigma_z_product_is_diagonal}\text{ applied to each }(m, m^{+})\text{ simultaneously}) \\
&= 0_{\mathbb{C}}
   &&(\because \blkref{finite_sum_of_complex_zeros}).
\end{aligned}`,
      ),
      paragraph([
        "Intermediate goal: the diagonal entries of ",
        math(String.raw`D`),
        ". Take an arbitrary ",
        math(String.raw`\mu \in \mathfrak{M}`),
        " and set ",
        math(String.raw`k := \nu(\iota(\mu))`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
D_{kk}
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^z\sigma_{m+1}^z\right)_{kk}
   &&(\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\sigma_m^z\sigma_{m^{+}}^z\right)_{kk}
   &&(\because \sigma_{m+1}^z = \sigma_{m^{+}}^z\text{ applied to each term simultaneously}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}}\mu(m)_{\mathbb{C}}\,\mu(m^{+})_{\mathbb{C}}
   &&(\because \blkref{site_sigma_z_product_diagonal_entry}\text{ applied to each }(m, m^{+})\text{ simultaneously}) \\
&= \sum_{m=1}^{M_{\mathrm{col}}}\left(\mu(m)\,\mu(m^{+})\right)_{\mathbb{C}}
   &&(\because \blkref{real_inclusion_preserves_product}\text{ applied to each term simultaneously}) \\
&= \left(\sum_{m=1}^{M_{\mathrm{col}}}\mu(m)\,\mu(m^{+})\right)_{\mathbb{C}}
   &&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \left(\sum_{m=1}^{M_{\mathrm{col}}}\mu(m)\,\mu(m+1)\right)_{\mathbb{C}}
   &&(\because \mu(m+1) = \mu(m^{+})\text{ applied to each term simultaneously}) \\
&= d(\mu)_{\mathbb{C}}
   &&(\because d(\mu)\text{: definition}).
\end{aligned}`,
      ),
      paragraph([
        "Intermediate goal: ",
        math(String.raw`K_1 D`),
        " (the ",
        math(String.raw`(K_1)_{\mathbb{C}}`),
        " multiple of ",
        ref("def_matrix_scalar_multiple"),
        ") is also a diagonal matrix, and its diagonal entries are ",
        math(String.raw`(K_1)_{\mathbb{C}}\,d(\mu)_{\mathbb{C}}`),
        ". For ",
        math(String.raw`k \neq l`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(K_1 D)_{kl}
&= (K_1)_{\mathbb{C}}\,D_{kl}
   &&(\because \blkref{def_matrix_scalar_multiple}) \\
&= (K_1)_{\mathbb{C}}\,0_{\mathbb{C}}
   &&(\because \text{the above: }D\text{ is a diagonal matrix}) \\
&= 0_{\mathbb{C}}
   &&(\because \blkref{complex_times_zero_is_zero}),
\end{aligned}`,
      ),
      paragraph([
        "and for ",
        math(String.raw`k = \nu(\iota(\mu))`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(K_1 D)_{kk}
&= (K_1)_{\mathbb{C}}\,D_{kk}
   &&(\because \blkref{def_matrix_scalar_multiple}) \\
&= (K_1)_{\mathbb{C}}\,d(\mu)_{\mathbb{C}}
   &&(\because \text{the above diagonal entries of }D\text{}).
\end{aligned}`,
      ),
      paragraph([
        "By ",
        math(String.raw`\nu`),
        " of ",
        ref("def_kronecker"),
        ", ",
        ref("config_numbering_equals_kronecker_numbering"),
        ", and ",
        ref("row_configuration_numbering_bijective"),
        ", every ",
        math(String.raw`k \in \{1,\dots,2^{M_{\mathrm{col}}}\}`),
        " can be written in the form ",
        math(String.raw`\nu(\iota(\mu))`),
        ".",
      ]),
      paragraph([
        "Intermediate goal: agreement of the entries. Take arbitrary ",
        math(String.raw`\mu,\mu' \in \mathfrak{M}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\left(\exp(K_1 D)\right)_{\mathrm{ord}(\mu),\mathrm{ord}(\mu')}
&= \left(\exp(K_1 D)\right)_{\nu(\iota(\mu)),\nu(\iota(\mu'))}
  &&(\because \blkref{config_numbering_equals_kronecker_numbering}) \\
&= \begin{cases}
\exp\!\left((K_1)_{\mathbb{C}}\,d(\mu)_{\mathbb{C}}\right) & (\nu(\iota(\mu)) = \nu(\iota(\mu'))) \\
0_{\mathbb{C}} & (\nu(\iota(\mu)) \neq \nu(\iota(\mu')))
\end{cases}
  &&(\because \blkref{exp_of_diagonal_matrix}\text{ applied to the above diagonal matrix }K_1 D\text{ and its diagonal entries}) \\
&= \begin{cases}
\exp\!\left((K_1\,d(\mu))_{\mathbb{C}}\right) & (\nu(\iota(\mu)) = \nu(\iota(\mu'))) \\
0_{\mathbb{C}} & (\nu(\iota(\mu)) \neq \nu(\iota(\mu')))
\end{cases}
  &&(\because \blkref{real_inclusion_preserves_product}) \\
&= \begin{cases}
\left(\exp\!\left(K_1 d(\mu)\right)\right)_{\mathbb{C}} & (\nu(\iota(\mu)) = \nu(\iota(\mu'))) \\
0_{\mathbb{C}} & (\nu(\iota(\mu)) \neq \nu(\iota(\mu')))
\end{cases}
  &&(\because \blkref{complex_exp_of_real_argument}) \\
&= \begin{cases}
\left(\exp\!\left(K_1 d(\mu)\right)\right)_{\mathbb{C}} & (\mathrm{ord}(\mu) = \mathrm{ord}(\mu')) \\
0_{\mathbb{C}} & (\mathrm{ord}(\mu) \neq \mathrm{ord}(\mu'))
\end{cases}
  &&(\because \blkref{config_numbering_equals_kronecker_numbering}) \\
&= \delta_{\mu=\mu'}\exp\!\left(K_1\sum_{m=1}^{M_{\mathrm{col}}}\mu(m)\mu(m+1)\right)
  &&(\because \blkref{row_configuration_numbering_bijective}\text{: by injectivity, }\mathrm{ord}(\mu)=\mathrm{ord}(\mu')\iff\mu=\mu'\text{. For }\mu\neq\mu'\text{, the equality }0\cdot\exp(\cdots)=0\text{ is }\blkref{real_zero_times_is_zero}) \\
&= (V_1)_{\mathrm{ord}(\mu),\mathrm{ord}(\mu')}
  &&(\because \blkref{def_transfer_matrix})
\end{aligned}`,
      ),
      paragraph([
        "By the surjectivity in ",
        ref("row_configuration_numbering_bijective"),
        ", every pair of row and column indices ",
        math(String.raw`(k,l)\in\{1,\dots,2^{M_{\mathrm{col}}}\}^2`),
        " can be written in the form ",
        math(String.raw`(\mathrm{ord}(\mu),\mathrm{ord}(\mu'))`),
        ". Hence all entries agree, and ",
        math(String.raw`V_1 = \exp(K_1 D)`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。" +
          "旧 <def_first_transfer_matrix_pauli>（V_1 をパウリ行列で定義していたブロック）と旧 <V1_component_equals_pauli>（成分定義との一致の主張）を統合した。" +
          "証明は旧 <V1_component_equals_pauli> の証明を、成分の番号を ord で指す形に直したものである。",
        "原文の V_1 の定義は exp(√-1 K_1 (σ^z_1σ^z_2 + ⋯ + σ^z_Mσ^z_1)) と虚数単位を含んでいたが、これは誤りなので K_1 に訂正済みである。Y_m Z_{m+1} = -√-1 σ^z_mσ^z_{m+1} なので、虚数単位は Jordan--Wigner 置換から生じる。",
        "M=2,3,4 と複数の K_1 について、成分定義の V_1 とパウリ表示の V_1 が残差 0.00e+00 で一致することを確認した（sagemath/check/043_claim_transfer_matrix_bridge/check_01_V1_bridge.sage）。",
        "2026-11-02: sigma_z_diagonal_action を 4 つの主張に分けたのに合わせ、「D は基底 (f_I) に関して対角行列で、対角成分は d(μ)」を、site_sigma_z_product_is_diagonal・site_sigma_z_product_diagonal_entry と有限和の成分（finite_sum_of_matrices_entrywise）から成分で示す鎖にした。" +
          "D f_{ι(μ)} の固有ベクトルの鎖は使われなくなったので外した。K_1 と d(μ) を ℂ へ送る写像（inclusion_rr_to_cc）と、複素数の exp と実数の exp の一致（complex_exp_of_real_argument）を鎖に書いた。",
      ],
    },
  },
  {
    id: "transfer_matrix_000g_definition_positive_coupling_tanh",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    title: { text: "Hyperbolic tangent on positive coupling constants" },
    labels: ["def_positive_coupling_tanh"],
    lean: ["Ising2D.tanh_pos", "Ising2D.positive_coupling_tanh_lt_one"],
    statement: [
      paragraph([
        "We use the hyperbolic cosine and hyperbolic sine of ",
        ref("def_cosh_sinh"),
        ". Let ",
        math(String.raw`K\in\mathbb{R}_{>0}`),
        " be a positive coupling constant used in this Ising model. Then we set",
      ]),
      displayMath(String.raw`\tanh K:=\frac{\sinh K}{\cosh K}\in\{y\in\mathbb{R}\mid 0<y<1\}`),
      paragraph(["We verify below that the right-hand side is an element of the specified set."]),
    ],
    proof: [
      paragraph(["We use (3) of ", ref("cosh_sinh_basic_properties"), " in the following line."]),
      displayMath(String.raw`\begin{aligned}
\cosh K&>\sinh K>0
&&(\because\ \blkref{cosh_sinh_basic_properties}\text{, (3)})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\cosh K>0
&\Longrightarrow \cosh K\ne0
&&(\because\ \mathbb{R}\text{: a positive element is nonzero})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K\in\mathbb{R}_{>0}
&\Longrightarrow K\in\mathbb{R}
&&(\because\ \mathbb{R}_{>0}\subset\mathbb{R})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K\in\mathbb{R}
&\Longrightarrow \sinh K,\cosh K\in\mathbb{R}
&&(\because\ \blkref{def_cosh_sinh})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\sinh K,\cosh K\in\mathbb{R}\ \land\ \cosh K\ne0
&\Longrightarrow \frac{\sinh K}{\cosh K}\in\mathbb{R}
&&(\because\ \mathbb{R}\text{: closedness under division by nonzero elements})
\end{aligned}`),
      paragraph(["The positivity of the defined quotient of real numbers is"]),
      displayMath(String.raw`\begin{aligned}
\tanh K
&=\frac{\sinh K}{\cosh K}
&&(\because\ \tanh\ \text{: definition})\\
&>0
&&(\because\ \sinh K>0\ \text{and}\ \cosh K>0\text{; }\blkref{real_inverse_of_positive_is_positive}\text{, }\blkref{real_product_of_positives_is_positive})
\end{aligned}`),
      paragraph(["The upper estimate is"]),
      displayMath(String.raw`\begin{aligned}
\tanh K
&=\frac{\sinh K}{\cosh K}
&&(\because\ \tanh\ \text{: definition})\\
&<\frac{\cosh K}{\cosh K}
&&(\because\ \sinh K<\cosh K\ \text{and}\ \cosh K>0)\\
&=1
&&(\because\ \cosh K\ne0)
\end{aligned}`),
      paragraph([
        ". From the above, ",
        math(String.raw`\tanh K\in\{y\in\mathbb{R}\mid 0<y<1\}`),
        ", and the well-definedness is confirmed. Since this item takes, on the positive real numbers, the quotient of hyperbolic functions defined from the real exponential function, it is a preliminary definition at which we move from finite computations with complex matrices to real analysis.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "第一の双対結合定数を定める前提として、このイジング模型で用いる正の結合定数に対する双曲線正接を、値域を余域へ含めた一つの定義として独立させた。数学的道具立ての既存分類・節境界は変更していない。",
      ],
    },
  },
  {
    id: "transfer_matrix_000h_definition_real_logarithm_positive",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    title: { text: "Real logarithm on positive real numbers" },
    labels: ["def_real_logarithm_positive"],
    lean: ["Ising2D.real_exp_log_and_log_exp"],
    statement: [
      paragraph([
        "Consider the real exp of ",
        ref("def_scalar_exp"),
        ". By ",
        ref("real_exp_positive"),
        " and ",
        ref("real_exp_strictly_increasing"),
        ", ",
        math(String.raw`\exp:\mathbb{R}\longrightarrow\mathbb{R}_{>0}`),
        " is a strictly increasing injection. That it is surjective is used as a standard fact of real analysis (continuity and the intermediate value theorem). We call its inverse map the real logarithm on positive real numbers and write it as",
      ]),
      displayMath(String.raw`\log:\mathbb{R}_{>0}\longrightarrow\mathbb{R}`),
      paragraph([
        ". Therefore, for any ",
        math(String.raw`y\in\mathbb{R}_{>0}`),
        " and ",
        math(String.raw`x\in\mathbb{R}`),
        ",",
      ]),
      displayMath(String.raw`\exp(\log y)=y,\qquad \log(\exp x)=x`),
      paragraph([
        "hold (definition of the inverse map). (Escape to ",
        math(String.raw`\mathbb R`),
        " via the real logarithm.) Since this item uses the bijectivity of the real exponential function and the real logarithm, it is a preliminary definition at which we move from finite computations with complex matrices to real analysis.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "第一の双対結合定数を定める前提として、正の実数上の実対数と、0<y<1 なら log y<0 となる符号性を一つの独立定義として置いた。数学的道具立ての既存分類・節境界は変更していない。",
        "2026-11-02: 1 ブロック 1 主張に従い、定義の中で述べていた「log の狭義単調増加」と「0<y<1 なら log y<0」を、主張 real_log_strictly_increasing・real_log_negative_below_one へ分けた。狭義単調増加は証明なしで述べていたので、exp の狭義単調増加からの背理法の証明を付けた。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_real_log_strictly_increasing",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    title: { text: "The real logarithm on positive real numbers is strictly increasing" },
    labels: ["real_log_strictly_increasing"],
    lean: ["Ising2D.real_log_strictly_increasing"],
    statement: [
      paragraph([
        "For the real logarithm of ",
        ref("def_real_logarithm_positive"),
        ", if ",
        math(String.raw`u,v\in\mathbb{R}_{>0}`),
        " satisfy ",
        math(String.raw`u<v`),
        ", then ",
        math(String.raw`\log u<\log v`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "(Escape to ",
        math(String.raw`\mathbb R`),
        " via the real logarithm.) Let ",
        math(String.raw`u,v\in\mathbb{R}_{>0}`),
        " with ",
        math(String.raw`u<v`),
        ". By ",
        ref("def_real_logarithm_positive"),
        ", ",
        math(String.raw`\log u,\log v\in\mathbb{R}`),
        ". Assume that ",
        math(String.raw`\log u<\log v`),
        " does not hold. By the trichotomy of the order of ",
        math(String.raw`\mathbb{R}`),
        ", either ",
        math(String.raw`\log v<\log u`),
        " or ",
        math(String.raw`\log v=\log u`),
        ".",
      ]),
      paragraph(["The case ", math(String.raw`\log v<\log u`), "."]),
      displayMath(String.raw`\begin{aligned}
v
&=\exp(\log v)
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\exp(\log y)=y\right)\\
&<\exp(\log u)
&&\left(\because\ \log v<\log u\text{ and }\blkref{real_exp_strictly_increasing}\right)\\
&=u
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\exp(\log y)=y\right)
\end{aligned}`),
      paragraph([
        "This is incompatible with ",
        math(String.raw`u<v`),
        " (",
        ref("real_less_than_is_asymmetric"),
        ").",
      ]),
      paragraph(["The case ", math(String.raw`\log v=\log u`), "."]),
      displayMath(String.raw`\begin{aligned}
v
&=\exp(\log v)
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\exp(\log y)=y\right)\\
&=\exp(\log u)
&&\left(\because\ \log v=\log u\right)\\
&=u
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\exp(\log y)=y\right)
\end{aligned}`),
      paragraph([
        "This is incompatible with ",
        math(String.raw`u<v`),
        " (irreflexivity of the order of ",
        math(String.raw`\mathbb{R}`),
        "). Both cases lead to a contradiction, so ",
        math(String.raw`\log u<\log v`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: def_real_logarithm_positive の定義の中で証明なしに述べていた「狭義単調増加な全単射の逆写像も狭義単調増加」を、この主張として分け、exp の狭義単調増加からの背理法で示した。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_real_log_negative_below_one",
    kind: "claim",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    title: { text: "The real logarithm of a positive real number less than 1 is negative" },
    labels: ["real_log_negative_below_one"],
    lean: ["Ising2D.real_log_negative_below_one"],
    statement: [
      paragraph([
        "For the real logarithm of ",
        ref("def_real_logarithm_positive"),
        ", if ",
        math(String.raw`y\in\mathbb{R}`),
        " satisfies ",
        math(String.raw`0<y<1`),
        ", then ",
        math(String.raw`\log y<0`),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "(Escape to ",
        math(String.raw`\mathbb R`),
        " via the real logarithm.) Let ",
        math(String.raw`y\in\mathbb{R}`),
        " with ",
        math(String.raw`0<y<1`),
        ". From ",
        math(String.raw`0<y`),
        " and ",
        math(String.raw`0<1`),
        " (", ref("real_zero_less_than_one"), ")",
        " we have ",
        math(String.raw`y,1\in\mathbb{R}_{>0}`),
        ", and by ",
        ref("def_real_logarithm_positive"),
        ", ",
        math(String.raw`\log y,\log 1\in\mathbb{R}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\log y
&<\log 1
&&\left(\because\ y<1\text{ and }\blkref{real_log_strictly_increasing}\right)\\
&=\log(\exp 0)
&&\left(\because\ \blkref{scalar_exp_zero}\right)\\
&=0
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\log(\exp x)=x\right)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-02: def_real_logarithm_positive の定義の中に置いていた「0<y<1 なら log y<0」とその証明を、この主張として分けた。log の狭義単調増加の根拠を、新しい主張 real_log_strictly_increasing への参照にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_000i_definition_first_dual_coupling_constant",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    title: { text: "First dual coupling constant" },
    labels: ["def_first_dual_coupling_constant"],
    lean: ["Ising2D.first_dual_coupling_constant_pos"],
    statement: [
      paragraph([
        "Take the positive coupling constant ",
        math(String.raw`K_1\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_partition_function_2d_ising"),
        ". Using the hyperbolic tangent of ",
        ref("def_positive_coupling_tanh"),
        " and the real logarithm of ",
        ref("def_real_logarithm_positive"),
        ", we define the first dual coupling constant by",
      ]),
      displayMath(String.raw`K_1^*:=-\frac{1}{2}\log(\tanh K_1)\in\mathbb{R}_{>0}`),
      paragraph([". We verify below that the right-hand side is defined and that it is positive."]),
    ],
    proof: [
      paragraph([
        "(Escape to ",
        math(String.raw`\mathbb{R}`),
        " via the real logarithm.) This proof uses the real-valued hyperbolic tangent and real logarithm, and the order of the real numbers. Below we check the membership and the sign of each quantity, one step at a time.",
      ]),
      displayMath(String.raw`\begin{aligned}
K_1\in\mathbb{R}_{>0}
&\Longrightarrow 0<\tanh K_1<1
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0<\tanh K_1
&\Longrightarrow \tanh K_1\in\mathbb{R}_{>0}
&&\left(\because\ \mathbb{R}_{>0}\text{ by definition}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\tanh K_1\in\mathbb{R}_{>0}
&\Longrightarrow \log(\tanh K_1)\in\mathbb{R}
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\log:\mathbb{R}_{>0}\to\mathbb{R}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0<\tanh K_1<1
&\Longrightarrow \log(\tanh K_1)<0
&&\left(\because\ \blkref{real_log_negative_below_one}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\frac{1}{2}&\in\mathbb{R}
&&\left(\because\ \mathbb{R}\text{ is a field and is closed under inverses and negation}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\frac{1}{2}&<0
&&\left(\because\ \mathbb{R}\text{: comparison of fractions}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\frac{1}{2}\in\mathbb{R}\ \land\ \log(\tanh K_1)\in\mathbb{R}
&\Longrightarrow -\frac{1}{2}\log(\tanh K_1)\in\mathbb{R}
&&\left(\because\ \mathbb{R}\text{: closedness under multiplication}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\frac{1}{2}<0\ \land\ \log(\tanh K_1)<0
&\Longrightarrow -\frac{1}{2}\log(\tanh K_1)>0
&&\left(\because\ \text{the product of two negative real numbers is positive}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_1^*&=-\frac{1}{2}\log(\tanh K_1)
&&\left(\because\ K_1^*\text{ by definition}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_1^*=-\frac{1}{2}\log(\tanh K_1)\ \land\ -\frac{1}{2}\log(\tanh K_1)\in\mathbb{R}
&\Longrightarrow K_1^*\in\mathbb{R}
&&\left(\because\ \text{substitution of equal objects in membership}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_1^*=-\frac{1}{2}\log(\tanh K_1)\ \land\ -\frac{1}{2}\log(\tanh K_1)>0
&\Longrightarrow K_1^*>0
&&\left(\because\ \text{replacing the left-hand side by an equal real number}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_1^*\in\mathbb{R}\ \land\ K_1^*>0
&\Longrightarrow K_1^*\in\mathbb{R}_{>0}
&&\left(\because\ \mathbb{R}_{>0}\text{ by definition}\right)
\end{aligned}`),
      paragraph(["Hence the first dual coupling constant is determined as a positive real number."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧来の複合定義から、第一の双対結合定数の定義と正値性だけを独立させた。二つの双対関係、第二の双対結合定数、双曲線関数の略記、およびそれらの正値性には進んでいない。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照先を分配関数の定義の結合定数にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_000k_definition_second_dual_coupling_constant",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 1 },
    title: { text: "Second dual coupling constant" },
    labels: ["def_second_dual_coupling_constant"],
    lean: ["Ising2D.Kstar", "Ising2D.IsingParam.K2star", "Ising2D.Kstar_pos"],
    statement: [
      paragraph([
        "Take the positive coupling constant ",
        math(String.raw`K_2\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_partition_function_2d_ising"),
        ". Using the hyperbolic tangent of ",
        ref("def_positive_coupling_tanh"),
        " and the real logarithm of ",
        ref("def_real_logarithm_positive"),
        ", we define the second dual coupling constant by",
      ]),
      displayMath(String.raw`K_2^*:=-\frac{1}{2}\log(\tanh K_2)\in\mathbb{R}_{>0}`),
      paragraph([". We verify below that the right-hand side is defined and that it is positive."]),
    ],
    proof: [
      paragraph([
        "(Escape to ",
        math(String.raw`\mathbb{R}`),
        " via the real logarithm.) This proof uses the real-valued hyperbolic tangent and real logarithm, and the order of the real numbers. Below we check the membership and the sign of each quantity, one step at a time.",
      ]),
      displayMath(String.raw`\begin{aligned}
K_2\in\mathbb{R}_{>0}
&\Longrightarrow 0<\tanh K_2<1
&&\left(\because\ \blkref{def_positive_coupling_tanh}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0<\tanh K_2
&\Longrightarrow \tanh K_2\in\mathbb{R}_{>0}
&&\left(\because\ \mathbb{R}_{>0}\text{ by definition}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\tanh K_2\in\mathbb{R}_{>0}
&\Longrightarrow \log(\tanh K_2)\in\mathbb{R}
&&\left(\because\ \blkref{def_real_logarithm_positive}\text{: }\log:\mathbb{R}_{>0}\to\mathbb{R}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
0<\tanh K_2<1
&\Longrightarrow \log(\tanh K_2)<0
&&\left(\because\ \blkref{real_log_negative_below_one}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\frac{1}{2}&\in\mathbb{R}
&&\left(\because\ \mathbb{R}\text{ is a field and is closed under inverses and negation}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\frac{1}{2}&<0
&&\left(\because\ \mathbb{R}\text{: comparison of fractions}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\frac{1}{2}\in\mathbb{R}\ \land\ \log(\tanh K_2)\in\mathbb{R}
&\Longrightarrow -\frac{1}{2}\log(\tanh K_2)\in\mathbb{R}
&&\left(\because\ \mathbb{R}\text{: closedness under multiplication}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
-\frac{1}{2}<0\ \land\ \log(\tanh K_2)<0
&\Longrightarrow -\frac{1}{2}\log(\tanh K_2)>0
&&\left(\because\ \text{the product of two negative real numbers is positive}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_2^*&=-\frac{1}{2}\log(\tanh K_2)
&&\left(\because\ K_2^*\text{ by definition}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_2^*=-\frac{1}{2}\log(\tanh K_2)\ \land\ -\frac{1}{2}\log(\tanh K_2)\in\mathbb{R}
&\Longrightarrow K_2^*\in\mathbb{R}
&&\left(\because\ \text{substitution of equal objects in membership}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_2^*=-\frac{1}{2}\log(\tanh K_2)\ \land\ -\frac{1}{2}\log(\tanh K_2)>0
&\Longrightarrow K_2^*>0
&&\left(\because\ \text{replacing the left-hand side by an equal real number}\right)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
K_2^*\in\mathbb{R}\ \land\ K_2^*>0
&\Longrightarrow K_2^*\in\mathbb{R}_{>0}
&&\left(\because\ \mathbb{R}_{>0}\text{ by definition}\right)
\end{aligned}`),
      paragraph(["Hence the second dual coupling constant is determined as a positive real number."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "旧来の複合定義から、第二の双対結合定数の定義と正値性だけを独立させた。第二の双対関係、双曲線関数の略記、およびそれらの正値性には進んでいない。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照先を分配関数の定義の結合定数にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_000m_definition_indexed_hyperbolic_abbreviations",
    kind: "definition",
    origin: { path: "_old/typst/parts/004_転送行列/000_definition_転送行列の記号の定義.typ", ordinal: 1 },
    title: { text: "Indexed shorthand for hyperbolic functions" },
    labels: ["def_indexed_hyperbolic_abbreviations"],
    lean: ["Ising2D.indexedHyperbolicAbbreviations", "Ising2D.IndexedHyperbolicAbbreviations"],
    statement: [
      paragraph([
        "For the positive coupling constants ",
        math(String.raw`K_1,K_2\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_partition_function_2d_ising"),
        " and the dual coupling constants ",
        math(String.raw`K_1^*,K_2^*`),
        " defined in ",
        ref("def_first_dual_coupling_constant"),
        " and ",
        ref("def_second_dual_coupling_constant"),
        ", we define the following shorthand for each ",
        math(String.raw`i\in\{1,2\}`),
        ".",
      ]),
      list([
        [
          math(String.raw`c_i := \cosh 2K_i,\quad s_i := \sinh 2K_i,\quad c_i^* := \cosh 2K_i^*,\quad s_i^* := \sinh 2K_i^*`),
        ],
      ]),
      paragraph([
        "The hyperbolic cosine and hyperbolic sine on the right-hand sides are the real-valued functions defined in ",
        ref("def_cosh_sinh"),
        ". Therefore, for each ",
        math(String.raw`i\in\{1,2\}`),
        ", ",
        math(String.raw`c_i,s_i,c_i^*,s_i^*\in\mathbb{R}`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "残余複合定義から双曲線関数の添字つき略記だけを独立した定義へ分離した。略記の正値性は <indexed_hyperbolic_abbreviations_positive> へ分離した。",
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。参照先を分配関数の定義の結合定数にした。",
      ],
    },
  },
  {
    id: "bridge_005_definition_two_by_two_transfer_matrix",
    kind: "definition",
    title: { tex: String.raw`2\times 2 \text{ transfer matrix } A` },
    labels: ["def_two_by_two_transfer_matrix"],
    lean: ["Ising2D.twoByTwo"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_2 \in \mathbb{R}_{>0}`),
        ". In this definition, a real number ",
        math(String.raw`a`),
        " written as an entry of a complex matrix is shorthand for its image ",
        math(String.raw`a_{\mathbb{C}}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        ". Define ",
        math(String.raw`A \in \mathrm{Mat}(2,\mathbb{C})`),
        " by",
      ]),
      displayMath(
        String.raw`A := \begin{pmatrix} \exp(K_2) & \exp(-K_2) \\ \exp(-K_2) & \exp(K_2) \end{pmatrix}`,
      ),
      paragraph([
        "(that is, ",
        math(String.raw`A_{ij} = \exp(K_2\,\varsigma_i\,\varsigma_j)`),
        " with ",
        math(String.raw`\varsigma_1 := +1,\ \varsigma_2 := -1`),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-12-13: 主張 two_by_two_transfer_identity の主張の中の := を、ほかのブロックが使うので定義のブロックへ移した。",
      ],
    },
  },
  {
    id: "bridge_005_claim_two_by_two_transfer_identity",
    kind: "claim",
    origin: { path: "structured-latex/content/010_transfer_matrix_bridge.ts", ordinal: 7 },
    title: { tex: String.raw`2\times 2 \text{ transfer-matrix identity}` },
    labels: ["two_by_two_transfer_identity"],
    lean: ["Ising2D.two_by_two_transfer_identity"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`K_2 \in \mathbb{R}_{>0}`),
        ", and use ",
        math(String.raw`K_2^* = -\tfrac{1}{2}\log(\tanh K_2)`),
        " from ",
        ref("def_second_dual_coupling_constant"),
        " and ",
        math(String.raw`s_2 = \sinh 2K_2`),
        " from ",
        ref("def_indexed_hyperbolic_abbreviations"),
        ". In this claim, a real number ",
        math(String.raw`a`),
        " written as an entry of a complex matrix is shorthand for its image ",
        math(String.raw`a_{\mathbb{C}}`),
        " under ",
        ref("inclusion_rr_to_cc"),
        ", and the product ",
        math(String.raw`aX`),
        " of a real number ",
        math(String.raw`a`),
        " and a complex matrix ",
        math(String.raw`X`),
        " is shorthand for the scalar multiple ",
        math(String.raw`a_{\mathbb{C}}X`),
        " of ",
        ref("def_matrix_scalar_multiple"),
        " (in the proof we write ",
        math(String.raw`a_{\mathbb{C}}`),
        " explicitly). For this ",
        math(String.raw`K_2`),
        ", with ",
        math(String.raw`A \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_two_by_two_transfer_matrix"),
        ",",
      ]),
      displayMath(String.raw`A = (2 s_2)^{1/2}\exp\!\left(K_2^*\,\sigma^x\right)`),
      paragraph([
        "holds. Here ",
        math(String.raw`(2s_2)^{1/2}`),
        " is the nonnegative square root ",
        math(String.raw`\sqrt{2s_2}^{\,(\mathbb{R}_{\ge 0})}`),
        " (",
        ref("definition_of_sqrt_r_positive"),
        ") of the positive real number ",
        math(String.raw`2s_2`),
        " (",
        ref("indexed_hyperbolic_abbreviations_positive"),
        "), ",
        math(String.raw`\sigma^x`),
        " is the Pauli matrix of ",
        ref("def_pauli_matrices"),
        ", and ",
        math(String.raw`\exp`),
        " is the matrix exp of ",
        ref("def_exp"),
        " (1).",
      ]),
    ],
    proof: [
      paragraph([
        "We first set up the notation used in the proof. Let ",
        math(String.raw`I := I_{\mathrm{Mat}(2,\mathbb{C})}`),
        " (",
        ref("def_identity_matrix"),
        " with ",
        math(String.raw`n = 2`),
        "), let ",
        math(String.raw`\tau \in \mathbb{R}`),
        ", and put ",
        math(String.raw`B_\tau := \tau_{\mathbb{C}}\,\sigma^x \in \mathrm{Mat}(2,\mathbb{C})`),
        ". For ",
        math(String.raw`m \in \mathbb{Z}_{\ge 0}`),
        ", define ",
        math(String.raw`b^{(m)} \in \mathrm{Mat}(2,\mathbb{C})`),
        " by ",
        math(String.raw`b^{(m)} := I`),
        " if ",
        math(String.raw`m`),
        " is even and ",
        math(String.raw`b^{(m)} := \sigma^x`),
        " if it is odd, and define the real numbers ",
        math(String.raw`\beta^{(m)}_{ij} \in \mathbb{R}\ (i, j \in \{1,2\})`),
        " by",
      ]),
      displayMath(
        String.raw`\beta^{(m)}_{11} = \beta^{(m)}_{22} := \frac{1 + (-1)^m}{2},
\qquad
\beta^{(m)}_{12} = \beta^{(m)}_{21} := \frac{1 - (-1)^m}{2}`,
      ),
      paragraph([
        ". From the entries of ",
        math(String.raw`\sigma^x`),
        " in ",
        ref("def_pauli_matrices"),
        " and from ",
        math(String.raw`I_{ij} = \delta_{ij}`),
        " in ",
        ref("def_identity_matrix"),
        " and ",
        ref("def_kronecker_delta"),
        ", we have ",
        math(String.raw`(b^{(m)})_{ij} = \bigl(\beta^{(m)}_{ij}\bigr)_{\mathbb{C}}`),
        ". Writing out the 4 cases, using the shorthand ",
        math(String.raw`1_{\mathbb{C}} = (1)_{\mathbb{C}}`),
        " and ",
        math(String.raw`0_{\mathbb{C}} = (0)_{\mathbb{C}}`),
        " of ",
        ref("inclusion_rr_to_cc"),
        ", we get",
      ]),
      displayMath(
        String.raw`\begin{array}{c|cc}
 & i = j & i \ne j \\ \hline
m\ \text{even} & (b^{(m)})_{ij} = I_{ij} = \delta_{ij} = 1_{\mathbb{C}} = (1)_{\mathbb{C}} = \bigl(\beta^{(m)}_{ij}\bigr)_{\mathbb{C}} & (b^{(m)})_{ij} = I_{ij} = \delta_{ij} = 0_{\mathbb{C}} = (0)_{\mathbb{C}} = \bigl(\beta^{(m)}_{ij}\bigr)_{\mathbb{C}} \\
m\ \text{odd} & (b^{(m)})_{ij} = (\sigma^x)_{ij} = 0_{\mathbb{C}} = (0)_{\mathbb{C}} = \bigl(\beta^{(m)}_{ij}\bigr)_{\mathbb{C}} & (b^{(m)})_{ij} = (\sigma^x)_{ij} = 1_{\mathbb{C}} = (1)_{\mathbb{C}} = \bigl(\beta^{(m)}_{ij}\bigr)_{\mathbb{C}}
\end{array}`,
      ),
      paragraph([
        ". For ",
        math(String.raw`x \in \mathbb{R}`),
        " and ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        ", put ",
        math(String.raw`E_N(x) := \sum_{m=0}^{N}\frac{x^m}{m!} \in \mathbb{R}`),
        " (the partial sum of ",
        ref("scalar_exp_is_limit_of_partial_sums"),
        "). Further, put ",
        math(String.raw`t := \tanh K_2 \in \mathbb{R}`),
        ", ",
        math(String.raw`r := \sqrt{t}^{\,(\mathbb{R}_{\ge 0})} \in \mathbb{R}_{\ge 0}`),
        ", and ",
        math(String.raw`q := (2s_2)^{1/2} = \sqrt{2s_2}^{\,(\mathbb{R}_{\ge 0})} \in \mathbb{R}_{\ge 0}`),
        ". By ",
        ref("def_positive_coupling_tanh"),
        ", ",
        math(String.raw`0 < t < 1`),
        ", and by ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`r^2 = t`),
        " and ",
        math(String.raw`q^2 = 2s_2`),
        ". If ",
        math(String.raw`r = 0`),
        ", then ",
        math(String.raw`t = r^2 = 0`),
        ", contradicting ",
        math(String.raw`0 < t`),
        "; hence ",
        math(String.raw`r > 0`),
        ". By ",
        ref("def_second_dual_coupling_constant"),
        ", ",
        math(String.raw`K_2^* \in \mathbb{R}_{>0}`),
        ", so ",
        ref("indexed_hyperbolic_abbreviations_positive"),
        " applies, and from ",
        math(String.raw`s_2 > 0`),
        " we get ",
        math(String.raw`2s_2 > 0`),
        " (by ",
        ref("real_product_of_positives_is_positive"),
        ", ",
        ref("real_zero_less_than_two"),
        "), and hence likewise ",
        math(String.raw`q > 0`),
        ". Finally, for ",
        math(String.raw`x, y \in \mathbb{R}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
x_{\mathbb{C}} - y_{\mathbb{C}}
&= x_{\mathbb{C}} + \bigl(-y_{\mathbb{C}}\bigr)
&&(\because \blkref{def_complex_difference}) \\
&= x_{\mathbb{C}} + (-1_{\mathbb{C}})\,y_{\mathbb{C}}
&&(\because \blkref{multiply_by_minus_one}) \\
&= x_{\mathbb{C}} + (-1)_{\mathbb{C}}\,y_{\mathbb{C}}
&&(\because \blkref{inclusion_rr_to_cc}\ \text{:}\ -1_{\mathbb{C}} = \iota_{\mathbb{R}\to\mathbb{C}}(-1) = (-1)_{\mathbb{C}}) \\
&= x_{\mathbb{C}} + \bigl((-1)\,y\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \bigl(x + (-1)\,y\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}\ \text{applied to 2 terms}) \\
&= \bigl(x + (-y)\bigr)_{\mathbb{C}}
&&(\because \blkref{real_minus_one_times_is_negation}) \\
&= (x - y)_{\mathbb{C}}
&&(\because \text{the arithmetic operations of real numbers})
\end{aligned}`,
      ),
      paragraph(["."]),
      paragraph([
        "Intermediate goal: the powers ",
        math(String.raw`B_\tau^{\,m} = (\tau^m)_{\mathbb{C}}\,b^{(m)}`),
        " of ",
        math(String.raw`B_\tau`),
        ". We show ",
        math(String.raw`B_\tau^{\,2p} = (\tau^{2p})_{\mathbb{C}}\,I`),
        " and ",
        math(String.raw`B_\tau^{\,2p+1} = (\tau^{2p+1})_{\mathbb{C}}\,\sigma^x`),
        " for ",
        math(String.raw`p \in \mathbb{Z}_{\ge 0}`),
        " by induction on ",
        math(String.raw`p`),
        ". The powers are those of ",
        ref("def_exp"),
        " (1): ",
        math(String.raw`A^0 := I,\ A^{m+1} := A^m A`),
        ". The even power for ",
        math(String.raw`p = 0`),
        " is",
      ]),
      displayMath(
        String.raw`\begin{aligned}
B_\tau^{\,0}
&= I
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^0 := I) \\
&= 1_{\mathbb{C}}\,I
&&(\because \blkref{scalar_multiple_by_one}) \\
&= (\tau^{0})_{\mathbb{C}}\,I
&&(\because \tau^0 = 1)
\end{aligned}`,
      ),
      paragraph([
        ". Assuming ",
        math(String.raw`B_\tau^{\,2p} = (\tau^{2p})_{\mathbb{C}}\,I`),
        ", we have",
      ]),
      displayMath(
        String.raw`\begin{aligned}
B_\tau^{\,2p+1}
&= B_\tau^{\,2p}\,B_\tau
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A) \\
&= \bigl((\tau^{2p})_{\mathbb{C}}\,I\bigr)\,B_\tau
&&(\because \text{induction hypothesis}) \\
&= \bigl((\tau^{2p})_{\mathbb{C}}\,I\bigr)\bigl(\tau_{\mathbb{C}}\,\sigma^x\bigr)
&&(\because B_\tau\ \text{by definition}) \\
&= (\tau^{2p})_{\mathbb{C}}\bigl(I\,(\tau_{\mathbb{C}}\,\sigma^x)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= (\tau^{2p})_{\mathbb{C}}\bigl(\tau_{\mathbb{C}}\,\sigma^x\bigr)
&&(\because \blkref{identity_matrix_is_left_unit_of_mat_mult}) \\
&= \bigl((\tau^{2p})_{\mathbb{C}}\,\tau_{\mathbb{C}}\bigr)\sigma^x
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= (\tau^{2p}\,\tau)_{\mathbb{C}}\,\sigma^x
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= (\tau^{2p+1})_{\mathbb{C}}\,\sigma^x
&&(\because \text{powers of real numbers:}\ \tau^{k}\tau = \tau^{k+1})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
B_\tau^{\,2p+2}
&= B_\tau^{\,2p+1}\,B_\tau
&&(\because \blkref{def_exp}\ (1)\ \text{:}\ A^{m+1} := A^m A) \\
&= \bigl((\tau^{2p+1})_{\mathbb{C}}\,\sigma^x\bigr)\,B_\tau
&&(\because \text{the preceding equation}) \\
&= \bigl((\tau^{2p+1})_{\mathbb{C}}\,\sigma^x\bigr)\bigl(\tau_{\mathbb{C}}\,\sigma^x\bigr)
&&(\because B_\tau\ \text{by definition}) \\
&= (\tau^{2p+1})_{\mathbb{C}}\bigl(\sigma^x\,(\tau_{\mathbb{C}}\,\sigma^x)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_left_factor}) \\
&= (\tau^{2p+1})_{\mathbb{C}}\bigl(\tau_{\mathbb{C}}\,(\sigma^x\sigma^x)\bigr)
&&(\because \blkref{scalar_multiple_factors_out_of_right_factor}) \\
&= (\tau^{2p+1})_{\mathbb{C}}\bigl(\tau_{\mathbb{C}}\,I\bigr)
&&(\because \blkref{pauli_matrix_products}\ \text{:}\ \sigma^x\sigma^x = I) \\
&= \bigl((\tau^{2p+1})_{\mathbb{C}}\,\tau_{\mathbb{C}}\bigr)I
&&(\because \blkref{scalar_multiple_is_associative}) \\
&= (\tau^{2p+1}\,\tau)_{\mathbb{C}}\,I
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= (\tau^{2p+2})_{\mathbb{C}}\,I
&&(\because \text{powers of real numbers:}\ \tau^{k}\tau = \tau^{k+1})
\end{aligned}`,
      ),
      paragraph([
        ", and the two equalities for ",
        math(String.raw`p`),
        " give the equality for the odd power at ",
        math(String.raw`p`),
        " and for the even power at ",
        math(String.raw`p+1`),
        ". By the definition of ",
        math(String.raw`b^{(m)}`),
        ", this is ",
        math(String.raw`B_\tau^{\,m} = (\tau^m)_{\mathbb{C}}\,b^{(m)}\ (m \in \mathbb{Z}_{\ge 0})`),
        ".",
      ]),
      paragraph([
        "Intermediate goal: the entries of each term of the exponential series. For ",
        math(String.raw`m \in \mathbb{Z}_{\ge 0}`),
        " and ",
        math(String.raw`i, j \in \{1,2\}`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\tfrac{1}{m!}\,B_\tau^{\,m}\Bigr)_{ij}
&= \Bigl(\tfrac{1}{m!}\Bigr)_{\mathbb{C}}\bigl(B_\tau^{\,m}\bigr)_{ij}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \Bigl(\tfrac{1}{m!}\Bigr)_{\mathbb{C}}\bigl((\tau^{m})_{\mathbb{C}}\,b^{(m)}\bigr)_{ij}
&&(\because \text{the intermediate goal on powers}) \\
&= \Bigl(\tfrac{1}{m!}\Bigr)_{\mathbb{C}}\Bigl((\tau^{m})_{\mathbb{C}}\,\bigl(b^{(m)}\bigr)_{ij}\Bigr)
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \Bigl(\tfrac{1}{m!}\Bigr)_{\mathbb{C}}\Bigl((\tau^{m})_{\mathbb{C}}\,\bigl(\beta^{(m)}_{ij}\bigr)_{\mathbb{C}}\Bigr)
&&(\because (b^{(m)})_{ij} = (\beta^{(m)}_{ij})_{\mathbb{C}}) \\
&= \Bigl(\tfrac{1}{m!}\Bigr)_{\mathbb{C}}\bigl(\tau^{m}\,\beta^{(m)}_{ij}\bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product}) \\
&= \Bigl(\tfrac{1}{m!}\,\tau^{m}\,\beta^{(m)}_{ij}\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_product})
\end{aligned}`,
      ),
      paragraph([", and the real number inside is"]),
      displayMath(
        String.raw`\begin{aligned}
\tfrac{1}{m!}\,\tau^{m}\,\beta^{(m)}_{11}
&= \tfrac{1}{m!}\,\tau^{m}\,\frac{1 + (-1)^m}{2}
&&(\because \beta^{(m)}_{11}\ \text{by definition}) \\
&= \frac{\tau^m + (-1)^m\tau^m}{2\cdot m!}
&&(\because \text{distributivity of real numbers}) \\
&= \frac{\tau^m + (-\tau)^m}{2\cdot m!}
&&(\because \text{powers of real numbers:}\ (-1)^m\tau^m = (-\tau)^m),
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\tfrac{1}{m!}\,\tau^{m}\,\beta^{(m)}_{12}
&= \tfrac{1}{m!}\,\tau^{m}\,\frac{1 - (-1)^m}{2}
&&(\because \beta^{(m)}_{12}\ \text{by definition}) \\
&= \frac{\tau^m - (-1)^m\tau^m}{2\cdot m!}
&&(\because \text{distributivity of real numbers}) \\
&= \frac{\tau^m - (-\tau)^m}{2\cdot m!}
&&(\because \text{powers of real numbers:}\ (-1)^m\tau^m = (-\tau)^m)
\end{aligned}`,
      ),
      paragraph([
        " (",
        math(String.raw`\beta^{(m)}_{22} = \beta^{(m)}_{11}`),
        ", ",
        math(String.raw`\beta^{(m)}_{21} = \beta^{(m)}_{12}`),
        ").",
      ]),
      paragraph([
        "Intermediate goal: the entries of the partial sums. For ",
        math(String.raw`N \in \mathbb{Z}_{\ge 0}`),
        ", put ",
        math(String.raw`S_N := \sum_{m=0}^{N}\frac{1}{m!}B_\tau^{\,m} \in \mathrm{Mat}(2,\mathbb{C})`),
        ". For ",
        math(String.raw`(i,j) = (1,1), (2,2)`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(S_N)_{ij}
&= \sum_{m=0}^{N}\Bigl(\tfrac{1}{m!}\,B_\tau^{\,m}\Bigr)_{ij}
&&(\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{m=0}^{N}\Bigl(\frac{\tau^m + (-\tau)^m}{2\cdot m!}\Bigr)_{\mathbb{C}}
&&(\because \text{the intermediate goal on the entries of each term}) \\
&= \Bigl(\sum_{m=0}^{N}\frac{\tau^m + (-\tau)^m}{2\cdot m!}\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \Bigl(\frac{1}{2}\sum_{m=0}^{N}\Bigl(\frac{\tau^m}{m!} + \frac{(-\tau)^m}{m!}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because \text{writing each term as}\ \tfrac{1}{2}(\cdots)\ \text{,}\ \blkref{finite_sum_of_real_scalar_multiples}) \\
&= \Bigl(\frac{1}{2}\Bigl(\sum_{m=0}^{N}\frac{\tau^m}{m!} + \sum_{m=0}^{N}\frac{(-\tau)^m}{m!}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{finite_sum_of_real_sums}) \\
&= \Bigl(\frac{E_N(\tau) + E_N(-\tau)}{2}\Bigr)_{\mathbb{C}}
&&(\because E_N\ \text{by definition})
\end{aligned}`,
      ),
      paragraph([
        ", and for ",
        math(String.raw`(i,j) = (1,2), (2,1)`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(S_N)_{ij}
&= \sum_{m=0}^{N}\Bigl(\tfrac{1}{m!}\,B_\tau^{\,m}\Bigr)_{ij}
&&(\because \blkref{finite_sum_of_matrices_entrywise}) \\
&= \sum_{m=0}^{N}\Bigl(\frac{\tau^m - (-\tau)^m}{2\cdot m!}\Bigr)_{\mathbb{C}}
&&(\because \text{the intermediate goal on the entries of each term}) \\
&= \Bigl(\sum_{m=0}^{N}\frac{\tau^m - (-\tau)^m}{2\cdot m!}\Bigr)_{\mathbb{C}}
&&(\because \blkref{real_inclusion_preserves_finite_sum}) \\
&= \Bigl(\frac{1}{2}\sum_{m=0}^{N}\Bigl(\frac{\tau^m}{m!} - \frac{(-\tau)^m}{m!}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because \text{writing each term as}\ \tfrac{1}{2}(\cdots)\ \text{,}\ \blkref{finite_sum_of_real_scalar_multiples}) \\
&= \Bigl(\frac{1}{2}\Bigl(\sum_{m=0}^{N}\frac{\tau^m}{m!} - \sum_{m=0}^{N}\frac{(-\tau)^m}{m!}\Bigr)\Bigr)_{\mathbb{C}}
&&(\because \blkref{finite_sum_of_real_differences}) \\
&= \Bigl(\frac{E_N(\tau) - E_N(-\tau)}{2}\Bigr)_{\mathbb{C}}
&&(\because E_N\ \text{by definition})
\end{aligned}`,
      ),
      paragraph([
        ".",
      ]),
      paragraph([
        "Intermediate goal: the limits of the entries of the partial sums. Put ",
        math(String.raw`u_N := \bigl|E_N(\tau) - \exp(\tau)\bigr|`),
        " and ",
        math(String.raw`v_N := \bigl|E_N(-\tau) - \exp(-\tau)\bigr|`),
        " (absolute values in ",
        math(String.raw`\mathbb{R}`),
        "). For ",
        math(String.raw`(i,j) = (1,1), (2,2)`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl|(S_N)_{ij} - (\cosh\tau)_{\mathbb{C}}\bigr|
&= \Bigl|\Bigl(\frac{E_N(\tau) + E_N(-\tau)}{2}\Bigr)_{\mathbb{C}} - (\cosh\tau)_{\mathbb{C}}\Bigr|
&&(\because \text{the intermediate goal on the entries of the partial sums}) \\
&= \Bigl|\Bigl(\frac{E_N(\tau) + E_N(-\tau)}{2} - \cosh\tau\Bigr)_{\mathbb{C}}\Bigr|
&&(\because \text{the preparation:}\ x_{\mathbb{C}} - y_{\mathbb{C}} = (x - y)_{\mathbb{C}}) \\
&= \Bigl|\frac{E_N(\tau) + E_N(-\tau)}{2} - \cosh\tau\Bigr|
&&(\because \blkref{abs_basic_properties}\ (5)) \\
&= \Bigl|\frac{E_N(\tau) + E_N(-\tau)}{2} - \frac{\exp(\tau) + \exp(-\tau)}{2}\Bigr|
&&(\because \blkref{def_cosh_sinh}) \\
&= \Bigl|\frac{\bigl(E_N(\tau) - \exp(\tau)\bigr) + \bigl(E_N(-\tau) - \exp(-\tau)\bigr)}{2}\Bigr|
&&(\because \text{the arithmetic operations of real numbers}) \\
&\le \frac{u_N + v_N}{2}
&&(\because \blkref{real_abs_triangle_inequality})
\end{aligned}`,
      ),
      paragraph([
        ", and for ",
        math(String.raw`(i,j) = (1,2), (2,1)`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\bigl|(S_N)_{ij} - (\sinh\tau)_{\mathbb{C}}\bigr|
&= \Bigl|\Bigl(\frac{E_N(\tau) - E_N(-\tau)}{2}\Bigr)_{\mathbb{C}} - (\sinh\tau)_{\mathbb{C}}\Bigr|
&&(\because \text{the intermediate goal on the entries of the partial sums}) \\
&= \Bigl|\Bigl(\frac{E_N(\tau) - E_N(-\tau)}{2} - \sinh\tau\Bigr)_{\mathbb{C}}\Bigr|
&&(\because \text{the preparation:}\ x_{\mathbb{C}} - y_{\mathbb{C}} = (x - y)_{\mathbb{C}}) \\
&= \Bigl|\frac{E_N(\tau) - E_N(-\tau)}{2} - \sinh\tau\Bigr|
&&(\because \blkref{abs_basic_properties}\ (5)) \\
&= \Bigl|\frac{E_N(\tau) - E_N(-\tau)}{2} - \frac{\exp(\tau) - \exp(-\tau)}{2}\Bigr|
&&(\because \blkref{def_cosh_sinh}) \\
&= \Bigl|\frac{\bigl(E_N(\tau) - \exp(\tau)\bigr) + (-1)\bigl(E_N(-\tau) - \exp(-\tau)\bigr)}{2}\Bigr|
&&(\because \text{the arithmetic operations of real numbers}) \\
&\le \frac{u_N + \bigl|(-1)\bigl(E_N(-\tau) - \exp(-\tau)\bigr)\bigr|}{2}
&&(\because \blkref{real_abs_triangle_inequality}) \\
&= \frac{u_N + |-1|\,v_N}{2}
&&(\because \blkref{real_abs_of_product}) \\
&= \frac{u_N + v_N}{2}
&&(\because |-1| = 1)
\end{aligned}`,
      ),
      paragraph([
        ". Applying ",
        ref("scalar_exp_is_limit_of_partial_sums"),
        " with ",
        math(String.raw`K = \mathbb{R}`),
        " to ",
        math(String.raw`x = \tau`),
        " and to ",
        math(String.raw`x = -\tau`),
        ", we get ",
        math(String.raw`u_N \to 0`),
        " and ",
        math(String.raw`v_N \to 0`),
        " in the sense of convergence of sequences in ",
        math(String.raw`K`),
        " of ",
        ref("def_matrix_norm"),
        ". For ",
        math(String.raw`\varepsilon \in \mathbb{R}_{>0}`),
        ", take ",
        math(String.raw`N_1, N_2 \in \mathbb{Z}_{\ge 0}`),
        " such that ",
        math(String.raw`u_N < \varepsilon`),
        " for ",
        math(String.raw`N \ge N_1`),
        " and ",
        math(String.raw`v_N < \varepsilon`),
        " for ",
        math(String.raw`N \ge N_2`),
        "; then ",
        math(String.raw`(u_N + v_N)/2 < \varepsilon`),
        " for ",
        math(String.raw`N \ge \max(N_1, N_2)`),
        ". Hence, in the sense of convergence of sequences in ",
        math(String.raw`\mathbb{C}`),
        " of ",
        ref("def_matrix_norm"),
        ", ",
        math(String.raw`(S_N)_{ij} \to (\cosh\tau)_{\mathbb{C}}\ ((i,j) = (1,1),(2,2))`),
        " and ",
        math(String.raw`(S_N)_{ij} \to (\sinh\tau)_{\mathbb{C}}\ ((i,j) = (1,2),(2,1))`),
        " (escape to ",
        math(String.raw`\mathbb{R}`),
        ": limit). On the other hand, by ",
        ref("exp_converges"),
        " (1b), ",
        math(String.raw`(S_N)_{ij} \to \bigl(\exp(B_\tau)\bigr)_{ij}`),
        ". Therefore",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(\tau\sigma^x)
&= \exp(B_\tau)
&&(\because \text{the notational convention of the claim and the definition of}\ B_\tau\ \text{}) \\
&= \begin{pmatrix} (\cosh\tau)_{\mathbb{C}} & (\sinh\tau)_{\mathbb{C}} \\ (\sinh\tau)_{\mathbb{C}} & (\cosh\tau)_{\mathbb{C}} \end{pmatrix}
&&(\because \text{applying}\ \blkref{scalar_limit_is_unique}\ \text{to the four entries simultaneously; a matrix is determined by its entries})
\end{aligned}`,
      ),
      paragraph([
        ". Setting ",
        math(String.raw`\tau = K_2^*`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(2s_2)^{1/2}\exp\!\left(K_2^*\sigma^x\right)
&= q_{\mathbb{C}}\,\exp\!\left(B_{K_2^*}\right)
&&(\because q\ \text{by definition, and the notational convention of the claim}) \\
&= q_{\mathbb{C}}\begin{pmatrix} (\cosh K_2^*)_{\mathbb{C}} & (\sinh K_2^*)_{\mathbb{C}} \\ (\sinh K_2^*)_{\mathbb{C}} & (\cosh K_2^*)_{\mathbb{C}} \end{pmatrix}
&&(\because \text{in the preceding equation, substituting}\ \tau = K_2^*\ \text{}) \\
&= \begin{pmatrix} q_{\mathbb{C}}(\cosh K_2^*)_{\mathbb{C}} & q_{\mathbb{C}}(\sinh K_2^*)_{\mathbb{C}} \\ q_{\mathbb{C}}(\sinh K_2^*)_{\mathbb{C}} & q_{\mathbb{C}}(\cosh K_2^*)_{\mathbb{C}} \end{pmatrix}
&&(\because \blkref{def_matrix_scalar_multiple}) \\
&= \begin{pmatrix} (q\cosh K_2^*)_{\mathbb{C}} & (q\sinh K_2^*)_{\mathbb{C}} \\ (q\sinh K_2^*)_{\mathbb{C}} & (q\cosh K_2^*)_{\mathbb{C}} \end{pmatrix}
&&(\because \blkref{real_inclusion_preserves_product})
\end{aligned}`,
      ),
      paragraph([
        ". Below we show the following 2 equalities of real numbers.",
      ]),
      displayMath(
        String.raw`q\cosh K_2^* = \exp(K_2), \qquad
q\sinh K_2^* = \exp(-K_2)`,
      ),
      paragraph([
        "Intermediate goal: write ",
        math(String.raw`\exp(\pm K_2^*)`),
        " in terms of ",
        math(String.raw`r`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(-2K_2^*)
&= \exp\!\Bigl(-2\cdot\bigl(-\tfrac{1}{2}\log(\tanh K_2)\bigr)\Bigr)
&&(\because \blkref{def_second_dual_coupling_constant}) \\
&= \exp\!\Bigl(-2\cdot\bigl(-\tfrac{1}{2}\log t\bigr)\Bigr)
&&(\because t\ \text{by definition}) \\
&= \exp(\log t)
&&(\because -2\cdot\bigl(-\tfrac{1}{2}\bigr) = 1) \\
&= t
&&(\because \blkref{def_real_logarithm_positive}\ \text{:}\ \exp(\log y) = y)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\bigl(\exp(-K_2^*)\bigr)^2
&= \exp(-K_2^*)\exp(-K_2^*)
&&(\because \blkref{square_of_real_number_is_product}\ (r \to \exp(-K_2^*))) \\
&= \exp(-2K_2^*)
&&(\because \blkref{scalar_exp_product}) \\
&= t
&&(\because \text{the preceding equation})
\end{aligned}`,
      ),
      paragraph([
        "By ",
        ref("real_exp_positive"),
        ", ",
        math(String.raw`\exp(-K_2^*) \in \mathbb{R}_{\ge 0}`),
        ", and its square is ",
        math(String.raw`t`),
        ", so by the uniqueness in ",
        ref("sqrt_nonnegative_existence_uniqueness"),
        " and by ",
        ref("definition_of_sqrt_r_positive"),
        ", ",
        math(String.raw`\exp(-K_2^*) = r`),
        ". Also,",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp(K_2^*)\,r
&= \exp(K_2^*)\exp(-K_2^*)
&&(\because \exp(-K_2^*) = r) \\
&= \exp(0)
&&(\because \blkref{scalar_exp_product}) \\
&= 1
&&(\because \blkref{scalar_exp_zero})
\end{aligned}`,
      ),
      paragraph([
        ", and since ",
        math(String.raw`r > 0`),
        ", ",
        math(String.raw`\exp(K_2^*) = 1/r`),
        ". Hence",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\cosh K_2^*
&= \frac{\exp(K_2^*) + \exp(-K_2^*)}{2}
&&(\because \blkref{def_cosh_sinh}) \\
&= \frac{1/r + r}{2}
&&(\because \exp(K_2^*) = 1/r,\ \exp(-K_2^*) = r\ \text{substituted simultaneously}) \\
&= \frac{1 + r^2}{2r}
&&(\because \text{multiplying the numerator and the denominator by}\ r\ \text{}) \\
&= \frac{1 + t}{2r}
&&(\because r^2 = t),
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\sinh K_2^*
&= \frac{\exp(K_2^*) - \exp(-K_2^*)}{2}
&&(\because \blkref{def_cosh_sinh}) \\
&= \frac{1/r - r}{2}
&&(\because \exp(K_2^*) = 1/r,\ \exp(-K_2^*) = r\ \text{substituted simultaneously}) \\
&= \frac{1 - r^2}{2r}
&&(\because \text{multiplying the numerator and the denominator by}\ r\ \text{}) \\
&= \frac{1 - t}{2r}
&&(\because r^2 = t)
\end{aligned}`,
      ),
      paragraph([
        ". By ",
        ref("cosh_sinh_basic_properties"),
        " (3), ",
        math(String.raw`\cosh K_2 > 0`),
        " and ",
        math(String.raw`\sinh K_2 > 0`),
        ", so",
      ]),
      displayMath(
        String.raw`\begin{aligned}
1 + t
&= 1 + \frac{\sinh K_2}{\cosh K_2}
&&(\because \blkref{def_positive_coupling_tanh}) \\
&= \frac{\cosh K_2 + \sinh K_2}{\cosh K_2}
&&(\because \text{reducing to a common denominator}) \\
&= \frac{\exp(K_2)}{\cosh K_2}
&&(\because \blkref{cosh_sinh_basic_properties}\ (1)),
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
1 - t
&= 1 - \frac{\sinh K_2}{\cosh K_2}
&&(\because \blkref{def_positive_coupling_tanh}) \\
&= \frac{\cosh K_2 - \sinh K_2}{\cosh K_2}
&&(\because \text{reducing to a common denominator}) \\
&= \frac{\exp(-K_2)}{\cosh K_2}
&&(\because \blkref{cosh_sinh_basic_properties}\ (1))
\end{aligned}`),
      paragraph(["."]),
      paragraph([
        "Intermediate goal: the prefactor ",
        math(String.raw`q/(2r) = \cosh K_2`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\Bigl(\frac{q}{2r}\Bigr)^2
&= \frac{q^2}{4r^2}
&&(\because \text{square of a fraction}) \\
&= \frac{2s_2}{4r^2}
&&(\because q^2 = 2s_2) \\
&= \frac{2s_2}{4t}
&&(\because r^2 = t) \\
&= \frac{2\sinh 2K_2}{4t}
&&(\because \blkref{def_indexed_hyperbolic_abbreviations}\ \text{:}\ s_2 = \sinh 2K_2) \\
&= \frac{2\cdot 2\sinh\bigl(\tfrac{2K_2}{2}\bigr)\cosh\bigl(\tfrac{2K_2}{2}\bigr)}{4t}
&&(\because \blkref{sinh_double_angle_formula}\ \text{applied to}\ x = 2K_2\ \text{}) \\
&= \frac{2\cdot 2\sinh K_2\cosh K_2}{4t}
&&(\because \tfrac{2K_2}{2} = K_2) \\
&= \frac{\sinh K_2\cosh K_2}{t}
&&(\because 2\cdot 2 = 4\ \text{and cancellation}) \\
&= \sinh K_2\cosh K_2\cdot\frac{\cosh K_2}{\sinh K_2}
&&(\because \blkref{def_positive_coupling_tanh}\ \text{:}\ t = \tfrac{\sinh K_2}{\cosh K_2}) \\
&= (\cosh K_2)^2
&&(\because \sinh K_2 \ne 0\ \text{and cancellation})
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`q > 0`),
        " and ",
        math(String.raw`r > 0`),
        ", we have ",
        math(String.raw`q/(2r) > 0`),
        " (", ref("real_zero_less_than_two"), ", ", ref("real_inverse_of_positive_is_positive"), ", ", ref("real_product_of_positives_is_positive"), ")",
        "; also ",
        math(String.raw`\cosh K_2 > 0`),
        ", so by ",
        ref("positive_real_square_injective"),
        ", ",
        math(String.raw`q/(2r) = \cosh K_2`),
        ".",
      ]),
      paragraph(["Intermediate goal: the 2 equalities to be shown."]),
      displayMath(
        String.raw`\begin{aligned}
q\cosh K_2^*
&= q\,\frac{1+t}{2r}
&&(\because \cosh K_2^* = \tfrac{1+t}{2r}) \\
&= \frac{q}{2r}\,(1+t)
&&(\because \text{rearranging the product}) \\
&= \cosh K_2 \cdot (1+t)
&&(\because \tfrac{q}{2r} = \cosh K_2) \\
&= \cosh K_2 \cdot \frac{\exp(K_2)}{\cosh K_2}
&&(\because 1+t = \tfrac{\exp(K_2)}{\cosh K_2}) \\
&= \exp(K_2)
&&(\because \cosh K_2 \ne 0\ \text{and cancellation}),
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
q\sinh K_2^*
&= q\,\frac{1-t}{2r}
&&(\because \sinh K_2^* = \tfrac{1-t}{2r}) \\
&= \frac{q}{2r}\,(1-t)
&&(\because \text{rearranging the product}) \\
&= \cosh K_2 \cdot (1-t)
&&(\because \tfrac{q}{2r} = \cosh K_2) \\
&= \cosh K_2 \cdot \frac{\exp(-K_2)}{\cosh K_2}
&&(\because 1-t = \tfrac{\exp(-K_2)}{\cosh K_2}) \\
&= \exp(-K_2)
&&(\because \cosh K_2 \ne 0\ \text{and cancellation})
\end{aligned}`,
      ),
      paragraph(["Intermediate goal: the conclusion."]),
      displayMath(
        String.raw`\begin{aligned}
A
&= \begin{pmatrix} (\exp K_2)_{\mathbb{C}} & (\exp(-K_2))_{\mathbb{C}} \\ (\exp(-K_2))_{\mathbb{C}} & (\exp K_2)_{\mathbb{C}} \end{pmatrix}
&&(\because \blkref{def_two_by_two_transfer_matrix}\ \text{:}\ A\ \text{by definition, and the notational convention}) \\
&= \begin{pmatrix} (q\cosh K_2^*)_{\mathbb{C}} & (q\sinh K_2^*)_{\mathbb{C}} \\ (q\sinh K_2^*)_{\mathbb{C}} & (q\cosh K_2^*)_{\mathbb{C}} \end{pmatrix}
&&(\because \text{substituting the 2 equalities to be shown into the four entries simultaneously}) \\
&= (2s_2)^{1/2}\exp\!\left(K_2^*\sigma^x\right)
&&(\because \text{the entries of}\ (2s_2)^{1/2}\exp(K_2^*\sigma^x)\ \text{computed above})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。分配関数の転送行列の章から転送行列の章へ移し、K_2^* と s_2 の参照先を <def_second_dual_coupling_constant> と <def_indexed_hyperbolic_abbreviations> にした。番号で区切っていた四つの段を中間目標の名前へ変えた。",
        "2026-11-02: SageMath の検算を付けるときに証明を書き直した。倍角公式とテイラー展開の根拠が cosh_sinh_basic_properties を引いていた（そこには無い）。倍角公式は sinh_double_angle_formula へ付け替え、テイラー展開（本文の sinh_cosh_taylor_series には証明が無い）には頼らず、部分和の成分を 1 行 1 列の exp の部分和の半和 (E_N(τ)±E_N(-τ))/2 で書き、scalar_exp_is_limit_of_partial_sums と三角不等式で極限を取る形にした。行列の冪の指数法則・加法則（本文に無い）を def_exp (1) の冪の定義による一つの帰納法に、非負実数の平方根が積を保つこと（本文に無い）を二乗の比較（cosh_sinh_basic_properties (4)）に置き換えた。閉じた形の変数と tanh K_2 が同じ記号 t だったので、閉じた形の変数を τ にした。実数のスカラー倍と行列の実数の成分を a_C の略記として主張に書き、証明では a_C と明示した。",
        "2026-11-13（Lean の通しの証明のゴールラインの確認）: 主張の文で σ^x を引く出典と、証明で σ^x の成分を引く段落の出典を、pauli_matrix_products（Pauli 行列の積の主張）から Pauli 行列の定義 def_pauli_matrices に替えた（Pauli 行列の定義を主張から分けたため）。σ^xσ^x = I を引く行（積の公式）は替えていない。証明の記号を置く段落に、出典の無かった I を I := I_{Mat(2,C)}（def_identity_matrix で n = 2）として足した。式は不変。",
      ],
    },
  },
  {
    id: "transfer_matrix_definition_second_transfer_matrix_prefactor",
    kind: "definition",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 5 },
    title: { text: "Prefactor of the Pauli-matrix form of the second transfer matrix" },
    labels: ["def_second_transfer_matrix_prefactor"],
    lean: ["Ising2D.secondTransferPrefactor", "Ising2D.secondTransferPrefactor_base_pos", "Ising2D.rpow_half_pos"],
    statement: [
      paragraph([
        "For the coupling constant ",
        math(String.raw`K_2\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_partition_function_2d_ising"),
        " and the number of columns ",
        math(String.raw`M_{\mathrm{col}}`),
        " of ",
        ref("def_lattice_size"),
        ", using the nonnegative square root of ",
        ref("definition_of_sqrt_r_positive"),
        ", we define",
      ]),
      displayMath(
        String.raw`(2\sinh 2K_2)^{M_{\mathrm{col}}/2}:=\left(\sqrt{2\sinh 2K_2}^{\,(\mathbb{R}_{\geq 0})}\right)^{M_{\mathrm{col}}}\in\mathbb{R}_{>0}`,
      ),
      paragraph([
        ". The ",
        math(String.raw`\sinh`),
        " appearing here is the hyperbolic sine of ",
        ref("def_cosh_sinh"),
        ". From ",
        math(String.raw`K_2>0`),
        " and ",
        ref("cosh_sinh_basic_properties"),
        ", ",
        math(String.raw`2\sinh 2K_2>0`),
        ", so the square root is a positive real number by ",
        ref("sqrt_of_positive_real_is_positive"),
        ". Its ",
        math(String.raw`M_{\mathrm{col}}`),
        "-th power is also a positive real number, by induction on the exponent (for the exponent ",
        math(String.raw`0`),
        " the value ",
        math(String.raw`1`),
        " is positive by ",
        ref("real_zero_less_than_one"),
        ", and the step raising the exponent by ",
        math(String.raw`1`),
        " follows from ",
        ref("real_product_of_positives_is_positive"),
        ").",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。旧 <def_second_transfer_matrix_pauli> の中にあった前係数の定義を独立した定義にした。",
      ],
    },
  },
  {
    id: "transfer_matrix_claim_second_transfer_matrix_pauli_form",
    kind: "claim",
    standing: "mainTheorem",
    origin: { path: "structured-latex/content/004_transfer_matrix.ts", ordinal: 6 },
    title: { tex: String.raw`V_2 \text{: Pauli-matrix form}` },
    labels: ["second_transfer_matrix_pauli_form"],
    lean: ["Ising2D.second_transfer_matrix_pauli_form", "Ising2D.second_transfer_matrix_pauli_form_prefactor"],
    statement: [
      paragraph([
        "The matrix ",
        math(String.raw`V_2 \in \mathrm{Mat}(2^{M_{\mathrm{col}}},\mathbb{C})`),
        " defined by its entries in ",
        ref("def_transfer_matrix"),
        " (with coupling constant ",
        math(String.raw`K_2\in\mathbb{R}_{>0}`),
        ") can be expressed, using ",
        math(String.raw`K_2^*\in\mathbb{R}_{>0}`),
        " of ",
        ref("def_second_dual_coupling_constant"),
        ", the prefactor of ",
        ref("def_second_transfer_matrix_prefactor"),
        ", and the site-wise family of Pauli matrices of ",
        ref("def_site_pauli_matrices"),
        ", as",
      ]),
      displayMath(
        String.raw`V_2 = (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(K_2^*\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\right)
= (2\sinh 2K_2)^{M_{\mathrm{col}}/2}\exp\!\left(K_2^*\left(\sigma_1^x+\sigma_2^x+\cdots+\sigma_{M_{\mathrm{col}}}^x\right)\right)`,
      ),
      paragraph([
        ". The ",
        math(String.raw`\exp`),
        " appearing here is the matrix exponential function defined as an entrywise series in ",
        ref("def_exp"),
        ". The product ",
        math(String.raw`aX`),
        " of a real number ",
        math(String.raw`a`),
        " and a matrix ",
        math(String.raw`X`),
        " is shorthand for the scalar multiple ",
        math(String.raw`a_{\mathbb{C}}X`),
        " of ",
        ref("def_matrix_scalar_multiple"),
        " by ",
        math(String.raw`a_{\mathbb{C}}`),
        " of ",
        ref("inclusion_rr_to_cc"),
        " (the proof also writes the shorthand, and writes ",
        math(String.raw`a_{\mathbb{C}}`),
        " explicitly only in the lines that move the inclusion outside the expression).",
      ]),
    ],
    proof: [
      paragraph([
        "We use ",
        math(String.raw`A \in \mathrm{Mat}(2,\mathbb{C})`),
        " of ",
        ref("def_two_by_two_transfer_matrix"),
        " (",
        math(String.raw`A_{ij} = \exp(K_2\varsigma_i\varsigma_j)`),
        ", ",
        math(String.raw`\varsigma_1 = +1,\ \varsigma_2 = -1`),
        ") and ",
        math(String.raw`s_2=\sinh 2K_2`),
        " of ",
        ref("def_indexed_hyperbolic_abbreviations"),
        ". For ",
        math(String.raw`\mu,\mu'\in\mathfrak{M}`),
        ", writing ",
        math(String.raw`\iota(\mu) = (i_1,\dots,i_{M_{\mathrm{col}}})`),
        " and ",
        math(String.raw`\iota(\mu') = (j_1,\dots,j_{M_{\mathrm{col}}})`),
        " with ",
        ref("def_config_basis_iso"),
        ", the definition of ",
        math(String.raw`\iota`),
        " gives ",
        math(String.raw`\varsigma_{i_m} = \mu(m)`),
        " and ",
        math(String.raw`\varsigma_{j_m} = \mu'(m)`),
        ".",
      ]),
      paragraph([
        "Intermediate goal: write ",
        math(String.raw`V_2`),
        " as a Kronecker power of ",
        math(String.raw`A`),
        ". Take arbitrary ",
        math(String.raw`\mu,\mu'\in\mathfrak{M}`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(V_2)_{\mathrm{ord}(\mu),\mathrm{ord}(\mu')}
&= \left(\exp\!\left(K_2\sum_{m=1}^{M_{\mathrm{col}}} \mu(m)\mu'(m)\right)\right)_{\mathbb{C}}
   &&(\because \blkref{def_transfer_matrix}) \\
&= \left(\exp\!\left(\sum_{m=1}^{M_{\mathrm{col}}} K_2\,\bigl(\mu(m)\mu'(m)\bigr)\right)\right)_{\mathbb{C}}
   &&(\because \blkref{finite_sum_of_real_scalar_multiples}) \\
&= \left(\prod_{m=1}^{M_{\mathrm{col}}}\exp\!\left(K_2\,\bigl(\mu(m)\mu'(m)\bigr)\right)\right)_{\mathbb{C}}
   &&(\because \blkref{theorem_exp_product}\text{ with }n=1,\ K=\mathbb{R}\text{ applied repeatedly to the finite sum}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}}\left(\exp\!\left(K_2\,\bigl(\mu(m)\mu'(m)\bigr)\right)\right)_{\mathbb{C}}
   &&(\because \blkref{real_inclusion_preserves_finite_product}\ (m \to M_{\mathrm{col}}\text{, }r_m \to \exp(K_2(\mu(m)\mu'(m))))) \\
&= \prod_{m=1}^{M_{\mathrm{col}}} A_{i_m j_m}
   &&(\because A\text{: its entries (}\blkref{def_two_by_two_transfer_matrix}\text{: by its shorthand, }A_{ij}=(\exp(K_2\varsigma_i\varsigma_j))_{\mathbb{C}}\text{) and }\varsigma_{i_m}=\mu(m),\ \varsigma_{j_m}=\mu'(m)\text{, applied to all factors simultaneously}) \\
&= \left(\underbrace{A \boxtimes \cdots \boxtimes A}_{M_{\mathrm{col}}}\right)_{\nu(\iota(\mu)),\nu(\iota(\mu'))}
   &&(\because \blkref{def_kronecker}\text{ (2): the entries of the Kronecker product}) \\
&= \left(\underbrace{A \boxtimes \cdots \boxtimes A}_{M_{\mathrm{col}}}\right)_{\mathrm{ord}(\mu),\mathrm{ord}(\mu')}
   &&(\because \blkref{config_numbering_equals_kronecker_numbering})
\end{aligned}`,
      ),
      paragraph([
        "By the surjectivity in ",
        ref("row_configuration_numbering_bijective"),
        ", every pair of row and column indices can be written in the form ",
        math(String.raw`(\mathrm{ord}(\mu),\mathrm{ord}(\mu'))`),
        ", so ",
        math(String.raw`V_2 = A \boxtimes \cdots \boxtimes A`),
        " (",
        math(String.raw`M_{\mathrm{col}}`),
        " factors).",
      ]),
      paragraph([
        "Intermediate goal: turn the ",
        math(String.raw`\exp`),
        " of one factor into the ",
        math(String.raw`\exp`),
        " of a site operator. Fix ",
        math(String.raw`m \in \{1,\dots,M_{\mathrm{col}}\}`),
        ". For ",
        math(String.raw`\sigma_m^x = I\boxtimes\cdots\boxtimes\sigma^x\boxtimes\cdots\boxtimes I`),
        " of ",
        ref("def_site_pauli_matrices"),
        " (only the ",
        math(String.raw`m`),
        "-th factor is ",
        math(String.raw`\sigma^x`),
        "), using ",
        ref("kronecker_product_rule"),
        " (1) repeatedly gives, for ",
        math(String.raw`p \in \mathbb{Z}_{\geq 0}`),
        ",",
      ]),
      displayMath(
        String.raw`(\sigma_m^x)^{p}
= I\boxtimes\cdots\boxtimes(\sigma^x)^{p}\boxtimes\cdots\boxtimes I
\quad (\because \blkref{kronecker_product_rule}\text{ (1) and }I^p=I)`,
      ),
      paragraph([
        " (since ",
        math(String.raw`I \cdot I = I`),
        " follows from ",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        " with identity matrices in both factors, the other factors remain ",
        math(String.raw`I`),
        "), and from the partial sums, the linearity of ",
        ref("kronecker_multilinear"),
        ", and the entrywise convergence given by the entry formula of ",
        ref("def_kronecker"),
        " (2) (",
        ref("exp_converges"),
        " (1b); for a convergent sequence ",
        math(String.raw`x_N\to x`),
        " and a constant ",
        math(String.raw`c`),
        ", ",
        math(String.raw`|cx_N-cx|=|c|\,|x_N-x|`),
        " (",
        ref("abs_basic_properties"),
        " (3)) converges to ",
        math(String.raw`|c|\cdot 0=0`),
        " (",
        ref("real_times_zero_is_zero"),
        "), so ",
        math(String.raw`cx_N\to cx`),
        "), we get",
      ]),
      displayMath(
        String.raw`\exp\!\left(K_2^*\sigma_m^x\right)
= I\boxtimes\cdots\boxtimes\exp\!\left(K_2^*\sigma^x\right)\boxtimes\cdots\boxtimes I
\quad (\because \text{applying the preceding equality of powers to the partial sums of the exponential series and taking the limit entrywise; the limit is unique by }\blkref{matrix_norm_triangle_inequality}\ (4)\ \text{})`,
      ),
      paragraph([
        "Intermediate goal: combine into a product. For distinct ",
        math(String.raw`m \neq m'`),
        ", ",
        math(String.raw`\sigma_m^x`),
        " and ",
        math(String.raw`\sigma_{m'}^x`),
        " commute (by ",
        ref("kronecker_product_rule"),
        " (1), the product in either order is \"the ",
        math(String.raw`m`),
        "-th and ",
        math(String.raw`m'`),
        "-th factors are ",
        math(String.raw`\sigma^x`),
        " and the others are ",
        math(String.raw`I`),
        "\"; the products with the identity matrix are computed by ",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        " and ",
        ref("identity_matrix_is_right_unit_of_mat_mult"),
        ").",
        " Hence, applying ",
        ref("commuting_with_scalar_multiple"),
        " twice, ",
        math(String.raw`K_2^*\sigma_m^x`),
        " and ",
        math(String.raw`K_2^*\sigma_{m'}^x`),
        " also commute. For commuting ",
        math(String.raw`A, B`),
        " we have ",
        math(String.raw`\exp(A)\exp(B)=\exp(A+B)=\exp(B+A)=\exp(B)\exp(A)`),
        " (by ",
        ref("theorem_exp_product"),
        " and ",
        ref("matrix_sum_is_commutative"),
        "), so their exponentials also commute with each other, and the product ",
        math(String.raw`\prod_{m=1}^{M_{\mathrm{col}}}`),
        " below does not depend on the order of its factors. Turning the exponential of the finite sum into a product is done by induction, starting from ",
        math(String.raw`\exp(O)=I`),
        " for the sum ",
        math(String.raw`O`),
        " with no terms (",
        ref("theorem_exp_zero"),
        ") and adding one term at a time. The added term commutes with each of the terms added so far, hence with their sum (",
        ref("commuting_with_finite_sum"),
        "), so ",
        ref("theorem_exp_product"),
        " applies.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\exp\!\left(K_2^*\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\right)
&= \exp\!\left(\sum_{m=1}^{M_{\mathrm{col}}}K_2^*\sigma_m^x\right)
   &&(\because \blkref{finite_sum_of_scalar_multiples}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}}\exp\!\left(K_2^*\sigma_m^x\right)
   &&(\because \blkref{theorem_exp_product}\text{ applied repeatedly to the finite sum of the mutually commuting }K_2^*\sigma_m^x\text{}) \\
&= \prod_{m=1}^{M_{\mathrm{col}}}\left(I\boxtimes\cdots\boxtimes\exp\!\left(K_2^*\sigma^x\right)\boxtimes\cdots\boxtimes I\right)
   &&(\because \text{the equality of the preceding intermediate goal applied to all factors simultaneously}) \\
&= \underbrace{\exp(K_2^*\sigma^x)\boxtimes\cdots\boxtimes\exp(K_2^*\sigma^x)}_{M_{\mathrm{col}}}
   &&(\because \blkref{kronecker_product_rule}\text{ (1): combining into the factorwise product})
\end{aligned}`,
      ),
      paragraph(["Intermediate goal: the conclusion."]),
      displayMath(
        String.raw`\begin{aligned}
V_2
&= \underbrace{A \boxtimes \cdots \boxtimes A}_{M_{\mathrm{col}}}
   &&(\because V_2\text{ written as a Kronecker power of }A\text{}) \\
&= \underbrace{\left((2s_2)^{1/2}\exp(K_2^*\sigma^x)\right) \boxtimes \cdots \boxtimes \left((2s_2)^{1/2}\exp(K_2^*\sigma^x)\right)}_{M_{\mathrm{col}}}
   &&(\because \blkref{two_by_two_transfer_identity}\text{ applied to all factors simultaneously}) \\
&= \left(\bigl((2s_2)^{1/2}\bigr)_{\mathbb{C}}\right)^{M_{\mathrm{col}}}
  \underbrace{\exp(K_2^*\sigma^x) \boxtimes \cdots \boxtimes \exp(K_2^*\sigma^x)}_{M_{\mathrm{col}}}
   &&(\because \blkref{kronecker_multilinear}\text{: moving the scalar }\bigl((2s_2)^{1/2}\bigr)_{\mathbb{C}}\text{ of each factor to the front}) \\
&= \left(\bigl((2s_2)^{1/2}\bigr)^{M_{\mathrm{col}}}\right)_{\mathbb{C}}
  \underbrace{\exp(K_2^*\sigma^x) \boxtimes \cdots \boxtimes \exp(K_2^*\sigma^x)}_{M_{\mathrm{col}}}
   &&(\because \blkref{real_inclusion_preserves_power}\ (r \to (2s_2)^{1/2},\ m \to M_{\mathrm{col}})\text{ read from right to left}) \\
&= \left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\right)_{\mathbb{C}}
  \underbrace{\exp(K_2^*\sigma^x) \boxtimes \cdots \boxtimes \exp(K_2^*\sigma^x)}_{M_{\mathrm{col}}}
   &&(\because s_2=\sinh 2K_2\text{ and }\blkref{def_second_transfer_matrix_prefactor}) \\
&= \left((2\sinh 2K_2)^{M_{\mathrm{col}}/2}\right)_{\mathbb{C}}\exp\!\left(K_2^*\sum_{m=1}^{M_{\mathrm{col}}}\sigma_m^x\right)
   &&(\because \text{the expression combined into a product})
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-09-26: V_1, V_2 の定義を分配関数の章の成分定義 1 つにし、パウリ行列表示を転送行列の章の主張にした（記号を M_col, N_row, K_1, K_2 に統一）。" +
          "旧 <def_second_transfer_matrix_pauli>（V_2 をパウリ行列で定義していたブロック）と旧 <V2_component_equals_pauli>（成分定義との一致の主張）を統合した。" +
          "証明は旧 <V2_component_equals_pauli> の証明を、成分の番号を ord で指し、V_2 から始まる一続きの結論の式へ組み直したものである。前係数の定義は <def_second_transfer_matrix_prefactor> へ分けた。",
        "V_2 の exp の意味（どの代数のどの位相での級数か）が書かれていなかったため、<def_exp> の exp であることを明示した（定義が意味をもつために必要な事項）。",
        "M=2,3,4 と複数の K_2 について、成分定義の V_2 とパウリ表示の V_2 が残差 1e-14 以下で一致することを確認した（sagemath/check/043_claim_transfer_matrix_bridge/check_02_V2_bridge.sage）。2×2 の恒等式も同ファイルで確認している。",
        "2026-11-09（Lean の通しの証明のゴールラインの確認）: 実数の値の包含の段を、一ステップ一定理で式に出した。「V_2 を A のクロネッカー冪で書く」の鎖は、def_transfer_matrix の成分を (exp(…))_ℂ と書き、theorem_exp_product の行のあとに real_inclusion_preserves_finite_product（m → M_col）の 1 行を足した。A の成分は two_by_two_transfer_identity の略記で (exp(K_2ς_iς_j))_ℂ と読むので、包含を因子ごとに出した行から A の成分の行へ直接進む（K_2μ(m)μ'(m) は K_2(μ(m)μ'(m)) と括弧を明示した）。「結論」の鎖は、スカラー ((2s_2)^{1/2})_ℂ を前へ出した行のあとに real_inclusion_preserves_power（r → (2s_2)^{1/2}、m → M_col）の行を足し、前係数を ((2 sinh 2K_2)^{M_col/2})_ℂ と書いた。主張の実数と行列の積 aX は a_ℂX の略記であること（証明でも略記で書き、包含を式の外へ出す行だけ a_ℂ と明示すること）を主張の本文に書いた。Lean は Complex.ofReal_prod・Complex.ofReal_pow・push_cast をやめ、具体版 real_inclusion_preserves_finite_product（M_col = 0 も含む版）・real_inclusion_of_power を同じ行の単位で引き、A の成分の略記の読み方を補題 twoByTwo_apply_eq_real_inclusion（real_inclusion_mul・Complex.ofReal_exp）で置く。",
      ],
    },
  },
]);
