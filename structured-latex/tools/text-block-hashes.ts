// 本文のブロックの中身（種類・題・主張・証明）のハッシュを数える共通処理。
// 欄 `lean` などの、PDF に出ない欄は数えない。
import { createHash } from "node:crypto";
import { readdirSync } from "node:fs";
import { join, resolve } from "node:path";

type Block = { id?: string; kind?: string; labels?: string[]; title?: unknown; statement?: unknown; proof?: unknown };

export type BlockHash = { key: string; kind: string; hash: string };

export const blockKey = (b: Block): string => b.labels?.[0] ?? `id:${b.id}`;

export const blockHash = (b: Block): string =>
  createHash("sha256").update(JSON.stringify([b.kind ?? null, b.title ?? null, b.statement ?? null, b.proof ?? null])).digest("hex").slice(0, 16);

export async function readBlockHashes(contentDir: string): Promise<BlockHash[]> {
  const out: BlockHash[] = [];
  for (const f of readdirSync(contentDir).filter((f) => f.endsWith(".ts") && !f.endsWith(".d.ts")).sort()) {
    const mod = await import(resolve(join(contentDir, f)));
    for (const v of Object.values(mod)) {
      if (!Array.isArray(v)) continue;
      for (const b of v as Block[]) {
        if (!b || typeof b !== "object" || !b.id) continue;
        out.push({ key: blockKey(b), kind: b.kind ?? "", hash: blockHash(b) });
      }
    }
  }
  return out;
}
