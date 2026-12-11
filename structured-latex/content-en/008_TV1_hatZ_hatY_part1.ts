import { defineBlocks, paragraph, math, displayMath, list, ref } from "../schema.ts";

// First half (in document order) of the chapter "relation between T_{V_1}(hat Z) and hat Z, hat Y".
// Covers 000-017, 036, 018, 019 of parts/008 (the document order does not match the serial numbers
// of the source file names, so no range of serial numbers is put in the file name). The order is the canonical document order.
export default defineBlocks([
  {
    id: "heading_TV1_hatZ_hatY",
    kind: "heading",
    level: 2,
    origin: { path: "_old/typst/main.typ", ordinal: 10 },
    title: { tex: String.raw`\sinh,\cosh\text{: Taylor expansions; invertible matrices and the conjugation map } T_g` },
    labels: [],
  },
  {
    id: "TV1_hatZ_hatY_009_definition_invertible_elements",
    kind: "definition",
    origin: {
      path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/008_definition_環の乗法群.typ",
      ordinal: 9,
    },
    title: { tex: String.raw`\mathrm{Mat}(2^M,\mathbb{C}) \text{: invertible elements}` },
    labels: ["def_invertible_elements_of_R"],
    lean: ["Ising2D.invertible_product_right_inverse_tensorPow", "Ising2D.invertible_product_left_inverse_tensorPow", "Ising2D.tensorPow_units_correspond_to_invertible_elements"],
    statement: [
      paragraph([
        "Let ",
        math(String.raw`M \in \mathbb{Z}_{\geq 1}`),
        ". The product of matrices is as defined in ",
        ref("mat_mult"),
        ", the scalar multiple of matrices is as defined in ",
        ref("def_matrix_scalar_multiple"),
        ", and the operations on complex coefficients are as in ",
        ref("complex_numbers_form_a_field"),
        ".",
      ]),
      paragraph([
        "We write ",
        math(String.raw`R := \mathrm{Mat}(2^M,\mathbb{C})`),
        ", and write ",
        math(String.raw`I := I_{\mathrm{Mat}(2^M,\mathbb{C})}`),
        " for the identity matrix of ",
        ref("def_identity_matrix"),
        ". We say that ",
        math(String.raw`g \in R`),
        " is invertible if",
      ]),
      displayMath(String.raw`\exists h \in R,\quad g\,h = I \ \text{ and } \ h\,g = I`),
      paragraph([
        "holds. The set of all invertible elements is denoted by",
      ]),
      displayMath(
        String.raw`R^\times := \{\, g \in R \mid g \text{ is invertible} \,\}`,
      ),
      paragraph([
        "For ",
        math(String.raw`g \in R^\times`),
        ", the ",
        math(String.raw`h`),
        " above is uniquely determined, and we write it as ",
        math(String.raw`g^{-1}`),
        ". Moreover, the following hold.",
      ]),
      list([
        ["(i) ", math(String.raw`I \in R^\times`), " and ", math(String.raw`I^{-1} = I`), "."],
        [
          "(ii) If ",
          math(String.raw`g_1, g_2 \in R^\times`),
          ", then ",
          math(String.raw`g_1 g_2 \in R^\times`),
          " and ",
          math(String.raw`(g_1g_2)^{-1} = g_2^{-1}g_1^{-1}`),
          ".",
        ],
        [
          "(iii) If ",
          math(String.raw`g \in R^\times`),
          ", then ",
          math(String.raw`g^{-1} \in R^\times`),
          " and ",
          math(String.raw`(g^{-1})^{-1} = g`),
          ".",
        ],
        [
          "(iv) If ",
          math(String.raw`c \in \mathbb{C}\setminus\{0\}`),
          ", then ",
          math(String.raw`c\,I \in R^\times`),
          " and ",
          math(String.raw`(cI)^{-1} = c^{-1}I`),
          ".",
        ],
      ]),
    ],
    proof: [
      paragraph([
        "(Uniqueness of the inverse) Suppose that ",
        math(String.raw`h_1, h_2 \in R`),
        " satisfy ",
        math(String.raw`g h_1 = h_1 g = I`),
        " and ",
        math(String.raw`g h_2 = h_2 g = I`),
        ".",
      ]),
      displayMath(
        String.raw`\begin{aligned}
h_1
&= h_1 I
&&(\because\ \text{multiplying by the identity matrix on the right does not change a matrix }\blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= h_1 (g h_2)
&&(\because\ g h_2 = I\ \text{substituted})\\
&= (h_1 g) h_2
&&(\because\ \text{associativity of the matrix product }\blkref{mat_mult_associative})\\
&= I h_2
&&(\because\ h_1 g = I\ \text{substituted})\\
&= h_2
&&(\because\ \text{multiplying by the identity matrix on the left does not change a matrix }\blkref{identity_matrix_is_left_unit_of_mat_mult})
\end{aligned}`,
      ),
      paragraph(["Therefore the inverse is unique."]),
      paragraph([
        "(i) By ",
        math(String.raw`I\,I = I`),
        " (applying ",
        ref("identity_matrix_is_left_unit_of_mat_mult"),
        " to ",
        math(String.raw`A = I`),
        "), ",
        math(String.raw`h = I`),
        " satisfies the condition ",
        math(String.raw`I\,h = h\,I = I`),
        " for an inverse of ",
        math(String.raw`I`),
        ". Hence ",
        math(String.raw`I \in R^\times`),
        ", and by the uniqueness of the inverse, ",
        math(String.raw`I^{-1} = I`),
        ".",
      ]),
      paragraph([
        "(ii) Put ",
        math(String.raw`h := g_2^{-1}g_1^{-1}`),
        ". Then",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(g_1g_2)h
&= (g_1g_2)(g_2^{-1}g_1^{-1})
&&(\because\ h = g_2^{-1}g_1^{-1}\ \text{substituted})\\
&= \bigl((g_1g_2)g_2^{-1}\bigr)g_1^{-1}
&&(\because\ \text{associativity of the matrix product }\blkref{mat_mult_associative})\\
&= \bigl(g_1(g_2g_2^{-1})\bigr)g_1^{-1}
&&(\because\ \text{associativity of the matrix product }\blkref{mat_mult_associative})\\
&= (g_1 I) g_1^{-1}
&&(\because\ g_2 g_2^{-1} = I)\\
&= g_1g_1^{-1}
&&(\because\ \text{multiplying by the identity matrix on the right does not change a matrix }\blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= I
&&(\because\ g_1 g_1^{-1} = I)
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
h(g_1g_2)
&= (g_2^{-1}g_1^{-1})(g_1g_2)
&&(\because\ h = g_2^{-1}g_1^{-1}\ \text{substituted})\\
&= \bigl((g_2^{-1}g_1^{-1})g_1\bigr)g_2
&&(\because\ \text{associativity of the matrix product }\blkref{mat_mult_associative})\\
&= \bigl(g_2^{-1}(g_1^{-1}g_1)\bigr)g_2
&&(\because\ \text{associativity of the matrix product }\blkref{mat_mult_associative})\\
&= (g_2^{-1} I) g_2
&&(\because\ g_1^{-1} g_1 = I)\\
&= g_2^{-1}g_2
&&(\because\ \text{multiplying by the identity matrix on the right does not change a matrix }\blkref{identity_matrix_is_right_unit_of_mat_mult})\\
&= I
&&(\because\ g_2^{-1} g_2 = I)
\end{aligned}`,
      ),
      paragraph([
        "Therefore ",
        math(String.raw`g_1g_2 \in R^\times`),
        ", and by the uniqueness of the inverse, ",
        math(String.raw`(g_1g_2)^{-1} = g_2^{-1}g_1^{-1}`),
        ".",
      ]),
      paragraph([
        "(iii) ",
        math(String.raw`g g^{-1} = g^{-1} g = I`),
        " states directly that ",
        math(String.raw`g`),
        " satisfies the condition for an inverse of ",
        math(String.raw`g^{-1}`),
        ". Hence ",
        math(String.raw`g^{-1} \in R^\times`),
        ", and by the uniqueness of the inverse, ",
        math(String.raw`(g^{-1})^{-1} = g`),
        ".",
      ]),
      paragraph([
        "(iv) Since ",
        math(String.raw`c \neq 0`),
        ", there is a multiplicative inverse ",
        math(String.raw`c^{-1} \in \mathbb{C}`),
        " as in ",
        ref("complex_numbers_form_a_field"),
        ", and ",
        math(String.raw`c\,c^{-1} = c^{-1}c = 1`),
        ". The claim follows from the following 2 chains of equalities.",
      ]),
      displayMath(
        String.raw`\begin{aligned}
(cI)(c^{-1}I)
&= c\bigl(I(c^{-1}I)\bigr)
&&(\because\ (aA)B = a(AB)\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= c\bigl(c^{-1}(I\,I)\bigr)
&&(\because\ A(aB) = a(AB)\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&= (c\,c^{-1})(I\,I)
&&(\because\ a(bA) = (ab)A\ \blkref{scalar_multiple_is_associative})\\
&= (c\,c^{-1})I
&&(\because\ \text{multiplying by the identity matrix on the left does not change a matrix }\blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied to}\ A = I\ \text{})\\
&= 1\,I
&&(\because\ c\,c^{-1} = 1)\\
&= I
&&(\because\ 1A = A\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      displayMath(
        String.raw`\begin{aligned}
(c^{-1}I)(cI)
&= c^{-1}\bigl(I(cI)\bigr)
&&(\because\ (aA)B = a(AB)\ \blkref{scalar_multiple_factors_out_of_left_factor})\\
&= c^{-1}\bigl(c(I\,I)\bigr)
&&(\because\ A(aB) = a(AB)\ \blkref{scalar_multiple_factors_out_of_right_factor})\\
&= (c^{-1}c)(I\,I)
&&(\because\ a(bA) = (ab)A\ \blkref{scalar_multiple_is_associative})\\
&= (c^{-1}c)I
&&(\because\ \text{multiplying by the identity matrix on the left does not change a matrix }\blkref{identity_matrix_is_left_unit_of_mat_mult}\ \text{applied to}\ A = I\ \text{})\\
&= 1\,I
&&(\because\ c^{-1}c = 1)\\
&= I
&&(\because\ 1A = A\ \blkref{scalar_multiple_by_one})
\end{aligned}`,
      ),
      paragraph([
        "Therefore ",
        math(String.raw`cI \in R^\times`),
        ", and by the uniqueness of the inverse, ",
        math(String.raw`(cI)^{-1} = c^{-1}I`),
        ".",
      ]),
    ],
    conversion: {
      status: "converted",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。I_{(Mat(2,C))^{⊗M}} を 2^M 次の単位行列 I_{Mat(2^M,C)} へ、Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
        "原文（parts/008/008）は「環 R の乗法群 R^×」という一般の環についての定義だった。README 2 節「環・体などの一般論に持ち上げた証明は使わない」・3 節 2「脇道の一般論なら具体的な形に落として本文に書く」に従い、Mat(2,C)^{⊗M} の可逆元についての具体的な定義へ書き換え、以降の証明で実際に使う性質（逆元の一意性、単位元・積・逆元・スカラー倍についての可逆性）だけを主張として立てた。一般の環についての元の記述は notes/008_group_theory_general.ts へ移した。",
        "2026-11-01: SageMath の検算（sagemath/check/def_invertible_elements_of_R/）に合わせて根拠を直した。単位行列との積・行列の積の結合律・スカラー倍の性質を述べるブロックが本文に無かったので、" +
          "def_kronecker_delta・def_identity_matrix・def_matrix_scalar_multiple・mat_mult_associative・identity_matrix_is_left_unit_of_mat_mult・identity_matrix_is_right_unit_of_mat_mult・scalar_multiple_factors_out_of_left_factor・scalar_multiple_factors_out_of_right_factor・scalar_multiple_is_associative・scalar_multiple_by_one（と complex_zero_times_is_zero） を足し、各行から引いた。" +
          "(ii) の鎖は結合律を 2 回使うので 2 行に分けた。(i) の I I = I に根拠を付けた。(iv) は旧証明が scalar_identity_commutes（[cI, A] = 0）を引いていたが、鎖は交換子を使わないので、スカラー倍の性質を一つずつ引く 6 行の鎖に書き直した。",
      ],
    },
  },
  {
    id: "TV1_hatZ_hatY_011_definition_T_g",
    kind: "definition",
    origin: {
      path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/010_definition_T_g.typ",
      ordinal: 11,
    },
    title: { tex: String.raw`T_g \text{}` },
    labels: ["def_T_g"],
    lean: ["Ising2D.TConj", "Ising2D.TConj_apply"],
    statement: [
      paragraph([
        "Using the notation of ",
        ref("def_invertible_elements_of_R"),
        ", for ",
        math(String.raw`g \in (\mathrm{Mat}(2^M,\mathbb{C}))^\times`),
        " we define",
      ]),
      displayMath(
        String.raw`T_g : \mathrm{Mat}(2^M,\mathbb{C}) \to \mathrm{Mat}(2^M,\mathbb{C}), \quad h \mapsto g \cdot h \cdot g^{-1}`,
      ),
    ],
    conversion: {
      status: "converted",
      notes: [
        "抽象テンソル積の記法を廃した（README のゴール設定 2 節）。Mat(2,C)^{⊗M}（抽象テンソル冪）を具体的な行列空間 Mat(2^M,C) へ置き換えた。主張・証明の内容と段階構造・ラベルは変えていない。",
      ],
    },
  },
  {
    id: "TV1_hatZ_hatY_015_claim_linearity_of_T",
    kind: "claim",
    origin: {
      path: "_old/typst/parts/008_T_V1_hatZとhatZ_hatYの関係/014_claim_T_Vの線型性.typ",
      ordinal: 15,
    },
    title: { tex: String.raw`T_g \text{: } \mathbb{C} \text{-linearity}` },
    labels: ["linearity_of_T"],
    lean: ["Ising2D.linearity_of_T_on_check"],
    statement: [
      paragraph([
        "Take any ",
        math(String.raw`M\in\mathbb{N}_{>0}`),
        ". We use ",
        math(String.raw`R:=\mathrm{Mat}(2^M,\mathbb{C})`),
        " and ",
        math(String.raw`R^\times`),
        " of ",
        ref("def_invertible_elements_of_R"),
        ". For any ",
        math(String.raw`g\in R^\times`),
        ", ",
        math(String.raw`a,b\in\mathbb{C}`),
        ", and ",
        math(String.raw`X,W\in R`),
        ",",
      ]),
      displayMath(
        String.raw`T_g(aX+bW)=a\,T_g(X)+b\,T_g(W)`,
      ),
    ],
    proof: [
      paragraph([
        "We read ",
        math(String.raw`g \cdot h \cdot g^{-1}`),
        " in ",
        ref("def_T_g"),
        " as ",
        math(String.raw`(gh)g^{-1}`),
        " (",
        math(String.raw`g, g^{-1} \in R`),
        "). The 4 claims cited in the chain (the 2 on distributivity of the matrix product and the 2 on moving a scalar multiple out of a product) are all used with ",
        math(String.raw`m = n = p = 2^M`),
        ".",
      ]),
      displayMath(String.raw`\begin{aligned}
T_g(aX+bW)
&=\bigl(g(aX+bW)\bigr)g^{-1}
&&\left(\because\ \blkref{def_T_g}\right)\\
&=\bigl(g(aX)+g(bW)\bigr)g^{-1}
&&\left(\because\ \blkref{mat_mult_distributes_over_sum_in_right_factor}\right)\\
&=\bigl(g(aX)\bigr)g^{-1}+\bigl(g(bW)\bigr)g^{-1}
&&\left(\because\ \blkref{mat_mult_distributes_over_sum_in_left_factor}\right)\\
&=\bigl(a(gX)\bigr)g^{-1}+\bigl(b(gW)\bigr)g^{-1}
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_right_factor}\text{ applied at 2 places simultaneously}\right)\\
&=a\bigl((gX)g^{-1}\bigr)+b\bigl((gW)g^{-1}\bigr)
&&\left(\because\ \blkref{scalar_multiple_factors_out_of_left_factor}\text{ applied at 2 places simultaneously}\right)\\
&=a\,T_g(X)+b\,T_g(W)
&&\left(\because\ \blkref{def_T_g}\text{ applied at 2 places simultaneously}\right).
\end{aligned}`),
    ],
    conversion: {
      status: "converted",
      notes: [
        "2026-11-02: 証明の「左からの行列積の分配法則」「右からの行列積の分配法則」「左からの行列積と複素スカラー倍の両立」「右からの行列積と複素スカラー倍の両立」の名前だけの根拠を、" +
          "mat_mult_distributes_over_sum_in_right_factor・mat_mult_distributes_over_sum_in_left_factor・scalar_multiple_factors_out_of_right_factor・scalar_multiple_factors_out_of_left_factor へのラベル参照にした。" +
          "g·h·g^{-1} を (gh)g^{-1} と読むことを書き、鎖の積に括弧を全て書いた。主張は変えていない。" +
          "Lean の対応は Ising2D.linearity_of_T_on_check（同じ行の calc）。数値検証: sagemath/check/200_linearity_of_T/check_01_linearity.sage。",
        "2026-09-02 の論文構成再編で、二つの転送行列に限った未証明の記述から、任意の可逆な有限複素行列による共役写像の線型性へ立て直した。イジング固有の特殊化は 014_even_sector_T_action.ts 側へ分離した。",
      ],
    },
  },
]);
