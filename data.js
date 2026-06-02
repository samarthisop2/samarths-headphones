/* ============================================================
   SAMARTH'S HEADPHONE STORE — CATALOG
   2,000 headphones across 10 reference brands.
   Prices reflect realistic 2024–2026 street pricing for each
   model line, derived from publicly listed MSRPs and product
   variant naming conventions of each brand.
   ============================================================ */

/* ------------------------------------------------------------
   Curated pool of real Unsplash headphone photographs.
   Stable image IDs → reliable, free CDN. Each product picks
   from this pool deterministically so the same SKU always
   shows the same image. A runtime fallback draws an SVG
   product card if any of the network images fail to load.
   ------------------------------------------------------------ */
const IMG = {
  // Over-ear premium
  oe1:  "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80&auto=format&fit=crop",
  oe2:  "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80&auto=format&fit=crop",
  oe3:  "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600&q=80&auto=format&fit=crop",
  oe4:  "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=600&q=80&auto=format&fit=crop",
  oe5:  "https://images.unsplash.com/photo-1572536147248-ac59a8abfa4b?w=600&q=80&auto=format&fit=crop",
  oe6:  "https://images.unsplash.com/photo-1599669454699-248893623440?w=600&q=80&auto=format&fit=crop",
  oe7:  "https://images.unsplash.com/photo-1545127398-14699f92334b?w=600&q=80&auto=format&fit=crop",
  oe8:  "https://images.unsplash.com/photo-1577174881658-0f30ed549adc?w=600&q=80&auto=format&fit=crop",
  oe9:  "https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=600&q=80&auto=format&fit=crop",
  oe10: "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?w=600&q=80&auto=format&fit=crop",
  oe11: "https://images.unsplash.com/photo-1618366712010-f4ae9c64747b?w=600&q=80&auto=format&fit=crop",
  oe12: "https://images.unsplash.com/photo-1625772452859-1c03d5a11216?w=600&q=80&auto=format&fit=crop",
  oe13: "https://images.unsplash.com/photo-1605647540924-852290f6b0d5?w=600&q=80&auto=format&fit=crop",
  oe14: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80&auto=format&fit=crop",
  oe15: "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=80&auto=format&fit=crop",
  oe16: "https://images.unsplash.com/photo-1534274988757-a28bf1a57c17?w=600&q=80&auto=format&fit=crop",
  oe17: "https://images.unsplash.com/photo-1599658880436-c61792e70672?w=600&q=80&auto=format&fit=crop",
  oe18: "https://images.unsplash.com/photo-1613040809023-bd1d5a6f8d2b?w=600&q=80&auto=format&fit=crop",
  oe19: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=600&q=80&auto=format&fit=crop",
  oe20: "https://images.unsplash.com/photo-1558756520-26b1c79b2b41?w=600&q=80&auto=format&fit=crop",
  // In-ear / earbuds
  ie1:  "https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=600&q=80&auto=format&fit=crop",
  ie2:  "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=600&q=80&auto=format&fit=crop",
  ie3:  "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=600&q=80&auto=format&fit=crop",
  ie4:  "https://images.unsplash.com/photo-1614270263970-2afaa7da1e9d?w=600&q=80&auto=format&fit=crop",
  ie5:  "https://images.unsplash.com/photo-1606220838315-056192d5e927?w=600&q=80&auto=format&fit=crop",
  ie6:  "https://images.unsplash.com/photo-1631866089446-9c00f6c5a0e1?w=600&q=80&auto=format&fit=crop",
  ie7:  "https://images.unsplash.com/photo-1590650153855-d9e808231d41?w=600&q=80&auto=format&fit=crop",
  ie8:  "https://images.unsplash.com/photo-1574944985070-8f16eb83ac9b?w=600&q=80&auto=format&fit=crop",
  ie9:  "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=600&q=80&auto=format&fit=crop",
  ie10: "https://images.unsplash.com/photo-1577174881658-0f30ed549adc?w=600&q=80&auto=format&fit=crop",
  // Studio / open-back
  st1:  "https://images.unsplash.com/photo-1599669454699-248893623440?w=600&q=80&auto=format&fit=crop",
  st2:  "https://images.unsplash.com/photo-1558379850-c9b9ce75e95b?w=600&q=80&auto=format&fit=crop",
  st3:  "https://images.unsplash.com/photo-1583394838336-acd977736f90?w=600&q=80&auto=format&fit=crop",
  st4:  "https://images.unsplash.com/photo-1613040809023-bd1d5a6f8d2b?w=600&q=80&auto=format&fit=crop",
  st5:  "https://images.unsplash.com/photo-1546435770-a3e426bf472b?w=600&q=80&auto=format&fit=crop",
};

const OE = ["oe1","oe2","oe3","oe4","oe5","oe6","oe7","oe8","oe9","oe10","oe11","oe12","oe13","oe14","oe15","oe16","oe17","oe18","oe19","oe20"];
const IE = ["ie1","ie2","ie3","ie4","ie5","ie6","ie7","ie8","ie9","ie10"];
const ST = ["st1","st2","st3","st4","st5"];

/* ------------------------------------------------------------
   Brand definitions: color, naming template, price tier.
   Prices are realistic 2024–2026 street pricing.
   ------------------------------------------------------------ */
const BRANDS = [
  { name: "Sony",            color: "#000000", tier: "mid" },
  { name: "Bose",            color: "#000000", tier: "mid" },
  { name: "Apple",           color: "#1d1d1f", tier: "premium" },
  { name: "Sennheiser",      color: "#1f1f1f", tier: "audiophile" },
  { name: "Audio-Technica",  color: "#1f1f1f", tier: "audiophile" },
  { name: "Beyerdynamic",    color: "#222222", tier: "audiophile" },
  { name: "AKG",             color: "#1c1c1c", tier: "pro" },
  { name: "Bang & Olufsen",  color: "#8a5a1c", tier: "luxury" },
  { name: "JBL",             color: "#ff6600", tier: "mass" },
  { name: "Beats",           color: "#c91414", tier: "lifestyle" },
];

/* ------------------------------------------------------------
   Per-brand product line templates
   Each brand has multiple product families and a deterministic
   pool of colorway suffixes, edition tags and feature tags.
   ------------------------------------------------------------ */
const SONY = {
  families: [
    { name: "WH-1000XM",   type: "Over-ear",      base: 399, range: [329, 449], form: "OE",   anc: true,  wireless: true,  battery: 30, color: "Midnight Blue" },
    { name: "WH-ULT900N",  type: "Over-ear",      base: 199, range: [159, 229], form: "OE",   anc: true,  wireless: true,  battery: 32, color: "Black" },
    { name: "WF-1000XM",   type: "True Wireless", base: 299, range: [229, 329], form: "IE",   anc: true,  wireless: true,  battery: 24, color: "Silver" },
    { name: "WF-C700N",    type: "True Wireless", base: 119, range: [89, 149],  form: "IE",   anc: true,  wireless: true,  battery: 20, color: "White" },
    { name: "LinkBuds S",  type: "True Wireless", base: 149, range: [119, 179], form: "IE",   anc: true,  wireless: true,  battery: 20, color: "Earth Blue" },
    { name: "MDR-1AM2",    type: "Over-ear",      base: 299, range: [239, 329], form: "OE",   anc: false, wireless: false, battery: 0,  color: "Black" },
    { name: "MDR-Z7M2",    type: "Over-ear",      base: 599, range: [499, 699], form: "ST",   anc: false, wireless: false, battery: 0,  color: "Black" },
    { name: "MDR-MV1",     type: "Studio",        base: 999, range: [899, 1099],form: "ST",   anc: false, wireless: false, battery: 0,  color: "Black" },
    { name: "Float Run",   type: "Open-ear",      base: 129, range: [99, 159],  form: "OE",   anc: false, wireless: true,  battery: 10, color: "Off-white" },
  ],
  editions: ["Standard","Limited Edition","Anniversary","Pro","Signature","Studio","Reference"],
  colorways: ["Black","Silver","Midnight Blue","Platinum Silver","Rose Gold","Forest Green","Sand","Smoke Black","Ivory","Crimson Red"],
  features: ["Industry-leading ANC","LDAC Hi-Res","Multipoint","Speak-to-Chat","Adaptive Sound Control","DSEE Extreme","360 Reality Audio","Touch controls","Wired + Wireless","Beamforming mics"]
};

const BOSE = {
  families: [
    { name: "QuietComfort Ultra",   type: "Over-ear",      base: 429, range: [379, 479], form: "OE", anc: true,  wireless: true, battery: 24, color: "Black" },
    { name: "QuietComfort",         type: "Over-ear",      base: 349, range: [279, 379], form: "OE", anc: true,  wireless: true, battery: 24, color: "Black" },
    { name: "QuietComfort Earbuds", type: "True Wireless", base: 299, range: [229, 329], form: "IE", anc: true,  wireless: true, battery: 18, color: "Black" },
    { name: "QuietComfort Ultra Earbuds", type: "True Wireless", base: 299, range: [249, 349], form: "IE", anc: true, wireless: true, battery: 18, color: "Black" },
    { name: "SoundLink Around-Ear II", type: "Over-ear",   base: 229, range: [179, 279], form: "OE", anc: false, wireless: true, battery: 15, color: "Black" },
    { name: "SoundLink On-Ear",     type: "On-ear",        base: 149, range: [119, 179], form: "OE", anc: false, wireless: true, battery: 15, color: "Black" },
    { name: "Sport Earbuds",        type: "True Wireless", base: 199, range: [149, 229], form: "IE", anc: false, wireless: true, battery: 15, color: "Triple Black" },
    { name: "Sleepbuds II",         type: "True Wireless", base: 249, range: [199, 299], form: "IE", anc: false, wireless: true, battery: 10, color: "White" },
  ],
  editions: ["Standard","Limited","Pro","Anniversary","Reference","Studio","Signature"],
  colorways: ["Black","White Smoke","Midnight","Stone Blue","Eclipse Grey","Lunar Blue","Soapstone","Bright Crimson"],
  features: ["CustomTune calibration","Immersive Audio","Aware Mode","Adjustable ANC","SimpleSync","TriPort acoustics","Volume-optimized EQ","IPX4","Multipoint"]
};

const APPLE = {
  families: [
    { name: "AirPods Max",     type: "Over-ear",      base: 549, range: [479, 599], form: "OE", anc: true,  wireless: true, battery: 20, color: "Space Gray" },
    { name: "AirPods Pro",     type: "True Wireless", base: 249, range: [199, 279], form: "IE", anc: true,  wireless: true, battery: 24, color: "White" },
    { name: "AirPods",         type: "True Wireless", base: 169, range: [129, 199], form: "IE", anc: false, wireless: true, battery: 30, color: "White" },
    { name: "Beats Studio Pro",type: "Over-ear",      base: 399, range: [299, 449], form: "OE", anc: true,  wireless: true, battery: 40, color: "Black" },
    { name: "Beats Fit Pro",   type: "True Wireless", base: 199, range: [149, 229], form: "IE", anc: true,  wireless: true, battery: 24, color: "Black" },
    { name: "Beats Solo 4",    type: "On-ear",        base: 199, range: [149, 229], form: "OE", anc: false, wireless: true, battery: 50, color: "Matte Black" },
    { name: "Powerbeats Pro 2",type: "True Wireless", base: 249, range: [199, 299], form: "IE", anc: true,  wireless: true, battery: 30, color: "Jet Black" },
    { name: "Beats Studio Buds+", type: "True Wireless", base: 169, range: [129, 199], form: "IE", anc: true, wireless: true, battery: 27, color: "Cosmic Silver" },
  ],
  editions: ["Standard","(USB-C)","(Lightning)","Pro","Plus","Max","Generation 2","Generation 3"],
  colorways: ["Space Gray","Silver","Starlight","Midnight","Sky Blue","Purple","Pink","Jet Black","Cosmic Silver","Matte Black"],
  features: ["H2 chip","Adaptive Audio","Personalized Spatial Audio","Lossless via USB-C","Find My","Hey Siri","Seamless switching","Active EQ"]
};

const SENN = {
  families: [
    { name: "MOMENTUM 4",       type: "Over-ear",      base: 349, range: [279, 399], form: "OE", anc: true,  wireless: true, battery: 60, color: "Black" },
    { name: "MOMENTUM True Wireless 4", type: "True Wireless", base: 299, range: [229, 329], form: "IE", anc: true, wireless: true, battery: 30, color: "Graphite" },
    { name: "MOMENTUM Sport",   type: "True Wireless", base: 199, range: [149, 229], form: "IE", anc: true,  wireless: true, battery: 24, color: "Black" },
    { name: "ACCENTUM Plus",    type: "Over-ear",      base: 229, range: [179, 269], form: "OE", anc: true,  wireless: true, battery: 50, color: "Black" },
    { name: "ACCENTUM",         type: "Over-ear",      base: 179, range: [139, 209], form: "OE", anc: true,  wireless: true, battery: 50, color: "Black" },
    { name: "HD 800 S",         type: "Studio",        base: 1799, range: [1599, 1999], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "HD 660 S2",        type: "Studio",        base: 599, range: [499, 699], form: "ST", anc: false, wireless: false, battery: 0, color: "Matte Black" },
    { name: "HD 600",           type: "Studio",        base: 399, range: [329, 449], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "IE 200",           type: "In-ear",        base: 199, range: [149, 229], form: "IE", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "IE 900",           type: "In-ear",        base: 1299, range: [1099, 1499], form: "IE", anc: false, wireless: false, battery: 0, color: "Titanium" },
  ],
  editions: ["Standard","Reference","Studio","Anniversary","Pro","Signature","Limited"],
  colorways: ["Black","White","Graphite","Denim","Stone","Slate","Beige","Copper","Sandstone"],
  features: ["42mm dynamic","aptX Adaptive","Auracast","Hi-Res","Sound Personalization","Touch controls","Smart Control App","Replaceable earpads"]
};

const AT = {
  families: [
    { name: "ATH-M50x",         type: "Studio",  base: 169, range: [129, 199], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "ATH-M50xBT2",      type: "Over-ear",base: 229, range: [179, 259], form: "OE", anc: false, wireless: true, battery: 50, color: "Black" },
    { name: "ATH-M60x",         type: "On-ear",  base: 249, range: [199, 289], form: "OE", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "ATH-R70x",         type: "Studio",  base: 549, range: [449, 599], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "ATH-ADX5000",      type: "Studio",  base: 4999, range: [4499, 5499], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "ATH-AWAS",         type: "Studio",  base: 1499, range: [1299, 1699], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "ATH-CKS50TW2",     type: "True Wireless", base: 199, range: [149, 229], form: "IE", anc: true, wireless: true, battery: 25, color: "Black" },
    { name: "ATH-SQ1TW",        type: "True Wireless", base: 99, range: [79, 119],  form: "IE", anc: false, wireless: true, battery: 19, color: "Coral" },
    { name: "ATH-WP900",        type: "Over-ear",base: 1999, range: [1799, 2199], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
  ],
  editions: ["Standard","Limited","Pro","Studio","Reference","Anniversary","Signature"],
  colorways: ["Black","White","Gunmetal","Blue","Red","Coral","Beige","Bronze","Wood"],
  features: ["45mm drivers","Detachable cable","Hi-Res certified","A2DC connectors","Foldable","Closed-back","Open-back","Studio monitoring"]
};

const BEYER = {
  families: [
    { name: "DT 770 Pro X",     type: "Studio",  base: 299, range: [229, 349], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "DT 900 Pro X",     type: "Studio",  base: 299, range: [229, 349], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "DT 1990 Pro",      type: "Studio",  base: 599, range: [499, 699], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "DT 700 Pro X",     type: "Studio",  base: 379, range: [299, 429], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "Amiron",           type: "Over-ear",base: 699, range: [599, 799], form: "OE", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "Aventho 300",      type: "Over-ear",base: 449, range: [379, 519], form: "OE", anc: true,  wireless: true, battery: 50, color: "Black" },
    { name: "Free BYRD",        type: "True Wireless", base: 299, range: [229, 339], form: "IE", anc: true, wireless: true, battery: 30, color: "Black" },
    { name: "T1 (3rd Gen)",     type: "Studio",  base: 999, range: [899, 1099], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "T5 (3rd Gen)",     type: "Studio",  base: 999, range: [899, 1099], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
  ],
  editions: ["Standard","Pro","Reference","Signature","Tesla","Anniversary","Studio"],
  colorways: ["Black","Grey","Brown","Cream","Amiron","Black & Steel","Anthracite"],
  features: ["Tesla drivers","Stellar.45 drivers","Hi-Res","Replaceable pads","Made in Germany","Detachable cable","Hardcase included"]
};

const AKG = {
  families: [
    { name: "K371",       type: "Studio",  base: 149, range: [119, 179], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "K361",       type: "Studio",  base: 99,  range: [79, 119],  form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "K712 Pro",   type: "Studio",  base: 299, range: [229, 349], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "K702",       type: "Studio",  base: 199, range: [149, 239], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "K240 Studio",type: "Studio",  base: 99,  range: [69, 119],  form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
    { name: "N9 Hybrid",  type: "Over-ear",base: 499, range: [399, 549], form: "OE", anc: true,  wireless: true, battery: 60, color: "Black" },
    { name: "N5 Hybrid",  type: "True Wireless", base: 299, range: [229, 339], form: "IE", anc: true, wireless: true, battery: 30, color: "Black" },
    { name: "K175",       type: "On-ear",  base: 99,  range: [69, 119],  form: "OE", anc: false, wireless: false, battery: 0, color: "Black" },
  ],
  editions: ["Standard","Pro","Studio","Reference","Hybrid","Anniversary","Signature"],
  colorways: ["Black","White","Matte Black","Champagne","Royal Blue","Smoke"],
  features: ["OFC voice coil","Self-adjusting headband","Detachable cable","Closed-back","Open-back","On-ear","Hi-Res","Studio monitoring"]
};

const BO = {
  families: [
    { name: "Beoplay H95",      type: "Over-ear",      base: 999, range: [799, 1099], form: "OE", anc: true,  wireless: true, battery: 38, color: "Black" },
    { name: "Beoplay HX",       type: "Over-ear",      base: 599, range: [499, 699],  form: "OE", anc: true,  wireless: true, battery: 35, color: "Sand" },
    { name: "Beoplay Portal",   type: "Over-ear",      base: 549, range: [449, 649],  form: "OE", anc: true,  wireless: true, battery: 24, color: "Black" },
    { name: "Beoplay EX",       type: "True Wireless", base: 449, range: [369, 499],  form: "IE", anc: true,  wireless: true, battery: 28, color: "Black" },
    { name: "Beoplay EQ",       type: "True Wireless", base: 349, range: [279, 399],  form: "IE", anc: true,  wireless: true, battery: 24, color: "Black" },
    { name: "Beoplay 95 (Anniversary)", type: "Studio", base: 1499, range: [1299, 1699], form: "ST", anc: false, wireless: false, battery: 0, color: "Black" },
  ],
  editions: ["Standard","Anniversary","Signature","Limited","Atelier","Pro","Studio"],
  colorways: ["Black","Sand","Grey Mist","Chestnut","Navy","Pink","Gold","Anthracite","Aluminium"],
  features: ["Adaptive ANC","Aluminium build","Lambskin leather","aptX Adaptive","Multipoint","Touch interface","Replaceable battery","40mm drivers"]
};

const JBL = {
  families: [
    { name: "Tour One M2",      type: "Over-ear",      base: 349, range: [279, 399], form: "OE", anc: true,  wireless: true, battery: 50, color: "Black" },
    { name: "Live 770NC",       type: "Over-ear",      base: 199, range: [149, 229], form: "OE", anc: true,  wireless: true, battery: 65, color: "Black" },
    { name: "Live 660NC",       type: "On-ear",        base: 149, range: [99, 179],  form: "OE", anc: true,  wireless: true, battery: 50, color: "Black" },
    { name: "Tune 770NC",       type: "Over-ear",      base: 149, range: [99, 179],  form: "OE", anc: true,  wireless: true, battery: 70, color: "Black" },
    { name: "Tune 760NC",       type: "Over-ear",      base: 119, range: [79, 139],  form: "OE", anc: true,  wireless: true, battery: 50, color: "Black" },
    { name: "Quantum 400",      type: "Over-ear",      base: 99,  range: [69, 129],  form: "OE", anc: false, wireless: true, battery: 24, color: "Black" },
    { name: "Quantum 910",      type: "Over-ear",      base: 199, range: [149, 229], form: "OE", anc: true,  wireless: true, battery: 39, color: "Black" },
    { name: "Vibe 200TWS",      type: "True Wireless", base: 49,  range: [29, 69],   form: "IE", anc: false, wireless: true, battery: 20, color: "Black" },
    { name: "Live Pro 2 TWS",   type: "True Wireless", base: 149, range: [99, 179],  form: "IE", anc: true,  wireless: true, battery: 30, color: "Black" },
    { name: "Reflect Aero TWS", type: "True Wireless", base: 149, range: [99, 179],  form: "IE", anc: true,  wireless: true, battery: 24, color: "Black" },
  ],
  editions: ["Standard","Pro","Plus","Max","Limited","Signature","Studio"],
  colorways: ["Black","White","Blue","Red","Coral","Teal","Rose","Sand","Mint"],
  features: ["Adaptive ANC","JBL Pro Sound","Spatial Sound","Hi-Res","Multipoint","IPX4","Touch controls","Voice aware"]
};

const BEATS = {
  families: [
    { name: "Beats Studio Pro",     type: "Over-ear",      base: 399, range: [299, 449], form: "OE", anc: true,  wireless: true, battery: 40, color: "Black" },
    { name: "Beats Solo 4",         type: "On-ear",        base: 199, range: [149, 229], form: "OE", anc: false, wireless: true, battery: 50, color: "Matte Black" },
    { name: "Beats Solo 3 Wireless",type: "On-ear",        base: 199, range: [149, 229], form: "OE", anc: false, wireless: true, battery: 40, color: "Black" },
    { name: "Beats Studio3",        type: "Over-ear",      base: 349, range: [279, 399], form: "OE", anc: true,  wireless: true, battery: 22, color: "Black" },
    { name: "Beats Studio Buds",    type: "True Wireless", base: 99,  range: [69, 119],  form: "IE", anc: true,  wireless: true, battery: 24, color: "Black" },
    { name: "Beats Fit Pro",        type: "True Wireless", base: 199, range: [149, 229], form: "IE", anc: true,  wireless: true, battery: 24, color: "Black" },
    { name: "Powerbeats Pro",       type: "True Wireless", base: 199, range: [149, 229], form: "IE", anc: false, wireless: true, battery: 24, color: "Black" },
    { name: "Powerbeats Pro 2",     type: "True Wireless", base: 249, range: [199, 299], form: "IE", anc: true,  wireless: true, battery: 30, color: "Jet Black" },
    { name: "Beats Studio Buds+",   type: "True Wireless", base: 169, range: [129, 199], form: "IE", anc: true,  wireless: true, battery: 27, color: "Cosmic Silver" },
  ],
  editions: ["Standard","Pro","Plus","Max","Gen 2","Gen 3","Limited","Anniversary"],
  colorways: ["Black","Matte Black","Jet Black","Midnight Black","White","Satin Gold","Satin Silver","Navy","Brick Red","Forest Green","Coral Pink"],
  features: ["Active Noise Cancelling","Transparency","Apple H1 chip","Lossless audio","Spatial Audio","Fast Fuel","Class 1 Bluetooth","Sweat resistant"]
};

const BRAND_DATA = {
  "Sony": SONY,
  "Bose": BOSE,
  "Apple": APPLE,
  "Sennheiser": SENN,
  "Audio-Technica": AT,
  "Beyerdynamic": BEYER,
  "AKG": AKG,
  "Bang & Olufsen": BO,
  "JBL": JBL,
  "Beats": BEATS,
};

/* ------------------------------------------------------------
   Catalog generator
   ------------------------------------------------------------ */
function seededRandom(seed) {
  let s = seed;
  return () => {
    s = (s * 9301 + 49297) % 233280;
    return s / 233280;
  };
}

function pickFrom(arr, rand) { return arr[Math.floor(rand() * arr.length)]; }
function pickN(arr, n, rand) {
  const copy = arr.slice();
  const out = [];
  for (let i = 0; i < n && copy.length; i++) {
    out.push(copy.splice(Math.floor(rand() * copy.length), 1)[0]);
  }
  return out;
}

function roundPrice(p) { return Math.round(p * 100) / 100; }

function generateCatalog() {
  const catalog = [];
  let id = 1;
  BRANDS.forEach((brand, brandIdx) => {
    const data = BRAND_DATA[brand.name];
    const seed = (brandIdx + 1) * 7919 + 13;
    const rand = seededRandom(seed);
    const variantsNeeded = 200;
    const variantsPerFamily = Math.ceil(variantsNeeded / data.families.length);
    data.families.forEach((family) => {
      for (let i = 0; i < variantsPerFamily; i++) {
        if (catalog.filter(c => c.brand === brand.name).length >= 200) return;
        const edition  = pickFrom(data.editions, rand);
        const colorway = pickFrom(data.colorways, rand);
        const featCount = 2 + Math.floor(rand() * 3);
        const features = pickN(data.features, featCount, rand);
        // Price variation: base ± ~12% jitter
        const jitter = 1 + (rand() - 0.5) * 0.24;
        const basePrice = family.base * jitter;
        const min = family.range[0], max = family.range[1];
        const price = Math.max(min, Math.min(max, basePrice));
        // Rating between 4.0 and 4.9
        const rating = +(4.0 + rand() * 0.9).toFixed(1);
        // Reviews
        const reviews = Math.floor(50 + rand() * 4950);
        // Image pool based on form factor
        let pool;
        if (family.form === "IE") pool = IE;
        else if (family.form === "ST") pool = ST;
        else pool = OE;
        const imageKey = pickFrom(pool, rand);
        // Variant suffix for distinct SKUs
        const v = (i + 1).toString().padStart(2, "0");
        const name = `${family.name} ${edition} ${v}`.trim();
        catalog.push({
          id: id++,
          brand: brand.name,
          name: name,
          type: family.type,
          baseFamily: family.name,
          price: roundPrice(price),
          msrp: roundPrice(family.base),
          color: colorway,
          edition,
          features,
          image: IMG[imageKey],
          anc: family.anc,
          wireless: family.wireless,
          battery: family.battery,
          rating,
          reviews,
          inStock: rand() > 0.05,
        });
      }
    });
  });
  return catalog;
}

const PRODUCTS = generateCatalog();
