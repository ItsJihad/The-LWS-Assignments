const pricingPlans = [
  {
    id: 1,
    name: "Hobby",
    description: "For individual builders and personal projects",
    price: {
      monthly: "$0",
      annual: "$0",
    },
    priceSuffix: "/ month",
    features: [
      "Up to 3 Projects",
      "Unlimited Kanban Boards",
      "Standard GitHub Sync",
      "Community Support",
    ],
    buttonText: "Start Free",
    buttonLink: "#deploy",
    popular: false,
  },
  {
    id: 2,
    name: "Pro",
    description: "For fast-moving engineering teams and scaleups",
    price: {
      monthly: "$20",
      annual: "$16",
    },
    priceSuffix: "/ user / month",
    features: [
      "Unlimited Projects & Sprints",
      "10,000 AI Agent Executions / mo",
      "Predictive Sprint Analytics",
      "Full Ecosystem Integrations",
      "Priority 24/7 SLA Support",
    ],
    buttonText: "Upgrade to Pro",
    buttonLink: "#deploy",
    popular: true,
  },
  {
    id: 3,
    name: "Enterprise",
    description: "For mission-critical compliance & security",
    price: {
      monthly: "Custom",
      annual: "Custom",
    },
    priceSuffix: "",
    features: [
      "Dedicated SAML SSO & SCIM",
      "Custom Data Residency",
      "99.99% Uptime Guarantee SLA",
      "Dedicated Technical Architect",
    ],
    buttonText: "Contact Sales",
    buttonLink: "#contact",
    popular: false,
  },
];

export default pricingPlans;
