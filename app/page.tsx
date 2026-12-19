import { EditorialHome } from "@/components/home/editorial-home";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";

export default function HomePage() {
  return (
    <>
      <SiteHeader variant="homepage" />
      <EditorialHome />
      <SiteFooter variant="homepage" />
    </>
  );
}
