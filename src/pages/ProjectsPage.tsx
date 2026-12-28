import PageHeader from "../components/shared/PageHeader";
import { DetailContent, DetailPage } from "../components/shared/styles";
import { ProjectCatalog } from "../features/projects/ProjectCatalog";

const ProjectsPage = () => (
  <DetailPage>
    <PageHeader
      eyebrow="Portafolio"
      title="Proyectos"
      description="Explora problemas concretos, tecnologías, responsabilidades y resultados de proyectos implementados. Los experimentos de este portafolio aparecen identificados como simulaciones."
    />
    <DetailContent>
      <ProjectCatalog />
    </DetailContent>
  </DetailPage>
);

export default ProjectsPage;
