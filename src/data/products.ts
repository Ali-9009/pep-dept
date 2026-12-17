// Commercial review required: verify prices, stock, SKUs, and backend IDs before sale.
// =====================================
// PEP DEPT. PRODUCT DATA
// =====================================

// Helper to generate product variants
export interface ProductVariant {
  id: string;
  label: string;
  price: number;
  compareAt?: number;
  inStock?: boolean;
  stock?: number | null;
  image?: string;
  images?: string[];
  strength?: string;
  size?: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  category?: string;
  description?: string;
  image?: string;
  badge?: string | null;
  variants: ProductVariant[];
  defaultVariant?: number;
  price?: number;
  compareAt?: number;
  active?: boolean;
  gallery?: string[];
  coa?: string;
  certificates?: ProductCertificate[];
  specifications?: Record<string, string>;
  storage?: string;
  batch?: string;
  lot?: string;
  laboratory?: string;
  method?: string;
}

export interface ProductCertificate {
  id?: string | number;
  lot?: string;
  date?: string;
  purity?: string | number;
  laboratory?: string;
  url?: string;
  href?: string;
}

type VariantInput = [
  dosage: string,
  filename: string,
  price: number,
  compareAt: number,
  alternateImages?: string[],
];

// No supplied price is verified. A non-finite price keeps purchase controls disabled.
const MISSING_PRICE = Number.NaN;
const IMAGE_DIRECTORY = "/new-product/40 Pep Dept";

const createVariants = (
  slug: string,
  variants: VariantInput[]
): ProductVariant[] =>
  variants.map(
    ([dosage, filename, price, compareAt, alternateImages = []]) => ({
      id: `${slug}-${dosage.toLowerCase().replace(/\s+/g, "")}`,
      label: dosage,
      price,
      compareAt,
      inStock: true,
      image: `${IMAGE_DIRECTORY}/${filename}`,

      ...(alternateImages.length
        ? {
            images: [filename, ...alternateImages].map(
              (name) => `${IMAGE_DIRECTORY}/${name}`
            ),
          }
        : {}),
    })
  );

const productData: Product[] = [
  {
    id: "pep-dept-bpc-157",
    slug: "bpc-157",
    name: "BPC-157",
    category: "Research Peptides",
    description:
      "Pep Dept. BPC-157 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-bpc-157-10mg.webp`,
    badge: null,

    variants: createVariants("bpc-157", [
      ["10mg", "pep-dept-bpc-157-10mg.webp", 49, 49],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-ghk-cu",
    slug: "ghk-cu",
    name: "GHK-Cu",
    category: "Research Peptides",
    description:
      "Pep Dept. GHK-Cu listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-ghk-cu-100mg.webp`,
    badge: null,

    variants: createVariants("ghk-cu", [
      ["100mg", "pep-dept-ghk-cu-100mg.webp", 69, 69],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-cjc-1295-ipamorelin",
    slug: "cjc-1295-ipamorelin",
    name: "CJC-1295 + Ipamorelin",
    category: "Peptide Blends",
    description:
      "Pep Dept. CJC-1295 + Ipamorelin blend listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-cjc-1295-ipamorelin-10mg.webp`,
    badge: null,

    variants: createVariants("cjc-1295-ipamorelin", [
      [
        "10mg",
        "pep-dept-cjc-1295-ipamorelin-10mg.webp",
        89,
        89,
      ],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-klow-blend",
    slug: "klow-blend",
    name: "KLOW Blend",
    category: "Peptide Blends",
    description:
      "Pep Dept. KLOW Blend listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-klow-blend-80mg.webp`,
    badge: null,

    variants: createVariants("klow-blend", [
      ["80mg", "pep-dept-klow-blend-80mg.webp", 119, 119],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-glow-blend",
    slug: "glow-blend",
    name: "GLOW Blend",
    category: "Peptide Blends",
    description:
      "Pep Dept. GLOW Blend listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-glow-blend-70mg.webp`,
    badge: null,

    variants: createVariants("glow-blend", [
      ["70mg", "pep-dept-glow-blend-70mg.webp", 109, 109],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-epithalon",
    slug: "epithalon",
    name: "Epithalon",
    category: "Research Peptides",
    description:
      "Pep Dept. Epithalon listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-epithalon-10mg.webp`,
    badge: null,

    variants: createVariants("epithalon", [
      ["10mg", "pep-dept-epithalon-10mg.webp", 59, 59],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-kpv",
    slug: "kpv",
    name: "KPV",
    category: "Research Peptides",
    description:
      "Pep Dept. KPV listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-kpv-10mg.webp`,
    badge: null,

    variants: createVariants("kpv", [
      ["10mg", "pep-dept-kpv-10mg.webp", 49, 49],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-dsip",
    slug: "dsip",
    name: "DSIP",
    category: "Research Peptides",
    description:
      "Pep Dept. DSIP listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-dsip-5mg.webp`,
    badge: null,

    variants: createVariants("dsip", [
      ["5mg", "pep-dept-dsip-5mg.webp", 39, 39],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-acetic-acid",
    slug: "acetic-acid",
    name: "Acetic Acid",
    category: "Research Reagents",
    description:
      "Pep Dept. Acetic Acid listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-acetic-acid-10ml.webp`,
    badge: null,

    variants: createVariants("acetic-acid", [
      ["10mL", "pep-dept-acetic-acid-10ml.webp", 19, 19],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-5-amino-1mq",
    slug: "5-amino-1mq",
    name: "5-Amino-1MQ",
    category: "Research Compounds",
    description:
      "Pep Dept. 5-Amino-1MQ listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-5-amino-1mq-10mg.webp`,
    badge: null,

    variants: createVariants("5-amino-1mq", [
      ["10mg", "pep-dept-5-amino-1mq-10mg.webp", 59, 59],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-aod-9604",
    slug: "aod-9604",
    name: "AOD-9604",
    category: "Research Peptides",
    description:
      "Pep Dept. AOD-9604 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-aod-9604-5mg.webp`,
    badge: null,

    variants: createVariants("aod-9604", [
      ["5mg", "pep-dept-aod-9604-5mg.webp", 65, 65],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-ara-290",
    slug: "ara-290",
    name: "ARA-290",
    category: "Research Peptides",
    description:
      "Pep Dept. ARA-290 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-ara-290-10mg.webp`,
    badge: null,

    variants: createVariants("ara-290", [
      ["10mg", "pep-dept-ara-290-10mg.webp", 59, 59],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-b12",
    slug: "b12",
    name: "B12",
    category: "Research Compounds",
    description:
      "Pep Dept. B12 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-b12-10mg.webp`,
    badge: null,

    variants: createVariants("b12", [
      ["10mg", "pep-dept-b12-10mg.webp", 25, 25],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-cagrilintide",
    slug: "cagrilintide",
    name: "Cagrilintide",
    category: "Research Peptides",
    description:
      "Pep Dept. Cagrilintide listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-cagrilintide-10mg.webp`,
    badge: null,

    variants: createVariants("cagrilintide", [
      ["10mg", "pep-dept-cagrilintide-10mg.webp", 129, 129],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-glutathione",
    slug: "glutathione",
    name: "Glutathione",
    category: "Research Compounds",
    description:
      "Pep Dept. Glutathione listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-glutathione-600mg.webp`,
    badge: null,

    variants: createVariants("glutathione", [
      [
        "600mg",
        "pep-dept-glutathione-600mg.webp",
        49,
        49,
      ],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-igf-1-lr3",
    slug: "igf-1-lr3",
    name: "IGF-1 LR3",
    category: "Research Peptides",
    description:
      "Pep Dept. IGF-1 LR3 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-igf-1-lr3-1mg.webp`,
    badge: null,

    variants: createVariants("igf-1-lr3", [
      ["1mg", "pep-dept-igf-1-lr3-1mg.webp", 119, 119],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-ipamorelin",
    slug: "ipamorelin",
    name: "Ipamorelin",
    category: "Research Peptides",
    description:
      "Pep Dept. Ipamorelin listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-ipamorelin-10mg.webp`,
    badge: null,

    variants: createVariants("ipamorelin", [
      ["10mg", "pep-dept-ipamorelin-10mg.webp", 69, 69],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-kisspeptin",
    slug: "kisspeptin",
    name: "Kisspeptin",
    category: "Research Peptides",
    description:
      "Pep Dept. Kisspeptin listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-kisspeptin-10mg.webp`,
    badge: null,

    variants: createVariants("kisspeptin", [
      ["10mg", "pep-dept-kisspeptin-10mg.webp", 79, 79],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-l-carnitine",
    slug: "l-carnitine",
    name: "L-Carnitine",
    category: "Research Compounds",
    description:
      "Pep Dept. L-Carnitine listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-l-carnitine-600mg-ml-10ml.webp`,
    badge: null,

    variants: createVariants("l-carnitine", [
      [
        "600mg/mL, 10mL",
        "pep-dept-l-carnitine-600mg-ml-10ml.webp",
        59,
        59,
      ],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-lipo-c-with-b12",
    slug: "lipo-c-with-b12",
    name: "Lipo-C with B12",
    category: "Research Compounds",
    description:
      "Pep Dept. Lipo-C with B12 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-lipo-c-with-b12-10ml.webp`,
    badge: null,

    variants: createVariants("lipo-c-with-b12", [
      [
        "10mL",
        "pep-dept-lipo-c-with-b12-10ml.webp",
        69,
        69,
      ],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-melanotan-2",
    slug: "melanotan-2",
    name: "Melanotan 2",
    category: "Research Peptides",
    description:
      "Pep Dept. Melanotan 2 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-melanotan-2-10mg.webp`,
    badge: null,

    variants: createVariants("melanotan-2", [
      ["10mg", "pep-dept-melanotan-2-10mg.webp", 49, 49],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-mots-c",
    slug: "mots-c",
    name: "MOTS-C",
    category: "Research Peptides",
    description:
      "Pep Dept. MOTS-C listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-mots-c-10mg.webp`,
    badge: null,

    variants: createVariants("mots-c", [
      ["10mg", "pep-dept-mots-c-10mg.webp", 59, 59],
      ["40mg", "pep-dept-mots-c-40mg.webp", 139, 139],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-nad-plus",
    slug: "nad-plus",
    name: "NAD+",
    category: "Research Compounds",
    description:
      "Pep Dept. NAD+ listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-nad-plus-500mg.webp`,
    badge: null,

    variants: createVariants("nad-plus", [
      ["500mg", "pep-dept-nad-plus-500mg.webp", 69, 69],
      ["1000mg", "pep-dept-nad-plus-1000mg.webp", 109, 109],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-oxytocin",
    slug: "oxytocin",
    name: "Oxytocin",
    category: "Research Peptides",
    description:
      "Pep Dept. Oxytocin listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-oxytocin-5mg.webp`,
    badge: null,

    variants: createVariants("oxytocin", [
      ["5mg", "pep-dept-oxytocin-5mg.webp", 49, 49],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-pt-141",
    slug: "pt-141",
    name: "PT-141",
    category: "Research Peptides",
    description:
      "Pep Dept. PT-141 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-pt-141-10mg.webp`,
    badge: null,

    variants: createVariants("pt-141", [
      ["10mg", "pep-dept-pt-141-10mg.webp", 59, 59],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-reconstitution-solution",
    slug: "reconstitution-solution",
    name: "Reconstitution Solution",
    category: "Research Reagents",
    description:
      "Pep Dept. Reconstitution Solution listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-reconstitution-solution-3ml.webp`,
    badge: null,

    variants: createVariants("reconstitution-solution", [
      [
        "3mL",
        "pep-dept-reconstitution-solution-3ml.webp",
        15,
        15,
      ],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-selank",
    slug: "selank",
    name: "Selank",
    category: "Research Peptides",
    description:
      "Pep Dept. Selank listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-selank-10mg.webp`,
    badge: null,

    variants: createVariants("selank", [
      ["10mg", "pep-dept-selank-10mg.webp", 59, 59],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-semax",
    slug: "semax",
    name: "Semax",
    category: "Research Peptides",
    description:
      "Pep Dept. Semax listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-semax-10mg.webp`,
    badge: null,

    variants: createVariants("semax", [
      ["10mg", "pep-dept-semax-10mg.webp", 59, 59],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-sermorelin",
    slug: "sermorelin",
    name: "Sermorelin",
    category: "Research Peptides",
    description:
      "Pep Dept. Sermorelin listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-sermorelin-5mg.webp`,
    badge: null,

    variants: createVariants("sermorelin", [
      ["5mg", "pep-dept-sermorelin-5mg.webp", 59, 59],
      ["10mg", "pep-dept-sermorelin-10mg.webp", 99, 99],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-slu-pp-332",
    slug: "slu-pp-332",
    name: "SLU-PP-332",
    category: "Research Compounds",
    description:
      "Pep Dept. SLU-PP-332 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-slu-pp-332-5mg.webp`,
    badge: null,

    variants: createVariants("slu-pp-332", [
      ["5mg", "pep-dept-slu-pp-332-5mg.webp", 79, 79],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-snap-8",
    slug: "snap-8",
    name: "SNAP-8",
    category: "Research Peptides",
    description:
      "Pep Dept. SNAP-8 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-snap-8-10mg.webp`,
    badge: null,

    variants: createVariants("snap-8", [
      ["10mg", "pep-dept-snap-8-10mg.webp", 59, 59],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-ss-31",
    slug: "ss-31",
    name: "SS-31",
    category: "Research Peptides",
    description:
      "Pep Dept. SS-31 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-ss-31-10mg.webp`,
    badge: null,

    variants: createVariants("ss-31", [
      ["10mg", "pep-dept-ss-31-10mg.webp", 89, 89],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-tb-500",
    slug: "tb-500",
    name: "TB-500",
    category: "Research Peptides",
    description:
      "Pep Dept. TB-500 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-tb-500-10mg.webp`,
    badge: null,

    variants: createVariants("tb-500", [
      ["10mg", "pep-dept-tb-500-10mg.webp", 69, 69],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-tb-500-bpc-157",
    slug: "tb-500-bpc-157",
    name: "TB-500 + BPC-157",
    category: "Peptide Blends",
    description:
      "Pep Dept. TB-500 + BPC-157 blend listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-tb-500-bpc-157-10mg.webp`,
    badge: null,

    variants: createVariants("tb-500-bpc-157", [
      [
        "10mg",
        "pep-dept-tb-500-bpc-157-10mg.webp",
        79,
        79,
      ],
      [
        "20mg",
        "pep-dept-tb-500-bpc-157-20mg.webp",
        129,
        129,
      ],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-tesamorelin",
    slug: "tesamorelin",
    name: "Tesamorelin",
    category: "Research Peptides",
    description:
      "Pep Dept. Tesamorelin listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-tesamorelin-10mg.webp`,
    badge: null,

    variants: createVariants("tesamorelin", [
      ["10mg", "pep-dept-tesamorelin-10mg.webp", 99, 99],
    ]),

    defaultVariant: 0,
  },
  {
    id: "pep-dept-thymosin-alpha-1",
    slug: "thymosin-alpha-1",
    name: "Thymosin Alpha-1",
    category: "Research Peptides",
    description:
      "Pep Dept. Thymosin Alpha-1 listed for laboratory research and scientific analysis only.",
    image: `${IMAGE_DIRECTORY}/pep-dept-thymosin-alpha-1-10mg.webp`,
    badge: null,

    variants: createVariants("thymosin-alpha-1", [
      [
        "10mg",
        "pep-dept-thymosin-alpha-1-10mg.webp",
        119,
        119,
      ],
    ]),

    defaultVariant: 0,
  },
];

const productOrder = [
  "bpc-157",
  "ghk-cu",
  "cjc-1295-ipamorelin",
  "klow-blend",
  "glow-blend",
  "epithalon",
  "kpv",
  "dsip",
  "acetic-acid",
  "5-amino-1mq",
  "aod-9604",
  "ara-290",
  "b12",
  "cagrilintide",
  "glutathione",
  "igf-1-lr3",
  "ipamorelin",
  "kisspeptin",
  "l-carnitine",
  "lipo-c-with-b12",
  "melanotan-2",
  "mots-c",
  "nad-plus",
  "oxytocin",
  "pt-141",
  "reconstitution-solution",
  "selank",
  "semax",
  "sermorelin",
  "slu-pp-332",
  "snap-8",
  "ss-31",
  "tb-500",
  "tb-500-bpc-157",
  "tesamorelin",
  "thymosin-alpha-1",
];
export const products: Product[] = [...productData].sort((a, b) => {
  const aIndex = productOrder.indexOf(a.slug);
  const bIndex = productOrder.indexOf(b.slug);

  return (
    (aIndex === -1 ? Infinity : aIndex) - (bIndex === -1 ? Infinity : bIndex)
  );
});

// =====================================
// PRODUCT HELPERS
// =====================================

export const getProductBySlug = (slug: string) =>
  products.find((product) => product.slug === slug);

export const getFeaturedProducts = () =>
  products.filter((product) => product.badge === "Featured");
