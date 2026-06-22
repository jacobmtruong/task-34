import Header from "../components/Header";
import HeroSection from "../components/HeroSection";
import Footer from "../components/Footer";

function MainLayout({ children }) {
  function handleHeroClick() {
    console.log("Go to course list");
  }

  return (
    <>
      <Header title="React Learning Portal" />

      <HeroSection onCtaClick={handleHeroClick} />

      <main>{children}</main>

      <Footer />
    </>
  );
}

export default MainLayout;
