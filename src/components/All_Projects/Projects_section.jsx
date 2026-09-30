import Project_Card from "./Project_Card.jsx";
function Projects_section({ projects ,setProjects  }) {
    return (
        <div>
            {projects.map((project) => (
                <Project_Card key={project.id} project={project} setProjects={setProjects}></Project_Card>
            ))}
        </div>
    );
}

export default Projects_section;
