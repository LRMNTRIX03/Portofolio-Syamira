import { Hero } from "@/components/Hero";
import { EducationExperience } from "@/components/EducationExperience";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Spine } from "@/components/Spine";
import { FloatingNavbar } from "@/components/FloatingNavbar";
import { Footer } from "@/components/Footer";
import { profile, education, experience, projects } from "@/data/portfolio";

export default function Home() {
  return (
    <div className="relative lg:pl-12">
      <Spine />
      <FloatingNavbar profile={profile} />
      <main>
        <Hero profile={profile} />
        <EducationExperience education={education} experience={experience} />
        <ProjectsCatalog projects={projects} />
      </main>
      <Footer profile={profile} />
      <BackToTopButton />
    </div>
  );
}
