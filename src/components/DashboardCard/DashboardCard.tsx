import "./DashboardCard.css"
const DashboardCard = () => {
  const tiles = [
    { label: "Users", value: "1,284" },
    { label: "Active", value: "37" },
    { label: "Releases", value: "12" },
  ];
  const bars = [35, 48, 40, 62, 55, 70, 88, 66];
  const rows = [
    { name: "New feature release", status: "Deployed", done: true },
    { name: "API performance update", status: "In progress", done: false },
  ];
  return (
    <div className="bg-white/80 backdrop-blur-md border border-white/70 rounded-2xl shadow-2xl shadow-[#4B3683]/20 overflow-hidden">
      <div className="flex items-center gap-1.5 px-4 py-3 bg-cream border-b border-line">
        <span className="w-2.5 h-2.5 rounded-full bg-red-300"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-yellow-300"></span>
        <span className="w-2.5 h-2.5 rounded-full bg-green-300"></span>
        <span className="ml-3 text-xs text-soft">app.dashboard / overview</span>
      </div>
      <div className="p-5 flex flex-col gap-4">
        <div className="flex justify-between items-center">
          <span className="font-semibold text-ink">
            Project dashboard
            <span className="ml-2 text-[10px] font-semibold tracking-wider text-rose bg-cream rounded-full px-2 py-0.5">
              SAMPLE
            </span>
          </span>
          <span className="text-xs bg-green-50 text-green-700 rounded-full px-3 py-1">
            Live
          </span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {tiles.map((tile) => (
            <div key={tile.label} className="border border-line rounded-xl p-3">
              <p className="text-xs text-soft">{tile.label}</p>
              <p className="text-lg font-semibold text-ink">{tile.value}</p>
            </div>
          ))}
        </div>
        <div className="flex items-end gap-1.5 h-20">
          {bars.map((height, index) => (
          <div
  key={index}
  className={`flex-1 rounded-t origin-bottom animate-bar-pulse ${index === 6 ? "bg-rose" : "bg-rose/25"}`}
  style={{ height: `${height}%`, animationDelay: `${index * -0.3}s` }}
></div>
          ))}
        </div>
        <div className="flex flex-col gap-2">
          {rows.map((row) => (
            <div key={row.name} className="flex items-center gap-3 text-sm">
              <span className="w-6 h-6 rounded-full bg-cream"></span>
              <span className="flex-1 text-ink">{row.name}</span>
              <span
                className={`text-xs rounded-full px-2.5 py-0.5 ${
                  row.done
                    ? "bg-green-50 text-green-700"
                    : "bg-amber-50 text-amber-700"
                }`}
              >
                {row.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DashboardCard;
