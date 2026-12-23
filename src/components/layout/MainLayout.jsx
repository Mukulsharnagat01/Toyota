import { usePageMeta } from "../../seo/usePageMeta";
import Footer from "./Footer";
import Header from "./Header";
import Ourcoustmers from "./Ourcoustmer";

export default function MainLayout({ children }) {
  const jsonLd = usePageMeta();
  const serializedJsonLd = jsonLd
    ? JSON.stringify(jsonLd).replace(/</g, "\\u003c")
    : undefined;

  return (
    <>
      {serializedJsonLd ? (
        <script
          id="seo-jsonld"
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: serializedJsonLd }}
        />
      ) : null}
      <Header />
      <main>{children}</main>
      <Ourcoustmers />
      <Footer />
    </>
  );
}
