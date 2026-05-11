import TopNav from "@/components/nav/TopNav";
import ProjectsClient from "@/components/projects/ProjectsClient";

export const metadata = {
  title: "Projects · Lee Kang Geon",
};

export default function ProjectsPage() {
  return (
    <>
      <TopNav />
      <ProjectsClient />
    </>
  );
}