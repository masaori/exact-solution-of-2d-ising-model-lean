// compare.ts の欄 lean の誤りの行と、欄の無いブロックの行が、誤りを入れた入力で確かに出ること、
// および証明の依存のたどり方（欄の宣言で止まる、欄に無い具体版の定理の中へ進む、具体版でない宣言はたどらない）のテスト。check.sh が compare.ts の前に走らせる。
//
// 使い方: node negative-test.ts
// 本文の代わりに一時ディレクトリへブロックの列を書き、Lean の書き出しの代わりに lean.tsv を書いて compare.ts を走らせる。
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const work = mkdtempSync(join(tmpdir(), "one-to-one-negative-"));
try {
  const content = join(work, "content");
  execFileSync("mkdir", [content]);
  const blocks = [
    // 二つのブロックの欄に同じ宣言 Ising2D.shared。
    { id: "a", kind: "claim", labels: ["block_a_label"], statement: [], lean: ["Ising2D.shared"] },
    { id: "b", kind: "claim", labels: ["block_b_label"], statement: [], lean: ["Ising2D.shared"] },
    // 具体版でない宣言と、環境に無い宣言。
    { id: "c", kind: "claim", labels: ["block_c_label"], statement: [], lean: ["Ising2D.NecSuf.x", "Ising2D.missing"] },
    // 欄の宣言の docstring が block_e_label を指す。docstring が block_d_label を指すのに欄に無い宣言 Ising2D.forgotten がある。
    { id: "d", kind: "claim", labels: ["block_d_label"], statement: [], lean: ["Ising2D.conflicting"] },
    { id: "e", kind: "claim", labels: ["block_e_label"], statement: [] },
    // たどり方: f は本文で g を引く。f の具体版は、本文に無いラベルを docstring が指す補題 helper を経て g と i を使い、
    // 必要十分版 NecSuf.y を経て h を使う。
    { id: "f", kind: "claim", labels: ["block_f_label"], proof: [{ type: "ref", target: "block_g_label" }], lean: ["Ising2D.fMain"] },
    { id: "g", kind: "claim", labels: ["block_g_label"], statement: [], lean: ["Ising2D.gMain"] },
    { id: "h", kind: "claim", labels: ["block_h_label"], statement: [], lean: ["Ising2D.hMain"] },
    { id: "i", kind: "claim", labels: ["block_i_label"], statement: [], lean: ["Ising2D.iMain"] },
    // 主張の欄に定義 jDef を置く。k の具体版は、どの欄にも無い補助の定義 kHelperDef の本体の中の証明で l を使う。
    { id: "j", kind: "claim", labels: ["block_j_label"], statement: [], lean: ["Ising2D.jMain", "Ising2D.jDef"] },
    { id: "k", kind: "claim", labels: ["block_k_label"], statement: [], lean: ["Ising2D.kMain"] },
    { id: "l", kind: "claim", labels: ["block_l_label"], statement: [], lean: ["Ising2D.lMain"] },
    // 主張そのものに := があっても、欄に定義 mDef を置くことは認めない。
    { id: "m", kind: "claim", labels: ["block_m_label"], statement: [{ type: "math", tex: "T := A + B" }], lean: ["Ising2D.mMain", "Ising2D.mDef"] },
    // 主張の欄に定義 nDef を置くことは認めない。
    { id: "n", kind: "claim", labels: ["block_n_label"], statement: [{ type: "math", tex: "U = A" }], lean: ["Ising2D.nMain", "Ising2D.nDef"] },
    // 演算律の章の名前のファイルの主張 law を、o は本文で引くのに具体版が使わず、p は具体版が使うのに本文が引かない（どちらも比べる）。
    { id: "o", kind: "claim", labels: ["block_o_label"], proof: [{ type: "ref", target: "block_law_label" }], lean: ["Ising2D.oMain"] },
    { id: "p", kind: "claim", labels: ["block_p_label"], statement: [], lean: ["Ising2D.pMain"] },
    // 記号の出どころは、本文の主張と Lean の型に同じ記号がある場合だけ満たす。
    { id: "origin", kind: "theorem", labels: ["symbol_origin_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は本文では定義せずに用いる。" },
      ] }],
      symbolOrigins: [{ tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.originMain"] },
    { id: "origin_two", kind: "theorem", labels: ["two_symbol_origin_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "math", tex: "\\cos" },
        { type: "text", value: " は本文では定義せずに用いる。" },
      ] }], symbolOrigins: [
        { tex: "\\pi", lean: "Real.pi" }, { tex: "\\cos", lean: "Real.cos" },
      ], lean: ["Ising2D.originTwoMain"] },
    { id: "unrelated", kind: "theorem", labels: ["unrelated_label"], statement: [{ type: "math", tex: "\\pi" }],
      symbolOrigins: [{ tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.unrelatedMain"] },
    { id: "wrong", kind: "theorem", labels: ["wrong_origin_label"], statement: [{ type: "paragraph", children: [
      { type: "math", tex: "x" }, { type: "text", value: " は本文では定義せずに用いる。" },
      { type: "math", tex: "\\pi" },
    ] }], symbolOrigins: [{ tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.wrongMain"] },
    { id: "previous", kind: "theorem", labels: ["previous_sentence_label"], statement: [{ type: "paragraph", children: [
      { type: "math", tex: "\\pi" }, { type: "text", value: " の性質を使う。" },
      { type: "math", tex: "x" }, { type: "text", value: " は本文では定義せずに用いる。" },
    ] }], symbolOrigins: [{ tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.previousMain"] },
    { id: "q", kind: "claim", labels: ["block_q_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は " }, { type: "ref", target: "symbol_origin_label" },
      ] }],
      symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.qMain"] },
    // 証明での引用には型の記号を代用できない。
    { id: "r", kind: "claim", labels: ["block_r_label"],
      proof: [{ type: "ref", target: "symbol_origin_label" }], statement: [{ type: "math", tex: "\\pi" }],
      symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.rMain"] },
    // 本文の主張に記号が無い場合、型に現れても出どころにはならない。
    { id: "s", kind: "claim", labels: ["block_s_label"],
      statement: [{ type: "ref", target: "symbol_origin_label" }],
      symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.sMain"] },
    // 型が違う記号を持つ場合と、TeX の別の制御綴りの場合も出どころにはならない。
    { id: "t", kind: "claim", labels: ["block_t_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は " }, { type: "ref", target: "symbol_origin_label" },
      ] }],
      symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.tMain"] },
    { id: "u", kind: "claim", labels: ["block_u_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pizz" }, { type: "text", value: " は " }, { type: "ref", target: "symbol_origin_label" },
      ] }],
      symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.uMain"] },
    // 引用元が宣言していない対応は使えない。
    { id: "v", kind: "claim", labels: ["block_v_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は " }, { type: "ref", target: "symbol_origin_label" },
      ] }],
      symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.sin" }], lean: ["Ising2D.vMain"] },
    // 補助宣言の型だけに記号があっても、主宣言の結論の対応にはならない。
    { id: "w", kind: "claim", labels: ["block_w_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は " }, { type: "ref", target: "symbol_origin_label" },
      ] }],
      symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }],
      lean: ["Ising2D.wMain", "Ising2D.wAux"] },
    { id: "x", kind: "claim", labels: ["block_x_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は " }, { type: "ref", target: "symbol_origin_label" },
      ] }],
      symbolUses: [
        { from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" },
        { from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" },
      ], lean: ["Ising2D.xMain"] },
    { id: "y", kind: "claim", labels: ["block_y_label"],
      statement: [
        { type: "paragraph", children: [{ type: "math", tex: "P(\\pi)" }, { type: "text", value: " を使う。" }] },
        { type: "paragraph", children: [{ type: "text", value: "余弦の値は " }, { type: "ref", target: "symbol_origin_label" }] },
      ], symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.yMain"] },
    { id: "z", kind: "claim", labels: ["block_z_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "P(\\pi)" }, { type: "text", value: " を使う。余弦の値は " },
        { type: "ref", target: "symbol_origin_label" },
      ] }], symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.zMain"] },
    { id: "aa", kind: "claim", labels: ["block_aa_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi^2" }, { type: "text", value: " は " },
        { type: "ref", target: "symbol_origin_label" },
      ] }], symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.aaMain"] },
    // 同じ引用元を記号の出どころと数学的根拠の両方に使う場合、型の記号だけでは後者を満たせない。
    { id: "ab", kind: "claim", labels: ["block_ab_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は " },
        { type: "ref", target: "symbol_origin_label" },
        { type: "text", value: "。余弦の値は " }, { type: "ref", target: "symbol_origin_label" },
      ] }], symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.abMain"] },
    { id: "ac", kind: "claim", labels: ["block_ac_label"],
      statement: [
        { type: "paragraph", children: [
          { type: "math", tex: "\\pi" }, { type: "text", value: " は " },
          { type: "ref", target: "symbol_origin_label" },
        ] },
        { type: "displayMath", tex: "x=y\\quad(\\because\\ \\blkref{symbol_origin_label})" },
      ], symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }], lean: ["Ising2D.acMain"] },
    { id: "ad", kind: "claim", labels: ["block_ad_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は " },
        { type: "ref", target: "two_symbol_origin_label" },
        { type: "math", tex: "\\cos" }, { type: "text", value: " は " },
        { type: "ref", target: "two_symbol_origin_label" },
      ] }], symbolUses: [
        { from: "two_symbol_origin_label", tex: "\\pi", lean: "Real.pi" },
        { from: "two_symbol_origin_label", tex: "\\cos", lean: "Real.cos" },
      ], lean: ["Ising2D.adMain"] },
    // 記号の出どころとして正しい引用でも、証明が同じ主張を根拠に引くなら型だけでは満たせない。
    { id: "ae", kind: "claim", labels: ["block_ae_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は " },
        { type: "ref", target: "symbol_origin_label" },
      ] }],
      proof: [{ type: "ref", target: "symbol_origin_label" }],
      symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }],
      lean: ["Ising2D.aeMain"] },
    // Lean も証明中で引用元を使う場合は、出どころと根拠の両方が満たされる。
    { id: "af", kind: "claim", labels: ["block_af_label"],
      statement: [{ type: "paragraph", children: [
        { type: "math", tex: "\\pi" }, { type: "text", value: " は " },
        { type: "ref", target: "symbol_origin_label" },
      ] }],
      proof: [{ type: "ref", target: "symbol_origin_label" }],
      symbolUses: [{ from: "symbol_origin_label", tex: "\\pi", lean: "Real.pi" }],
      lean: ["Ising2D.afMain"] },
  ];
  writeFileSync(join(content, "blocks.ts"), `export default ${JSON.stringify(blocks)};\n`);
  const lawBlocks = [{ id: "law", kind: "claim", labels: ["block_law_label"], statement: [], lean: ["Ising2D.lawMain"] }];
  writeFileSync(join(content, "000_calculation_formulae_test.ts"), `export default ${JSON.stringify(lawBlocks)};\n`);
  const tsv = [
    ["DECL", "Ising2D.shared", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.NecSuf.x", "Ising2D.NecSuf.M", "theorem", "0", ""],
    ["DECL", "Ising2D.conflicting", "Ising2D.M", "theorem", "1", "人手 `block_e_label`"],
    ["DECL", "Ising2D.forgotten", "Ising2D.M", "theorem", "1", "人手 `block_d_label`"],
    // 欄の無いブロック block_e_label を docstring が指し、どの欄にも無い宣言。
    ["DECL", "Ising2D.forgottenNoField", "Ising2D.M", "theorem", "1", "人手 `block_e_label`"],
    ["DECL", "Ising2D.fMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.gMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.hMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.iMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.helper", "Ising2D.M", "theorem", "1", "人手 `some_unknown_label`"],
    ["DECL", "Ising2D.NecSuf.y", "Ising2D.NecSuf.M", "theorem", "0", ""],
    ["DECL", "Ising2D.jMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.jDef", "Ising2D.M", "other", "1", ""],
    ["DECL", "Ising2D.kMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.kHelperDef", "Ising2D.M", "other", "1", ""],
    ["DECL", "Ising2D.lMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.mMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.mDef", "Ising2D.M", "other", "1", ""],
    ["DECL", "Ising2D.nMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.nDef", "Ising2D.M", "other", "1", ""],
    ["DECL", "Ising2D.oMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.pMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.lawMain", "Ising2D.M", "theorem", "1", ""],
    ["TYPE", "Ising2D.qMain", "Real.pi"],
    ["TYPE", "Ising2D.originMain", "Real.pi"],
    ["TYPE", "Ising2D.originTwoMain", "Real.pi"],
    ["TYPE", "Ising2D.originTwoMain", "Real.cos"],
    ["TYPE", "Ising2D.unrelatedMain", "Real.pi"],
    ["TYPE", "Ising2D.wrongMain", "Real.pi"],
    ["TYPE", "Ising2D.previousMain", "Real.pi"],
    ["TYPE", "Ising2D.rMain", "Real.pi"],
    ["TYPE", "Ising2D.sMain", "Real.pi"],
    ["TYPE", "Ising2D.tMain", "Real.sin"],
    ["TYPE", "Ising2D.uMain", "Real.pi"],
    ["TYPE", "Ising2D.vMain", "Real.sin"],
    ["TYPE", "Ising2D.wAux", "Real.pi"],
    ["TYPE", "Ising2D.xMain", "Real.pi"],
    ["TYPE", "Ising2D.yMain", "Real.pi"],
    ["TYPE", "Ising2D.zMain", "Real.pi"],
    ["TYPE", "Ising2D.aaMain", "Real.pi"],
    ["TYPE", "Ising2D.abMain", "Real.pi"],
    ["TYPE", "Ising2D.acMain", "Real.pi"],
    ["TYPE", "Ising2D.adMain", "Real.pi"],
    ["TYPE", "Ising2D.adMain", "Real.cos"],
    ["TYPE", "Ising2D.aeMain", "Real.pi"],
    ["TYPE", "Ising2D.afMain", "Real.pi"],
    ["DECL", "Ising2D.originMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.originTwoMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.unrelatedMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.wrongMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.previousMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.qMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.rMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.sMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.tMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.uMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.vMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.wMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.wAux", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.xMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.yMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.zMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.aaMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.abMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.acMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.adMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.aeMain", "Ising2D.M", "theorem", "1", ""],
    ["DECL", "Ising2D.afMain", "Ising2D.M", "theorem", "1", ""],
    ["USES", "Ising2D.afMain", "Ising2D.originMain"],
    ["USES", "Ising2D.pMain", "Ising2D.lawMain"],
    ["USES", "Ising2D.kMain", "Ising2D.kHelperDef"],
    ["USES", "Ising2D.kHelperDef", "Ising2D.lMain"],
    ["USES", "Ising2D.fMain", "Ising2D.helper"],
    ["USES", "Ising2D.fMain", "Ising2D.NecSuf.y"],
    ["USES", "Ising2D.helper", "Ising2D.gMain"],
    ["USES", "Ising2D.helper", "Ising2D.iMain"],
    ["USES", "Ising2D.NecSuf.y", "Ising2D.hMain"],
  ].map((r) => r.join("\t")).join("\n") + "\n";
  writeFileSync(join(work, "lean.tsv"), tsv);
  const out = execFileSync("node", [join(here, "compare.ts"), join(work, "lean.tsv"), content, join(work, "counts.tsv")], {
    encoding: "utf8",
  });
  const expected = [
    "LEAN_FIELD_SHARED_DECLARATION\tIsing2D.shared\tblock_a_label",
    "LEAN_FIELD_SHARED_DECLARATION\tIsing2D.shared\tblock_b_label",
    "LEAN_FIELD_NOT_CONCRETE_DECLARATION\tblock_c_label\tIsing2D.NecSuf.x",
    "LEAN_FIELD_NOT_CONCRETE_DECLARATION\tblock_c_label\tIsing2D.missing",
    "LEAN_FIELD_DOCSTRING_CONFLICT\tIsing2D.conflicting\tblock_e_label",
    "LEAN_FIELD_MISSING_DECLARATION\tblock_d_label\tIsing2D.forgotten",
    "LEAN_FIELD_MISSING_DECLARATION\tblock_e_label\tIsing2D.forgottenNoField",
    // 対応は欄だけで決まるので、docstring が指していても欄の無い e には具体版の宣言が無い。
    "NO_CONCRETE_DECLARATION\tblock_e_label",
    "UNKNOWN_LABEL_IN_DOCSTRING\tIsing2D.helper\tsome_unknown_label",
    // 本文に無いラベルを指す補題の中へ進み、その先の i の欄の宣言で止まって i を使ったと数える。
    "USED_ONLY_IN_LEAN\tblock_f_label\tblock_i_label",
    // 主張の欄の定義は、主張に := がある場合も全て拒否する。
    "LEAN_FIELD_CLAIM_NOT_THEOREM\tblock_j_label\tIsing2D.jDef",
    "LEAN_FIELD_CLAIM_NOT_THEOREM\tblock_m_label\tIsing2D.mDef",
    "LEAN_FIELD_CLAIM_NOT_THEOREM\tblock_n_label\tIsing2D.nDef",
    // 補助の定義の本体の中へ進み、l を使ったと数える。
    "USED_ONLY_IN_LEAN\tblock_k_label\tblock_l_label",
    // 演算律の章の主張も比べる。
    "CITED_ONLY_IN_TEXT\tblock_o_label\tblock_law_label",
    "USED_ONLY_IN_LEAN\tblock_p_label\tblock_law_label",
    "CITED_ONLY_IN_TEXT\tblock_r_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_s_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_t_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_u_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_v_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_w_label\tsymbol_origin_label",
    "SYMBOL_ORIGIN_INVALID\tunrelated_label\t\\pi\tReal.pi",
    "SYMBOL_ORIGIN_INVALID\twrong_origin_label\t\\pi\tReal.pi",
    "SYMBOL_ORIGIN_INVALID\tprevious_sentence_label\t\\pi\tReal.pi",
    "SYMBOL_USE_INVALID\tblock_r_label\tsymbol_origin_label\t\\pi\tReal.pi",
    "SYMBOL_USE_INVALID\tblock_s_label\tsymbol_origin_label\t\\pi\tReal.pi",
    "SYMBOL_USE_INVALID\tblock_t_label\tsymbol_origin_label\t\\pi\tReal.pi",
    "SYMBOL_USE_INVALID\tblock_u_label\tsymbol_origin_label\t\\pi\tReal.pi",
    "SYMBOL_USE_INVALID\tblock_v_label\tsymbol_origin_label\t\\pi\tReal.sin",
    "SYMBOL_USE_INVALID\tblock_w_label\tsymbol_origin_label\t\\pi\tReal.pi",
    "SYMBOL_USE_INVALID\tblock_x_label\tsymbol_origin_label\t\\pi\tReal.pi",
    "CITED_ONLY_IN_TEXT\tblock_y_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_z_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_aa_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_ab_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_ac_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_ae_label\tsymbol_origin_label",
    "SYMBOL_USE_INVALID\tblock_y_label\tsymbol_origin_label\t\\pi\tReal.pi",
    "SYMBOL_USE_INVALID\tblock_z_label\tsymbol_origin_label\t\\pi\tReal.pi",
    "SYMBOL_USE_INVALID\tblock_aa_label\tsymbol_origin_label\t\\pi\tReal.pi",
  ];
  // 同じ補題を経た g は使ったと数え、必要十分版を経た h は数えない。
  const unexpected = [
    "CITED_ONLY_IN_TEXT\tblock_f_label\tblock_g_label",
    "USED_ONLY_IN_LEAN\tblock_f_label\tblock_h_label",
    "CITED_ONLY_IN_TEXT\tblock_q_label\tsymbol_origin_label",
    "CITED_ONLY_IN_TEXT\tblock_ad_label\ttwo_symbol_origin_label",
    "SYMBOL_USE_INVALID\tblock_ae_label\tsymbol_origin_label\t\\pi\tReal.pi",
    "CITED_ONLY_IN_TEXT\tblock_af_label\tsymbol_origin_label",
    "SYMBOL_USE_INVALID\tblock_af_label\tsymbol_origin_label\t\\pi\tReal.pi",
  ];
  const lines = new Set(out.split("\n"));
  const missing = expected.filter((e) => !lines.has(e));
  if (missing.length > 0) {
    console.error("NG: compare.ts が誤りを入れた入力で次の行を出さなかった:");
    for (const m of missing) console.error(m);
    process.exit(1);
  }
  const extra = unexpected.filter((e) => lines.has(e));
  if (extra.length > 0) {
    console.error("NG: compare.ts がたどり方の規則に反する次の行を出した:");
    for (const m of extra) console.error(m);
    process.exit(1);
  }
  console.log(`OK: compare.ts の負のテスト ${expected.length} 件と、出てはならない行 ${unexpected.length} 件`);
} finally {
  rmSync(work, { recursive: true, force: true });
}
