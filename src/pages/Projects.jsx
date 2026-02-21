import { useState, useMemo } from "react";
import CardComponent from "../components/CardComponent";
import FilterBar from "../components/FilterBar";

const projectData = [
  { id: 1, title: "E-Commerce App", description: "Full stack store" },
  { id: 2, title: "Portfolio Website", description: "Modern UI portfolio" },
  { id: 3, title: "Dashboard App", description: "Analytics dashboard" }
];

const Projects = () => {
  const [search, setSearch] = useState("");

  const filteredProjects = useMemo(() => {
    return projectData.filter(project =>
      project.title.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="container">
      <h1>My Projects</h1>
      <FilterBar search={search} setSearch={setSearch} />
      <div className="grid">
        {filteredProjects.map(project => (
          <CardComponent key={project.id} project={project} />
        ))}
      </div>
    </div>
  );
};

export default Projects;