import { AboutSection } from "../components/about-section";
import { WorkInProgress } from "../components/work-in-progress";

export function About() {
  return (
    <main className="w-full pt-24">
      <h1 className="sr-only">About SportXClub</h1>
      {/* We reuse the about section for the initial context */}
      <AboutSection />
      
      {/* We show work in progress for the rest of the full about page (e.g. Team, Press, Careers) */}
      <div className="mt-12 pb-24 border-t border-white/5">
        <WorkInProgress 
          title="The Full Story" 
          subtitle="We're compiling our history, team profiles, and press kit. Check back soon for the full SportXClub vision." 
        />
      </div>
    </main>
  );
}
