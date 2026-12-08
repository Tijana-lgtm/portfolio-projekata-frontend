import React from 'react';
import './projects.scss';

{/* Izmena za 1. tacku */}
const projectStatus = {
  0: "U pripremi",
  1: "U realizaciji",
  2: "Kompletiran",
  3: "Arhiviran",
};

const ProjectList = ({ projects, onSelectProject, editingProjectId }) => {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <div key={index} className={project.id === editingProjectId ? "project-card editing" : "project-card"}>
          {/* Izmena za 4. tacku iznad*/}
          <div className="project-card-header">
            <h3 className="project-name">{project.name}</h3>
            {onSelectProject && (
              <button
                className="btn btn-primary btn-sm"
                onClick={() => onSelectProject(project.id)}
              >
                Izmeni
              </button>
            )}
          </div>
          <p className="project-description">{project.description}</p>
          <div className="project-meta">
            {/* Izmena za 1. tacku ispod*/}
            <span className="project-status">Status: {projectStatus[project.status]}</span>
            <span>Započet: {new Date(project.startedAt).toLocaleDateString()}</span>
            {project.completedAt && (
              <span>Završen: {new Date(project.completedAt).toLocaleDateString()}</span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;
