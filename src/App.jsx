import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Problem from "./components/Problem.jsx";
import HowItWorks from "./components/HowItWorks.jsx";
import Features from "./components/Features.jsx";
import Roles from "./components/Roles.jsx";
import TrackIssue from "./components/TrackIssue.jsx";
import SdgImpact from "./components/SdgImpact.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Problem />
        <HowItWorks />
        <Features />
        <Roles />
        <TrackIssue />
        <SdgImpact />
      </main>
      <Footer />
    </>
  );
}
