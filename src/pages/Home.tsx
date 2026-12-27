import Hero from '../sections/Hero';
import TechMarquee from '../sections/TechMarquee';
import About from '../sections/About';
import Projects from '../sections/Projects';
import ASICFlow from '../sections/ASICFlow';
import FPGA from '../sections/FPGA';
import Verification from '../sections/Verification';
import Research from '../sections/Research';
import Publications from '../sections/Publications';
import Skills from '../sections/Skills';
import GitHubSection from '../sections/GitHubSection';
import Resume from '../sections/Resume';
import Contact from '../sections/Contact';
import NetlistExplorer from '../sections/NetlistExplorer';
import TimingDivider from '../components/TimingDivider';
import BitPlayground from '../sections/BitPlayground';

export default function Home() {
  return (
    <>
      <Hero />
      <TechMarquee />
      <About />
      <BitPlayground />
      <TimingDivider from="playground" to="projects" />
      <Projects />
      <NetlistExplorer />
      <TimingDivider from="projects" to="asic flow" />
      <ASICFlow />
      <FPGA />
      <Verification />
      <TimingDivider from="verification" to="research" />
      <Research />
      <Publications />
      <Skills />
      <GitHubSection />
      <Resume />
      <TimingDivider from="resume" to="contact" />
      <Contact />
    </>
  );
}
