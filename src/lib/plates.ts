// Maps a post's tags to an engraved plate mask under public/plates (or a
// service icon under public/icons). First matching rule wins, so specific
// topics must stay above broader ones. Unmatched posts fall back to the
// quill and inkwell, which keeps future weekly-routine posts covered with
// no art step: new tags simply inherit the default plate.
const PLATE_RULES: Array<{ tags: string[]; src: string }> = [
  { tags: ["Security"], src: "/plates/plate-security.png" },
  { tags: ["Email", "Deliverability", "Resend"], src: "/plates/plate-email.png" },
  { tags: ["SEO"], src: "/plates/plate-seo.png" },
  { tags: ["DNS", "Cloudflare", "Namecheap"], src: "/plates/plate-dns.png" },
  { tags: ["Performance"], src: "/plates/plate-performance.png" },
  { tags: ["Charleston"], src: "/plates/plate-charleston.png" },
  { tags: ["iOS"], src: "/icons/icon-ios.png" },
  { tags: ["Windows"], src: "/icons/icon-windows.png" },
  { tags: ["Hardware"], src: "/icons/icon-hardware.png" },
  { tags: ["Small Business", "Google Sites"], src: "/plates/plate-smallbiz.png" },
  { tags: ["Founders", "WildTech"], src: "/plates/plate-founders.png" },
  { tags: ["Web"], src: "/icons/icon-web.png" },
];

// One engraved plate per case study, keyed by slug. A new case study
// without an entry simply renders no plate.
const WORK_PLATES: Record<string, string> = {
  dragin1: "/plates/plate-dragin1.png",
  "viking-sensors": "/plates/plate-viking-sensors.png",
  "we-the-people-your-rights": "/plates/plate-wethepeople.png",
  "spirits-of-charleston": "/plates/plate-spirits-charleston.png",
  "spirits-of-savannah": "/plates/plate-spirits-savannah.png",
  "ez-fuse-tester": "/plates/plate-ez-fuse.png",
  churchd: "/plates/plate-churchd.png",
};

export function plateForWorkSlug(slug: string): string | null {
  return WORK_PLATES[slug] ?? null;
}

// Basename (no directory, no extension) for the /api/og `plate` query param,
// which maps onto the cream copies in public/og-plates.
export function ogPlateParam(src: string): string {
  return src.replace(/^.*\//, "").replace(/\.png$/, "");
}

export function plateForTags(tags: string[]): string {
  for (const rule of PLATE_RULES) {
    if (rule.tags.some((tag) => tags.includes(tag))) {
      return rule.src;
    }
  }
  return "/plates/plate-default.png";
}
