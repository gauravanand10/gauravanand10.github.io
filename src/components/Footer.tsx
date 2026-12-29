import { profile, asset } from '../data/profile';

export default function Footer() {
  const resume = profile.resume.available ? asset(profile.resume.path) : '/#resume';
  return (
    <footer className="relative z-10 border-t border-line">
      <div className="wrap flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-[15px] font-semibold text-white">{profile.name}</p>
          <p className="mt-1 text-[13px] text-mute">VLSI · ASIC · FPGA · Embedded systems</p>
        </div>
        <nav aria-label="Footer" className="flex flex-wrap gap-x-6 gap-y-2 text-[13.5px]">
          <a className="text-mute hover:text-white" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
          <a className="text-mute hover:text-white" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
          <a className="text-mute hover:text-white" href={profile.links.email}>Email</a>
          <a className="text-mute hover:text-white" href={resume}>Resume</a>
        </nav>
      </div>
      <div className="wrap flex flex-col justify-between gap-2 border-t border-line py-5 text-[12px] text-mute/70 sm:flex-row">
        <span>© {new Date().getFullYear()} {profile.name}</span>
        <span>Every figure on this site comes from a report in the linked repository.</span>
      </div>
    </footer>
  );
}
