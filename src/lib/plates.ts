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

export function plateForTags(tags: string[]): string {
  for (const rule of PLATE_RULES) {
    if (rule.tags.some((tag) => tags.includes(tag))) {
      return rule.src;
    }
  }
  return "/plates/plate-default.png";
}
