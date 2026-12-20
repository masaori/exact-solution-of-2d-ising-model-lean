// 本文のブロックと具体版の宣言を突き合わせ、一対一でない箇所を一行ずつ標準出力へ書く。check.sh から呼ばれる。
//
// 使い方: node compare.ts <Dependencies.lean の書き出し lean.tsv> <本文の content ディレクトリ> <件数の書き出し先>
//
// 本文の側（structured-latex/content/*.ts）:
//   - 数えるブロックは定義・主張・定理（kind が definition・claim・theorem）である。ブロックの名前はラベルの最初のものとする。
//   - ブロックが根拠として引くブロックは、証明（proof）と主張（statement）の中の参照（ref ノード）と、文字列の中の \blkref{…} の
//     宛先である。主張の中の参照も数えるのは、主張が仮定や記号の範囲として引く主張も、具体版の証明が使うからである。
//     主張で記号の出どころだけを引くときは、引用元の symbolOrigins と引用先の symbolUses が同じ記号・Lean 定数を宣言し、
//     引用元の宣言文と引用先の「記号 は 参照」の並びにその記号が在り、引用先の主宣言の結論にその定数が在ることを確かめる。
//     証明中の引用にはこの対応を使わない。
//     比べるのは引かれたブロックのうち主張と定理だけで、定義は比べない（主張どうしの依存を比べる）。
//   - runbook の「証明の後の注で触れるだけの参照は根拠に数えない」について: 本文の書式は証明と注を分ける構造を持たないので、
//     証明の中の参照は全て数える（2026-11-21 の本文で、証明の後の「なお、…」の段落が引くのは定義だけで、結果に影響しない）。
// ブロックと具体版の宣言の対応:
//   - 対応の正本は本文のブロックの欄 `lean`（具体版の宣言の完全な名前の列）だけである。欄に書いた宣言はそのブロックだけに対応する。
//     ブロックの具体版の証明をたどる起点は欄に書いた宣言だけである（主の宣言を先頭に、Step ごとの宣言や特殊化した宣言を続ける）。
//     欄の無いブロックは、具体版の宣言を持たないとみなす（NO_CONCRETE_DECLARATION）。
//   - 欄に書いた名前が、ビルド後の環境に無いか具体版でない宣言（必要十分版・導出・RoutesNotAdopted）を指すなら
//     LEAN_FIELD_NOT_CONCRETE_DECLARATION の行に、二つのブロックの欄に同じ宣言があるなら LEAN_FIELD_SHARED_DECLARATION の行に出す。
// docstring の先頭の太字は対応を決めない。欄と食い違う docstring が読み手を誤らせないよう、次の読み方で指す先を決め、下の二つの箇条の検査だけを行う:
//   - 太字の中にバッククォートで書いた語のうち最初に現れる「本文のラベルか、ラベルの形の語（下線で区切った三つ以上の語。
//     山括弧 <…> や &lt;…&gt; で囲んだものは外して読む）」を、その宣言の docstring が指すブロックとする。
//     太字はほかのブロックの名前も出す（「`A` の Step 3 が引く `B`」）ので、指す先は最初の一つだけにする。
//     下線が一つの語（`Y_m` など）は記号と見分けられないのでラベルの形に数えない。
//   - 欄に書いた宣言の docstring が別のブロックを指すなら LEAN_FIELD_DOCSTRING_CONFLICT の行に、どの欄にも無い具体版の宣言の
//     docstring がブロックを指すなら LEAN_FIELD_MISSING_DECLARATION の行に出す。どちらも台帳に載せず、出たら欄か docstring を直す。
//   - 具体版の宣言の docstring が、ラベルの形なのに本文に無い語を指すなら UNKNOWN_LABEL_IN_DOCSTRING の行に出す。
// Lean の側（lean.tsv）:
//   - TYPE 行は宣言の仮定を除いた結論に現れる定数で、主張中の記号の出どころにだけ使う。
//   - 一つのブロックの欄に宣言が二つ以上あるときは（Step ごとの宣言、特殊化した宣言）、全てから依存をたどった和で比べる。
//   - 主張・定理のブロック B について、B の欄の宣言から証明の依存をたどる。たどった宣言が
//       ・B 以外のブロックの欄にある宣言なら、そのブロックを Lean の証明が使うブロックに数え、その先はたどらない。
//       ・B の欄にある宣言か、どの欄にも無い具体版の宣言（証明の中の補題と、補助の定義）なら、その本体の中へ進む。
//         定義の本体の中の証明（`Units` の構成の逆元の等式など）も、定義を開いて使う証明が使うものに数える。
//       ・それ以外（必要十分版・導出・RoutesNotAdopted の宣言）は、使ったことに数えず、たどらない。
//     使わない束縛の値（`have _h := 補題; …` の `補題`）は、Lean の書き出し（Dependencies.lean）が使うものに数えない。
//     したがって、本文が引く主張と同じ内容を証明の中の補題として作り直したものは、その主張を使ったことにならない。
//     必要十分版や導出の定理を特殊化しただけの具体版は、本文が引く主張を使わないことになる。
//     存在から一つを選ぶ `Classical.choose`・`Exists.choose`（と `choose_spec`）の述語の引数は、存在の証明の型（主張）なので、
//     Lean の書き出し（Dependencies.lean）が使うものに数えない。
//
// 書き出す行（タブ区切り）:
//   NO_CONCRETE_DECLARATION  <ブロック>            欄 `lean` が無い定義・主張・定理
//   LEAN_FIELD_NOT_CONCRETE_DECLARATION  <ブロック>  <名前>  欄 `lean` の名前が具体版の宣言でない（台帳に載せない）
//   LEAN_FIELD_SHARED_DECLARATION  <宣言>  <ブロック>  二つ以上のブロックの欄 `lean` に書いた宣言（台帳に載せない）
//   LEAN_FIELD_CLAIM_NOT_THEOREM  <ブロック>  <宣言>  主張・定理のブロックの欄 `lean` に定理でない宣言（def・abbrev）がある
//                                                 （台帳に載せない。定義を開くだけで主張を使ったことになるため。定義は定義のブロックの欄に置く）
//   LEAN_FIELD_DOCSTRING_CONFLICT  <宣言>  <docstring が指すブロック>  欄と docstring が別のブロックを指す（台帳に載せない）
//   LEAN_FIELD_MISSING_DECLARATION  <ブロック>  <宣言>  docstring がこのブロックを指すのに、どの欄にも無い具体版の宣言（台帳に載せない）
//   UNKNOWN_LABEL_IN_DOCSTRING  <具体版の宣言>  <語>  docstring の先頭の太字が、本文に無いラベルを指す具体版の宣言（たどり方は他の宣言と同じ）
//   SYMBOL_ORIGIN_INVALID  <引用元>  <TeX 記号>  <Lean 定数>  引用元の主張が記号を定めていない、または対応が重複する
//   SYMBOL_USE_INVALID  <ブロック>  <引用元>  <TeX 記号>  <Lean 定数>  引用・本文・結論の対応が欠ける、または対応が重複する
//   CITED_ONLY_IN_TEXT       <ブロック>  <引くブロック>  本文の証明か主張が引くのに、具体版の証明が使わない主張・定理
//   USED_ONLY_IN_LEAN        <ブロック>  <使うブロック>  具体版の証明が使うのに、本文の証明も主張も引かない主張・定理
// 後の二つは、欄に具体版の宣言を持つ主張・定理のブロックについてだけ出す。
// 比べない主張は置かない。演算律の章（計算公式と線型空間の一般論）の主張も、本文が引けば具体版もその具体版を使う。
import { readFileSync, readdirSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const [leanTsv, contentDir, countsPath] = process.argv.slice(2);
if (!leanTsv || !contentDir || !countsPath) {
  console.error("使い方: node compare.ts <lean.tsv> <content ディレクトリ> <件数の書き出し先>");
  process.exit(2);
}

type SymbolOrigin = { tex: string; lean: string };
type SymbolUse = SymbolOrigin & { from: string };
type TextBlock = {
  name: string; kind: string; file: string; labels: string[];
  cites: Set<string>; proofCites: Set<string>; statementCites: Set<string>;
  statement: unknown; statementMath: string[]; declarationMath: string[];
  symbolOrigins: SymbolOrigin[]; symbolUses: SymbolUse[]; lean?: string[];
};

const countedKinds = new Set(["definition", "claim", "theorem"]);
const claimKinds = new Set(["claim", "theorem"]);

// --- 本文 ---------------------------------------------------------------------

/** 証明の木から、参照の宛先と \blkref の宛先を集める。 */
function collectRefs(node: unknown, out: Set<string>): void {
  if (typeof node === "string") {
    for (const m of node.matchAll(/\\blkref\{([^}]+)\}/g)) out.add(m[1]);
    return;
  }
  if (Array.isArray(node)) {
    for (const x of node) collectRefs(x, out);
    return;
  }
  if (node !== null && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (o.type === "ref" && typeof o.target === "string") out.add(o.target);
    for (const v of Object.values(o)) collectRefs(v, out);
  }
}

function collectMath(node: unknown, out: string[]): void {
  if (Array.isArray(node)) {
    for (const x of node) collectMath(x, out);
  } else if (node !== null && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if ((o.type === "math" || o.type === "displayMath") && typeof o.tex === "string") out.push(o.tex);
    for (const v of Object.values(o)) collectMath(v, out);
  }
}

/** 「定義せずに用いる」に先立って列挙した記号だけを、その宣言の対象とする。 */
function collectDeclaredMath(node: unknown, out: string[]): void {
  if (Array.isArray(node)) {
    for (const x of node) collectDeclaredMath(x, out);
  } else if (node !== null && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (o.type === "paragraph" && Array.isArray(o.children)) {
      const before: string[] = [];
      for (const child of o.children as Array<Record<string, unknown>>) {
        if (child?.type === "text" && typeof child.value === "string") {
          const phrase = child.value.indexOf("定義せずに用いる");
          const preceding = phrase < 0 ? child.value : child.value.slice(0, phrase);
          if (/[。．.!?！？]/.test(preceding)) before.length = 0;
          if (phrase >= 0) {
            out.push(...before);
            break;
          }
        }
        if (child?.type === "math" && typeof child.tex === "string") before.push(child.tex);
      }
    }
    for (const v of Object.values(o)) collectDeclaredMath(v, out);
  }
}

const blocks: TextBlock[] = [];
const blockOfLabel = new Map<string, TextBlock>();
const seenIds = new Set<string>();
for (const f of readdirSync(contentDir).filter((f) => f.endsWith(".ts")).sort()) {
  const mod = await import(resolve(join(contentDir, f)));
  for (const v of Object.values(mod)) {
    if (!Array.isArray(v)) continue;
    for (const b of v as Array<{ id?: string; labels?: string[]; kind?: string; proof?: unknown; statement?: unknown; lean?: string[]; symbolOrigins?: SymbolOrigin[]; symbolUses?: SymbolUse[] }>) {
      if (!b || typeof b !== "object" || !Array.isArray(b.labels) || b.labels.length === 0) continue;
      if (!countedKinds.has(b.kind ?? "")) continue;
      // 同じブロックを二つ以上の書き出しの名前で持つモジュールがあっても、一度だけ数える。
      if (seenIds.has(b.id ?? "")) continue;
      seenIds.add(b.id ?? "");
      const proofCites = new Set<string>();
      const statementCites = new Set<string>();
      const statementMath: string[] = [];
      const declarationMath: string[] = [];
      collectRefs(b.proof ?? [], proofCites);
      collectRefs(b.statement ?? [], statementCites);
      collectMath(b.statement ?? [], statementMath);
      collectDeclaredMath(b.statement ?? [], declarationMath);
      const tb: TextBlock = {
        name: b.labels[0],
        kind: b.kind!,
        file: f,
        labels: [...b.labels],
        cites: new Set([...proofCites, ...statementCites]),
        proofCites,
        statementCites,
        statementMath,
        statement: b.statement ?? [],
        declarationMath,
        symbolOrigins: b.symbolOrigins ? [...b.symbolOrigins] : [],
        symbolUses: b.symbolUses ? [...b.symbolUses] : [],
        lean: b.lean ? [...b.lean] : undefined,
      };
      blocks.push(tb);
      for (const l of b.labels) blockOfLabel.set(l, tb);
    }
  }
}

// --- Lean ---------------------------------------------------------------------

type Decl = {
  name: string;
  theorem: boolean;
  concrete: boolean;
  /** 欄 `lean` に書かれたブロック（どの欄にも無ければ undefined）。 */
  block?: TextBlock;
  /** docstring の太字が指すブロック（検査にだけ使う）。 */
  docBlock?: TextBlock;
  uses: string[];
  typeUses: string[];
};
const labelShaped = /^[A-Za-z][A-Za-z0-9]*(_[A-Za-z0-9]+){2,}$/;
const unknownLabels: string[] = [];
const decls = new Map<string, Decl>();
const pendingUses: Array<[string, string]> = [];
const pendingTypes: Array<[string, string]> = [];
for (const line of readFileSync(leanTsv, "utf8").split("\n")) {
  if (!line) continue;
  const cols = line.split("\t");
  if (cols[0] === "DECL") {
    const [, name, , kind, concrete, bold = ""] = cols;
    if (decls.has(name)) {
      console.error(`NG: 同じ名前の宣言が二つある（private の宣言の名前が重なった）: ${name}`);
      process.exit(2);
    }
    let docBlock: TextBlock | undefined;
    for (const m of bold.matchAll(/`([^`]+)`/g)) {
      const w = m[1].trim().replace(/^&lt;(.*)&gt;$/, "$1").replace(/^<(.*)>$/, "$1");
      const b = blockOfLabel.get(w);
      if (b) {
        docBlock = b;
        break;
      }
      if (labelShaped.test(w)) {
        if (concrete === "1") unknownLabels.push(`UNKNOWN_LABEL_IN_DOCSTRING\t${name}\t${w}`);
        break;
      }
    }
    decls.set(name, {
      name,
      theorem: kind === "theorem",
      concrete: concrete === "1",
      docBlock,
      uses: [],
      typeUses: [],
    });
  } else if (cols[0] === "USES") {
    pendingUses.push([cols[1], cols[2]]);
  } else if (cols[0] === "TYPE") {
    pendingTypes.push([cols[1], cols[2]]);
  } else {
    console.error(`NG: 読めない行: ${line}`);
    process.exit(2);
  }
}
for (const [a, b] of pendingUses) decls.get(a)?.uses.push(b);
for (const [a, b] of pendingTypes) decls.get(a)?.typeUses.push(b);

/** TeX 制御綴りの途中には一致させない（例えば `\\sin` と `\\sinh`）。 */
function hasTexSymbol(math: string, tex: string): boolean {
  let from = 0;
  while (true) {
    const at = math.indexOf(tex, from);
    if (at < 0) return false;
    const next = math[at + tex.length] ?? "";
    if (!tex.startsWith("\\") || !/[A-Za-z]/.test(next)) return true;
    from = at + tex.length;
  }
}

/** 主張に置いた記号の出どころは、具体版の宣言型に同じ記号が在ることで確かめる。 */
function validSymbolOrigin(c: TextBlock, { tex, lean }: SymbolOrigin): boolean {
  const declared = c.declarationMath;
  return c.kind === "theorem" && declared.some((m) => hasTexSymbol(m, tex)) &&
    declared.length === c.symbolOrigins.length &&
    declared.every((m) => c.symbolOrigins.some((origin) => hasTexSymbol(m, origin.tex))) &&
    (fieldStarts.get(c) ?? []).some((d) => d.typeUses.includes(lean));
}

/** 同じ引用元を根拠にも引いていれば、記号の出どころだけの引用として扱わない。 */
function countRefOccurrences(node: unknown, from: string): number {
  if (typeof node === "string")
    return [...node.matchAll(/\\blkref\{([^}]+)\}/g)].filter((m) => m[1] === from).length;
  if (Array.isArray(node)) return node.reduce((n, x) => n + countRefOccurrences(x, from), 0);
  if (node === null || typeof node !== "object") return 0;
  const o = node as Record<string, unknown>;
  return (o.type === "ref" && o.target === from ? 1 : 0) +
    Object.values(o).reduce((n, v) => n + countRefOccurrences(v, from), 0);
}

/** 主張の「記号 は 参照」の並びに当たる引用の数。 */
function countLocalSymbolCitations(node: unknown, from: string, tex: string): number {
  if (Array.isArray(node)) return node.reduce((n, x) => n + countLocalSymbolCitations(x, from, tex), 0);
  if (node === null || typeof node !== "object") return 0;
  const o = node as Record<string, unknown>;
  let count = 0;
  if (o.type === "paragraph" && Array.isArray(o.children)) {
    const children = o.children as Array<Record<string, unknown>>;
    for (let i = 2; i < children.length; i++) {
      const symbol = children[i - 2];
      const connector = children[i - 1];
      const citation = children[i];
      if (citation?.type === "ref" && citation.target === from &&
          connector?.type === "text" && typeof connector.value === "string" &&
          /^\s*は\s*$/.test(connector.value) &&
          symbol?.type === "math" && symbol.tex === tex) count++;
    }
  }
  return count + Object.values(o).reduce((n, v) => n + countLocalSymbolCitations(v, from, tex), 0);
}

function validSymbolUse(b: TextBlock, use: SymbolUse, starts: Decl[]): boolean {
  const c = blockOfLabel.get(use.from);
  return !!c && b.statementCites.has(use.from) && !b.proofCites.has(use.from) &&
    c.symbolOrigins.some((origin) => origin.tex === use.tex && origin.lean === use.lean &&
      validSymbolOrigin(c, origin)) &&
    countLocalSymbolCitations(b.statement, use.from, use.tex) > 0 &&
    !!starts[0]?.typeUses.includes(use.lean);
}

function hasSymbolOriginInType(b: TextBlock, c: TextBlock, starts: Decl[]): boolean {
  const uses = b.symbolUses.filter((use) => c.labels.includes(use.from) && validSymbolUse(b, use, starts));
  return uses.length > 0 && c.labels.every((label) =>
    countRefOccurrences(b.statement, label) === uses.filter((use) => use.from === label)
      .reduce((n, use) => n + countLocalSymbolCitations(b.statement, label, use.tex), 0));
}

const fieldRows: string[] = [];
// 欄 `lean` から対応を決める。
const fieldOwner = new Map<string, TextBlock>();
const fieldStarts = new Map<TextBlock, Decl[]>();
for (const b of blocks) {
  if (!b.lean) continue;
  const starts: Decl[] = [];
  for (const n of b.lean) {
    const d = decls.get(n);
    if (!d || !d.concrete) {
      fieldRows.push(`LEAN_FIELD_NOT_CONCRETE_DECLARATION\t${b.name}\t${n}`);
      continue;
    }
    const owner = fieldOwner.get(n);
    if (owner && owner !== b) {
      fieldRows.push(`LEAN_FIELD_SHARED_DECLARATION\t${n}\t${owner.name}`);
      fieldRows.push(`LEAN_FIELD_SHARED_DECLARATION\t${n}\t${b.name}`);
      continue;
    }
    fieldOwner.set(n, b);
    if (claimKinds.has(b.kind) && !d.theorem) fieldRows.push(`LEAN_FIELD_CLAIM_NOT_THEOREM\t${b.name}\t${n}`);
    if (d.docBlock && d.docBlock !== b) fieldRows.push(`LEAN_FIELD_DOCSTRING_CONFLICT\t${n}\t${d.docBlock.name}`);
    d.block = b;
    starts.push(d);
  }
  fieldStarts.set(b, starts);
}
for (const d of decls.values()) {
  if (!d.concrete || fieldOwner.has(d.name)) continue;
  if (d.docBlock) fieldRows.push(`LEAN_FIELD_MISSING_DECLARATION\t${d.docBlock.name}\t${d.name}`);
}

/** ブロック B に対応する具体版の宣言の証明がたどって使う、B 以外のブロック。 */
function usedBlocks(b: TextBlock, starts: Decl[]): Set<TextBlock> {
  const used = new Set<TextBlock>();
  const seen = new Set<string>();
  const stack = [...starts];
  while (stack.length > 0) {
    const d = stack.pop()!;
    if (seen.has(d.name)) continue;
    seen.add(d.name);
    for (const un of d.uses) {
      const u = decls.get(un);
      if (!u) continue;
      if (!u.concrete) continue;
      if (u.block && u.block !== b) {
        used.add(u.block);
        continue;
      }
      stack.push(u);
    }
  }
  return used;
}

// --- 突き合わせ ---------------------------------------------------------------

const rows: string[] = [...unknownLabels, ...fieldRows];
for (const b of blocks) {
  const declared = new Set<string>();
  for (const origin of b.symbolOrigins) {
    const key = `${origin.tex}\t${origin.lean}`;
    if (declared.has(key) || !validSymbolOrigin(b, origin))
      rows.push(`SYMBOL_ORIGIN_INVALID\t${b.name}\t${origin.tex}\t${origin.lean}`);
    declared.add(key);
  }
  const used = new Set<string>();
  for (const use of b.symbolUses) {
    const key = `${use.from}\t${use.tex}\t${use.lean}`;
    if (used.has(key) || !validSymbolUse(b, use, fieldStarts.get(b) ?? []))
      rows.push(`SYMBOL_USE_INVALID\t${b.name}\t${key}`);
    used.add(key);
  }
}
let withConcrete = 0;
let compared = 0;
let matched = 0;
for (const b of blocks) {
  const starts = fieldStarts.get(b) ?? [];
  if (starts.length === 0) {
    if (!b.lean) rows.push(`NO_CONCRETE_DECLARATION\t${b.name}`);
    continue;
  }
  withConcrete++;
  if (!claimKinds.has(b.kind)) continue;
  compared++;
  const cited = new Set<string>();
  for (const l of b.cites) {
    const c = blockOfLabel.get(l);
    if (c && c !== b && claimKinds.has(c.kind)) cited.add(c.name);
  }
  const used = new Set<string>();
  for (const c of usedBlocks(b, starts)) if (claimKinds.has(c.kind)) used.add(c.name);
  let same = true;
  for (const c of cited) {
    const source = blockOfLabel.get(c);
    if (!used.has(c) && !(source && hasSymbolOriginInType(b, source, starts))) {
      rows.push(`CITED_ONLY_IN_TEXT\t${b.name}\t${c}`);
      same = false;
    }
  }
  for (const c of used) if (!cited.has(c)) { rows.push(`USED_ONLY_IN_LEAN\t${b.name}\t${c}`); same = false; }
  if (same) matched++;
}

for (const r of rows.sort()) console.log(r);
writeFileSync(
  countsPath,
  [
    `本文の定義・主張・定理のブロック\t${blocks.length}`,
    `具体版の宣言を持つブロック\t${withConcrete}`,
    `欄 lean を持つブロック\t${blocks.filter((b) => b.lean).length}`,
    `比べた主張・定理\t${compared}`,
    `引く主張と使う主張が一致する主張・定理\t${matched}`,
  ].join("\n") + "\n",
);
