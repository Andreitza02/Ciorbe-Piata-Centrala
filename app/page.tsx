import { Header } from "@/components/Header/Header";
import { Hero } from "@/components/Hero/Hero";
import { About } from "@/components/About/About";
import { Menu } from "@/components/Menu/Menu";
import { FeaturedSoups } from "@/components/FeaturedSoups/FeaturedSoups";
import { ValuePromise } from "@/components/ValuePromise/ValuePromise";
import { Gallery } from "@/components/Gallery/Gallery";
import { Location } from "@/components/Location/Location";
import { Hours } from "@/components/Hours/Hours";
import { Reviews } from "@/components/Reviews/Reviews";
import { Contact } from "@/components/Contact/Contact";
import { Footer } from "@/components/Footer/Footer";
import { MobileActions } from "@/components/MobileActions/MobileActions";

export default function Home() {
  return (
    <main className="overflow-hidden">
      <Header />
      <Hero />
      <About />
      <Menu />
      <FeaturedSoups />
      <ValuePromise />
      <Gallery />
      <Location />
      <Hours />
      <Reviews />
      <Contact />
      <Footer />
      <MobileActions />
    </main>
  );
}
