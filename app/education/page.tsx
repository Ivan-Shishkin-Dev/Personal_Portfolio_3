import type { Metadata } from "next";
import Link from "next/link";
import SectionEntry from "@/components/SectionEntry";
import SectionLayout from "@/components/SectionLayout";
import { sectionIcon } from "@/content/sections";

export const metadata: Metadata = {
  title: "Education",
  description: "Computer science at UC Irvine, AI Safety courses and conferences, and campus activities.",
  icons: sectionIcon("education"),
};

export default function EducationPage() {
  return (
    <SectionLayout slug="education">
      <h2 className="group-label">UC Irvine</h2>
      <SectionEntry id="uc-irvine" title="B.S. in Computer Science" dates="Aug 2024 – Jun 2028 (expected)">
        <ul>
          <li>I have a 3.8 GPA and have made the Dean&rsquo;s Honors List six times.</li>
          <li>I&rsquo;m part of the <a href="https://ics.uci.edu/honors/" target="_blank" rel="noopener noreferrer">ICS Honors Program</a>, which connects undergraduates with faculty research.</li>
          <li>I received the $5,000 Magnificent Obsession Perpetual Scholarship for 2026–27 and the $2,500 <a href="https://sigmapi.org/foundations/scholarships/" target="_blank" rel="noopener noreferrer">Byron R. Lewis Academic Scholarship</a>.</li>
        </ul>
      </SectionEntry>

      <h2 className="group-label">AI Safety</h2>
      <SectionEntry
        id="bluedot"
        title={<><a href="https://bluedot.org/" target="_blank" rel="noopener noreferrer">BlueDot Impact</a> Courses</>}
      >
        <ul>
          <li><a href="https://bluedot.org/courses/future-of-ai" target="_blank" rel="noopener noreferrer">Future of AI</a> (June 2026, 2 hours)</li>
          <li><a href="https://bluedot.org/courses/agi-strategy" target="_blank" rel="noopener noreferrer">AGI Strategy</a> (July 2026, 25 hours)</li>
          <li><a href="https://bluedot.org/courses/technical-ai-safety" target="_blank" rel="noopener noreferrer">Technical AI Safety</a> (July 2026, 30 hours)</li>
          <li><a href="https://bluedot.org/courses/ai-governance" target="_blank" rel="noopener noreferrer">Frontier AI Governance</a> (40 hours)</li>
        </ul>
      </SectionEntry>
      <SectionEntry id="ai-safety-conferences" title="Conferences">
        <ul>
          <li>I spent a week with other AI Safety group organizers at OASIS 7.0, hosted by <a href="https://kairos-project.org/" target="_blank" rel="noopener noreferrer">Kairos</a> at <a href="https://constellation.org/" target="_blank" rel="noopener noreferrer">Constellation</a> in Berkeley.</li>
          <li>I also attended <a href="https://www.effectivealtruism.org/ea-global" target="_blank" rel="noopener noreferrer">EAGxBerkeley</a>.</li>
        </ul>
      </SectionEntry>

      <h2 className="group-label">Campus Life</h2>
      <SectionEntry
        id="sigma-pi"
        title={<><a href="https://sigmapi.org/" target="_blank" rel="noopener noreferrer">Sigma Pi</a>, Eta-Upsilon Chapter</>}
      >
        <ul>
          <li>I traveled to Georgia for the <a href="https://sigmapi.org/event-directory/tsls/" target="_blank" rel="noopener noreferrer">Tony Siress Leadership Summit</a>.</li>
          <li>I was selected for <a href="https://orderofomega.org/" target="_blank" rel="noopener noreferrer">Order of Omega</a>, a leadership honor society for fraternity and sorority members.</li>
        </ul>
      </SectionEntry>
      <SectionEntry id="mentorship" title="Mentorship">
        <ul>
          <li>I took part in a mentorship program through <a href="https://claoc.org/" target="_blank" rel="noopener noreferrer">CEO Leadership Alliance Orange County</a> and <a href="https://ocfellows.org/" target="_blank" rel="noopener noreferrer">OC Fellows</a> that connects university students with local schools.</li>
          <li>The <a href="https://studentcouncil.ics.uci.edu/" target="_blank" rel="noopener noreferrer">ICS Student Council</a> matched me with a mentor who helped me look for internships.</li>
        </ul>
      </SectionEntry>

      <h2 className="group-label" id="self-education">Independent Learning</h2>
      <ul className="learning-links">
        <li>I publish my <a href="https://ivan-shishkin-dev.github.io/notes/" target="_blank" rel="noopener noreferrer">computer science notes</a> by quarter, including algorithms and machine learning.</li>
        <li>Outside of class, I keep a searchable list of <Link className="media-name" href="/consumed-content">what I read, watch, and listen to</Link></li>
      </ul>
    </SectionLayout>
  );
}
