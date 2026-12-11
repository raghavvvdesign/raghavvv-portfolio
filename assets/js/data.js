/* All site content lives here. Edit text or swap image links and push. */
window.SITE = {
  name: "Raghav Goyal",
  handle: "@raghavvv.design",
  email: "raghavgoyal572@gmail.com",
  phone: "+91 9259506672",
  inquire: "https://raghavvvdesign.github.io/Client-Questionnaire/",
  heroVideo: "https://framerusercontent.com/assets/D611lxPS7628nXmQ2bGZxwHw9zQ.mp4",
  headline: "I Help Founders Build Brands People Remember.",
  sub: "Strategic branding and visual identities crafted to help businesses stand out with confidence.",
  intro: "I'm Raghav Goyal, a brand designer crafting thoughtful identities and packaging that help consumer brands stand out and stay remembered.",
  bio: "Raghav Goyal is a multidisciplinary designer specializing in brand identity, visual design, and creative direction. He transforms ideas into cohesive brand experiences by blending strategy, typography, color, and storytelling to create work that is both visually striking and purpose-driven.",
  clients: ["Recursive Labs", "Kali Blaze", "Osborne Advisory", "Cierro Callers", "Bunhaus", "Nomu"],
  services: ["Brand Design", "Packaging", "Graphic Design", "Motion Design", "Creative Strategy", "Social Media"],
  experience: [
    { role: "Creative Director", at: "Recursive Labs", years: "2025-2026" },
    { role: "Social Media Designer", at: "The Nerdish Mic", years: "2022-2025" },
    { role: "Junior Graphic Designer", at: "Tifferend Media", years: "2025-2026" }
  ],
  socials: [
    { label: "Behance", url: "https://www.behance.net/raghavgoyal16" },
    { label: "LinkedIn", url: "https://www.linkedin.com/in/raghav-goyal-126482351/" },
    { label: "Instagram", url: "https://www.instagram.com/raghavvv.design/" }
  ],
  /* Home grid. "pair" = two side by side, "wide" = full width. Use project slugs. */
  grid: [
    { type: "pair", items: ["godsip", "recursive-labs"] },
    { type: "wide", items: ["nomu"] },
    { type: "pair", items: ["cierro-callers", "osborne-advisory"] },
    { type: "about" },
    { type: "wide", items: ["bunhaus"] },
    { type: "index" },
    { type: "experience" }
  ]
};

const F = "https://framerusercontent.com/images/";
window.PROJECTS = [
  {
    slug: "godsip", title: "GODSIP", subtitle: "Energy Drink Brand Identity",
    client: "Kali Blaze Pvt. Ltd.", year: "2025", role: "Brand Designer",
    deliverables: "Brand Identity & Packaging Design", accent: "#DD7399",
    thumb: F + "dekiI23o53qq8sk1hkRo6D6Qs.png", wide: F + "4GkU7NzFTKZry4FgtwNmlyiXao.png",
    hero: F + "4GkU7NzFTKZry4FgtwNmlyiXao.png",
    images: [F + "yqJowm0FIEtuQU3UwHXBRanEyu8.png", F + "xTE05E3nKzVQZT8JdhRQnklKk4.png", F + "veeoGVr9GGtgkdI4Z6BLDBg7Rg8.png", F + "Q7rVSnxiX3UXlMomG0YlVXDsEP4.jpg"],
    description: "Most energy drink brands rely on aggressive visuals or generic performance cues. GODSIP needed an identity that stood apart by celebrating strength through storytelling while remaining bold, modern, and commercially impactful.",
    concept: "GODSIP is built around one simple belief: Average Was Never The Plan. Every design decision reflects ambition, resilience, and the pursuit of becoming more than ordinary, transforming ancient symbolism into a bold expression of modern energy.",
    solution: "The solution was to build a brand rooted in mythology without feeling traditional. A custom logotype, vibrant color palette, and an Indus Valley-inspired graphic system came together to create a visual identity that feels energetic, premium, and culturally authentic.",
    identity: "The visual system combines expressive typography, high-contrast colors, custom iconography, and a distinctive pattern language inspired by the Indus Valley Civilization. From packaging and promotional materials to digital touchpoints, every element reinforces GODSIP's fearless and energetic personality."
  },
  {
    slug: "recursive-labs", title: "Recursive Labs", subtitle: "Brand Identity & Social Media Templates Design",
    client: "Recursive Labs", year: "2025", role: "Creative Direction",
    deliverables: "Branding, Social Media Templates", accent: "#DD7399",
    thumb: F + "EQvZEAM610AFJRoIzTMwp7VHA.png", wide: F + "zxcsnH1bSGkLwMKCQ66JkmnRo.png",
    hero: F + "XcKpwsyLgEkdhyq7JVD3zwOQEqw.png",
    images: [F + "WMfOxpoMah9eiTerGnJBQF38VQc.png", F + "AYpvwNainJCv8Z4qQPuKo4F8924.png", F + "efQug3JNyyEtUFKOWvAjSEC5Gc.png", F + "D0DlQKoi32SHnrXXHB1o1zZLNMg.png"],
    description: "Many AI startups rely on generic futuristic visuals that feel cold, overly technical, or visually interchangeable. Recursive Labs needed an identity that could communicate innovation while remaining distinctive, approachable, and scalable across products and marketing.",
    concept: "Recursive Labs is built around the idea of systems that continuously learn, evolve, and improve. Every visual element reflects this philosophy, expressing connection, progression, and the seamless relationship between people and AI.",
    solution: "The solution was to create a modular brand system inspired by interconnected systems and continuous iteration. A refined visual language, thoughtful typography, and a flexible design framework work together to communicate intelligence, clarity, and long-term scalability.",
    identity: "The identity combines a modular logo system, expressive illustrations, structured layouts, and a warm technology-inspired color palette to create a cohesive brand experience. From the brand book and pitch deck to product marketing, website concepts, AI commercials, and social media assets, every touchpoint reinforces Recursive Labs' vision of building AI that empowers developers."
  },
  {
    slug: "nomu", title: "Nomu", subtitle: "Brand Identity & Packaging Design for Japanese Matcha Brand",
    client: "Self-initiated", year: "2025", role: "Creative Direction",
    deliverables: "Naming, Branding, Packaging", accent: "#DD7399",
    thumb: F + "tT1SKI4OGFMSGRh1brrALvEImz8.png", wide: F + "NBo5cy69ZZoh9DiesBh3uMyD7k.png",
    hero: F + "tcOT4SjJtrkrlJs3YAQcNmg59M8.gif",
    images: [F + "dcpLiBeFVEYmFCh6KNhwHRmA31A.gif", F + "aZPh684AZofN44mEahiECP91NQ.png", F + "HyusmCLDDBLIxMTKGtIXiYqQRc.png", F + "6r4iCtbpw2LiqLAgQ3iqVhdKqM.png"],
    description: "Most matcha brands compete for the same morning slot, using the same language. The space is crowded and the positioning is predictable. NŌMU needed an identity that carved out a completely different moment in the day.",
    concept: "NŌMU draws from Japanese folklore. The tanuki shapeshifts with a single leaf, not into action, but into rest. The curled tanuki mark became the heart of the brand, a quiet symbol of a day well closed.",
    solution: "Rather than fighting for mornings, NŌMU claims the evening. Calm without being precious, ritualistic without being performative. Every design decision reinforces that single positioning.",
    identity: "Deep matcha green paired with warm cream, anchored by a hand-drawn tanuki mascot and a soft lowercase wordmark. Every touchpoint designed to feel like something worth slowing down for."
  },
  {
    slug: "cierro-callers", title: "Cierro Callers", subtitle: "Real Estate Cold Calling Agency",
    client: "Cierro Callers", year: "2025", role: "Brand Identity Design",
    deliverables: "Branding, Social Media", accent: "#DD7399",
    thumb: F + "3KvYvMhaIaYGqNWkgFqDvSl7BOA.png", wide: F + "3KvYvMhaIaYGqNWkgFqDvSl7BOA.png",
    hero: F + "3j01MQOCVAeaBZ3kihUuNEE4s.png",
    images: [F + "85lvPMppRIR4GFX2rjl4lvV674.png", F + "5sEavUp06IqHm0fMnmlzO0C0BN4.png", F + "QsAED05gXejMrosd1Z8pwYHdkWQ.png", F + "Xf9Aw4Jz0wQJbqbu1pSCZGttS5Q.png"],
    description: "Most cold calling agencies rely on aggressive sales language and generic corporate visuals. They often feel transactional, impersonal, and forgettable. Cierro Callers needed an identity that balanced confidence with warmth while standing apart in a crowded market.",
    concept: "Inspired by the energy of 1970s Manhattan, the identity combines old-money sophistication with modern communication. Editorial typography, structured layouts, and premium detailing reflect confidence and authority, while subtle references to telephony and global connectivity reinforce the brand's purpose of building relationships that convert.",
    solution: "The brand embraces the charisma of classic Wall Street with the humility of genuine human connection. Instead of loud sales tactics, the identity communicates trust, credibility, and meaningful conversations. Every visual element was designed to position Cierro as a premium communication partner rather than just another call center.",
    identity: "A refined monochromatic palette accented with muted gold and electric blue creates a balance between heritage and innovation. Geometric typography, luxury-inspired layouts, and a sophisticated visual system come together to express a brand that feels confident, approachable, and built for the future of sales."
  },
  {
    slug: "osborne-advisory", title: "Osborne Advisory", subtitle: "Real Estate Company",
    client: "Osborne Advisory", year: "2025", role: "Brand Identity Design",
    deliverables: "Branding, Social Media", accent: "#DD7399",
    thumb: F + "uc4dk3pKjXrNRf36igFNF6hDE.png", wide: F + "uc4dk3pKjXrNRf36igFNF6hDE.png",
    hero: F + "CphPPHzTkxtlqcTvogl4MWaBW9c.png",
    images: [F + "iQkqw6pi0BOKRAmJfdtwFjTA.png", F + "3HapRWOaJAVpeWEaDwOnVo6FoLs.png"],
    description: "The real estate industry is crowded with agents competing on listings, commissions, and transactions. Charles needed an identity that separated him from traditional Realtors by positioning himself as a trusted Real Estate Planner focused on helping families build, protect, and transfer generational wealth.",
    concept: "The identity is built around the idea of legacy. A custom crest combines a dove carrying an olive branch, a house, and a crown to symbolize faith, home, peace, stewardship, and generational continuity. Instead of representing a transaction, the mark represents a family's journey across generations.",
    solution: "Rather than selling properties, the brand sells clarity. Every visual element was designed to communicate trust, long term thinking, and quiet authority. The identity blends old money sophistication with warmth, making complex financial strategies feel approachable for families, investors, and seniors alike.",
    identity: "An earthy palette of olive green, warm cream, soft gold, and ivory creates a grounded and timeless presence. Classic typography paired with refined layouts reinforces credibility, while cinematic imagery and heritage inspired details extend the brand across print, digital, and social touchpoints. Every element is designed to make wealth planning feel personal, trustworthy, and built to last."
  },
  {
    slug: "bunhaus", title: "Bunhaus", subtitle: "Baked With Heart - Brand Identity & Packaging Design",
    client: "Bunhaus", year: "2026", role: "Visual Identity Design",
    deliverables: "Packaging, Branding, Social Media Templates", accent: "#DD7399",
    thumb: F + "1fXWX8KOS2ftQBYftSLtd0FEWwA.png", wide: F + "um6Zevh9oweiLoRuZDS83DChiE0.png",
    hero: F + "PqPDgI2C1BUzvvA82HKYG7vOYE.png",
    images: [F + "VKBOylbHNeoX3CbE3oVVnjvKfY.png", F + "NOkl0eFLO5Js3srAxPl4NvKKxe8.png", F + "bEgyjVyZ00yhC4rkoPDFxBWLDFc.png", F + "jU31HibZnVXsS0joM0bLJZ3ao.png"],
    description: "The bakery market is filled with brands that either feel overly rustic or visually generic. The challenge was to create an identity that feels handcrafted and inviting while standing out with a clean, contemporary aesthetic.",
    concept: "Create a bakery brand that feels warm, memorable, and premium while remaining approachable. The identity was designed to establish a cohesive visual language that works seamlessly across print, packaging, merchandise, and digital platforms.",
    solution: "A warm, contemporary visual identity that combines handcrafted charm with modern simplicity. Soft typography, earthy colors, and playful design elements create a cohesive system that feels inviting, memorable, and adaptable across packaging, merchandise, and digital touchpoints.",
    identity: "Soft typography, earthy colors, and playful graphic elements create a visual system that is both refined and approachable. Every application, from cups and boxes to signage and merchandise, is designed to feel consistent, inviting, and unmistakably Bunhaus."
  }
];
