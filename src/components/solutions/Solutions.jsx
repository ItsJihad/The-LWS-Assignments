import solutionsData from "./data/solutionsData";
import PipelineCard from "./PipelineCard";
import VelocityCard from "./VelocityCard";
function Solutions() {
    const pipelineData = solutionsData[0];
    const velocityData = solutionsData[1];
  return (
    <section
      id="solutions"
      className="py-24 border-b border-neutral-800 bg-black"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-6">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
              [ 02 ] AUTOMATED WORKFLOWS
            </div>

            <h3 className="text-3xl font-bold tracking-tight text-white leading-tight">
              Connect your codebase. Automate every branch lifecycle.
            </h3>

            <p className="text-sm text-neutral-400 leading-relaxed">
              From the moment a pull request opens to production deployment,
              NexusFlow coordinates code reviews, tests, stakeholder sign-offs,
              and changelog creation automatically.
            </p>

            <div className="space-y-3 pt-2 font-mono text-xs text-neutral-300">
              <div className="flex items-center gap-3">
                <img
                  src="/assets/icons/check.svg"
                  alt="Check"
                  className="w-4 h-4 invert"
                />
                <span>Automated PR code quality &amp; security scanning</span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src="/assets/icons/check.svg"
                  alt="Check"
                  className="w-4 h-4 invert"
                />
                <span>Instant preview environments per Git commit</span>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src="/assets/icons/check.svg"
                  alt="Check"
                  className="w-4 h-4 invert"
                />
                <span>Zero-downtime canary releases &amp; rollbacks</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            {
              <PipelineCard pipelineData={pipelineData} ></PipelineCard>
               }
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 order-2 lg:order-1">
            {<VelocityCard velocityData={velocityData}></VelocityCard>}
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
            <div className="text-xs font-mono text-neutral-400 uppercase tracking-widest">
              [ 03 ] OBSERVABILITY
            </div>

            <h3 className="text-3xl font-bold tracking-tight text-white leading-tight">
              Total engineering clarity across distributed squads.
            </h3>

            <p className="text-sm text-neutral-400 leading-relaxed">
              Eliminate manual status reports and endless sync meetings.
              NexusFlow synthesizes live activity across Git, task boards, and
              deployment feeds into actionable velocity metrics.
            </p>

            <div className="pt-2">
              <a
                href="#pricing"
                className="inline-flex items-center gap-2 text-xs font-mono text-white hover:text-neutral-300 border-b border-neutral-700 pb-0.5 transition-colors"
              >
                <span>Read the Velocity Benchmark Report</span>

                <img
                  src="/assets/icons/arrow-right.svg"
                  alt=""
                  className="w-3.5 h-3.5 invert"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Solutions;
