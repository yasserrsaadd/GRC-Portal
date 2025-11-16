import { Project } from "./project/types";
import ProjectCardView from "./ProjectCardView";
import ProjectCardEdit from "./ProjectCardEdit";

interface ProjectCardProps {
  project: Project;
  onChange: (field: keyof Project, value: string | boolean) => void;
  onEdit: () => void;
  onSave: () => void;
  onRemove: () => void;
}

const ProjectCard = ({
  project,
  onChange,
  onEdit,
  onSave,
  onRemove,
}: ProjectCardProps) => {
  return (
    <div className="flex flex-col gap-4 border border-border-muted p-4 rounded-lg bg-bg-2">
      {project.isEditing ? (
        <ProjectCardEdit
          project={project}
          onChange={onChange}
          onSave={onSave}
          onCancel={onEdit}
        />
      ) : (
        <ProjectCardView
          project={project}
          onEdit={onEdit}
          onRemove={onRemove}
        />
      )}
    </div>
  );
};

export default ProjectCard;