// ✏️ Content of the about.exe window (academic career). `proof` = project ids from projects.ts.
export const academicPath = [
  { level: 'LEVEL 01', years: 'Baccalauréat · 2021', place: 'Lycée Pilote 15 Octobre 1963 — Bizerte', title: 'Where it started',
    text: 'A Mathematics baccalauréat at a pilot school: the logic and rigour everything else was built on.' },
  { level: 'LEVEL 02', years: '2021 — 2023', place: 'Faculté des Sciences de Tunis (FST)', title: 'Pre-engineering cycle (MPI)',
    text: 'Two intense years of maths, physics and computer science. I fell for algorithmics and C, later taught them to prep students, and built my first real application: a Java + MySQL pharmacy manager.' },
  { level: 'LEVEL 03', years: '2023 — now', place: 'Faculté des Sciences de Tunis (FST)', title: 'Software Engineering cycle (IGL)',
    text: 'From modelling and databases to mobile, data and cloud. Now in the final stretch and looking for an end-of-studies internship (PFE).' },
]

export const learned = [
  { icon: '⌘', title: 'Programming foundations', text: 'Algorithmics, data structures, C/C++, Java and object-oriented design, Git, Linux.', proof: ['pharmacy'] },
  { icon: '▤', title: 'Databases & modelling', text: 'ER and relational design, SQL, stored procedures, UML use-case and class diagrams.', proof: ['pharmacy', 'pharmabot'] },
  { icon: '✎', title: 'Agile & product thinking', text: 'Requirements, backlogs and sprints, mockups, planning and budgeting a product.', proof: ['pharmabot', 'ecowin'] },
  { icon: '☎', title: 'Mobile & AI apps', text: 'Flutter + Firebase apps and an NLP chatbot answering from a medical dataset.', proof: ['pharmabot'] },
  { icon: '∿', title: 'Data analysis', text: 'R for visualisation, regression and forecasting; Hadoop, Pig, Hive and Power BI for big datasets.', proof: ['r-unemployment', 'hadoop'] },
  { icon: '☁', title: 'DevOps & cloud', text: 'Maven, JUnit/Mockito, SonarQube, Nexus, Jenkins, Docker, Terraform and Kubernetes on AWS EKS.', proof: ['student-management'] },
]
