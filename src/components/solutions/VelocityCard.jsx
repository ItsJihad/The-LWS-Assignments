function VelocityCard({ velocityData }) {
  return (
    <div className="p-6 rounded-xl border border-neutral-800 bg-[#0a0a0a] font-mono text-xs space-y-4">
      <div className="text-neutral-400 flex items-center justify-between">
        <span>{velocityData.title}</span>
        <span className="text-white">{velocityData.cycle}</span>
      </div>

      <div className="space-y-3 pt-2">
        <div>
          <div className="flex justify-between text-neutral-300 text-[11px] mb-1">
            <span>{velocityData.metrics[0].label}</span>
            <span className="text-white font-semibold">
              {velocityData.metrics[0].percentage}
            </span>
          </div>
          <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden">
            <div className="bg-white h-full rounded-full w-[98.4%]"></div>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-neutral-300 text-[11px] mb-1">
            <span>{velocityData.metrics[1].label}</span>
            <span className="text-emerald-400 font-semibold">
              {velocityData.metrics[1].value}
            </span>
          </div>
          <div className="w-full bg-neutral-900 h-2 rounded-full overflow-hidden">
            <div className="bg-emerald-400 h-full rounded-full w-[84%]"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 pt-2">
        <div className="p-3 bg-[#111111] rounded border border-neutral-800">
          <div className="text-neutral-500 text-[10px]">
            {velocityData.stats[0].label}
          </div>
          <div className="text-base font-bold text-white mt-0.5">
            {velocityData.stats[0].value}
          </div>
        </div>
        <div className="p-3 bg-[#111111] rounded border border-neutral-800">
          <div className="text-neutral-500 text-[10px]">
            A{velocityData.stats[1].label}
          </div>
          <div className="text-base font-bold text-white mt-0.5">
            {velocityData.stats[1].value}
          </div>
        </div>
      </div>
    </div>
  );
}

export default VelocityCard;
