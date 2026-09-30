const solutionsData = [
  {
    id: 1,
    type: "pipeline",
    title: "PIPELINE: PROD-DEPLOY-442",
    status: "ONLINE",
    steps: [
      {
        id: 1,
        icon: "/assets/icons/zap.svg",
        label: "git push origin main",
        status: "Triggered",
      },
      {
        id: 2,
        icon: "/assets/icons/sparkles.svg",
        label: "AI Agent: Generate Release Specs",
        status: "Completed (0.8s)",
      },
      {
        id: 3,
        icon: "/assets/icons/globe.svg",
        label: "Deploy Global Edge Network",
        status: "200 OK (14ms)",
      },
    ],
  },

  {
    id: 2,
    type: "velocity",
    title: "TEAM SPRINT VELOCITY",
    cycle: "Q3-CYCLE-12",
    metrics: [
      {
        id: 1,
        label: "Sprint Completion Rate",
        value: "98.4%",
        percentage: "98.4%",
      },
      {
        id: 2,
        label: "PR Cycle Latency",
        value: "-64% (Fast)",
        percentage: "82%",
      },
    ],
    stats: [
      {
        id: 1,
        label: "TIME TO MERGE",
        value: "38m avg",
      },
      {
        id: 2,
        label: "AI AGENT RUNS",
        value: "14,290 / wk",
      },
    ],
  },
];

export default solutionsData;
