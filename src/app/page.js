import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedEvents from "../components/FeaturedEvents";
import Categories from "../components/Categories";
import About from "../components/About";
import AppSection from "../components/AppSection";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero />
        <FeaturedEvents />
        <Categories />
        <About />
        <AppSection />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}
