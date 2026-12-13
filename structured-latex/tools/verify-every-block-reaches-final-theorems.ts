// 本文の定義・主張・定理が全て、二つの最終定理の証明から引用をたどって届くことを検査する。
//
// 使い方: node tools/verify-every-block-reaches-final-theorems.ts [content ディレクトリ]
//
// 本文に置くのは、最終定理の証明が使うものだけである。届かないブロックは、最終定理の証明が使わないので
// 参照用ノートへ移す。引用は全て証明の根拠として数える（本文の引用は全て根拠である、という決まりなので、
// 根拠でない引用で届いたことにはならない。根拠でない引用は本文に置かない）。
//
// 起点は二つの最終定理に当たる本文のブロックである。Lean の `Ising2D.onsager_exact_solution_end_to_end` は
// 臨界点の章の主定理に、`Ising2D.transfer_matrix_full_spectrum_end_to_end` は全固有値の章の七つのブロック
// （主張が述べる成分ごと）に当たる。
import { readdirSync } from "node:fs";
import { join, resolve } from "node:path";

const finalTheoremBlocks = [
  "critical_point_sinh_K_c_and_second_derivative_log_divergence",
  "full_spectrum_of_symmetrized_transfer_matrix",
  "partition_function_four_term_formula",
  "eigenspace_of_W_is_image_of_eigenprojector",
  "trace_of_eigenprojector_of_W_is_multiplicity",
  "eigenprojector_of_W_is_idempotent",
  "sum_of_multiplicities_over_distinct_eigenvalues_of_W",
  "value_of_max_odd_sector_eigenvalue_of_V_minus",
];

type Block = { kind?: string; labels?: string[]; statement?: unknown; proof?: unknown };

const contentDir = resolve(process.argv[2] ?? join(import.meta.dirname, "..", "content"));
const counted = new Set(["definition", "claim", "theorem"]);
const blocks = new Map<string, Block>();
const fileOf = new Map<string, string>();
const order: string[] = [];
const primaryOf = new Map<string, string>();
for (const f of readdirSync(contentDir).filter((f) => f.endsWith(".ts")).sort()) {
  const mod = await import(resolve(join(contentDir, f)));
  for (const v of Object.values(mod)) {
    if (!Array.isArray(v)) continue;
    for (const b of v as Block[]) {
      if (!b || typeof b !== "object" || !counted.has(b.kind ?? "") || !b.labels?.length) continue;
      const key = b.labels[0] ?? "";
      blocks.set(key, b);
      fileOf.set(key, f);
      order.push(key);
      for (const l of b.labels) primaryOf.set(l, key);
    }
  }
}

function collectCitations(node: unknown, out: Set<string>): void {
  if (typeof node === "string") {
    for (const m of node.matchAll(/\\blkref\{([^}]+)\}/g)) out.add(m[1] ?? "");
    return;
  }
  if (Array.isArray(node)) {
    for (const x of node) collectCitations(x, out);
    return;
  }
  if (node && typeof node === "object") {
    const o = node as Record<string, unknown>;
    if (o.type === "ref" && typeof o.target === "string") out.add(o.target);
    for (const [k, v] of Object.entries(o)) if (k !== "type") collectCitations(v, out);
  }
}

let failed = false;
const stack: string[] = [];
for (const r of finalTheoremBlocks) {
  const k = primaryOf.get(r);
  if (!k) {
    console.log(`MISSING_FINAL_THEOREM_BLOCK\t${r}`);
    failed = true;
  } else stack.push(k);
}
const reached = new Set<string>();
while (stack.length > 0) {
  const k = stack.pop()!;
  if (reached.has(k)) continue;
  reached.add(k);
  const b = blocks.get(k)!;
  const cited = new Set<string>();
  collectCitations(b.statement, cited);
  collectCitations(b.proof, cited);
  for (const t of cited) {
    const p = primaryOf.get(t);
    if (p && !reached.has(p)) stack.push(p);
  }
}
const unreached = order.filter((k) => !reached.has(k));
for (const k of unreached) console.log(`UNREACHED\t${fileOf.get(k)}\t${blocks.get(k)!.kind}\t${k}`);
console.log(`本文の定義・主張・定理 ${order.length} 件のうち、最終定理から届くもの ${reached.size} 件、届かないもの ${unreached.length} 件`);
if (failed || unreached.length > 0) {
  console.log("NG: 最終定理の証明から引用をたどって届かない本文のブロックがある（参照用ノートへ移す）");
  process.exit(1);
}
console.log("OK: 本文の定義・主張・定理は全て最終定理から届く");
