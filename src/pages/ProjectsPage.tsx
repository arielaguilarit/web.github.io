import PageHeader from "../components/shared/PageHeader";
import { DetailContent, DetailPage } from "../components/shared/styles";
import { ProjectCatalog } from "../features/projects/ProjectCatalog";

const ProjectsPage = () => (
  <DetailPage>
    <PageHeader
      eyebrow="Portafolio"
      title="Proyectos"
      description="Filtra los proyectos por área para explorar en qué trabajé, qué propuse y qué puedes consultar en este sitio."
    />
    <DetailContent>
      <ProjectCatalog />
    </DetailContent>
  </DetailPage>
);

export default ProjectsPage;
