/** Maps ingredient slugs / free-text aliases to their generated botanical illustration. */

import neem from "@/assets/ingredients/neem.svg";
import licorice from "@/assets/ingredients/licorice.svg";
import aloeVera from "@/assets/ingredients/aloe-vera.svg";
import turmeric from "@/assets/ingredients/turmeric.svg";
import tulsi from "@/assets/ingredients/tulsi.svg";
import sandalwood from "@/assets/ingredients/sandalwood.svg";
import rose from "@/assets/ingredients/rose.svg";
import roseWater from "@/assets/ingredients/rose-water.svg";
import amla from "@/assets/ingredients/amla.svg";
import saffron from "@/assets/ingredients/saffron.svg";
import manjistha from "@/assets/ingredients/manjistha.svg";
import multaniMitti from "@/assets/ingredients/multani-mitti.svg";
import besan from "@/assets/ingredients/besan.svg";
import honey from "@/assets/ingredients/honey.svg";
import curd from "@/assets/ingredients/curd.svg";
import rice from "@/assets/ingredients/rice.svg";
import cucumber from "@/assets/ingredients/cucumber.svg";

export const ingredientImages: Record<string, string> = {
  neem,
  licorice,
  mulethi: licorice,
  yashtimadhu: licorice,
  "aloe-vera": aloeVera,
  aloevera: aloeVera,
  aloe: aloeVera,
  turmeric: turmeric,
  haldi: turmeric,
  tulsi: tulsi,
  "holy-basil": tulsi,
  sandalwood: sandalwood,
  chandan: sandalwood,
  rose: rose,
  "rose-water": roseWater,
  rosewater: roseWater,
  "gulab-jal": roseWater,
  amla: amla,
  "indian-gooseberry": amla,
  saffron: saffron,
  kesar: saffron,
  manjistha: manjistha,
  "multani-mitti": multaniMitti,
  multanimitti: multaniMitti,
  "fullers-earth": multaniMitti,
  besan: besan,
  "gram-flour": besan,
  "chickpea-flour": besan,
  honey: honey,
  shahad: honey,
  curd: curd,
  yogurt: curd,
  yoghurt: curd,
  dahi: curd,
  rice: rice,
  "rice-flour": rice,
  "rice-water": rice,
  chawal: rice,
  cucumber: cucumber,
  kheera: cucumber,
};

/** Normalizes a free-text token (e.g. "2 tsp aloe vera gel") into a lookup slug. */
function normalize(raw: string): string {
  return raw
    .toLowerCase()
    .replace(/\(.*?\)/g, " ")
    .replace(/[^a-z\s-]/g, " ")
    .replace(
      /\b(tsp|tbsp|tablespoons?|teaspoons?|cups?|cup|pinch|drops?|ml|gram|grams|g|of|fresh|raw|pure|powder|paste|gel|leaves|leaf|slice|sliced|juice|water|extract|oil|a|an|the|and|or|little|few|some)\b/g,
      " ",
    )
    .replace(/\s+/g, " ")
    .trim();
}

const ALIAS_KEYWORDS: [string, string][] = [
  ["multani mitti", "multani-mitti"],
  ["fullers earth", "multani-mitti"],
  ["fuller s earth", "multani-mitti"],
  ["rice flour", "rice-flour"],
  ["rice water", "rice-water"],
  ["rose water", "rose-water"],
  ["gulab jal", "rose-water"],
  ["aloe vera", "aloe-vera"],
  ["aloe", "aloe-vera"],
  ["gram flour", "besan"],
  ["chickpea flour", "besan"],
  ["holy basil", "tulsi"],
  ["indian gooseberry", "amla"],
  ["curd", "curd"],
  ["yogurt", "curd"],
  ["yoghurt", "curd"],
  ["dahi", "curd"],
  ["cucumber", "cucumber"],
  ["kheera", "cucumber"],
  ["neem", "neem"],
  ["licorice", "licorice"],
  ["liquorice", "licorice"],
  ["mulethi", "licorice"],
  ["turmeric", "turmeric"],
  ["haldi", "turmeric"],
  ["kasturi turmeric", "turmeric"],
  ["tulsi", "tulsi"],
  ["sandalwood", "sandalwood"],
  ["chandan", "sandalwood"],
  ["rose", "rose"],
  ["amla", "amla"],
  ["saffron", "saffron"],
  ["kesar", "saffron"],
  ["manjistha", "manjistha"],
  ["besan", "besan"],
  ["honey", "honey"],
  ["shahad", "honey"],
  ["rice", "rice"],
  ["chawal", "rice"],
];

/** Resolves any free-text ingredient description to its illustration, or undefined if unknown. */
export function imageForIngredient(name: string): string | undefined {
  if (!name) return undefined;
  const normalized = normalize(name);
  for (const [keyword, slug] of ALIAS_KEYWORDS) {
    if (normalized.includes(keyword)) {
      return ingredientImages[slug];
    }
  }
  return undefined;
}

/** Returns the canonical slug used to key ingredientDetails/images, or undefined if unknown. */
export function slugForIngredient(name: string): string | undefined {
  if (!name) return undefined;
  const normalized = normalize(name);
  for (const [keyword, slug] of ALIAS_KEYWORDS) {
    if (normalized.includes(keyword)) return slug;
  }
  return undefined;
}
