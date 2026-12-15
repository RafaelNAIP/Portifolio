/**
 * Just enough of a PDF reader for the files Chromium writes (`npm run resume`): page sizes,
 * text in drawing order and link targets. No dependency, and no byte comparison.
 */
import { readFileSync } from "node:fs";
import { inflateSync } from "node:zlib";

interface PdfObject {
  dict: string;
  stream?: string;
}

function parseObjects(raw: string) {
  const objects = new Map<number, PdfObject>();
  const header = /(\d+) 0 obj\b/g;
  for (let m = header.exec(raw); m; m = header.exec(raw)) {
    const start = header.lastIndex;
    const end = raw.indexOf("endobj", start);
    const marker = /\bstream\r?\n/g;
    marker.lastIndex = start;
    const s = marker.exec(raw);
    if (!s || s.index > end) {
      objects.set(Number(m[1]), { dict: raw.slice(start, end) });
      continue;
    }
    const dict = raw.slice(start, s.index);
    const length = Number(dict.match(/\/Length (\d+)/)![1]);
    const bytes = Buffer.from(raw.slice(marker.lastIndex, marker.lastIndex + length), "latin1");
    const data = dict.includes("/FlateDecode") ? inflateSync(bytes) : bytes;
    objects.set(Number(m[1]), { dict, stream: data.toString("latin1") });
    header.lastIndex = marker.lastIndex + length; // binary data may look like anything
  }
  return objects;
}

const refs = (s: string) => [...s.matchAll(/(\d+) 0 R/g)].map((m) => Number(m[1]));

/** `/Font <</F4 4 0 R>>` (inline or by reference) -> { F4: 4 } */
function named(dict: string, key: string, objects: Map<number, PdfObject>): Record<string, number> {
  const inline = dict.match(new RegExp(`/${key}\\s*<<([^<>]*)>>`));
  const ref = dict.match(new RegExp(`/${key}\\s+(\\d+) 0 R`));
  const body = inline?.[1] ?? (ref ? objects.get(Number(ref[1]))!.dict : "");
  return Object.fromEntries([...body.matchAll(/\/([^\s/]+)\s+(\d+) 0 R/g)].map((m) => [m[1], Number(m[2])]));
}

function utf16(hex: string) {
  const units = hex.match(/.{4}/g) ?? [];
  return String.fromCharCode(...units.map((u) => parseInt(u, 16)));
}

/** ToUnicode CMap: glyph code -> text. */
function parseCMap(cmap: string) {
  const map = new Map<number, string>();
  let width = 4;
  for (const block of cmap.matchAll(/beginbfchar([\s\S]*?)endbfchar/g)) {
    for (const [, code, value] of block[1].matchAll(/<(\w+)>\s*<(\w+)>/g)) {
      width = code.length;
      map.set(parseInt(code, 16), utf16(value));
    }
  }
  for (const block of cmap.matchAll(/beginbfrange([\s\S]*?)endbfrange/g)) {
    for (const [, from, to, value, list] of block[1].matchAll(/<(\w+)>\s*<(\w+)>\s*(?:<(\w+)>|\[([^\]]*)\])/g)) {
      width = from.length;
      const items = list ? [...list.matchAll(/<(\w+)>/g)].map((m) => utf16(m[1])) : null;
      for (let code = parseInt(from, 16), i = 0; code <= parseInt(to, 16); code++, i++) {
        map.set(code, items ? items[i] : String.fromCharCode(parseInt(value, 16) + i));
      }
    }
  }
  return { map, width };
}

export function readPdf(path: string) {
  const objects = parseObjects(readFileSync(path).toString("latin1"));
  const all = [...objects.values()];
  const root = all.find((o) => /\/Type\s*\/Catalog\b/.test(o.dict))!;

  const pageList = (id: number): PdfObject[] => {
    const node = objects.get(id)!;
    const kids = node.dict.match(/\/Kids\s*\[([^\]]*)\]/);
    return kids ? refs(kids[1]).flatMap(pageList) : [node];
  };
  const pages = pageList(Number(root.dict.match(/\/Pages (\d+) 0 R/)![1]));

  const textOf = (dict: string, content: string): string => {
    const resources = dict.match(/\/Resources (\d+) 0 R/);
    const res = resources ? objects.get(Number(resources[1]))!.dict : dict;
    const fonts = named(res, "Font", objects);
    const forms = named(res, "XObject", objects);
    let font: ReturnType<typeof parseCMap> | undefined;
    let out = "";
    for (const m of content.matchAll(/\/([^\s/]+)\s+-?[\d.]+\s+Tf|<([0-9A-Fa-f]*)>|\/([^\s/]+)\s+Do\b/g)) {
      if (m[1]) {
        const toUnicode = objects.get(fonts[m[1]])!.dict.match(/\/ToUnicode (\d+) 0 R/)!;
        font = parseCMap(objects.get(Number(toUnicode[1]))!.stream!);
      } else if (m[2] !== undefined && font) {
        for (let i = 0; i < m[2].length; i += font.width) {
          out += font.map.get(parseInt(m[2].slice(i, i + font.width), 16)) ?? "�";
        }
      } else if (m[3]) {
        const form = objects.get(forms[m[3]]);
        if (form && /\/Subtype\s*\/Form\b/.test(form.dict)) out += textOf(form.dict, form.stream!);
      }
    }
    return out;
  };

  return {
    pages: pages.map((p) => {
      const [, , width, height] = p.dict.match(/\/MediaBox\s*\[([^\]]*)\]/)![1].trim().split(/\s+/).map(Number);
      return { width, height };
    }),
    text: pages
      .map((p) => {
        const contents = p.dict.match(/\/Contents\s*(\[[^\]]*\]|\d+ 0 R)/)![1];
        return textOf(p.dict, refs(contents).map((id) => objects.get(id)!.stream!).join("\n"));
      })
      .join("\n"),
    links: all.flatMap((o) => [...o.dict.matchAll(/\/URI \(((?:\\.|[^\\)])*)\)/g)].map((m) => m[1].replace(/\\(.)/g, "$1"))),
  };
}
