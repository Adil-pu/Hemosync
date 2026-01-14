export default function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-12 px-10 mt-20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-10">
        <div className="col-span-2">
          <h2 className="text-2xl font-extrabold text-red-500 mb-4 tracking-tighter">BLOODBANK.</h2>
          <p className="text-slate-400 max-w-sm">A dedicated platform connecting life-savers with those in need. Available 24/7 for emergency support.</p>
        </div>
        <div>
          <h4 className="font-bold mb-4">Navigation</h4>
          <ul className="text-slate-400 space-y-2 text-sm">
            <li>Find Donors</li>
            <li>Blood Inventory</li>
            <li>Emergency Request</li>
          </ul>
        </div>
        <div>
          <h4 className="font-bold mb-4">Contact</h4>
          <p className="text-red-500 font-bold">1-800-SAVE-LIFE</p>
          <p className="text-slate-400 text-sm">support@bloodbank.org</p>
        </div>
      </div>
    </footer>
  );
}