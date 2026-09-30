function PipelineCard({ pipelineData }) {
  return (
    <>
      <div className="p-6 rounded-xl border border-neutral-800 bg-[#0a0a0a] font-mono text-xs space-y-3">
        <div className="flex items-center justify-between text-neutral-500 pb-2 border-b border-neutral-800">
          <span>{pipelineData.title}</span>
          <span className="text-emerald-400 flex items-center gap-1.5">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>{" "}
            {pipelineData.status}
          </span>
        </div>

        <div className="p-3 rounded-lg border border-neutral-800 bg-[#111111] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="assets/icons/zap.svg" alt="" className="w-4 h-4 invert" />
            <span className="text-neutral-200">
              {pipelineData.steps[0].label}
            </span>
          </div>
          <span className="text-neutral-500">
            {pipelineData.steps[0].status}
          </span>
        </div>

        <div className="p-3 rounded-lg border border-neutral-700 bg-[#141414] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="assets/icons/sparkles.svg"
              alt=""
              className="w-4 h-4 invert"
            />
            <span className="text-white">{pipelineData.steps[1].label}</span>
          </div>
          <span className="text-emerald-400">
            {pipelineData.steps[1].status}
          </span>
        </div>

        <div className="p-3 rounded-lg border border-neutral-800 bg-[#111111] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img
              src="assets/icons/globe.svg"
              alt=""
              className="w-4 h-4 invert"
            />
            <span className="text-neutral-200">
              {pipelineData.steps[2].label}
            </span>
          </div>
          <span className="text-emerald-400">
            {pipelineData.steps[2].status}
          </span>
        </div>
      </div>
    </>
  );
}

export default PipelineCard;
