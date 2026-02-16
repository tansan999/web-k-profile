import { useParams, useNavigate } from "react-router-dom";
import { projects } from "../../data/projects";

import ProjectHero from "./ProjectHero";
import ProjectMeta from "./ProjectMeta";
import ProjectGallery from "./ProjectGallery";

const ProjectDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // ищем проект по id
  const project = projects.find((p) => p.id === id);

  // если проекта нет
  if (!project) {
    return (
      <div style={{ padding: 40, color: "white" }}>
        <h2>Project not found</h2>
        <button onClick={() => navigate("/work")}>Back to projects</button>
      </div>
    );
  }

  return (
    <>
      <ProjectHero project={project} />
      <ProjectMeta project={project} />
      <ProjectGallery project={project} />
    </>
  );
};

export default ProjectDetails;
