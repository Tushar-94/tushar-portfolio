import { CohortLensProjectPage } from "@/components/case-study/cohortlens/CohortLensProjectPage";
import { ProjectStructuredData } from "@/components/seo/PageStructuredData";
import { getProject } from "@/lib/route-data";
import { projectMetadata } from "@/lib/seo/metadata";

const project = getProject("clinical-cohort-ai-agent");
export const metadata = projectMetadata(project);

export default function ProjectPage() {
  return <><CohortLensProjectPage /><ProjectStructuredData project={project} /></>;
}
