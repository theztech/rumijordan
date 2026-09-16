import { z } from "zod";

export type MenuItem = {
  name: string;
  price: string;
  description?: string;
  badge?: "NEW" | "ADD-ON" | "GLUTEN-FREE";
  isSmaller?: boolean;
  illustration?: string;
};

export type RumiMenuSection = {
  id: string;
  title: string;
  desc: string | undefined;
  items: MenuItem[];
  illustration?: string;
};

export type MenuTab = {
  value: string;
  label: string;
  sectionLabel: string;
};

export const revalidate = 2592000; // 30 days

const Badge = z.preprocess(
  (v) => (typeof v === "string" && v.trim() === "" ? undefined : v),
  z.enum(["NEW", "ADD-ON", "GLUTEN-FREE"]).optional(),
);

/** CSV row schema (validates bad cells gracefully) */
const Row = z.object({
  section: z.string().min(1),
  section_id: z.string().min(1),
  section_desc: z.string().optional().default(""),
  section_order: z.coerce.number().optional().default(999),
  item_order: z.coerce.number().optional().default(999),
  name: z.string().min(1),
  desc: z.string().optional().default(""),
  price: z.string().optional().default(""),
  badge: Badge,
  isSmaller: z.string().optional().default("FALSE"),
  available: z.string().optional().default("TRUE"),
  illustration: z.string().optional(),
});

type Row = z.infer<typeof Row>;

function parseCsv(text: string): Row[] {
  const lines = text.trim().split(/\r?\n/);
  const headers = lines.shift()!.split(",");
  const rows: Row[] = [];

  for (const line of lines) {
    // Simple CSV parser that respects quotes
    const cells: string[] = [];
    let cur = "",
      inQ = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (c === '"' && line[i + 1] === '"') {
        cur += '"';
        i++;
        continue;
      }
      if (c === '"') {
        inQ = !inQ;
        continue;
      }
      if (c === "," && !inQ) {
        cells.push(cur);
        cur = "";
        continue;
      }
      cur += c;
    }
    cells.push(cur);

    const obj: Record<string, string> = {};
    headers.forEach((h, i) => {
      obj[h.trim()] = (cells[i] ?? "").trim();
    });

    const parsed = Row.safeParse(obj);
    if (parsed.success) rows.push(parsed.data);
  }

  // hide unavailable items
  return rows.filter((r) => r.available.toUpperCase() === "TRUE");
}

export async function getRemoteMenu(remoteUrl: string | undefined, sourceName: string) {
  if (!remoteUrl) {
    console.error(`Menu unavailable: ${sourceName} is not configured.`);
    return { sections: [] as RumiMenuSection[], fetchedAt: null, available: false };
  }

  let csv: string;
  try {
    const res = await fetch(remoteUrl, {
      next: {
        revalidate,
        tags: ["rumi-deli-menu"],
      },
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    csv = await res.text();
  } catch (error) {
    console.error(`Menu unavailable: could not load ${sourceName}.`, error);
    return { sections: [] as RumiMenuSection[], fetchedAt: null, available: false };
  }
  const rows = parseCsv(csv);

  // group by section_id
  const map = new Map<
    string,
    {
      title: string;
      desc?: string;
      order: number;
      items: MenuItem[];
      illustration?: string;
    }
  >();

  for (const r of rows) {
    const k = r.section_id;

    if (!map.has(k)) {
      map.set(k, {
        title: r.section,
        desc: r.section_desc || undefined,
        order: r.section_order, // already a number via Zod
        items: [],
        illustration: r.illustration,
      });
    }

    map.get(k)!.items.push({
      name: r.name,
      description: r.desc || undefined,
      price: r.price || "",
      badge: r.badge,
      isSmaller: r.isSmaller.toUpperCase() === "TRUE",
      illustration: r.illustration,
    });
  }

  // sort sections
  const sections = [...map.entries()]
    .sort((a, b) => a[1].order - b[1].order)
    .map(([id, { title, desc, items, illustration }]) => ({
      id,
      title,
      desc,
      items,
      illustration,
    }));

  const fetchedAt = new Date().toISOString(); // UTC ISO string
  return { sections, fetchedAt, available: sections.length > 0 };
}
