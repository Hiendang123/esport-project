import Hero from "@/components/Hero";
import About from "@/components/About";
import Tournaments from "@/components/Tournaments";
import Teams from "@/components/Teams";
import Footer from "@/components/Footer";
import Header from "@/components/Header";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main>
        <Hero />
        <About />
        <Tournaments />
        <Teams />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
