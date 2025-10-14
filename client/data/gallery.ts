export type Product = {
  title: string;
  image: string;
  alt: string;
  price?: string;
};

export const featureIcons: { src: string; label: string }[] = [
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Ff5e38171d1e14e34a6c7e974da490d76?format=webp&width=800",
    label: "100% Natural",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F36e1618e1b984e37addc8645a158c979?format=webp&width=800",
    label: "Cruelty‑Free",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fac18f2c1777c42c1982ec09b913b5fca?format=webp&width=800",
    label: "Sustainably Sourced",
  },
  {
    src: "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F546cfed8976f43e9a6715f2d93ce7829?format=webp&width=800",
    label: "Non‑Toxic",
  },
];

export const bestSellers: Product[] = [
  {
    title: "Activated Charcoal & Brine Soap",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F69d80d090f8a4ebab872761902539ce4?format=webp&width=800",
    alt: "Activated charcoal brine soap bar held in hand",
  },
  {
    title: "Rose Punch Sugar Scrub",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Ff5650574b06e484a8a2384d7afb81828?format=webp&width=800",
    alt: "Rose punch sugar scrub texture in jar",
  },
  {
    title: "Goat Milk Baby Soap — Cute Kitty",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F44683ed3a63540a1ac90bb86334f59ba?format=webp&width=800",
    alt: "Goat milk baby soap kitty shapes on wooden surface",
  },
  {
    title: "Honey & Turmeric Soap",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fdb0be94001eb457891aaa843f683b4b5?format=webp&width=800",
    alt: "Honey and turmeric soap bars with frangipani flower",
  },
  {
    title: "Caramel Berry Blush",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fe42bfd6d35f744e89fb00afe821e950e?format=webp&width=800",
    alt: "Caramel berry blush soap bar held near leaves",
  },
  {
    title: "Spirulina & Patchouli Soap",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fc4d244dbe25542a6bcd9930ac664853f?format=webp&width=800",
    alt: "Green spirulina patchouli handmade soaps",
  },
  {
    title: "Goat Milk Heart Soap",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fbb2fd89cd3b04cb4bffac2fdc10acb6f?format=webp&width=800",
    alt: "Heart shaped goat milk soaps on table",
  },
  {
    title: "Pumpkin Spice & Buttermilk Soap",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F9cb9065076514dd19a4773a4bfdb1ffe?format=webp&width=800",
    alt: "Pumpkin spice buttermilk soap loaf sliced",
  },
];

export const newArrivals: Product[] = [
  {
    title: "Lip & Cheek Tint Trio",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fea5f96a2401844e09b135f073e92988d?format=webp&width=800",
    alt: "Three shades of lip and cheek tints in tins",
  },
  {
    title: "Herbal Balm Batch",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F0125d09870264a61971b9fb75b27f292?format=webp&width=800",
    alt: "Rows of yellow herbal balm in metal tins",
  },
  {
    title: "Coconut Cream Candle",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F5e1faf22ec804b7b813f747e25e2d22c?format=webp&width=800",
    alt: "Amber jar candle labelled mettle fairy",
  },
  {
    title: "Snowman Baby Soap Set",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F958b79f0385a4de39e0a0e2dae87ce7f?format=webp&width=800",
    alt: "Snowman shaped baby soaps in three colours",
  },
  {
    title: "Floral Glow Cream — Jar A",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fb9b1884d3c3f4115aff2c76289e33cb0?format=webp&width=800",
    alt: "Skincare jar with flowers and herbs around",
  },
  {
    title: "Floral Glow Cream — Jar B",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fdadbec974eac48cc984a873b86641ed6?format=webp&width=800",
    alt: "Skincare jar with flowers close up",
  },
  {
    title: "Floral Glow Cream — Jar C",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F836f952ea05145818fe1df04b00749f8?format=webp&width=800",
    alt: "Jar on pastel backdrop with greens and flowers",
  },
  {
    title: "Floral Glow Cream — Jar D",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fd6fc1af63f0f41ac884142b3d5b952d7?format=webp&width=800",
    alt: "Skincare jar centered with flowers either side",
  },
  {
    title: "Daily Moisturiser — Jar E",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F3c4e02208af04bb59f92314f55db7642?format=webp&width=800",
    alt: "Cosmetic jar on white background with flowers",
  },
  {
    title: "Limited Batch — Jar F",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F17a329556b584b7d91e3ecdd2a8727d7?format=webp&width=800",
    alt: "Product jar variant with white petals",
  },
  {
    title: "Fresh Pour Soap Loaf",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F44b46e0afb4149e782c9dafc606e7e19?format=webp&width=800",
    alt: "Soap loaf on cutting board style surface",
  },
  {
    title: "Summer Bloom Bar",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F6dcfeeabd70a4595a075adf529a5491b?format=webp&width=800",
    alt: "Soap bars stacked with flower decoration",
  },
  {
    title: "Garden Swirl Bar",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F447e0225f6dc4f81a9ec98230cec198a?format=webp&width=800",
    alt: "Soap with purple swirl held in hand",
  },
  {
    title: "Citrus Cream Bar",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fc40c86bf89ae45e692bbc4007638ea0f?format=webp&width=800",
    alt: "Cream soap bars with milk bottle prop",
  },
  {
    title: "Festival Batch",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F5e69c42e016c4546b988ebc17ecb6252?format=webp&width=800",
    alt: "Event day table with products",
  },
  {
    title: "Hello Kitty Baby Soap Set",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2Fff8931cd8ff24589a8460693fb1ae803?format=webp&width=800",
    alt: "Cute kitty shaped baby soaps on wood table",
  },
  {
    title: "Herbal Moisturiser — Jar Variant",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F175c5d44666f44ca9416d172c6682427?format=webp&width=800",
    alt: "Skincare jar close with flowers and herbs",
  },
  {
    title: "Golden Hearts Set",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F9c82103a06e8494c9ea57f92b8fd0de4?format=webp&width=800",
    alt: "Heart shaped exfoliating bars with flower and shadow",
  },
  {
    title: "Workshop Day",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F69f2d6ed013647b183c14697f02dd9b7%2F8f1ba32cf6b14b16b9a649ed7626bc8d?format=webp&width=800",
    alt: "Workshop table of products and tools",
  },
];
