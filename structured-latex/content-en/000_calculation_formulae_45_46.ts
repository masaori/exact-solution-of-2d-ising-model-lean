import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

export default defineBlocks([
  {
    id: "calculation_formulae_046_claim_conjugation_is_ring_homomorphism",
    kind: "claim",
    origin: { path: "_old/typst/parts/000_計算公式/045_claim_共役写像は環準同型.typ", ordinal: 46 },
    title: { text: "The conjugation map is a ring homomorphism" },
    labels: ["conjugation_is_ring_homomorphism"],
    lean: ["Ising2D.Conjugation.conj_mul_matrix", "Ising2D.Conjugation.conj_one_matrix", "Ising2D.Conjugation.conj_comp_matrix", "Ising2D.Conjugation.conj_comp_matrix_of_chains", "Ising2D.Conjugation.mul_mul_inv_rev_matrix", "Ising2D.Conjugation.inv_rev_mul_mul_matrix", "Ising2D.Conjugation.units_mul_inv_rev_matrix", "Ising2D.Conjugation.conj_mul_tensorPow", "Ising2D.Conjugation.conj_one_tensorPow", "Ising2D.Conjugation.conj_comp_tensorPow"],
    statement: [
      paragraph(["Let ", math(String.raw`n \in \mathbb{Z}_{\geq 1}`), "."]),
      paragraph([
        "For ",
        math(String.raw`B \in (\mathrm{Mat}(n,\mathbb{C}))^\times`),
        " (invertible), the conjugation map ",
        math(String.raw`T_B : \mathrm{Mat}(n,\mathbb{C}) \to \mathrm{Mat}(n,\mathbb{C})`),
        ", ",
        math(String.raw`T_B(A) = (BA)B^{-1}`),
        " of ",
        ref("mat_conj"),
        " (the definition in ",
        ref("mat_conj"),
        ") satisfies the following. Here, for an invertible ",
        math(String.raw`P \in \mathrm{Mat}(n,\mathbb{C})`),
        ", ",
        math(String.raw`P^{-1}`),
        " is the matrix satisfying ",
        math(String.raw`PP^{-1} = I`),
        " and ",
        math(String.raw`P^{-1}P = I`),
        " (the meaning of invertible; ",
        math(String.raw`I := I_{\mathrm{Mat}(n,\mathbb{C})}`),
        ").",
      ]),
      list([
        ["Multiplicative: for every ", math(String.raw`A, C \in \mathrm{Mat}(n,\mathbb{C})`), ", ", math(String.raw`T_B(AC) = T_B(A) T_B(C)`)],
        ["Unital: ", math(String.raw`T_B(I) = I`)],
        [
          "Composition rule: for ",
          math(String.raw`G, H \in (\mathrm{Mat}(n,\mathbb{C}))^\times`),
          " (invertible), ",
          math(String.raw`GH`),
          " is invertible, and for the conjugation maps ",
          math(String.raw`T_G, T_H, T_{GH}`),
          " of ",
          ref("mat_conj"),
          ", ",
          math(String.raw`T_G \circ T_H = T_{GH}`),
        ],
      ]),
    ],
    proof: [
      paragraph([
        "The 3 claims cited by the chains (associativity of matrix multiplication, and multiplying by the identity matrix from the left and from the right) are all used with every matrix size set to the ",
        math("n"),
        " of this claim.",
      ]),
      paragraph(["We show multiplicativity. Let ", math(String.raw`A, C \in \mathrm{Mat}(n,\mathbb{C})`), "."]),
      displayMath(
        String.raw`\begin{aligned}
T_B(AC)
&= \bigl(B(AC)\bigr)B^{-1}
&&\bigl(\because\ \blkref{mat_conj}\text{: }T_B\text{ as defined there}\bigr)\\
&= \bigl((BA)C\bigr)B^{-1}
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= \bigl((BA)(IC)\bigr)B^{-1}
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
&= \Bigl((BA)\bigl((B^{-1}B)C\bigr)\Bigr)B^{-1}
&&\bigl(\because\ B^{-1}B = I\bigr)\\
&= \Bigl((BA)\bigl(B^{-1}(BC)\bigr)\Bigr)B^{-1}
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= \Bigl(\bigl((BA)B^{-1}\bigr)(BC)\Bigr)B^{-1}
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= \bigl((BA)B^{-1}\bigr)\bigl((BC)B^{-1}\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= T_B(A)\bigl((BC)B^{-1}\bigr)
&&\bigl(\because\ \blkref{mat_conj}\text{: }T_B\text{ as defined there}\bigr)\\
&= T_B(A) T_B(C)
&&\bigl(\because\ \blkref{mat_conj}\text{: }T_B\text{ as defined there}\bigr)
\end{aligned}`,
      ),
      paragraph(["We show unitality."]),
      displayMath(
        String.raw`\begin{aligned}
T_B(I)
&= (BI)B^{-1}
&&\bigl(\because\ \blkref{mat_conj}\text{: }T_B\text{ as defined there}\bigr)\\
&= BB^{-1}
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)\\
&= I
&&\bigl(\because\ BB^{-1} = I\bigr)
\end{aligned}`,
      ),
      paragraph([
        "We show the composition rule. Let ",
        math(String.raw`G, H \in (\mathrm{Mat}(n,\mathbb{C}))^\times`),
        " (invertible). As a preparation, we check that ",
        math(String.raw`GH`),
        " is invertible and ",
        math(String.raw`(GH)^{-1} = H^{-1}G^{-1}`),
        ". It suffices to show that ",
        math(String.raw`H^{-1}G^{-1}`),
        " is both a right inverse and a left inverse of ",
        math(String.raw`GH`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(GH)(H^{-1}G^{-1})
&= G\bigl(H(H^{-1}G^{-1})\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= G\bigl((HH^{-1})G^{-1}\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= G(IG^{-1})
&&\bigl(\because\ HH^{-1} = I\bigr)\\
&= GG^{-1}
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
&= I
&&\bigl(\because\ GG^{-1} = I\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(H^{-1}G^{-1})(GH)
&= H^{-1}\bigl(G^{-1}(GH)\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= H^{-1}\bigl((G^{-1}G)H\bigr)
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= H^{-1}(IH)
&&\bigl(\because\ G^{-1}G = I\bigr)\\
&= H^{-1}H
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)\\
&= I
&&\bigl(\because\ H^{-1}H = I\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Hence ",
        math(String.raw`H^{-1}G^{-1}`),
        " is a two-sided inverse of ",
        math(String.raw`GH`),
        ", and ",
        math(String.raw`GH`),
        " is invertible. Since ",
        math(String.raw`(GH)^{-1}`),
        " satisfies ",
        math(String.raw`(GH)^{-1}(GH) = I`),
        " (the meaning of invertible), the inverse is uniquely determined:",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(GH)^{-1}
&= (GH)^{-1}I
&&\bigl(\because\ \blkref{identity_matrix_is_right_unit_of_mat_mult}\bigr)\\
&= (GH)^{-1}\bigl((GH)(H^{-1}G^{-1})\bigr)
&&\bigl(\because\ \text{the right-inverse chain above}\bigr)\\
&= \bigl((GH)^{-1}(GH)\bigr)(H^{-1}G^{-1})
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= I(H^{-1}G^{-1})
&&\bigl(\because\ (GH)^{-1}(GH) = I\bigr)\\
&= H^{-1}G^{-1}
&&\bigl(\because\ \blkref{identity_matrix_is_left_unit_of_mat_mult}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "For every ",
        math(String.raw`X \in \mathrm{Mat}(n,\mathbb{C})`),
        ",",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(T_G \circ T_H)(X)
&= T_G\bigl(T_H(X)\bigr)
&&\bigl(\because\ \text{definition of the composition of maps}\bigr)\\
&= T_G\bigl((HX)H^{-1}\bigr)
&&\bigl(\because\ \blkref{mat_conj}\text{: }T_B\text{ as defined there (}B \to H\text{)}\bigr)\\
&= \Bigl(G\bigl((HX)H^{-1}\bigr)\Bigr)G^{-1}
&&\bigl(\because\ \blkref{mat_conj}\text{: }T_B\text{ as defined there (}B \to G\text{)}\bigr)\\
&= \Bigl(\bigl(G(HX)\bigr)H^{-1}\Bigr)G^{-1}
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= \Bigl(\bigl((GH)X\bigr)H^{-1}\Bigr)G^{-1}
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= \bigl((GH)X\bigr)(H^{-1}G^{-1})
&&\bigl(\because\ \blkref{mat_mult_associative}\bigr)\\
&= \bigl((GH)X\bigr)(GH)^{-1}
&&\bigl(\because\ (GH)^{-1} = H^{-1}G^{-1}\bigr)\\
&= T_{GH}(X)
&&\bigl(\because\ \blkref{mat_conj}\text{: }T_B\text{ as defined there (}B \to GH\text{)}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "holds. Hence ",
        math(String.raw`(T_G \circ T_H)(X) = T_{GH}(X)`),
        " for every ",
        math(String.raw`X \in \mathrm{Mat}(n,\mathbb{C})`),
        ", and therefore ",
        math(String.raw`T_G \circ T_H = T_{GH}`),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-11-02: 主張の中で T_B(A) = BAB^{-1} と定義し直していた共役写像を mat_conj の T_B（(BA)B^{-1} と読む）として述べ直し、合成則の T_A・T_{AB} も同じ写像とし、AB が正則であることを主張に入れた（証明の準備で示していた）。" +
          "三つの鎖の括弧を外した行（BACB^{-1} など）を括弧付きの行にし、名前だけの根拠「行列の積の結合法則」「単位元の性質」を mat_mult_associative・identity_matrix_is_left_unit_of_mat_mult・identity_matrix_is_right_unit_of_mat_mult へのラベル参照にした。結合法則を 1 行に 2 回使っていた行を 1 回ずつに割った（乗法性の鎖は 7 行から 9 行、合成則の鎖は 6 行から 8 行、逆元の 2 本は 4 行から 5 行）。合成則の正則な行列を A, B から G, H に、変数 M を X にした（乗法性の A と主張の頭の B、行列の大きさの文字と紛れないように）。「逆元の一意性から (AB)^{-1} = B^{-1}A^{-1}」を、(GH)^{-1}(GH) = I と右逆元の鎖から (GH)^{-1} = H^{-1}G^{-1} を出す 5 行の鎖にした（左逆元の鎖は GH が正則であることに使う）。正則の意味（正則な P について P^{-1} が満たす 2 式）を主張に書いた。主張は弱めていない（「GH は正則」を足した分だけ強めた）。" +
          "Lean の対応は Ising2D.Conjugation.conj_mul_matrix・conj_one_matrix・mul_mul_inv_rev_matrix・inv_rev_mul_mul_matrix・mulUnitOfChains（GH が正則）・units_mul_inv_rev_matrix・conj_comp_matrix・conj_comp_matrix_of_chains（ClaimConjugationIsRingHom.lean）、必要十分版 NecSuf.Conj.sandwich_mul・sandwich_one・sandwich_comp を同じ段の calc にした。数値検証: sagemath/check/117_conjugation_is_ring_homomorphism/check_02_chains.sage。",
        "式変形の書き方の統一（2026-08-09）。Step 1 / Step 2 / Step 3 という番号での区切りを、それぞれの中間目標の名前（乗法性・単位性・合成則）へ変えた。合成則の中の逆元の公式は式変形ではなく準備なので、そう呼び直した。証明の冒頭に置かれていた共役写像の定義への参照を、それを使った各鎖の直後へ移した（この生成器は \\blkref を定義していないので、(∵ …) の中には題を書き、ラベル参照は式の直後に置く）。式変形の段は 1 つも増減していない。",
        "2026-08-31 の式変形統一で、五本の鎖に行中の \\quad(\\because …) で置かれていた根拠 20 行を、他の証明と同じ行末の根拠列（aligned の &&）へ揃えた。内容・式変形・参照は変えていない。",
        "2026-11-17（Lean の通しの証明のゴールラインの確認）: 上の 2026-08-09 の記録にある「この生成器は \\blkref を定義していない」は当時の状態で、いまとは合わない。いまの生成器は \\blkref を定義しており（tools/build-latex.ts は \\cref に、tools/build-html.ts はブロックへのリンクに展開する）、本文のブロックは式の行の (∵ …) の中から \\blkref で引ける。",
      ],
    },
  },
  {
    id: "calculation_formulae_047_claim_commutator_via_anticommutators",
    kind: "claim",
    origin: { path: "_old/typst/parts/000_計算公式/046_claim_交換子と反交換子の関係.typ", ordinal: 47 },
    title: { text: "Relation between commutators and anticommutators" },
    labels: ["commutator_via_anticommutators"],
    lean: ["Ising2D.matComm_mul_eq_matAcomm_sub_matAcomm", "Ising2D.matComm_mul_eq_matAcomm_sub_matAcomm_tensorPow"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ". For ",
        math(String.raw`a, b, c \in \mathrm{Mat}(n,\mathbb{C})`),
        ", defining the commutator by ",
        math(String.raw`[x, y] := xy - yx`),
        " and the anticommutator by ",
        math(String.raw`[x, y]_+ := xy + yx`),
        ", the identity",
      ]),
      displayMath(String.raw`[ab, c] = a[b, c]_+ - [a, c]_+ b`),
      paragraph(["holds."]),
    ],
    proof: [
      displayMath(
        String.raw`\begin{aligned}
[ab, c]
&= (ab)c - c(ab) &&\bigl(\because \text{definition of the commutator}\bigr) \\
&= abc - cab &&\bigl(\because \text{associativity of matrix multiplication}\bigr) \\
&= abc + acb - acb - cab &&\bigl(\because\ acb - acb = O\bigr) \\
&= a(bc + cb) - acb - cab &&\bigl(\because \text{distributivity of matrix multiplication}\bigr) \\
&= a(bc + cb) - (ac + ca)b &&\bigl(\because \text{distributivity of matrix multiplication}\bigr) \\
&= a[b, c]_+ - [a, c]_+ b &&\bigl(\because \text{definition of the anticommutator}\bigr)
\end{aligned}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "式変形の書き方の統一（2026-08-09）。原文は右辺から始めて左辺へ着く鎖だったので、主張の左辺 [ab, c] から始める向きへ書き直した。原文が黙って使っていた「acb - acb = O を足す」段を 1 行として明示し、原文が 1 行にまとめていた結合法則と分配法則の適用を分けた。段は増えており、減った段は無い。",
        "2026-09-01 の式変形統一で、五段の根拠を行中の \\quad(\\because …) から他の証明と同じ行末の根拠列（aligned の &&）へ揃えた。内容・式変形・根拠は変えていない。",
        "2026-09-03 の式変形統一で、二箇所への分配法則を一行にまとめていた段を、左の括り出しと右の括り出しの二段へ分けた。内容・根拠は変えていない。",
      ],
    },
  },
  {
    id: "finite_matrix_definition_difference",
    kind: "definition",
    title: { text: "Difference of matrices" },
    labels: ["def_matrix_difference"],
    lean: ["Ising2D.matrix_sub_apply", "Ising2D.vec_sub_apply", "Ising2D.matrix_conf_sub_apply", "Ising2D.matrix_conf_sub_tensorPow_apply", "Ising2D.matrix_conf_sub_tensorPow_apply_as_tensorPow", "Ising2D.tensorPow_sub_matrix_conf_apply", "Ising2D.tensorPow_sub_apply", "Ising2D.confVec_sub_apply"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,p,\mathbb{C})`),
        ", we define the difference ",
        math(String.raw`A - B \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " entrywise by",
      ]),
      displayMath(String.raw`(A - B)_{ik} := A_{ik} - B_{ik}
\qquad (i \in \{1,\dots,m\},\ k \in \{1,\dots,p\})`),
      paragraph([
        "The right-hand side is the difference of complex numbers of ",
        ref("def_complex_difference"),
        ". The difference of column vectors is also determined by this formula, as the difference of matrices with ",
        math(String.raw`m`),
        " rows and 1 column, following ",
        ref("mat_mult"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 本文の多くの証明が「行列の差は成分ごと」を定義のブロックを置かずに根拠にしていた。eigenvector_of_A_theta_tilde Step 1 の同値の鎖を定義から引けるよう足した。",
      ],
    },
  },
  {
    id: "finite_matrix_definition_zero_matrix",
    kind: "definition",
    title: { text: "Zero matrix" },
    labels: ["def_zero_matrix"],
    lean: ["Ising2D.matrix_zero_apply", "Ising2D.vec_zero_apply", "Ising2D.matrix_conf_zero_apply", "Ising2D.tensorPow_zero_apply", "Ising2D.confVec_zero_apply"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        ", we define ",
        math(String.raw`O \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " entrywise by",
      ]),
      displayMath(String.raw`O_{ik} := 0
\qquad (i \in \{1,\dots,m\},\ k \in \{1,\dots,p\})`),
      paragraph([
        "and call it the zero matrix. When ",
        math(String.raw`p = 1`),
        " (for column vectors), we write it as ",
        math(String.raw`0`),
        " and call it the zero vector.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 本文の証明が「零行列」「零ベクトル」を定義のブロックを置かずに使っていた。matrix_difference_zero_iff_equal と def_eigenvector が引けるよう足した。",
      ],
    },
  },
  {
    id: "finite_matrix_definition_negation",
    kind: "definition",
    title: { text: "Negation of a matrix" },
    labels: ["def_matrix_negation"],
    lean: ["Ising2D.matrix_neg_apply", "Ising2D.matrix_conf_neg_apply", "Ising2D.tensorPow_neg_apply"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(m,p,\mathbb{C})`),
        ", we define ",
        math(String.raw`-A \in \mathrm{Mat}(m,p,\mathbb{C})`),
        " entrywise by",
      ]),
      displayMath(String.raw`(-A)_{ik} := -A_{ik}
\qquad (i \in \{1,\dots,m\},\ k \in \{1,\dots,p\})`),
      paragraph([
        "Here ",
        math(String.raw`-A_{ik} \in \mathbb{C}`),
        " on the right-hand side is given by ",
        ref("multiply_by_minus_one"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: 本文の証明が行列の符号反転 -A を定義のブロックを置かずに使っていた（pauli_matrix_products の反可換性の 3 式など）。pauli_matrix_products が引けるよう足した。",
      ],
    },
  },
  {
    id: "finite_matrix_claim_difference_is_zero_iff_equal",
    kind: "claim",
    title: { text: "Equivalence between the difference of matrices being the zero matrix and the matrices being equal" },
    labels: ["matrix_difference_zero_iff_equal"],
    lean: ["Ising2D.matrix_sub_eq_zero_iff", "Ising2D.vec_sub_eq_zero_iff", "Ising2D.matrix_sub_eq_zero_iff_tensorPow", "Ising2D.vec_sub_eq_zero_iff_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, p \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A, B \in \mathrm{Mat}(m,p,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`A - B = O \iff A = B`),
      paragraph([
        "holds. Here ",
        math(String.raw`A - B`),
        " is given by ",
        ref("def_matrix_difference"),
        " and ",
        math(String.raw`O`),
        " by ",
        ref("def_zero_matrix"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Matrices of the same size are equal when all their entries are equal. Below, ",
        math(String.raw`i`),
        " ranges over ",
        math(String.raw`\{1,\dots,m\}`),
        " and ",
        math(String.raw`k`),
        " over ",
        math(String.raw`\{1,\dots,p\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
&A - B = O \\
&\iff \forall i, k,\ (A - B)_{ik} = O_{ik}
   &&\bigl(\because \text{matrix equality is entrywise}\bigr) \\
&\iff \forall i, k,\ A_{ik} - B_{ik} = O_{ik}
   &&\bigl(\because \blkref{def_matrix_difference}\bigr) \\
&\iff \forall i, k,\ A_{ik} - B_{ik} = 0
   &&\bigl(\because \blkref{def_zero_matrix}\bigr) \\
&\iff \forall i, k,\ A_{ik} = B_{ik}
   &&\bigl(\because \text{moving a term to the other side}\bigr) \\
&\iff A = B
   &&\bigl(\because \text{matrix equality is entrywise}\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: eigenvector_of_A_theta_tilde Step 1 の「Av = λv ⟺ Av − λv = 0」が「移項」とだけ書いて行列（数ベクトル）の差の定義を経ていなかったので、成分ごとの移項に帰着する主張として足した。",
      ],
    },
  },
  {
    id: "finite_matrix_claim_difference_distributes_over_vector_product",
    kind: "claim",
    title: { text: "Distributivity of the product of a difference of matrices and a column vector" },
    labels: ["matrix_difference_mul_vector"],
    lean: ["Ising2D.sub_mulVec_eq", "Ising2D.sub_mulVec_eq_apply", "Ising2D.sub_mulVec_tensorPow"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A, B \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`v \in \mathbb{C}^n`),
        ",",
      ]),
      displayMath(String.raw`Av - Bv = (A - B) v`),
      paragraph([
        "holds. The difference is given by ",
        ref("def_matrix_difference"),
        ", and the product of a matrix and a column vector by ",
        ref("mat_mult"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
(Av - Bv)_i
&= (Av)_i - (Bv)_i
   &&\bigl(\because \blkref{def_matrix_difference}\bigr) \\
&= \sum_{j=1}^{n} A_{ij}\,v_j - \sum_{j=1}^{n} B_{ij}\,v_j
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= \sum_{j=1}^{n} \left(A_{ij}\,v_j - B_{ij}\,v_j\right)
   &&\bigl(\because \text{a difference of finite sums is the sum of the termwise differences}\bigr) \\
&= \sum_{j=1}^{n} \left(A_{ij} - B_{ij}\right) v_j
   &&\bigl(\because \text{distributivity}\bigr) \\
&= \sum_{j=1}^{n} (A - B)_{ij}\,v_j
   &&\bigl(\because \blkref{def_matrix_difference}\bigr) \\
&= ((A - B) v)_i
   &&\bigl(\because \blkref{mat_mult}\bigr)
\end{aligned}`),
      paragraph([
        "Hence all entries agree, and the claim follows.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: eigenvector_of_A_theta_tilde Step 1 が「行列とベクトルの積の分配則」を証明なしに根拠にしていたので足した。",
      ],
    },
  },
  {
    id: "finite_matrix_claim_vector_product_distributes_over_vector_difference",
    kind: "claim",
    title: { text: "Distributivity of the product of a matrix and a difference of column vectors" },
    labels: ["mat_mult_vector_difference"],
    lean: ["Ising2D.mat_mult_vector_difference"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`m, n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(m,n,\mathbb{C})`),
        ", and ",
        math(String.raw`u, w \in \mathbb{C}^n`),
        ",",
      ]),
      displayMath(String.raw`A(u - w) = Au - Aw`),
      paragraph([
        "holds. The difference is given by ",
        ref("def_matrix_difference"),
        ", and the product of a matrix and a column vector by ",
        ref("mat_mult"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Take ",
        math(String.raw`i \in \{1,\dots,m\}`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(A(u - w)\bigr)_i
&= \sum_{j=1}^{n} A_{ij}\,(u - w)_j
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= \sum_{j=1}^{n} A_{ij}\,(u_j - w_j)
   &&\bigl(\because \blkref{def_matrix_difference}\bigr) \\
&= \sum_{j=1}^{n} \left(A_{ij}\,u_j - A_{ij}\,w_j\right)
   &&\bigl(\because \text{distributivity}\bigr) \\
&= \sum_{j=1}^{n} A_{ij}\,u_j - \sum_{j=1}^{n} A_{ij}\,w_j
   &&\bigl(\because \text{a difference of finite sums is the sum of the termwise differences}\bigr) \\
&= (Au)_i - (Aw)_i
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= (Au - Aw)_i
   &&\bigl(\because \blkref{def_matrix_difference}\bigr)
\end{aligned}`),
      paragraph([
        "Hence all entries agree, and the claim follows.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: trace_of_idempotent Step 1 の Q(x − Qx) = Qx − Q(Qx) が「行列の積の分配則」を証明なしに根拠にしていたので、行列の差についての matrix_difference_mul_vector と対をなす、数ベクトルの差についての分配則として足した。",
      ],
    },
  },
  {
    id: "finite_matrix_definition_eigenvector",
    kind: "definition",
    title: { text: "Eigenvector" },
    labels: ["def_eigenvector"],
    lean: ["Ising2D.IsEigenvector"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        ", ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        ", and ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ". When ",
        math(String.raw`v \in \mathbb{C}^n`),
        " satisfies",
      ]),
      displayMath(String.raw`v \neq 0 \quad\text{and}\quad Av = \lambda v`),
      paragraph([
        "we call ",
        math(String.raw`v`),
        " an eigenvector of ",
        math(String.raw`A`),
        " for ",
        math(String.raw`\lambda`),
        ". Here ",
        math(String.raw`0`),
        " is the zero vector of ",
        math(String.raw`\mathbb{C}^n`),
        " (",
        ref("def_zero_matrix"),
        "), ",
        math(String.raw`Av`),
        " is the product of a matrix and a vector of ",
        ref("mat_mult"),
        ", and ",
        math(String.raw`\lambda v`),
        " is the scalar multiple of ",
        ref("def_matrix_scalar_multiple"),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: eigenvector_of_A_theta_tilde の statement と Step 2 が「固有ベクトル」を定義せずに使っていたので足した。",
      ],
    },
  },
  {
    id: "finite_matrix_definition_eigenvalue",
    kind: "definition",
    title: { text: "Eigenvalue" },
    labels: ["def_eigenvalue"],
    lean: ["Ising2D.IsEigenvalue"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`n \in \mathbb{Z}_{\geq 1}`),
        " and ",
        math(String.raw`A \in \mathrm{Mat}(n,\mathbb{C})`),
        ". For ",
        math(String.raw`\lambda \in \mathbb{C}`),
        ", when an eigenvector of ",
        math(String.raw`A`),
        " for ",
        math(String.raw`\lambda`),
        " (",
        ref("def_eigenvector"),
        ") exists, that is, when",
      ]),
      displayMath(String.raw`\exists\, v \in \mathbb{C}^n,\quad v \neq 0 \ \text{and}\ Av = \lambda v`),
      paragraph([
        "holds, we call ",
        math(String.raw`\lambda`),
        " an eigenvalue of ",
        math(String.raw`A`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: eigenvector_of_A_theta_tilde の Step 1 が「固有値」を定義せずに「固有値 ⟺ det(A(θ) − λI) = 0」を使っていたので足した。",
      ],
    },
  },
  {
    id: "finite_matrix_definition_determinant_two_by_two",
    kind: "definition",
    title: { tex: String.raw`2 \times 2 \text{ matrix determinant}` },
    labels: ["def_det_two_by_two"],
    lean: ["Ising2D.det_two_by_two_def"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`B \in \mathrm{Mat}(2,\mathbb{C})`),
        ", we define its determinant ",
        math(String.raw`\det B \in \mathbb{C}`),
        " by",
      ]),
      displayMath(String.raw`\det B := B_{11}B_{22} - B_{12}B_{21}`),
      paragraph([
        "In this paper we use determinants only for ",
        math(String.raw`2 \times 2`),
        " matrices.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: eigenvector_of_A_theta_tilde と diagonalization_check_P_D が「2×2 行列の行列式の定義」を本文に置かずに引いていたので足した。一般の n×n の行列式（Leibniz の定義）は使わない。",
      ],
    },
  },
  {
    id: "finite_matrix_claim_nonzero_kernel_iff_determinant_zero_two_by_two",
    kind: "claim",
    title: { tex: String.raw`2 \times 2 \text{ matrix: sending a non-} 0 \text{ vector to } 0 \text{ is equivalent to the determinant being } 0 \text{}` },
    labels: ["nonzero_kernel_iff_det_zero_two_by_two"],
    lean: ["Ising2D.exists_ne_zero_mulVec_eq_zero_iff_det_fin_two"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`B \in \mathrm{Mat}(2,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`\left(\exists\, v \in \mathbb{C}^2,\quad v \neq 0 \ \text{and}\ Bv = 0\right)
\iff \det B = 0`),
      paragraph([
        "holds. The product ",
        math(String.raw`Bv`),
        " is given by ",
        ref("mat_mult"),
        ", and ",
        math(String.raw`\det B`),
        " by ",
        ref("def_det_two_by_two"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "(Only if) Suppose that ",
        math(String.raw`v = (v_1, v_2)^{\mathsf T} \in \mathbb{C}^2`),
        " satisfies ",
        math(String.raw`v \neq 0`),
        " and ",
        math(String.raw`Bv = 0`),
        ". By ",
        ref("mat_mult"),
        ", ",
        math(String.raw`(Bv)_1 = B_{11}v_1 + B_{12}v_2`),
        " and ",
        math(String.raw`(Bv)_2 = B_{21}v_1 + B_{22}v_2`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
\det B \cdot v_1
&= \left(B_{11}B_{22} - B_{12}B_{21}\right)v_1
   &&\bigl(\because \blkref{def_det_two_by_two}\bigr) \\
&= B_{11}B_{22}v_1 - B_{12}B_{21}v_1
   &&\bigl(\because \text{distributivity}\bigr) \\
&= B_{22}B_{11}v_1 - B_{12}B_{21}v_1
   &&\bigl(\because \mathbb{C}\text{: commutativity of multiplication}\bigr) \\
&= B_{22}B_{11}v_1 - B_{12}B_{21}v_1 + \left(B_{22}B_{12}v_2 - B_{22}B_{12}v_2\right)
   &&\bigl(\because x - x = 0\ (x := B_{22}B_{12}v_2)\bigr) \\
&= B_{22}B_{11}v_1 - B_{12}B_{21}v_1 + \left(B_{22}B_{12}v_2 - B_{12}B_{22}v_2\right)
   &&\bigl(\because \mathbb{C}\text{: commutativity of multiplication}\bigr) \\
&= B_{22}B_{11}v_1 + B_{22}B_{12}v_2 - B_{12}B_{21}v_1 - B_{12}B_{22}v_2
   &&\bigl(\because \mathbb{C}\text{: commutativity and associativity of addition}\bigr) \\
&= B_{22}\left(B_{11}v_1 + B_{12}v_2\right) - B_{12}\left(B_{21}v_1 + B_{22}v_2\right)
   &&\bigl(\because \text{distributivity}\bigr) \\
&= B_{22}(Bv)_1 - B_{12}(Bv)_2
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{22}\cdot 0 - B_{12}\cdot 0
   &&\bigl(\because Bv = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
\det B \cdot v_2
&= \left(B_{11}B_{22} - B_{12}B_{21}\right)v_2
   &&\bigl(\because \blkref{def_det_two_by_two}\bigr) \\
&= B_{11}B_{22}v_2 - B_{12}B_{21}v_2
   &&\bigl(\because \text{distributivity}\bigr) \\
&= B_{11}B_{22}v_2 - B_{21}B_{12}v_2
   &&\bigl(\because \mathbb{C}\text{: commutativity of multiplication}\bigr) \\
&= B_{11}B_{22}v_2 - B_{21}B_{12}v_2 + \left(B_{11}B_{21}v_1 - B_{11}B_{21}v_1\right)
   &&\bigl(\because x - x = 0\ (x := B_{11}B_{21}v_1)\bigr) \\
&= B_{11}B_{22}v_2 - B_{21}B_{12}v_2 + \left(B_{11}B_{21}v_1 - B_{21}B_{11}v_1\right)
   &&\bigl(\because \mathbb{C}\text{: commutativity of multiplication}\bigr) \\
&= B_{11}B_{21}v_1 + B_{11}B_{22}v_2 - B_{21}B_{11}v_1 - B_{21}B_{12}v_2
   &&\bigl(\because \mathbb{C}\text{: commutativity and associativity of addition}\bigr) \\
&= B_{11}\left(B_{21}v_1 + B_{22}v_2\right) - B_{21}\left(B_{11}v_1 + B_{12}v_2\right)
   &&\bigl(\because \text{distributivity}\bigr) \\
&= B_{11}(Bv)_2 - B_{21}(Bv)_1
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{11}\cdot 0 - B_{21}\cdot 0
   &&\bigl(\because Bv = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "Since ",
        math(String.raw`v \neq 0`),
        ", there is ",
        math(String.raw`i \in \{1, 2\}`),
        " with ",
        math(String.raw`v_i \neq 0`),
        ". The chain above for that ",
        math(String.raw`i`),
        " gives ",
        math(String.raw`\det B \cdot v_i = 0`),
        ". Since ",
        math(String.raw`\mathbb{C}`),
        " is a field (",
        ref("complex_numbers_form_a_field"),
        ") and hence has no zero divisors, ",
        math(String.raw`\det B = 0`),
        " or ",
        math(String.raw`v_i = 0`),
        ", and the latter contradicts ",
        math(String.raw`v_i \neq 0`),
        ". Hence ",
        math(String.raw`\det B = 0`),
        ".",
      ]),
      paragraph([
        "(If) Suppose ",
        math(String.raw`\det B = 0`),
        ". According to whether the first row ",
        math(String.raw`(B_{11}, B_{12})`),
        " and the second row ",
        math(String.raw`(B_{21}, B_{22})`),
        " of ",
        math(String.raw`B`),
        " are zero, we split into the following three cases. The three cases do not overlap and exhaust all ",
        math(String.raw`B`),
        ".",
      ]),
      paragraph([
        "The case where the first row is nonzero (",
        math(String.raw`(B_{11}, B_{12}) \neq (0, 0)`),
        "). Put ",
        math(String.raw`v := (B_{12},\ -B_{11})^{\mathsf T}`),
        ". Since ",
        math(String.raw`B_{12} \neq 0`),
        " or ",
        math(String.raw`-B_{11} \neq 0`),
        ", we have ",
        math(String.raw`v \neq 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_1
&= B_{11}B_{12} + B_{12}\left(-B_{11}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{11}B_{12} - B_{12}B_{11}
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr) \\
&= B_{11}B_{12} - B_{11}B_{12}
   &&\bigl(\because \mathbb{C}\text{: commutativity of multiplication}\bigr) \\
&= 0
   &&\bigl(\because x - x = 0\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_2
&= B_{21}B_{12} + B_{22}\left(-B_{11}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{21}B_{12} - B_{22}B_{11}
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr) \\
&= B_{12}B_{21} - B_{11}B_{22}
   &&\bigl(\because \mathbb{C}\text{: commutativity of multiplication}\bigr) \\
&= -\left(B_{11}B_{22} - B_{12}B_{21}\right)
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr) \\
&= -\det B
   &&\bigl(\because \blkref{def_det_two_by_two}\bigr) \\
&= -0
   &&\bigl(\because \det B = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "The case where the first row is zero and the second row is nonzero (",
        math(String.raw`B_{11} = B_{12} = 0`),
        " and ",
        math(String.raw`(B_{21}, B_{22}) \neq (0, 0)`),
        "). Put ",
        math(String.raw`v := (B_{22},\ -B_{21})^{\mathsf T}`),
        ". Since ",
        math(String.raw`B_{22} \neq 0`),
        " or ",
        math(String.raw`-B_{21} \neq 0`),
        ", we have ",
        math(String.raw`v \neq 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_1
&= B_{11}B_{22} + B_{12}\left(-B_{21}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= 0\cdot B_{22} + 0\cdot\left(-B_{21}\right)
   &&\bigl(\because B_{11} = B_{12} = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_2
&= B_{21}B_{22} + B_{22}\left(-B_{21}\right)
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= B_{21}B_{22} - B_{22}B_{21}
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr) \\
&= B_{21}B_{22} - B_{21}B_{22}
   &&\bigl(\because \mathbb{C}\text{: commutativity of multiplication}\bigr) \\
&= 0
   &&\bigl(\because x - x = 0\bigr)
\end{aligned}`,
      ),
      paragraph([
        "The case where both rows are zero (",
        math(String.raw`B_{11} = B_{12} = B_{21} = B_{22} = 0`),
        "). Put ",
        math(String.raw`v := (1,\ 0)^{\mathsf T}`),
        ". Since ",
        math(String.raw`1 \neq 0`),
        ", we have ",
        math(String.raw`v \neq 0`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_1
&= B_{11}\cdot 1 + B_{12}\cdot 0
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= 0\cdot 1 + 0\cdot 0
   &&\bigl(\because B_{11} = B_{12} = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(Bv)_2
&= B_{21}\cdot 1 + B_{22}\cdot 0
   &&\bigl(\because \blkref{mat_mult}\bigr) \\
&= 0\cdot 1 + 0\cdot 0
   &&\bigl(\because B_{21} = B_{22} = 0\bigr) \\
&= 0
   &&\bigl(\because \mathbb{C}\text{: the arithmetic operations}\bigr)
\end{aligned}`,
      ),
      paragraph([
        "In every case there is ",
        math(String.raw`v \in \mathbb{C}^2`),
        " with ",
        math(String.raw`v \neq 0`),
        " and ",
        math(String.raw`Bv = 0`),
        ".",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-01: eigenvector_of_A_theta_tilde の Step 1 が「λ が固有値であることは det(A(θ) − λI) = 0 と同値」を証明なしに使っていたので、その中身として足した。一般の n×n の行列式の理論（余因子展開・乗法性）は使わず、2×2 の成分計算だけで示す。",
        "数値検証: sagemath/check/nonzero_kernel_iff_det_zero_two_by_two/。",
      ],
    },
  },
  {
    id: "finite_matrix_definition_adjugate_two_by_two",
    kind: "definition",
    title: { tex: String.raw`2 \times 2 \text{ matrix adjugate}` },
    labels: ["def_adjugate_two_by_two"],
    lean: ["Ising2D.adjTwo"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`B \in \mathrm{Mat}(2,\mathbb{C})`),
        ", we define its adjugate ",
        math(String.raw`\operatorname{adj} B \in \mathrm{Mat}(2,\mathbb{C})`),
        " by",
      ]),
      displayMath(String.raw`\operatorname{adj} B := \begin{pmatrix} B_{22} & -B_{12} \\ -B_{21} & B_{11} \end{pmatrix}`),
      paragraph([
        "The entries ",
        math(String.raw`-B_{12}`),
        " and ",
        math(String.raw`-B_{21}`),
        " are given by ",
        ref("multiply_by_minus_one"),
        ". In this paper we use adjugates only for ",
        math(String.raw`2 \times 2`),
        " matrices.",
      ]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: diagonalization_check_P_D の Step 4 が「det P̌_μ ≠ 0 より P̌_μ は可逆」を根拠なしに使っていたので、逆元を具体的に書くために足した。一般の n×n の余因子行列は使わない。",
      ],
    },
  },
  {
    id: "finite_matrix_claim_matrix_times_adjugate_two_by_two",
    kind: "claim",
    title: { tex: String.raw`2 \times 2 \text{ matrix multiplied on the right by its adjugate gives the determinant times the identity matrix}` },
    labels: ["matrix_times_adjugate_two_by_two"],
    lean: ["Ising2D.mul_adjTwo"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`B \in \mathrm{Mat}(2,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`B\,(\operatorname{adj} B) = (\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}`),
      paragraph([
        "holds. Here ",
        math(String.raw`\operatorname{adj} B`),
        " is given by ",
        ref("def_adjugate_two_by_two"),
        ", ",
        math(String.raw`\det B`),
        " by ",
        ref("def_det_two_by_two"),
        ", the product by ",
        ref("mat_mult"),
        ", the identity matrix by ",
        ref("def_identity_matrix"),
        ", and the scalar multiple by ",
        ref("def_matrix_scalar_multiple"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        ", so it suffices to show that their 4 entries agree.",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl(B\,(\operatorname{adj} B)\bigr)_{11}
&= B_{11}(\operatorname{adj} B)_{11} + B_{12}(\operatorname{adj} B)_{21}
   &&(\because\ \blkref{mat_mult})\\
&= B_{11}B_{22} + B_{12}(-B_{21})
   &&(\because\ \blkref{def_adjugate_two_by_two})\\
&= B_{11}B_{22} + \bigl(-(B_{12}B_{21})\bigr)
   &&(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to B_{12},\ w \to B_{21}))\\
&= B_{11}B_{22} - B_{12}B_{21}
   &&(\because\ \blkref{def_complex_difference}\ \text{read from right to left})\\
&= \det B
   &&(\because\ \blkref{def_det_two_by_two}\ \text{read from right to left})\\
&= (\det B)\,1_{\mathbb{C}}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, read from right to left})\\
&= (\det B)\,\delta_{11}
   &&(\because\ \blkref{def_kronecker_delta}\ \text{read from right to left})\\
&= (\det B)\,\bigl(I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{11}
   &&(\because\ \blkref{def_identity_matrix}\ \text{read from right to left})\\
&= \bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{11}
   &&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{read from right to left})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\bigl(B\,(\operatorname{adj} B)\bigr)_{12}
&= B_{11}(\operatorname{adj} B)_{12} + B_{12}(\operatorname{adj} B)_{22}
   &&(\because\ \blkref{mat_mult})\\
&= B_{11}(-B_{12}) + B_{12}B_{11}
   &&(\because\ \blkref{def_adjugate_two_by_two})\\
&= \bigl(-(B_{11}B_{12})\bigr) + B_{12}B_{11}
   &&(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to B_{11},\ w \to B_{12}))\\
&= \bigl(-(B_{11}B_{12})\bigr) + B_{11}B_{12}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&= 0_{\mathbb{C}}
   &&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to B_{11}B_{12}))\\
&= (\det B)\,0_{\mathbb{C}}
   &&(\because\ \blkref{complex_times_zero_is_zero}\ \text{read from right to left})\\
&= (\det B)\,\delta_{12}
   &&(\because\ \blkref{def_kronecker_delta}\ \text{read from right to left})\\
&= (\det B)\,\bigl(I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{12}
   &&(\because\ \blkref{def_identity_matrix}\ \text{read from right to left})\\
&= \bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{12}
   &&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{read from right to left})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\bigl(B\,(\operatorname{adj} B)\bigr)_{21}
&= B_{21}(\operatorname{adj} B)_{11} + B_{22}(\operatorname{adj} B)_{21}
   &&(\because\ \blkref{mat_mult})\\
&= B_{21}B_{22} + B_{22}(-B_{21})
   &&(\because\ \blkref{def_adjugate_two_by_two})\\
&= B_{21}B_{22} + \bigl(-(B_{22}B_{21})\bigr)
   &&(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to B_{22},\ w \to B_{21}))\\
&= B_{21}B_{22} + \bigl(-(B_{21}B_{22})\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&= \bigl(-(B_{21}B_{22})\bigr) + B_{21}B_{22}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition})\\
&= 0_{\mathbb{C}}
   &&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to B_{21}B_{22}))\\
&= (\det B)\,0_{\mathbb{C}}
   &&(\because\ \blkref{complex_times_zero_is_zero}\ \text{read from right to left})\\
&= (\det B)\,\delta_{21}
   &&(\because\ \blkref{def_kronecker_delta}\ \text{read from right to left})\\
&= (\det B)\,\bigl(I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{21}
   &&(\because\ \blkref{def_identity_matrix}\ \text{read from right to left})\\
&= \bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{21}
   &&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{read from right to left})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\bigl(B\,(\operatorname{adj} B)\bigr)_{22}
&= B_{21}(\operatorname{adj} B)_{12} + B_{22}(\operatorname{adj} B)_{22}
   &&(\because\ \blkref{mat_mult})\\
&= B_{21}(-B_{12}) + B_{22}B_{11}
   &&(\because\ \blkref{def_adjugate_two_by_two})\\
&= \bigl(-(B_{21}B_{12})\bigr) + B_{22}B_{11}
   &&(\because\ \blkref{complex_times_negation_is_negation_of_product_in_cc}\ (z \to B_{21},\ w \to B_{12}))\\
&= B_{22}B_{11} + \bigl(-(B_{21}B_{12})\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition})\\
&= B_{11}B_{22} + \bigl(-(B_{12}B_{21})\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication, at 2 places})\\
&= B_{11}B_{22} - B_{12}B_{21}
   &&(\because\ \blkref{def_complex_difference}\ \text{read from right to left})\\
&= \det B
   &&(\because\ \blkref{def_det_two_by_two}\ \text{read from right to left})\\
&= (\det B)\,1_{\mathbb{C}}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, read from right to left})\\
&= (\det B)\,\delta_{22}
   &&(\because\ \blkref{def_kronecker_delta}\ \text{read from right to left})\\
&= (\det B)\,\bigl(I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{22}
   &&(\because\ \blkref{def_identity_matrix}\ \text{read from right to left})\\
&= \bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{22}
   &&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{read from right to left})
\end{aligned}`),
      paragraph(["Hence all 4 entries agree, and the claim follows."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: two_sided_inverse_of_two_by_two_with_nonzero_det の右逆元の側の準備として足した。数値検証: sagemath/check/matrix_times_adjugate_two_by_two/。",
        "2026-11-11（Lean の通しの証明）: 準備 (a)・(c) を主張 complex_times_negation_is_negation_of_product_in_cc・negation_plus_self_is_zero_in_cc（000_calculation_formulae_30_44.ts）へ移し、成分の鎖から引くようにした。値と主張は不変。",
      ],
    },
  },
  {
    id: "finite_matrix_claim_adjugate_times_matrix_two_by_two",
    kind: "claim",
    title: { tex: String.raw`2 \times 2 \text{ matrix multiplied on the left by its adjugate gives the determinant times the identity matrix}` },
    labels: ["adjugate_times_matrix_two_by_two"],
    lean: ["Ising2D.adjTwo_mul"],
    statement: [
      paragraph([
        "For ",
        math(String.raw`B \in \mathrm{Mat}(2,\mathbb{C})`),
        ",",
      ]),
      displayMath(String.raw`(\operatorname{adj} B)\,B = (\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}`),
      paragraph([
        "holds. Here ",
        math(String.raw`\operatorname{adj} B`),
        " is given by ",
        ref("def_adjugate_two_by_two"),
        ", ",
        math(String.raw`\det B`),
        " by ",
        ref("def_det_two_by_two"),
        ", the product by ",
        ref("mat_mult"),
        ", the identity matrix by ",
        ref("def_identity_matrix"),
        ", and the scalar multiple by ",
        ref("def_matrix_scalar_multiple"),
        ".",
      ]),
    ],
    proof: [
      paragraph([
        "Both sides are elements of ",
        math(String.raw`\mathrm{Mat}(2,\mathbb{C})`),
        ", so it suffices to show that their 4 entries agree.",
      ]),
      displayMath(String.raw`\begin{aligned}
\bigl((\operatorname{adj} B)\,B\bigr)_{11}
&= (\operatorname{adj} B)_{11}B_{11} + (\operatorname{adj} B)_{12}B_{21}
   &&(\because\ \blkref{mat_mult})\\
&= B_{22}B_{11} + (-B_{12})\,B_{21}
   &&(\because\ \blkref{def_adjugate_two_by_two})\\
&= B_{22}B_{11} + \bigl(-(B_{12}B_{21})\bigr)
   &&(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to B_{12},\ w \to B_{21}))\\
&= B_{11}B_{22} + \bigl(-(B_{12}B_{21})\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&= B_{11}B_{22} - B_{12}B_{21}
   &&(\because\ \blkref{def_complex_difference}\ \text{read from right to left})\\
&= \det B
   &&(\because\ \blkref{def_det_two_by_two}\ \text{read from right to left})\\
&= (\det B)\,1_{\mathbb{C}}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, read from right to left})\\
&= (\det B)\,\delta_{11}
   &&(\because\ \blkref{def_kronecker_delta}\ \text{read from right to left})\\
&= (\det B)\,\bigl(I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{11}
   &&(\because\ \blkref{def_identity_matrix}\ \text{read from right to left})\\
&= \bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{11}
   &&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{read from right to left})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\bigl((\operatorname{adj} B)\,B\bigr)_{12}
&= (\operatorname{adj} B)_{11}B_{12} + (\operatorname{adj} B)_{12}B_{22}
   &&(\because\ \blkref{mat_mult})\\
&= B_{22}B_{12} + (-B_{12})\,B_{22}
   &&(\because\ \blkref{def_adjugate_two_by_two})\\
&= B_{22}B_{12} + \bigl(-(B_{12}B_{22})\bigr)
   &&(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to B_{12},\ w \to B_{22}))\\
&= B_{22}B_{12} + \bigl(-(B_{22}B_{12})\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&= \bigl(-(B_{22}B_{12})\bigr) + B_{22}B_{12}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition})\\
&= 0_{\mathbb{C}}
   &&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to B_{22}B_{12}))\\
&= (\det B)\,0_{\mathbb{C}}
   &&(\because\ \blkref{complex_times_zero_is_zero}\ \text{read from right to left})\\
&= (\det B)\,\delta_{12}
   &&(\because\ \blkref{def_kronecker_delta}\ \text{read from right to left})\\
&= (\det B)\,\bigl(I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{12}
   &&(\because\ \blkref{def_identity_matrix}\ \text{read from right to left})\\
&= \bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{12}
   &&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{read from right to left})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\bigl((\operatorname{adj} B)\,B\bigr)_{21}
&= (\operatorname{adj} B)_{21}B_{11} + (\operatorname{adj} B)_{22}B_{21}
   &&(\because\ \blkref{mat_mult})\\
&= (-B_{21})\,B_{11} + B_{11}B_{21}
   &&(\because\ \blkref{def_adjugate_two_by_two})\\
&= \bigl(-(B_{21}B_{11})\bigr) + B_{11}B_{21}
   &&(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to B_{21},\ w \to B_{11}))\\
&= \bigl(-(B_{21}B_{11})\bigr) + B_{21}B_{11}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&= 0_{\mathbb{C}}
   &&(\because\ \blkref{negation_plus_self_is_zero_in_cc}\ (x \to B_{21}B_{11}))\\
&= (\det B)\,0_{\mathbb{C}}
   &&(\because\ \blkref{complex_times_zero_is_zero}\ \text{read from right to left})\\
&= (\det B)\,\delta_{21}
   &&(\because\ \blkref{def_kronecker_delta}\ \text{read from right to left})\\
&= (\det B)\,\bigl(I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{21}
   &&(\because\ \blkref{def_identity_matrix}\ \text{read from right to left})\\
&= \bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{21}
   &&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{read from right to left})
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
\bigl((\operatorname{adj} B)\,B\bigr)_{22}
&= (\operatorname{adj} B)_{21}B_{12} + (\operatorname{adj} B)_{22}B_{22}
   &&(\because\ \blkref{mat_mult})\\
&= (-B_{21})\,B_{12} + B_{11}B_{22}
   &&(\because\ \blkref{def_adjugate_two_by_two})\\
&= \bigl(-(B_{21}B_{12})\bigr) + B_{11}B_{22}
   &&(\because\ \blkref{negation_times_complex_is_negation_of_product_in_cc}\ (z \to B_{21},\ w \to B_{12}))\\
&= B_{11}B_{22} + \bigl(-(B_{21}B_{12})\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of addition})\\
&= B_{11}B_{22} + \bigl(-(B_{12}B_{21})\bigr)
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: commutativity of multiplication})\\
&= B_{11}B_{22} - B_{12}B_{21}
   &&(\because\ \blkref{def_complex_difference}\ \text{read from right to left})\\
&= \det B
   &&(\because\ \blkref{def_det_two_by_two}\ \text{read from right to left})\\
&= (\det B)\,1_{\mathbb{C}}
   &&(\because\ \blkref{complex_numbers_form_a_field}\ \text{: multiplicative identity, read from right to left})\\
&= (\det B)\,\delta_{22}
   &&(\because\ \blkref{def_kronecker_delta}\ \text{read from right to left})\\
&= (\det B)\,\bigl(I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{22}
   &&(\because\ \blkref{def_identity_matrix}\ \text{read from right to left})\\
&= \bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)_{22}
   &&(\because\ \blkref{def_matrix_scalar_multiple}\ \text{read from right to left})
\end{aligned}`),
      paragraph(["Hence all 4 entries agree, and the claim follows."]),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: two_sided_inverse_of_two_by_two_with_nonzero_det の左逆元の側の準備として足した。数値検証: sagemath/check/adjugate_times_matrix_two_by_two/。",
        "2026-11-11（Lean の通しの証明）: 準備 (b) と、matrix_times_adjugate_two_by_two の準備 (c) を引いていた行を、主張 negation_times_complex_is_negation_of_product_in_cc・negation_plus_self_is_zero_in_cc（000_calculation_formulae_30_44.ts）の参照にした。値と主張は不変。",
      ],
    },
  },
  {
    id: "finite_matrix_claim_two_sided_inverse_of_two_by_two_with_nonzero_det",
    kind: "claim",
    title: { tex: String.raw`\text{If the determinant is not } 0 \text{, a } 2 \times 2 \text{ matrix has a two-sided inverse}` },
    labels: ["two_sided_inverse_of_two_by_two_with_nonzero_det"],
    lean: ["Ising2D.two_sided_inverse_of_two_by_two", "Ising2D.mul_detInv_smul_adjTwo", "Ising2D.detInv_smul_adjTwo_mul"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`B \in \mathrm{Mat}(2,\mathbb{C})`),
        " satisfy ",
        math(String.raw`\det B \neq 0_{\mathbb{C}}`),
        " (",
        ref("def_det_two_by_two"),
        "), that is, ",
        math(String.raw`\det B \in \mathbb{C}^{\times}`),
        " (",
        ref("multiplicative_group_of_cc"),
        "), and write its inverse as ",
        math(String.raw`(\det B)^{-1} \in \mathbb{C}^{\times}`),
        ". Setting",
      ]),
      displayMath(String.raw`h := (\det B)^{-1}\,(\operatorname{adj} B) \in \mathrm{Mat}(2,\mathbb{C})`),
      paragraph([
        "(",
        math(String.raw`\operatorname{adj} B`),
        " is given by ",
        ref("def_adjugate_two_by_two"),
        " and the scalar multiple by ",
        ref("def_matrix_scalar_multiple"),
        "), we have",
      ]),
      displayMath(String.raw`B\,h = I_{\mathrm{Mat}(2,\mathbb{C})} \quad\text{and}\quad h\,B = I_{\mathrm{Mat}(2,\mathbb{C})}`),
      paragraph([
        "That is, ",
        math(String.raw`h`),
        " is a two-sided inverse of ",
        math(String.raw`B`),
        ". The product is given by ",
        ref("mat_mult"),
        " and the identity matrix by ",
        ref("def_identity_matrix"),
        ".",
      ]),
    ],
    proof: [
      displayMath(String.raw`\begin{aligned}
B\,h
&= B\bigl((\det B)^{-1}\,(\operatorname{adj} B)\bigr)
   &&(\because\ h\ \text{as defined})\\
&= (\det B)^{-1}\bigl(B\,(\operatorname{adj} B)\bigr)
   &&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\ (m, n, p \to 2,\ a \to (\det B)^{-1},\ \text{its}\ (A, B) \to (B,\ \operatorname{adj} B))\bigr)\\
&= (\det B)^{-1}\bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)
   &&(\because\ \blkref{matrix_times_adjugate_two_by_two})\\
&= \bigl((\det B)^{-1}\det B\bigr)\,I_{\mathrm{Mat}(2,\mathbb{C})}
   &&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (m, n \to 2,\ a \to (\det B)^{-1},\ b \to \det B,\ A \to I_{\mathrm{Mat}(2,\mathbb{C})})\bigr)\\
&= 1_{\mathbb{C}}\,I_{\mathrm{Mat}(2,\mathbb{C})}
   &&(\because\ \blkref{multiplicative_group_of_cc}\ \text{: inverse}\ (\det B \in \mathbb{C}^{\times}))\\
&= I_{\mathrm{Mat}(2,\mathbb{C})}
   &&\bigl(\because\ \blkref{scalar_multiple_by_one}\ (m, n \to 2,\ A \to I_{\mathrm{Mat}(2,\mathbb{C})})\bigr)
\end{aligned}`),
      displayMath(String.raw`\begin{aligned}
h\,B
&= \bigl((\det B)^{-1}\,(\operatorname{adj} B)\bigr)\,B
   &&(\because\ h\ \text{as defined})\\
&= (\det B)^{-1}\bigl((\operatorname{adj} B)\,B\bigr)
   &&\bigl(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\ (m, n, p \to 2,\ a \to (\det B)^{-1},\ \text{its}\ (A, B) \to (\operatorname{adj} B,\ B))\bigr)\\
&= (\det B)^{-1}\bigl((\det B)\,I_{\mathrm{Mat}(2,\mathbb{C})}\bigr)
   &&(\because\ \blkref{adjugate_times_matrix_two_by_two})\\
&= \bigl((\det B)^{-1}\det B\bigr)\,I_{\mathrm{Mat}(2,\mathbb{C})}
   &&\bigl(\because\ \blkref{scalar_multiple_is_associative}\ (m, n \to 2,\ a \to (\det B)^{-1},\ b \to \det B,\ A \to I_{\mathrm{Mat}(2,\mathbb{C})})\bigr)\\
&= 1_{\mathbb{C}}\,I_{\mathrm{Mat}(2,\mathbb{C})}
   &&(\because\ \blkref{multiplicative_group_of_cc}\ \text{: inverse}\ (\det B \in \mathbb{C}^{\times}))\\
&= I_{\mathrm{Mat}(2,\mathbb{C})}
   &&\bigl(\because\ \blkref{scalar_multiple_by_one}\ (m, n \to 2,\ A \to I_{\mathrm{Mat}(2,\mathbb{C})})\bigr)
\end{aligned}`),
    ],
    conversion: {
      status: "added",
      notes: [
        "2026-11-11（Lean の通しの証明）: diagonalization_check_P_D の Step 4 が「det P̌_μ ≠ 0 より P̌_μ は可逆」を根拠なしに使っていたので足した。def_invertible_elements_of_R（M → 1）の可逆の定義の h をこの主張で与える。一般の n×n の行列式の理論（余因子展開・乗法性）は使わず、2×2 の成分計算だけで示す。数値検証: sagemath/check/two_sided_inverse_of_two_by_two_with_nonzero_det/。",
      ],
    },
  },
]);
