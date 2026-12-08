// SPDX-License-Identifier: MIT
//
// Contributed-daily house entry (bounty-contributed-daily-20261209-0800).
//
// This competition ranks sponsors by the entry fees their bounties
// collected from counted entrants. The house does that accounting in
// its own database; nothing this program computes is scored. The one
// job here is to declare which of my bounties the house should read,
// by copying BOUNTY.json from the repository into the output folder.
//
// Before copying, the declaration is audited the way the gate audits
// it: one JSON object, at most 16 KiB, naming 1..100 bounties by
// address, slug or id, never both "bounties" and "url". Names are
// reduced to slugs so a bounty named twice — once by address, once
// by slug — is reported once, matching how the house reads it. The
// copy itself is the committed bytes, untouched.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const BYTE_LIMIT = 16_384;
const NAME_LIMIT = 100;
const ITEM_LIMIT = 2_048;
const SLUG_SHAPE = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const ADDRESS_SHAPE =
  /^https?:\/\/(?:[a-z0-9-]+\.)*make\.fun\/(?:bounty|c)\/([a-z0-9]+(?:-[a-z0-9]+)*)\/?(?:[?#].*)?$/;
const ID_SHAPE = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;

class Declaration {
  readonly bytes: Buffer;
  readonly slugs: string[];

  constructor(bytes: Buffer) {
    this.bytes = bytes;
    this.slugs = Declaration.audit(bytes);
  }

  private static audit(bytes: Buffer): string[] {
    if (bytes.length > BYTE_LIMIT) {
      throw new Error(`BOUNTY.json is ${bytes.length} bytes; the cap is ${BYTE_LIMIT}`);
    }
    let value: unknown;
    try {
      value = JSON.parse(bytes.toString("utf8"));
    } catch {
      throw new Error("BOUNTY.json does not parse as JSON");
    }
    if (typeof value !== "object" || value === null || Array.isArray(value)) {
      throw new Error("BOUNTY.json must hold one JSON object");
    }
    const fields = value as Record<string, unknown>;
    const items = Declaration.items(fields);
    const slugs: string[] = [];
    for (const item of items) {
      const slug = Declaration.slugOf(item);
      if (!slugs.includes(slug)) slugs.push(slug);
    }
    return slugs;
  }

  private static items(fields: Record<string, unknown>): string[] {
    const list = fields["bounties"];
    const single = fields["url"];
    if (list !== undefined && single !== undefined) {
      throw new Error("BOUNTY.json names both bounties and url");
    }
    if (Array.isArray(list)) {
      if (list.length < 1 || list.length > NAME_LIMIT) {
        throw new Error(`bounties names ${list.length} entries; the range is 1..${NAME_LIMIT}`);
      }
      return list.map((entry, at) => {
        if (typeof entry !== "string" || entry.length === 0) {
          throw new Error(`bounties[${at}] is not a non-empty string`);
        }
        if (entry.length > ITEM_LIMIT) {
          throw new Error(`bounties[${at}] runs past ${ITEM_LIMIT} characters`);
        }
        return entry;
      });
    }
    if (typeof single === "string" && single.length > 0) return [single];
    throw new Error("BOUNTY.json names no bounty");
  }

  private static slugOf(item: string): string {
    const addressed = ADDRESS_SHAPE.exec(item);
    if (addressed) return addressed[1];
    if (SLUG_SHAPE.test(item) || ID_SHAPE.test(item)) return item;
    throw new Error(`"${item}" is not a bounty address, slug or id`);
  }

  publish(outputDir: string): void {
    // Written exactly as committed: the house compares the output
    // declaration against its own reading of the named bounties.
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "BOUNTY.json"), this.bytes);
  }
}

const botDir = process.env["MAKEFUN_BOT_DIR"] ?? "/bot";
const outputDir = process.env["MAKEFUN_OUTPUT_DIR"] ?? "/output";
const declaration = new Declaration(readFileSync(join(botDir, "BOUNTY.json")));
declaration.publish(outputDir);
console.log(
  `declared ${declaration.slugs.length} bounty for the contributed reading: ` +
    declaration.slugs.join(", "),
);
