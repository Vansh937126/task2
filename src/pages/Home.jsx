import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import Footer from "../components/Footer";
import WhyChooseUs from"../components/WhyChooseUs";

function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <FeaturedProducts />
      <WhyChooseUs />
      <Footer />
    </>
  );
}

export default Home;