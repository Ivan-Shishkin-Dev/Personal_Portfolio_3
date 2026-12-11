import type { Metadata } from "next";
import Link from "next/link";
import SectionEntry from "@/components/SectionEntry";
import SectionLayout from "@/components/SectionLayout";
import { sectionIcon } from "@/content/sections";
import DllGallery from "@/components/DllGallery";

export const metadata: Metadata = {
  title: "Experience",
  description: "AI Safety leadership at UC Irvine, IT management, research, and volunteering.",
  icons: sectionIcon("experience"),
};

export default function ExperiencePage() {
  return (
    <SectionLayout slug="experience">
      <h2 className="group-label">AI Safety</h2>
      <SectionEntry
        id="ai-safety-collective"
        dates="May 2026 – present"
        title={<>President, <a href="https://aisafetyuci.org/team" target="_blank" rel="noopener noreferrer">AI Safety Collective at UC Irvine</a></>}
      >
        <ul>
          <li>The Collective has 10+ active members and welcomes 30+ fellows each quarter.</li>
          <li>The club has run an introductory fellowship, a policy fellowship with a capstone project, and a research incubator. We also hold regular meetings for members.</li>
          <li>Three people I&rsquo;ve helped along the way now work full time in AI Safety.</li>
          <li>I built and maintain <Link href="/projects#ai-safety-website">our website</Link>.</li>
        </ul>
      </SectionEntry>

      <SectionEntry
        id="kairos-action-chapter"
        dates="Dec 2026 – present"
        title="President, Kairos AI Safety Action Chapter at UC Irvine"
      >
        <ul>
          <li>I started UCI&rsquo;s chapter with support from <a href="https://kairos-project.org/" target="_blank" rel="noopener noreferrer">Kairos</a>.</li>
          <li>I organize events where students call their representatives in Congress to support AI Safety bills.</li>
          <li>On December 7, 2026, I brought students from UCLA, UC Irvine, and Harvey Mudd to the Ban RSI Rally.</li>
        </ul>
      </SectionEntry>

      <SectionEntry id="ai-safety-organizing" title="Grant and Mentorship">
        <ul>
          <li><a href="https://bluedot.org/" target="_blank" rel="noopener noreferrer">BlueDot Impact</a> awarded me $25,000 through its Short Timelines Orientation Fund to work full time as an AI Safety organizer.</li>
          <li>I mentor students through the Kairos <a href="https://pathfinder.kairos-project.org/" target="_blank" rel="noopener noreferrer">Pathfinder Fellowship</a> and SPAR.</li>
        </ul>
      </SectionEntry>

      <h2 className="group-label">Work and Research</h2>
      <SectionEntry
        id="pacific-coast-installers"
        dates="Nov 2025 – present"
        title={<>IT Manager and Software Engineer, <a href="https://www.pcii-usa.com/" target="_blank" rel="noopener noreferrer">Pacific Coast Industrial Installers</a></>}
      >
        <ul>
          <li>I manage network security, accounts, and hardware at PCII.</li>
          <li>I helped ship a <Link href="/projects#construction-verification">contractor verification app</Link> with $20,000 in funding. Contractors can now verify their insurance, licenses, and safety certifications in one place.</li>
        </ul>
        <details>
          <summary>Quoting tools and automation</summary>
          <ul>
            <li>I&rsquo;m building a website where customers can generate their own quotes.</li>
            <li>I automated cage quotes in DriveWorks, email triage with AI, CRM workflows in GoldMine, and call filtering in Avaya.</li>
          </ul>
        </details>
      </SectionEntry>

      <SectionEntry
        id="digital-learning-lab"
        dates="May 2026 – Sep 2026"
        title={<><a href="https://www.computingandaiforall.org/reu.html" target="_blank" rel="noopener noreferrer">Undergraduate Student Researcher</a>, <a href="https://www.digitallearninglab.org/" target="_blank" rel="noopener noreferrer">UCI Digital Learning Lab</a></>}
      >
        <ul>
          <li>I co-led the Science + AI team and helped design <a href="https://sinq.studio" target="_blank" rel="noopener noreferrer">Science Inquiry Studio</a>.</li>
          <li>We built games and simulations that teach science and AI literacy together in grades 6–8.</li>
          <li>I built the tools teachers use to adapt the lessons for their classes.</li>
        </ul>
        <details>
          <summary>NSF research program and lab photos</summary>
          <ul>
            <li>I was selected from about 500 applicants for an NSF Research Experience for Undergraduates in <a href="https://markwarschauer.com/" target="_blank" rel="noopener noreferrer">Prof. Mark Warschauer&rsquo;s</a> lab.</li>
            <li>Our work was part of <a href="https://www.computingandaiforall.org/" target="_blank" rel="noopener noreferrer">Computing and AI for All</a>, a $6M+ initiative.</li>
            <li>We aligned the lessons with California&rsquo;s science standards and piloted them in school districts across Orange County.</li>
          </ul>
          <DllGallery />
        </details>
      </SectionEntry>

      <h2 className="group-label">Other Experience</h2>
      <SectionEntry id="bodybuilding-club" title="Executive Board Member, Bodybuilding Club">
        <ul>
          <li>I started the club with friends and ran the technical side of it.</li>
        </ul>
      </SectionEntry>
      <SectionEntry
        id="notion"
        dates="Aug 2026 – present"
        title={<>Campus Leader, <a href="https://www.notion.so/" target="_blank" rel="noopener noreferrer">Notion</a></>}
      >
        <ul>
          <li>I help students use Notion to organize coursework, manage projects, and collaborate.</li>
        </ul>
      </SectionEntry>
    </SectionLayout>
  );
}
