import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import EmergencyForm from "./components/EmergencyForm";
import Tracking from "./components/Tracking";
import Features from "./components/Features";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50">
      <Navbar />
      <Hero />
      <EmergencyForm />
      <Tracking />
      <Features />
      <Footer />
    </div>
  );
}
