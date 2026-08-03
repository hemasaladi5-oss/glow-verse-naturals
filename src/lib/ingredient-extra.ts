/** Botanical, local-language and identification notes for the ingredient explorer. */

export type IngredientDetail = {
  botanical: string;
  local: string;
  description: string;
  identify: string;
};

export const ingredientDetails: Record<string, IngredientDetail> = {
  "aloe-vera": {
    botanical: "Aloe barbadensis miller",
    local: "Ghritkumari (Hindi) · Kattuvazha (Tamil)",
    description:
      "A succulent whose thick leaves hold a clear, water-rich gel used for centuries to cool burns and calm angry skin.",
    identify: "Fat, spiky-edged green leaves growing in a rosette; snapping one releases clear slippery gel.",
  },
  neem: {
    botanical: "Azadirachta indica",
    local: "Neem / Nimba (Sanskrit) · Vepa (Telugu)",
    description:
      "The classic Ayurvedic purifier — bitter leaves that keep breakout-causing bacteria in check.",
    identify: "Tall tree with slim, saw-toothed leaflets in pairs; leaves smell sharply bitter when crushed.",
  },
  turmeric: {
    botanical: "Curcuma longa",
    local: "Haldi (Hindi) · Manjal (Tamil)",
    description:
      "Golden rhizome with curcumin, the anti-inflammatory that softens marks and lifts dullness.",
    identify: "Knobby finger-like root, bright orange inside. Kasturi turmeric is thinner and non-staining.",
  },
  "rose-water": {
    botanical: "Rosa damascena distillate",
    local: "Gulab jal (Hindi)",
    description: "Steam-distilled rose petals — a pH-balancing tonic that cools heat and puffiness.",
    identify: "Genuine rose water is clear, smells softly floral, and lists only rose distillate and water.",
  },
  "multani-mitti": {
    botanical: "Fuller's earth (calcium bentonite clay)",
    local: "Multani mitti (Hindi) · Kalimati",
    description: "Mineral clay that pulls out excess oil and grime without stripping the skin barrier.",
    identify: "Pale beige-grey powder or blocks; smells earthy and turns silky-smooth with water.",
  },
  sandalwood: {
    botanical: "Santalum album",
    local: "Chandan (Hindi) · Srigandha (Kannada)",
    description: "Cooling heartwood powder used in temple rituals and calming face packs.",
    identify: "Fine pale-cream powder with a warm, milky-woody scent — never harshly perfumed.",
  },
  honey: {
    botanical: "Apis mellifera honey (raw)",
    local: "Shahad (Hindi) · Then (Tamil)",
    description: "A natural humectant and mild antibacterial that softens skin while it hydrates.",
    identify: "Raw honey is cloudy, crystallises in cold weather and drips in a slow thick thread.",
  },
  curd: {
    botanical: "Fermented Bos taurus milk",
    local: "Dahi (Hindi) · Thayir (Tamil)",
    description: "Lactic acid plus probiotics — the gentlest kitchen exfoliant for tan and dullness.",
    identify: "Thick, set, faintly sour and unsweetened. Avoid flavoured or sweetened yoghurt.",
  },
  besan: {
    botanical: "Cicer arietinum flour",
    local: "Besan (Hindi) · Kadalai maavu (Tamil)",
    description: "Gram flour, the base of every traditional ubtan — cleanses and polishes in one step.",
    identify: "Pale yellow, very fine flour that smells nutty; it should feel silky, not gritty.",
  },
  "rice-flour": {
    botanical: "Oryza sativa flour",
    local: "Chawal ka atta (Hindi) · Arisi maavu (Tamil)",
    description: "Soft physical polish rich in starch that blurs pores and smooths rough patches.",
    identify: "Chalk-white, powdery and odourless; feels slightly squeaky between fingers.",
  },
  licorice: {
    botanical: "Glycyrrhiza glabra",
    local: "Mulethi / Yashtimadhu (Sanskrit)",
    description: "Root that gently interrupts excess pigment production — a natural brightener.",
    identify: "Fibrous woody sticks or pale-yellow powder with a distinctly sweet taste.",
  },
  amla: {
    botanical: "Phyllanthus emblica",
    local: "Amla (Hindi) · Nellikai (Tamil)",
    description: "Indian gooseberry, one of the richest natural vitamin C sources for collagen support.",
    identify: "Round, pale-green fruit with six faint ridges; tastes sour then oddly sweet.",
  },
  saffron: {
    botanical: "Crocus sativus stigmas",
    local: "Kesar (Hindi) · Kunkuma puvvu (Telugu)",
    description: "Hand-picked stigmas that lend a warm radiance and soften uneven tone.",
    identify: "Deep red trumpet-shaped threads; real saffron colours milk gold slowly, never instantly.",
  },
  tulsi: {
    botanical: "Ocimum tenuiflorum",
    local: "Tulsi (Hindi) · Holy basil",
    description: "Adaptogenic holy basil that purifies skin and calms stress-linked breakouts.",
    identify: "Small oval leaves with slightly toothed edges and a clove-like fragrance; purple-stemmed variety is Krishna tulsi.",
  },
};

export const motivationLines = {
  morning: [
    "🌞 Good morning! Nature is already working on your glow.",
    "🌸 One glass of water, one deep breath — start soft.",
    "🌿 Today's tiny habit is tomorrow's clear skin.",
  ],
  evening: [
    "🌙 Cleanse gently — your skin repairs while you sleep.",
    "💚 Stay consistent. Beautiful skin takes time.",
    "✨ Evening reminder: lights out early is a skincare step.",
  ],
  completed: [
    "🎉 Congratulations! You completed today's Glow Challenge!",
    "🌿 Every natural step brings healthier skin.",
    "🌸 You're building healthy skin naturally.",
  ],
  weekly: [
    "🏆 A full week of natural care — your glow is compounding.",
    "🌞 Keep going! Your future self will thank you.",
  ],
};