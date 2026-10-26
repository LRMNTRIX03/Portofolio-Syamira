import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { EducationExperience } from "@/components/EducationExperience";
import { ProjectsCatalog } from "@/components/ProjectsCatalog";
import { Recognition } from "@/components/Recognition";
import { Contact } from "@/components/Contact";
import { BackToTopButton } from "@/components/BackToTopButton";
import { Spine } from "@/components/Spine";
import { FloatingNavbar } from "@/components/FloatingNavbar";
import { Footer } from "@/components/Footer";
import {
  profile,
  skillGroups,
  education,
  experience,
  organizations,
  certifications,
  achievements,
  projects,
} from "@/data/portfolio";

export default function Home() {
  return (
    <div className="relative lg:pl-12">
      <Spine />
      <FloatingNavbar profile={profile} />
      <main>
        <Hero profile={profile} />
        <About profile={profile} skills={skillGroups} />
        <EducationExperience
          profile={profile}
          education={education}
          experience={experience}
          organizations={organizations}
          certifications={certifications}
        />
        <ProjectsCatalog projects={projects} profile={profile} />
        <Recognition profile={profile} achievements={achievements} />
        <Contact profile={profile} />
      </main>
      <Footer profile={profile} />
      <BackToTopButton />
    </div>
  );
}
