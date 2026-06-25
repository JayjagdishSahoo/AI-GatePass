import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Features from "../components/Features";
import Stats from "../components/Stats";
import HowItWorks from "../components/HowItWorks";
import Footer from "../components/Footer";
import Dashboard from "./Dashboard";
function Home() {
  return (
    <div
      style={{
        background: "linear-gradient(135deg,#2563EB,#06B6D4,#7C3AED)",
        minHeight: "100vh",
      }}
    >
      <Navbar />
      <Hero />
      <Features />
      <Stats />
      <HowItWorks />
      <Dashboard />
      <Footer />
    </div>
  );
}

export default Home;