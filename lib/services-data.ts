export interface ServiceDetail {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  image: string;
  features: { title: string; text: string }[];
  gallery: { src: string; alt: string }[];
}

export const servicesData: ServiceDetail[] = [
  {
    slug: "renovation-work",
    title: "Renovation Work",
    tagline: "Transform Your Space Completely",
    description:
      "Renovation involves upgrading, restoring, and redesigning spaces to improve functionality, aesthetics, and overall value. Suitable for homes, offices, and commercial spaces — renovations breathe new life into a property.",
    image:
      "/Renovation/1.webp",
    features: [
      {
        title: "Painting & Wallpapering",
        text: "Refresh walls with new colors and textures for a completely new look.",
      },
      {
        title: "Doors & Windows Replacement",
        text: "Improve security and energy efficiency with modern door and window installations.",
      },
      {
        title: "Kitchen & Bathroom Upgrades",
        text: "Modernize cabinets, fixtures, and fittings for a contemporary feel.",
      },
      {
        title: "Insulation Repairs",
        text: "Enhance heat and water resistance throughout your property.",
      },
      {
        title: "Room Reconfiguration",
        text: "Optimize space for better functionality and improved daily use.",
      },
    ],
    gallery: [
      {
        src: "/Renovation/1.webp",
        alt: "Commercial renovation",
      },
      {
        src: "/Renovation/2.webp",
        alt: "Residential renovation",
      },
      {
        src: "/Renovation/1a.webp",
        alt: "Interior design",
      },
       {
        src: "/Renovation/3.webp",
        alt: "Interior design",
      },
    ],
  },
  {
    slug: "waterproofing-coating",
    title: "Waterproofing Coating",
    tagline: "Shield Your Structures From Moisture",
    description:
      "Waterproofing coating prevents water infiltration, shielding structures from rain and underground moisture. It enhances durability and protects buildings from moisture damage. Commonly used for roofs and underground structures.",
    image:
      "/WaterProofing/water1.png",
    features: [
      {
        title: "Cementitious Waterproofing",
        text: "Cement-based coatings that bond with concrete surfaces for lasting protection in wet areas.",
      },
      {
        title: "Bituminous Waterproofing",
        text: "Bitumen-based membranes providing excellent water resistance for flat roofs and foundations.",
      },
      {
        title: "Liquid Waterproofing Membrane",
        text: "Flexible liquid-applied membranes for seamless waterproof coverage on complex surfaces.",
      },
      {
        title: "Bituminous Membrane",
        text: "Pre-formed sheet membranes for heavy-duty waterproofing of underground structures.",
      },
      {
        title: "Polyurethane Liquid Membrane",
        text: "Premium membrane for terraces, balconies, and exposed areas — highly flexible and UV-resistant.",
      },
    ],
    gallery: [
      {
        src: "/WaterProofing/water1.png",
        alt: "Waterproofing application",
      },
      {
        src: "/WaterProofing/water2.png",
        alt: "Roof waterproofing",
      },
      {
        src: "/WaterProofing/water3.png",
        alt: "Building protection",
      },
    ],
  },
  {
    slug: "epoxy-flooring",
    title: "Epoxy Flooring",
    tagline: "Durable, Stunning, High-Performance Floors",
    description:
      "Epoxy flooring delivers strong, durable surfaces that withstand heavy impact, machinery, and chemicals. Water and stain resistant, it prevents warping and staining for long-lasting protection. The seamless surface resists dirt buildup and is available in various styles and textures.",
    image:
      "/EpoxyFlooring/1.webp",
    features: [
      {
        title: "Strong & Durable",
        text: "Withstands heavy impact, machinery, and chemicals for demanding environments.",
      },
      {
        title: "Water & Stain Resistant",
        text: "Prevents warping and staining for long-lasting protection and easy maintenance.",
      },
      {
        title: "Hygienic & Easy to Maintain",
        text: "Seamless surface resists dirt buildup, ideal for clean environments.",
      },
      {
        title: "Customizable Finishes",
        text: "Available in various styles and textures to suit any space — from industrial to decorative.",
      },
    ],
    gallery: [
      {
        src: "/EpoxyFlooring/1.webp",
        alt: "Industrial epoxy floor",
      },
      {
        src: "/EpoxyFlooring/image.png",
        alt: "Commercial floor",
      },
      {
        src: "/EpoxyFlooring/3.webp",
        alt: "Modern flooring",
      },
    ],
  },
  {
    slug: "rehabilitation-retrofitting",
    title: "Rehabilitation & Retrofitting",
    tagline: "Strengthen, Restore, Upgrade",
    description:
      "Structural strengthening enhances existing structures to meet standards or endure higher forces. Rehabilitation restores original strength including foundation underpinning. Retrofitting upgrades strength using advanced materials like FRP to meet current codes. Repair fixes damages with minimal resources, such as crack sealing and reinforcement.",
    image:
      "/RetroAndRehabi/1.webp",
    features: [
      {
        title: "Structural Strengthening",
        text: "Enhances existing structures to meet standards or endure higher forces and loads.",
      },
      {
        title: "Rehabilitation",
        text: "Restores original strength of structures, including foundation underpinning and core repair.",
      },
      {
        title: "Retrofitting",
        text: "Upgrades structural strength using advanced materials like FRP to meet current building codes.",
      },
      {
        title: "Repair",
        text: "Fixes damages with minimal resources — crack sealing, reinforcement, and surface restoration.",
      },
    ],
    gallery: [
      {
        src: "/RetroAndRehabi/1.webp",
        alt: "Structural repair",
      },
      {
        src: "/RetroAndRehabi/1a.webp",
        alt: "Bridge reinforcement",
      },
      {
        src: "/RetroAndRehabi/2.webp",
        alt: "Construction site",
      },
      {
        src: "/RetroAndRehabi/3.webp",
        alt: "Construction site",
      },
    ],
  },
  {
    slug: "pu-injection",
    title: "PU Injection",
    tagline: "Seal Leaks, Protect Structures",
    description:
      "PU Injection involves injecting polyurethane to seal cracks and gaps effectively. It prevents water ingress by creating a waterproof barrier for protection, and reinforces structural integrity for enhanced durability and longevity.",
    image:
      "/PUinjection/image.png",
    features: [
      {
        title: "Effective Leak Sealing",
        text: "Injects polyurethane to seal cracks and gaps in concrete structures effectively.",
      },
      {
        title: "Prevents Water Ingress",
        text: "Creates a waterproof barrier for complete protection against water infiltration.",
      },
      {
        title: "Reinforces Structural Integrity",
        text: "Enhances durability and longevity of treated structures beyond original specifications.",
      },
    ],
    gallery: [
      {
        src: "/PUinjection/image.png",
        alt: "PU injection work",
      },
      {
        src: "/PUinjection/image2.png",
        alt: "Concrete treatment",
      },
    ],
  },
  {
    slug: "chemical-anchoring",
    title: "Chemical Anchoring",
    tagline: "Strong Bonds, Lasting Connections",
    description:
      "Chemical anchoring uses a resin anchoring technique to securely attach studs to concrete or stone. It ensures a durable connection that withstands high loads and shear forces. Ideal for securing railings, concrete stairs, and other high-load structures.",
    image:
      "/ChemicalAnchoring/image.png",
    features: [
      {
        title: "Resin Anchoring Technique",
        text: "Uses high-performance resin to securely attach studs to concrete or stone surfaces.",
      },
      {
        title: "Strong Bond",
        text: "Ensures a durable connection that withstands high loads and shear forces.",
      },
      {
        title: "Ideal Applications",
        text: "Suitable for securing railings, concrete stairs, and other high-load structures.",
      },
    ],
    gallery: [
      {
        src: "/ChemicalAnchoring/image.png",
        alt: "Chemical anchoring",
      },
      {
        src: "/ChemicalAnchoring/image2.png",
        alt: "Construction detail",
      },
      {
        src: "/ChemicalAnchoring/image3.png",
        alt: "Steel installation",
      },
    ],
  },
  {
    slug: "joint-sealant-works",
    title: "Joint Sealant Works",
    tagline: "Seal, Protect, Beautify",
    description:
      "Professional joint sealing with high-quality materials for maximum protection. Waterproof and weather-resistant solutions that prevent leaks and cracks. Seamless finish that enhances structural integrity and aesthetics, suitable for all surfaces including concrete, glass, metal, wood and more.",
    image:
      "/JointSealant/image.png",
    features: [
      {
        title: "Durable & Long-Lasting",
        text: "High-quality materials provide maximum protection against environmental wear.",
      },
      {
        title: "Waterproof & Weather-Resistant",
        text: "Prevents leaks and cracks even in extreme weather conditions.",
      },
      {
        title: "Seamless Finish",
        text: "Enhances structural integrity and aesthetics with clean, professional results.",
      },
      {
        title: "Suitable for All Surfaces",
        text: "Works with concrete, glass, metal, wood, and more — expert application by skilled professionals.",
      },
    ],
    gallery: [
      {
        src: "/JointSealant/image.png",
        alt: "Joint sealant work",
      },
      {
        src: "/JointSealant/image2.png",
        alt: "Sealant application",
      },
      {
        src: "/JointSealant/image3.png",
        alt: "Interior finish",
      },
    ],
  },
  {
    slug: "floor-densifier",
    title: "Floor Densifier",
    tagline: "Strengthen & Protect Your Concrete",
    description:
      "Floor densifier strengthens concrete by forming a crystalline bond for enhanced durability. It reduces dusting by minimizing surface wear and particle release, and enhances stain resistance to protect concrete floors for long-lasting performance.",
    image:
      "/FloorDensifier/image.png",
    features: [
      {
        title: "Strengthens Concrete",
        text: "Forms a crystalline bond within the concrete for significantly enhanced durability.",
      },
      {
        title: "Reduces Dusting",
        text: "Minimizes surface wear and particle release for cleaner environments.",
      },
      {
        title: "Enhances Stain Resistance",
        text: "Protects against stains and spills for long-lasting performance and easy maintenance.",
      },
    ],
    gallery: [
      {
        src: "/FloorDensifier/image.png",
        alt: "Concrete floor",
      },
      {
        src: "/FloorDensifier/image2.png",
        alt: "Industrial floor",
      },
      {
        src: "/FloorDensifier/image3.png",
        alt: "Floor treatment",
      },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceDetail | undefined {
  return servicesData.find((s) => s.slug === slug);
}
