import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PlayerProfile } from './components/PlayerProfile';
import { TechArsenal } from './components/TechArsenal';
import { FeaturedProjects } from './components/FeaturedProjects';
import { Experience } from './components/Experience';
import { Achievements } from './components/Achievements';
import { ExperimentalProjects } from './components/ExperimentalProjects';
import { Education } from './components/Education';
import { Footer } from './components/Footer';

export function App() {
  return (
    <>
      <Navbar />
      <main className="portfolio-shell">
        <Hero />
        <PlayerProfile />
        <TechArsenal />
        <FeaturedProjects />
        <section className="dual-row" aria-label="Experience and Extracurricular">
          <Experience />
          <Achievements />
        </section>
        <ExperimentalProjects />
        <Education />
        <Footer />
      </main>
    </>
  );
}

export default App;
