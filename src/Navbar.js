import { Activity, Phone } from "lucide-react";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between bg-white px-6 py-4 shadow-sm md:px-12">
      <h1 className="flex items-center gap-2 text-2xl font-bold text-blue-700">
        <Activity /> ResQLink
      </h1>

      <div className="hidden gap-6 font-medium text-slate-600 md:flex">
        <a href="#home">Home</a>
        <a href="#request">Request Ambulance</a>
        <a href="#tracking">Tracking</a>
        <a href="#features">Features</a>
      </div>

      <a href="tel:112"
        className="flex items-center gap-2 rounded-lg bg-red-500 px-4 py-2 font-semibold text-white">
        <Phone size={17} /> SOS 112
      </a>
    </nav>
  );
}
