import { ogCard, OG_SIZE } from "@/lib/og-card";

export const alt = "Emirhan Naneli | Full-Stack Developer";
export const size = OG_SIZE;
export const contentType = "image/png";

export default function Image() {
  return ogCard("en");
}
