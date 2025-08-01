import Banner from "@/components/Banner/Banner";
import AboutSection from "@/sections/About/About";
import Footer from "@/sections/Footer/Footer";
import HeroSection from "@/sections/Hero/Hero";
import ProductsPage from "@/sections/ProductsPage/ProductsPage";

export default function Home() {
  return (
    <>
      <HeroSection />
      <ProductsPage />
      <AboutSection />
      <Banner />
      <Footer />
    </>
  );
}
