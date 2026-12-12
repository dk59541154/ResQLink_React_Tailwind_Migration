import { Ambulance, ArrowRight } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="grid gap-10 bg-blue-50 px-8 py-20 md:grid-cols-2 md:px-16">
      <div className="flex flex-col justify-center">
        <p className="font-bold tracking-widest text-blue-600">
          SMART EMERGENCY RESPONSE
        </p>

        <h1 className="mt-4 text-4xl font-extrabold leading-tight text-slate-900 md:text-6xl">
          Every Second
          <span className="block text-blue-600">Can Save a Life.</span>
        </h1>

        <p className="mt-5 max-w-lg text-slate-600">
          ResQLink connects patients, ambulance services and hospitals
          through one emergency coordination platform.
        </p>

        <a href="#request"
          className="mt-7 flex w-fit items-center gap-2 rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700">
          Request Ambulance <ArrowRight size={18} />
        </a>
      </div>

      <div className="flex items-center justify-center">
        <div className="rounded-3xl bg-white p-12 shadow-xl">
          <Ambulance size={130} className="text-blue-600" />
          <p className="mt-5 text-center font-bold text-slate-700">
            Emergency Assistance
          </p>
        </div>
      </div>
    </section>
  );
}
