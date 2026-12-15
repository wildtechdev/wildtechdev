import type { CSSProperties } from "react";

// Renders an engraving as a CSS mask filled with currentColor, so the ink
// follows the active theme token (and hover color) instead of being baked
// into the image. Source PNGs are alpha-only masks in public/icons/.
type EngravedIconProps = {
  src: string;
  className?: string;
};

export default function EngravedIcon({ src, className = "" }: EngravedIconProps) {
  const style: CSSProperties = {
    WebkitMaskImage: `url(${src})`,
    maskImage: `url(${src})`,
    WebkitMaskSize: "contain",
    maskSize: "contain",
    WebkitMaskRepeat: "no-repeat",
    maskRepeat: "no-repeat",
    WebkitMaskPosition: "center",
    maskPosition: "center",
    backgroundColor: "currentColor",
  };
  return <div aria-hidden="true" className={className} style={style} />;
}
