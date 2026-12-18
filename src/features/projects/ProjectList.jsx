import React from "react";
import "./projects.scss";

{
  /* Izmena za 1. tacku */
}
const projectStatus = {
  0: "U pripremi",
  1: "U realizaciji",
  2: "Kompletiran",
  3: "Arhiviran",
};

const ProjectList = ({
  projects,
  onSelectProject,
  editingProjectId,
  onStart,
  onComplete,
  onReset,
  onAddSkill,
}) => {
  return (
    <div className="project-list">
      {projects.map((project, index) => (
        <div
          key={index}
          className={
            project.id === editingProjectId
              ? "project-card editing"
              : "project-card"
          }
        >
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
            {onStart && project.status === 0 && (
              <button
                className="btn btn-success btn-sm"
                onClick={() => onStart(project.id)}
              >
                Zapocni
              </button>
            )}

            {onComplete && project.status === 1 && (
              <button
                className="btn btn-success btn-sm"
                onClick={() => onComplete(project.id)}
              >
                Zakljuci
              </button>
            )}

            {onReset && project.status === 2 && (
              <button
                className="btn btn-secondary btn-sm"
                onClick={() => onReset(project.id)}
              >
                Vrati u pripremu
              </button>
            )}

            {onAddSkill && (project.status === 0 || project.status === 1) && (
              <button
                className="btn btn-success btn-sm"
                onClick={() => onAddSkill(project.id)}
              >
                Dodaj vestinu
              </button>
            )}
          </div>
          <p className="project-description">{project.description}</p>
          {project.skillNames && project.skillNames.length > 0 && (
            <div className="project-skills">
              {project.skillNames.map((name, i) => (
                <span key={i} className="skill-tag">
                  {name}
                </span>
              ))}
            </div>
          )}
          <div className="project-meta">
            {/* Izmena za 1. tacku ispod*/}
            <span className="project-status">
              Status: {projectStatus[project.status]}
            </span>
            <span>
              Započet: {new Date(project.startedAt).toLocaleDateString()}
            </span>
            {project.completedAt && (
              <span>
                Završen: {new Date(project.completedAt).toLocaleDateString()}
              </span>
            )}
          </div>
        </div>
      ))}
    </div>
  );
};

export default ProjectList;
