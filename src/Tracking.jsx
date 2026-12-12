import { MapPin, Activity } from "lucide-react";

export default function Tracking() {
  return (
    <section id="tracking" className="bg-blue-50 px-6 py-16">
      <div className="mx-auto max-w-4xl text-center">
        <Activity className="mx-auto text-blue-600" size={40} />

        <h2 className="mt-4 text-3xl font-bold text-slate-900">
          Ambulance Tracking
        </h2>

        <p className="mt-3 text-slate-600">
          Track the status of your emergency request.
        </p>

        <div className="mt-8 rounded-xl bg-white p-8 shadow">
          <MapPin className="mx-auto text-blue-600" size={35} />
          <h3 className="mt-3 font-bold">Tracking dashboard</h3>
          <p className="mt-2 text-sm text-slate-500">
            Live GPS tracking will be integrated in a future version.
          </p>
        </div>
      </div>
    </section>
  );
}
