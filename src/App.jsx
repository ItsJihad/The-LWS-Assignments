import { useState } from "react";
import Projects_section from "./components/All_Projects/Projects_section.jsx";
import Project_Creator from "./components/Create_Project/Create_project_Card.jsx";
import Project_filter from "./components/Project_Filter/Project_filter.jsx";
import Project_Summary_Grid from "./components/Project_Summary/Project_Summary_Grid.jsx";

import "./index.css";

import Footer from "./layout/footer/Footer.jsx";
import Header from "./layout/header/Header.jsx";

function App() {
  const initialProjects = [
    {
      id: 1,
      category: "Web Development",
      status: "Completed",
      favorite: true,
      projectName: "E-Commerce Platform Redesign",
      client: "Apex Retailers Ltd",
      url: "https://apexretail.shop",
      domain: "apexretail.shop",
      quantity: 3,
      unitBudget: 12500,
    },

    {
      id: 2,
      category: "AI & ML",
      status: "Pending",
      favorite: false,
      projectName: "AI Workflow Automation Bot",
      client: "NovaGen AI Labs",
      url: "https://novagen-flow.io",
      domain: "novagen-flow.io",
      quantity: 1,
      unitBudget: 18000,
    },

    {
      id: 3,
      category: "Mobile App",
      status: "Pending",
      favorite: true,
      projectName: "Fintech Mobile Banking App",
      client: "Zenith Capital",
      url: "https://zenithpay.finance",
      domain: "zenithpay.finance",
      quantity: 2,
      unitBudget: 24000,
    },

    {
      id: 4,
      category: "Cloud / DevOps",
      status: "Completed",
      favorite: false,
      projectName: "Cloud Infrastructure Migration",
      client: "HyperScale Networks",
      url: "https://hyperscale.cloud",
      domain: "hyperscale.cloud",
      quantity: 1,
      unitBudget: 15000,
    },
  ];

  const [projects, setProjects] = useState(initialProjects);

  const summary = [
    {
      title: "Total Projects",
      value: projects.length,
      subtitle: "projects",
    },

    {
      title: "Pending",
      value: projects.filter((project) => project.status === "Pending").length,
      subtitle: "in queue",
    },

    {
      title: "Completed",
      value: projects.filter((project) => project.status === "Completed")
        .length,
      subtitle: "delivered",
    },

    {
      title: "Total Budget",
      value: `$${projects
        .reduce(
          (total, project) => total + project.quantity * project.unitBudget,
          0,
        )
        .toLocaleString()}`,
      subtitle: "USD",
    },
  ];
 
  return (
    <div>
      <Header />

      <section className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 sm:space-y-8">
        <Project_Summary_Grid  summary={summary} />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-start">
          <aside className="lg:col-span-4 w-full lg:sticky lg:top-20">
            <Project_Creator projects={projects} setProjects={setProjects} />
          </aside>

          <section className="lg:col-span-8 w-full space-y-4 sm:space-y-6">
            <Project_filter projects={projects}  />

            <Projects_section projects={projects} setProjects={setProjects} />
          </section>
        </div>
      </section>

      <Footer />
    </div>
  );
}

export default App;
