export const directions = [
  {
    slug: "city-signal",
    name: "City Signal",
    font: "Space Grotesk",
    weight: "Bold",
    body: "DM Sans",
    photo: "Show the full board in daylight, with traffic for scale.",
    alt: "Blue OUTSIDE orange billboard above a yellow cab",
    layout: "Use a 12-column grid, 24 px gaps and 8 px corners.",
    colors: ["F7F9FF", "111A32"],
    variants: [
      [
        "184BEB",
        "FF832F",
        "DFE8FF",
        "Use blue for booking and orange for map pins.",
      ],
      [
        "6332D9",
        "00877F",
        "ECE5FF",
        "Use violet for booking and teal for map pins.",
      ],
    ],
  },
  {
    slug: "night-shift",
    name: "Night Shift",
    font: "Barlow Condensed",
    weight: "ExtraBold",
    body: "Manrope",
    photo: "Keep buildings visible around glowing digital screens.",
    alt: "A runner on a glowing PACE display at night",
    layout: "Use 16 px gaps, square crops and 2 px button corners.",
    colors: ["101514", "F4F8F5"],
    variants: [
      [
        "CAFF38",
        "85E0D4",
        "25302E",
        "Reserve lime for actions. Use mint for screen details.",
      ],
      [
        "59E4FF",
        "FF80B7",
        "202B3C",
        "Use cyan for actions and pink for screen details.",
      ],
    ],
  },
  {
    slug: "the-avenue",
    name: "The Avenue",
    font: "Bodoni Moda",
    weight: "Medium",
    body: "DM Sans",
    photo: "Pair sunlit façades with close-ups of print textures.",
    alt: "A sunlit Sole sunglasses campaign above a vintage car",
    layout: "Leave 32 px between images. Round buttons into pills.",
    colors: ["FDF5EA", "31221D"],
    variants: [
      [
        "A43321",
        "EAB48F",
        "EDE2D1",
        "Use brick red for actions and peach behind captions.",
      ],
      [
        "145841",
        "E6B963",
        "E2E9D9",
        "Use pine for actions and gold behind captions.",
      ],
    ],
  },
  {
    slug: "fast-lane",
    name: "Fast Lane",
    font: "Barlow Condensed",
    weight: "ExtraBold",
    body: "DM Sans",
    photo: "Frame roadside boards against open sky.",
    alt: "Yellow Sprint shoe billboard framed by palm trees",
    layout: "Use bold route numbers and square price tags.",
    colors: ["FFFCF2", "181810"],
    variants: [
      ["FFDD00", "EA471B", "F3EDD9", "Mark selected routes in yellow and exits in red."],
      ["FF7444", "183CE4", "FFE5D9", "Pair orange controls with blue route markers."],
    ],
  },
  {
    slug: "poster-club",
    name: "Poster Club",
    font: "Georgia",
    weight: "Italic",
    body: "DM Sans",
    photo: "Include passersby to show the scale of a wall.",
    alt: "Pedestrians passing a Bloom lily poster on brick",
    layout: "Use soft arches and generous page margins.",
    colors: ["FFF5F7", "441026"],
    variants: [
      ["80143E", "FF773E", "F6D8E9", "Use berry for actions and orange for saved sites."],
      ["50329F", "C0DF57", "E7DFFF", "Use violet for actions and lime for saved sites."],
    ],
  },
  {
    slug: "tidal",
    name: "Tidal",
    font: "Manrope",
    weight: "ExtraBold",
    body: "Manrope",
    photo: "Show the full LED curve and reflections at dusk.",
    alt: "Wraparound DRIFT ocean display above a wet crossing",
    layout: "Group screen specs in compact rounded panels.",
    colors: ["071829", "EDF7FF"],
    variants: [
      ["55F3DE", "61AEFF", "102E46", "Use aqua for actions and blue for screen specs."],
      ["FFC794", "C99BFF", "262745", "Pair apricot actions with lilac screen specs."],
    ],
  },
];
const baseThemes = ["a", "b"].flatMap((variant, i) =>
  directions.map((d, index) => {
    const [action, accent, surface, color] = d.variants[i];
    return {
      ...d,
      typography: d.slug,
      index,
      variant,
      color,
      palette: [...d.colors, action, accent, surface].map((c) => "#" + c),
      href: "/themes/" + d.slug + "/" + variant,
    };
  }),
);
const city = baseThemes.find((t) => t.href === "/themes/city-signal/a")!;
const poster = baseThemes.find((t) => t.href === "/themes/poster-club/a")!;
const posterEditions = [
  {
    variant: "c",
    edition: "Botanical",
    image: "/poster-club-c.webp",
    alt: "Pedestrian beside a sage-green Verde poster with lemons and dark green leaves",
    palette: ["#F5FAEF", "#103A30", "#126049", "#F4CC5A", "#CBE7D3"],
    color: "Use pine for actions and gold for saved sites.",
    layout: "Round opposite corners to frame each poster.",
  },
  {
    variant: "d",
    edition: "After Hours",
    palette: ["#201424", "#FFF1E7", "#FFB6CA", "#972B51", "#42233D"],
    color: "Use blush for actions and wine for saved sites.",
    layout: "Frame each print with a fine inset border.",
  },
  {
    variant: "e",
    edition: "Riviera",
    palette: ["#FFFAE9", "#152A58", "#2246B9", "#FFAB6B", "#FFE7A0"],
    color: "Pair cobalt actions with apricot markers.",
    layout: "Use ticket edges and dashed dividers.",
  },
];
export const themes = [
  ...baseThemes,
  {
    ...city,
    variant: "c",
    href: "/themes/city-signal/c",
    typography: poster.typography,
    font: poster.font,
    weight: poster.weight,
    body: poster.body,
  },
  ...posterEditions.map((edition) => ({
    ...poster,
    ...edition,
    href: "/themes/" + poster.slug + "/" + edition.variant,
  })),
];
export const variants = Array.from(new Set(themes.map((t) => t.variant)));
export type Theme = (typeof themes)[number] & { edition?: string; image?: string };




