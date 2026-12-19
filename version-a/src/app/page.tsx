import { CatalogProvider } from "../context/CatalogContext";
import { TopBar } from "../components/layout/TopBar";
import Header from "../components/layout/Header";
import { CartProvider } from "../context/CartContext";
import { Hero } from "../components/sections/Hero";
import { TrustBar } from "../components/sections/TrustBar";
import { products } from "../data/product";
import { categories } from "../data/Categories";
import { Catalog } from "../components/sections/Catalog";
import { TrainingBanner } from "../components/sections/TrainingBanner";
import { Resources } from "../components/sections/Resources";
import { ContactForm } from "../components/sections/ContactForm";
import { Footer } from "../components/layout/Footer";
import { CartDrawer } from "../components/cart/CartDrawer";

export default function Home() {
  return (
    <CartProvider>
      <CatalogProvider>
        <a
          href="#contenuto"
          className="sr-only z-50 rounded-full bg-primary px-4 py-2 font-semibold text-white focus:not-sr-only focus:fixed focus:top-3 focus:left-3"
        >
          Vai al contenuto principale
        </a>
        <div id="top">
          <TopBar />
        </div>
        <Header />
        <main id="contenuto">
          <Hero />
          <TrustBar />
          <Catalog products={products} categories={categories} />
          <TrainingBanner />
          <Resources />
          <ContactForm />
        </main>
        <Footer />
        <CartDrawer />
      </CatalogProvider>
    </CartProvider>
  );
}
