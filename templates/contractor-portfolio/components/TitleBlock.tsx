import type { Project } from "../content";

/** Project info set like the title block of a construction drawing. */
export function TitleBlock({ project, className }: { project: Project; className?: string }) {
  return (
    <dl className={`tb ${className ?? ""}`}>
      <div className="tb__title">
        <dt>Project</dt>
        <dd>{project.title}</dd>
      </div>
      <div>
        <dt>Location</dt>
        <dd>{project.location}</dd>
      </div>
      <div>
        <dt>Type</dt>
        <dd>{project.category}</dd>
      </div>
      <div>
        <dt>Size</dt>
        <dd>{project.size}</dd>
      </div>
      <div>
        <dt>Completed</dt>
        <dd>{project.year}</dd>
      </div>
    </dl>
  );
}
