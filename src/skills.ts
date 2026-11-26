// ✏️ Toolbox. `projects` are project ids from projects.ts shown when a skill is selected.
export type Skill = { name: string; projects: string[]; note?: string }
export const skillGroups: { title: string; skills: Skill[] }[] = [
  { title: 'Programming', skills: [
    { name: 'Java', projects: ['pharmacy', 'student-management'] }, { name: 'Python', projects: [] }, { name: 'C', projects: [], note: 'I taught the basics of C at Learnify.' },
    { name: 'C++', projects: [] }, { name: 'SQL', projects: ['pharmacy', 'hadoop'] }, { name: 'R', projects: ['r-unemployment'] },
    { name: 'JavaScript / TypeScript', projects: [], note: 'You are looking at it: this desktop is built with React + TypeScript.' } ] },
  { title: 'Web & mobile', skills: [
    { name: 'Spring Boot', projects: ['student-management'] }, { name: 'React', projects: [], note: 'This very website is built with React.' },
    { name: 'HTML / CSS', projects: [], note: 'Used in my web internships.' }, { name: 'Java Swing', projects: ['pharmacy'] },
    { name: 'Flutter', projects: ['pharmabot'] }, { name: 'Firebase', projects: ['pharmabot'] } ] },
  { title: 'DevOps & cloud', skills: [
    { name: 'Git / GitHub', projects: ['student-management'] }, { name: 'Maven & JUnit', projects: ['student-management'] },
    { name: 'Docker', projects: ['student-management'] }, { name: 'Kubernetes', projects: ['student-management'] },
    { name: 'Jenkins', projects: ['student-management'] }, { name: 'SonarQube', projects: ['student-management'] },
    { name: 'Nexus', projects: ['student-management'] }, { name: 'Terraform', projects: ['student-management'] },
    { name: 'AWS (EKS, ECR)', projects: ['student-management'] }, { name: 'Linux', projects: [] } ] },
  { title: 'Data & AI', skills: [
    { name: 'MySQL', projects: ['pharmacy', 'student-management'] }, { name: 'Hadoop · Pig · Hive', projects: ['hadoop'] },
    { name: 'Power BI', projects: ['hadoop'] }, { name: 'Data analysis', projects: ['r-unemployment', 'hadoop'] },
    { name: 'NLP chatbot', projects: ['pharmabot'] }, { name: 'Machine learning (basics)', projects: [] },
    { name: 'UML & Scrum', projects: ['pharmabot', 'pharmacy'] } ] },
]
