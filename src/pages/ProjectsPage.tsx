import PageHeader from "../components/shared/PageHeader";
import { DetailContent, DetailPage } from "../components/shared/styles";
import { ProjectCatalog } from "../features/projects/ProjectCatalog";

const ProjectsPage = () => (
  <DetailPage>
    <PageHeader
      eyebrow="Portafolio"
      title="Proyectos"
      description="Problemas de ingeniería, decisiones y contribuciones, con evidencia y límites explícitos."
    />
    <DetailContent>
      <ProjectCatalog />
    </DetailContent>
  </DetailPage>
);

export default ProjectsPage;
