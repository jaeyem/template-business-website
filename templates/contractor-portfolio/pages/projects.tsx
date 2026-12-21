import { ProjectGrid } from "../components/ProjectGrid";

export default function ProjectsPage() {
  return (
    <>
      <header className="phead">
        <div className="wrap">
          <h1 className="phead__h">Projects</h1>
          <p className="phead__lead">A selection of homes, additions and remodels from the last four years. Open any project for the story, the timeline and the budget range.</p>
        </div>
      </header>
      <div className="wrap sec sec--tight">
        <ProjectGrid />
      </div>
    </>
  );
}
