// ✏️ Content of the Activities and Professional windows. `moments` are media ids from gallery.ts.
export type Activity = {
  id: string; name: string; emoji: string; role: string; when: string; summary: string
  tags: string[]; did: string[]; learned: string[]; moments: string[]
}

export const activities: Activity[] = [
  { id: 'aiesec', name: 'AIESEC', emoji: '🌍', role: 'Head of Incoming Global Talent / Teacher (VP IGT)', when: '2023 — 2026',
    summary: 'AIESEC is a youth-run organisation built around international exchanges. I led the department that welcomes international interns and teachers.',
    tags: ['Leadership', 'Partnerships', 'Recruitment & matching', 'Reporting'],
    did: ['Led the IGT strategy and tracked the exchange goals of the department', 'Coordinated and supported the members of the team', 'Managed partnerships and followed candidates from recruitment to matching', 'Monitored performance and reported the results'],
    learned: ['Leading means making the goal clear before asking for results', 'A recruitment-to-matching pipeline is a funnel: you improve it by measuring each step', 'Partners stay when you communicate early and keep your promises', 'Honest numbers in a report beat a pretty story'],
    moments: ['aiesec-hoodie'] },
  { id: 'hackathons', name: 'Hackathons', emoji: '⚡', role: 'Participant · team pitcher', when: 'Several events',
    summary: 'Events where an idea has hours, not weeks, to become something you can show on stage.',
    tags: ['Pitching', 'Teamwork', 'Rapid prototyping', 'Innovation'],
    did: ['Built and pitched ideas on stage, including at Hackathon Tunisia · Youth Speak Maghreb4SDGs', 'Presented the research on existing solutions for a recycling-themed idea', 'Took part in an innovation event supported by HiiL, EY and Impact Partner', 'Explored VR at the TICDCE corner and met other builders'],
    learned: ['A pitch is one clear problem, one clear solution, then you stop talking', 'A small thing that works beats a big thing that almost does', 'Researching existing solutions first makes your own sharper', '“Right over easy”: pick the answer that is right, even when the easy one is tempting'],
    moments: ['hackathon-pitch', 'team-award', 'hiil-stage', 'hiil-mic', 'hiil-typing', 'hackathon-vr', 'right-over-easy'] },
  { id: 'media', name: 'Speaking & media', emoji: '🎙️', role: 'Guest speaker', when: 'On air',
    summary: 'Explaining what I do and why it matters, to a room, a camera and a whole country.',
    tags: ['Public speaking', 'Communication'],
    did: ['Appeared as a guest on Watania 2, Tunisia’s national TV channel', 'Pitched on stage at hackathons and innovation events'],
    learned: ['Speaking clearly under pressure is a skill you train, not a talent you have', 'The best explanation is the one a non-technical person can repeat'],
    moments: ['watania-tv', 'hackathon-pitch', 'hiil-mic'] },
  { id: 'gdsc', name: 'GDSC', emoji: '💻', role: 'Logistics member · Google Developer Student Club', when: '2023',
    summary: 'The behind-the-scenes crew that makes technical events run smoothly.',
    tags: ['Event logistics', 'Coordination', 'Tech community'],
    did: ['Organised and coordinated the logistics of technical events', 'Managed equipment and gave operational support to the club’s activities', 'Worked with the technical and communication teams'],
    learned: ['Events are an engineering problem: checklists, timing and a plan B', 'Good support removes blockers before anyone notices them', 'Tech, communication and logistics only work when they talk to each other'],
    moments: ['gdsc-workspace', 'gdsc-team', 'gdsc-beanbag'] },
  { id: 'green', name: 'Clean-ups & awareness', emoji: '🌱', role: 'Volunteer & workshop organiser', when: '2024',
    summary: 'Beach clean-ups and workshops that make recycling something people actually understand.',
    tags: ['Environment', 'Education', 'Volunteering'],
    did: ['Took part in beach clean-up campaigns', 'Organised awareness workshops on recycling and the environment'],
    learned: ['Big problems feel smaller when you pick up the first bag', 'Explaining recycling simply is a design problem too', 'It is the same theme I explored in EcoWin'],
    moments: ['beach-cleanup'] },
]

export type Job = {
  id: string; org: string; role: string; when: string; kind: 'teaching' | 'internship'; highlight?: boolean
  summary: string; tags: string[]; did: string[]; learned: string[]; link?: { label: string; href: string }
}

export const jobs: Job[] = [
  { id: 'learnify', org: 'Learnify', role: 'Tutor & content creator · algorithmics and C', when: 'Teaching experience', kind: 'teaching', highlight: true,
    summary: 'Learnify is an online learning platform for MPI and CBA prep students in Tunisia: live sessions with recordings, exercise corrections and personal support, run by student-teachers.',
    tags: ['Algorithmics', 'C language', 'Teaching', 'Content creation'],
    did: ['Supervised students of the preparatory cycle', 'Taught the basics of algorithmics and the C language', 'Created and explained teaching content'],
    learned: ['You only really understand something once you can explain it to a beginner', 'Breaking a problem into steps is a teachable skill, and it is exactly what algorithmics is', 'Patience, and adapting the explanation to the person who is asking'],
    link: { label: 'Visit Learnify', href: 'https://www.learnify-platform.tn/' } },
  { id: 'poincare', org: 'Poincaré Language Training Center', role: 'Summer intern · web development', when: 'Summer internship', kind: 'internship',
    summary: 'My first time inside a real, live website with real users.',
    tags: ['Web maintenance', 'Debugging', 'Optimisation'],
    did: ['Maintained and improved the center’s existing website', 'Fixed bugs and optimised existing features'],
    learned: ['Reading and understanding code you did not write', 'Fixing a bug without breaking what already works', 'Turning a non-technical request into a precise change'] },
  { id: 'marhaba', org: 'Marhaba Students', role: 'Summer intern · web development', when: 'Summer internship', kind: 'internship',
    summary: 'Working on the website of a platform that supports students.',
    tags: ['Web development', 'Content integration', 'Site structure'],
    did: ['Contributed to the development and management of the website', 'Integrated content and improved the structure of the site'],
    learned: ['A website is content and structure first, code second', 'Small, regular improvements add up to a better product', 'Working with a team on a codebase that keeps moving'] },
]
