import type { Metadata } from "next";
import { BgLab } from "@/components/bg-lab";

export const metadata: Metadata = {
  title: "Background lab",
  robots: { index: false, follow: false },
};

export default function BackgroundLabPage() {
  return <BgLab />;
}
