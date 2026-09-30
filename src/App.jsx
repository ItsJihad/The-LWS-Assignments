import "./App.css";
import FAQ from "./components/FAQs/FAQ";
import Features from "./components/features/Features";
import HeroSection from "./components/hero/HeroSection";
import Sponsors from "./components/hero/Sponsors";
import Footer from "./components/layout/footer/Footer";
import FooterCTA from "./components/layout/footer/FooterCTA";
import Header from "./components/layout/header/header";
import Pricing from "./components/pricing/Pricing.jsx";

import Solutions from "./components/solutions/Solutions";
import Stats from "./components/testimonials/Stats";
import Testimonials from "./components/testimonials/Testimonials";

function App() {
  return (
    <>
      <Header></Header>
      <HeroSection></HeroSection>
      <Sponsors></Sponsors>
      <Features></Features>
      <Solutions></Solutions>
      <Stats></Stats>
      <Testimonials></Testimonials>
      <Pricing></Pricing>
      <FAQ></FAQ>
      <FooterCTA></FooterCTA>
      <Footer></Footer>
    </>
  );
}

export default App;
