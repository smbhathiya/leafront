import type { Metadata } from "next";
import PreviewClient from "../../components/studio/PreviewClient";

export const metadata: Metadata = {
  title: "Template Preview — LaunchCraft",
  robots: { index: false, follow: false },
};

export default function PreviewPage() {
  return <PreviewClient />;
}
