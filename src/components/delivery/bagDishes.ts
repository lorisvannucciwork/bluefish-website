import { menuSectionsData } from "@/data/menuData";

// One entry per thing a guest can put in the Delivery bag.
// The id is the section id plus the dish's place in that section ("nigiri:0"),
// so dishes with the same name (Salmon in Nigiri, Sashimi, Ura Maki...) never mix.
// Wines with a glass and a bottle price get one entry each ("wine:0:bottle").
export interface BagDish {
  id: string;
  /** The dish card this entry belongs to ("wine:0" for both wine entries). */
  cardKey: string;
  /** Name as printed on the menu. */
  name: string;
  /** Short section name, without price or "(Glass / Bottle)" tails. */
  section: string;
  /** Name for the bag: adds the description or glass/bottle when needed. */
  title: string;
  /** Name for the WhatsApp order: also adds the section when the name repeats. */
  orderName: string;
  variant?: string;
  unitPrice: number;
  image?: string;
  desc?: string;
}

function parsePrices(price: string): number[] {
  return (price.match(/\d+(?:\.\d+)?/g) || []).map(Number).filter((n) => Number.isFinite(n));
}

function cleanSectionTitle(title: string): string {
  return title
    .replace(/\s*[—–-]\s*€.*$/, "")
    .replace(/\s*\([^)]*\)\s*$/, "")
    .trim();
}

function variantLabels(title: string, count: number): string[] {
  const inBrackets = title.match(/\(([^)]*)\)/)?.[1]?.split("/").map((s) => s.trim()) ?? [];
  if (inBrackets.length === count) return inBrackets;
  return Array.from({ length: count }, (_, i) => `Option ${i + 1}`);
}

const nameCount = new Map<string, number>();
for (const sec of menuSectionsData) {
  for (const item of sec.items) nameCount.set(item.name, (nameCount.get(item.name) || 0) + 1);
}

export const BAG_DISHES: BagDish[] = [];
export const DISHES_BY_CARD = new Map<string, BagDish[]>();
export const DISH_BY_ID = new Map<string, BagDish>();

for (const sec of menuSectionsData) {
  const section = cleanSectionTitle(sec.title);
  const sameNameInSection = new Map<string, number>();
  for (const item of sec.items) {
    sameNameInSection.set(item.name, (sameNameInSection.get(item.name) || 0) + 1);
  }

  sec.items.forEach((item, index) => {
    const cardKey = `${sec.id}:${index}`;
    // Two dishes with the same name in one section (the two Edamame) differ by their description.
    const base =
      (sameNameInSection.get(item.name) || 0) > 1 && item.desc ? `${item.name} (${item.desc})` : item.name;
    const repeatsInMenu = (nameCount.get(item.name) || 0) > 1;
    const repeatsInSection = (sameNameInSection.get(item.name) || 0) > 1;
    const withSection = repeatsInMenu && !repeatsInSection ? `${item.name} (${section})` : base;

    const prices = parsePrices(item.price);
    const labels = prices.length > 1 ? variantLabels(sec.title, prices.length) : [];
    const entries: BagDish[] = (prices.length > 1 ? prices : [prices[0] ?? 0]).map((unitPrice, v) => {
      const variant = labels[v];
      return {
        id: variant ? `${cardKey}:${variant.toLowerCase().replace(/[^a-z0-9]+/g, "-")}` : cardKey,
        cardKey,
        name: item.name,
        section,
        title: variant ? `${base} · ${variant}` : base,
        orderName: variant ? `${withSection} · ${variant}` : withSection,
        variant,
        unitPrice,
        image: item.image,
        desc: item.desc,
      };
    });

    DISHES_BY_CARD.set(cardKey, entries);
    for (const e of entries) {
      BAG_DISHES.push(e);
      DISH_BY_ID.set(e.id, e);
    }
  });
}

export function euro(value: number): string {
  return `€${value.toFixed(2)}`;
}
