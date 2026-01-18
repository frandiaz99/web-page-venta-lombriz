import Header from "./landing/Header";
import Hero from "./landing/Hero";
import ValueProps from "./landing/ValueProps";
import ProductCatalog from "./landing/ProductCatalog";
import FAQ from "./landing/FAQ";
import SocialProof from "./landing/SocialProof";
import Footer from "./landing/Footer";

function Home() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground selection:bg-moss selection:text-linen">
      <Header />
      <main>
        <Hero />
        <ValueProps />
        <ProductCatalog />
        <SocialProof />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}

export default Home;
