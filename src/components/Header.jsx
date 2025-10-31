export default function Header() {
  return (
    <header className="py-6 flex items-center justify-between">
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-pink-500 to-indigo-500 flex items-center justify-center text-white font-bold">
          TP
        </div>
        <div>
          <div className="text-xl font-semibold navy">tanvi_assignment</div>
          <div className="text-xs muted">Product demo (desktop)</div>
        </div>
      </div>
    </header>
  );
}
