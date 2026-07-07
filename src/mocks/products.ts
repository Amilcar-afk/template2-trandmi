export interface Product {
  id: string;
  name: string;
  category: string;
  shortDescription: string;
  isSkincarePro: boolean;
  imageSeq: string;
  imageQuery: string;
}

export const products: Product[] = [
  {
    id: "tr-001",
    name: "Advanced Repair Serum",
    category: "Serum",
    shortDescription: "A concentrated peptide complex for deep dermal regeneration, crafted with patience for sensitive and compromised skin.",
    isSkincarePro: false,
    imageSeq: "warm-prod-tr-001",
    imageQuery: "Warm natural light product photography of an elegant glass serum bottle with dropper on cream linen fabric, soft botanical green leaf placed beside it, gentle morning sunlight casting soft shadows, warm beige and cream tones, calm considered aesthetic, minimalist composition, editorial skincare still life, no text, no people, peaceful atmosphere",
  },
  {
    id: "tr-002",
    name: "Brightening C-Complex",
    category: "Serum",
    shortDescription: "Stabilised vitamin C with glutathione — a gentle, effective formula for luminous, even-toned skin.",
    isSkincarePro: false,
    imageSeq: "warm-prod-tr-002",
    imageQuery: "Soft natural lighting on a premium white skincare pump bottle resting on warm stone surface, fresh green sprig and water droplets nearby, cream background with gentle warm tones, botanical skincare product photography, calm serene composition, minimalist aesthetic, no text, no people, spa-like atmosphere",
  },
  {
    id: "tr-003",
    name: "Hydra-Plumping Moisturizer",
    category: "Moisturizer",
    shortDescription: "A multi-weight hyaluronic acid blend with nurturing ceramides for deep, lasting hydration that feels like care.",
    isSkincarePro: false,
    imageSeq: "warm-prod-tr-003",
    imageQuery: "Warm daylight falling on a simple white moisturizer jar with wooden lid, placed on natural linen beside a small terracotta vessel, soft cream and beige palette, botanical spa photography, gentle shadows, calm natural wellness aesthetic, minimal composition, no text, no people",
  },
  {
    id: "tr-004",
    name: "Retinol Renewal 0.5%",
    category: "Treatment",
    shortDescription: "Microencapsulated retinol for gradual release — effective renewal delivered with gentleness and consideration.",
    isSkincarePro: false,
    imageSeq: "warm-prod-tr-004",
    imageQuery: "Gentle morning light on an amber glass bottle with pump dispenser resting on warm beige linen, dried botanical stem beside it, soft natural shadows, calm apothecary aesthetic, warm earth tones, minimalist skincare still life, no text, no people, serene composition",
  },
  {
    id: "tr-005",
    name: "Barrier Defense Cream",
    category: "Moisturizer",
    shortDescription: "A ceramide-rich formula with nurturing prebiotics to strengthen and comfort the skin barrier.",
    isSkincarePro: false,
    imageSeq: "warm-prod-tr-005",
    imageQuery: "Soft diffused daylight on a minimalist cream tube in warm off-white tones, resting on natural stone surface with a small green succulent plant, calm spa photography, warm neutral palette, botanical skincare aesthetic, gentle shadows, no text, no people, peaceful wellness mood",
  },
  {
    id: "tr-006",
    name: "Eye Contour Lift",
    category: "Eye Care",
    shortDescription: "Peptide and caffeine complex for the delicate eye area — gentle firming with a soothing touch.",
    isSkincarePro: false,
    imageSeq: "warm-prod-tr-006",
    imageQuery: "Natural morning light on a compact eye cream tube with wooden cap detail, placed on cream linen with dried lavender sprig, soft warm tones, botanical skincare photography, calm considered composition, gentle shadows, no text, no people, peaceful wellness aesthetic",
  },
  {
    id: "tr-007",
    name: "Purifying Enzyme Cleanser",
    category: "Cleanser",
    shortDescription: "Gentle enzymatic exfoliation with papaya and pineapple — daily renewal that feels like a fresh start.",
    isSkincarePro: false,
    imageSeq: "warm-prod-tr-007",
    imageQuery: "Warm natural light on a simple cream cleanser tube beside fresh green leaves and a water droplet, soft beige stone surface, botanical skincare still life, calm spa atmosphere, gentle shadows, minimalist wellness photography, no text, no people, serene natural mood",
  },
  {
    id: "tr-008",
    name: "Pro-Peptide Concentrate",
    category: "Serum",
    shortDescription: "Professional-grade peptide complex at elevated concentration — visible firming and restructuring for clinic protocols.",
    isSkincarePro: true,
    imageSeq: "warm-prod-tr-008",
    imageQuery: "Soft daylight on a premium dark amber glass serum bottle with elegant wooden cap, resting on warm terracotta fabric, dried botanical grasses beside it, natural apothecary aesthetic, warm earth tones, professional skincare still life, calm considered composition, no text, no people",
  },
  {
    id: "tr-009",
    name: "Pro-Retinal Intensive",
    category: "Treatment",
    shortDescription: "High-potency retinaldehyde formula for accelerated cellular turnover — designed with care for professional use.",
    isSkincarePro: true,
    imageSeq: "warm-prod-tr-009",
    imageQuery: "Gentle diffused light on a dark amber glass bottle with warm wooden cap, placed on natural linen with eucalyptus sprig, soft earth tones, botanical apothecary photography, warm beige and brown palette, calm professional aesthetic, no text, no people, serene composition",
  },
  {
    id: "tr-010",
    name: "Pro-Cellular Repair Mask",
    category: "Mask",
    shortDescription: "Intensive biocellulose mask infused with growth factors and peptides — a moment of deep care for post-procedure skin.",
    isSkincarePro: true,
    imageSeq: "warm-prod-tr-010",
    imageQuery: "Warm natural light on premium mask product packaging in warm cream and muted green tones, resting on soft linen with fresh botanical leaf, calm spa aesthetic, gentle shadows, natural wellness photography, serene composition, no text, no people, peaceful mood",
  },
  {
    id: "tr-011",
    name: "SPF50+ UV Defense Fluid",
    category: "Sun Protection",
    shortDescription: "Ultra-light mineral hybrid sunscreen with DNA repair enzymes — daily protection that feels weightless and thoughtful.",
    isSkincarePro: false,
    imageSeq: "warm-prod-tr-011",
    imageQuery: "Soft morning sunlight on a slim warm-toned sunscreen tube, placed on cream stone surface with a small green botanical sprig, gentle natural shadows, calm skincare photography, warm neutral palette, minimalist wellness aesthetic, no text, no people, peaceful mood",
  },
];