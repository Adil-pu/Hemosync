export default function Requests() {
  const reqs = [
    { name: "John Doe", group: "AB+", hospital: "City General", urgent: true },
    { name: "Sarah Hall", group: "O-", hospital: "Metropolitan", urgent: false },
  ];
  return (
    <div className="pt-32 px-10 max-w-6xl mx-auto">
      <h2 className="text-3xl font-black mb-8">Recent Blood Requests</h2>
      <div className="space-y-4">
        {reqs.map((r, i) => (
          <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border flex justify-between items-center">
            <div>
              <h4 className="font-bold text-lg">{r.name} needs {r.group}</h4>
              <p className="text-slate-500">{r.hospital} Hospital</p>
            </div>
            {r.urgent && <span className="bg-red-100 text-red-600 px-4 py-1 rounded-full text-xs font-black animate-pulse">URGENT</span>}
          </div>
        ))}
      </div>
    </div>
  );
}