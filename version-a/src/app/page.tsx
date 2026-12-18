import Image from "next/image";
import { CatalogProvider } from "../context/CatalogContext";
import { TopBar } from "../components/layout/TopBar";
import Header from "../components/layout/Header";
import { CartProvider } from "../context/CartContext";

export default function Home() {
  return (
    <CartProvider>
      <CatalogProvider>
        <div id="top">
          <TopBar />
        </div>
        <Header />
        {/* <main id="contenuto">
        <Hero />
        <TrustStrip />
        <Catalog products={products} categories={categories} />
        <TrainingBanner />
        <Resources />
        <ContactForm />
      </main>
      <Footer />
      <CartDrawer /> */}
      </CatalogProvider>
    </CartProvider>
  );
}
