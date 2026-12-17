import Link from "next/link";
import { permanentRedirect } from "next/navigation";

export default function GiftingAliasPage() {
  if (process.env.ATELIER_STATIC_EXPORT === "true") {
    return (
      <main>
        <meta httpEquiv="refresh" content="0;url=/collections/gifts/" />
        <h1>Gifting collection</h1>
        <p>This collection has moved. <Link href="/collections/gifts/">Continue to Gifts</Link>.</p>
      </main>
    );
  }

  permanentRedirect("/collections/gifts");
}
