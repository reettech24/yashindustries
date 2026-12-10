import type { ElementType, ReactNode } from "react";

type RevealProps = {
  children: ReactNode;
  as?: ElementType;
  /** Kept for call-site compatibility; scroll animations were removed. */
  delay?: number;
  className?: string;
};

/** Plain wrapper. Scroll-in animations were removed at the client's request. */
export default function Reveal({ children, as: Tag = "div", className = "" }: RevealProps) {
  return <Tag className={className}>{children}</Tag>;
}
