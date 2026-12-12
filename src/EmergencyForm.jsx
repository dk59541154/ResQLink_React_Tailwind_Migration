import { useState } from "react";

const API = import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:5000";

export default function EmergencyForm() {
  const [form, setForm] = useState({
    patientName: "",
    phone: "",
    pickup: "",
    emergencyType: "",
    details: ""
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setMessage("");
    setError("");
    setLoading(true);

    try {
      const response = await fetch(`${API}/api/requests`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Request failed");
      }

      setMessage(`Request saved! ID: ${data.requestId}`);
      setForm({
        patientName: "",
        phone: "",
        pickup: "",
        emergencyType: "",
        details: ""
      });
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <section id="request" className="px-6 py-16">
      <div className="mx-auto max-w-3xl rounded-2xl bg-white p-8 shadow-lg">
        <h2 className="mb-2 text-3xl font-bold text-blue-700">
          Request an Ambulance
        </h2>

        <p className="mb-7 text-slate-500">
          Enter your emergency details below.
        </p>

        <form onSubmit={handleSubmit} className="grid gap-5 md:grid-cols-2">
          <input name="patientName" value={form.patientName}
            onChange={handleChange} placeholder="Patient Name"
            className="rounded-lg border p-3" required />

          <input name="phone" value={form.phone}
            onChange={handleChange} placeholder="Phone Number"
            className="rounded-lg border p-3" required />

          <input name="pickup" value={form.pickup}
            onChange={handleChange} placeholder="Pickup Location"
            className="rounded-lg border p-3 md:col-span-2" required />

          <select name="emergencyType" value={form.emergencyType}
            onChange={handleChange} className="rounded-lg border p-3" required>
            <option value="">Emergency Type</option>
            <option>Medical emergency</option>
            <option>Accident</option>
            <option>Pregnancy</option>
            <option>Other</option>
          </select>

          <input name="details" value={form.details}
            onChange={handleChange} placeholder="Additional Details"
            className="rounded-lg border p-3" />

          <button disabled={loading}
            className="rounded-lg bg-blue-600 p-3 font-bold text-white hover:bg-blue-700 disabled:opacity-60 md:col-span-2">
            {loading ? "Submitting..." : "Submit Emergency Request"}
          </button>
        </form>

        {message && <p className="mt-4 text-green-700">{message}</p>}
        {error && <p className="mt-4 text-red-600">{error}</p>}
        <p className="mt-4 text-xs text-slate-500">
          Prototype only. This form does not dispatch a real ambulance.
        </p>
      </div>
    </section>
  );
}
