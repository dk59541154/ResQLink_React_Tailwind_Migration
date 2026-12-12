import { Ambulance, Hospital, ShieldCheck } from "lucide-react";

const features = [
  {
    icon: Ambulance,
    title: "Ambulance Coordination",
    text: "A platform for managing ambulance requests."
  },
  {
    icon: Hospital,
    title: "Hospital Coordination",
    text: "Connect emergency requests with hospital workflows."
  },
  {
    icon: ShieldCheck,
    title: "Emergency Support",
    text: "Keep important emergency information organized."
  }
];

export default function Features() {
  return (
    <section id="features" className="px-6 py-16">
      <h2 className="mb-10 text-center text-3xl font-bold text-blue-700">
        ResQLink Features
      </h2>

      <div className="mx-auto grid max-w-6xl gap-6 md:grid-cols-3">
        {features.map((item) => {
          const Icon = item.icon;

          return (
            <div key={item.title}
              className="rounded-2xl bg-white p-7 shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <Icon size={38} className="text-blue-600" />
              <h3 className="mt-5 text-xl font-bold">{item.title}</h3>
              <p className="mt-3 text-slate-500">{item.text}</p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
