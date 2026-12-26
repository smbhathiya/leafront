import StudioDraftProvider from "../../components/studio/StudioDraftProvider";

export default function StudioLayout({ children }: { children: React.ReactNode }) {
  return <StudioDraftProvider>{children}</StudioDraftProvider>;
}
