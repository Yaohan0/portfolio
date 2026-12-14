import { getModuleResult } from './academic-transcript'

export interface WorkSummary {
  title: string
  description: string
  moduleCodes?: readonly string[]
  cover?: string
}

export const coursework: readonly WorkSummary[] = [
  {
    title: 'Employee Survey Data Exploration',
    description: 'Used KNIME to check assumptions about employee survey data. I compared income distributions and satisfaction responses, then checked whether apparent patterns held up after adjusting for group size.',
    moduleCodes: ['CIA1C11'],
  },
  {
    title: 'SaveMyGPA Student Resource Library',
    description: 'Designed a student resource-sharing site around interview findings. I mapped how students, subjects, notes and forum posts fit together, then built a normalised database design and drafted the web interface.',
    moduleCodes: ['CIA1C06', 'CIT1C21'],
  },
  {
    title: 'Animal Adoption Web App',
    description: 'Built an adoption listings interface that lets users filter animals by species and HDB eligibility. I connected the frontend to a database-backed API and added error handling for failed requests.',
    moduleCodes: ['CIA1C06', 'CIT1C21'],
  },
  {
    title: 'Security Assessment Case Study',
    description: 'Contributed to a team report on an authorised coursework lab. We documented security findings, explained their impact and recommended defensive improvements.',
    moduleCodes: ['CCD2C03'],
  },
  {
    title: 'Data Breach Awareness Poster',
    description: 'Created an infographic for a fictional e-commerce business. I used a Singapore data breach as an example to explain confidentiality, integrity and availability, and suggested practical safeguards.',
    moduleCodes: ['CCF1C03'],
  },
  {
    title: 'Campus Route Planning',
    description: 'Compared six possible routes across campus and turned the best options into a decision flowchart. The recommended route changes with the weather and the user’s mobility needs.',
    moduleCodes: ['CIT1C18'],
  },
  {
    title: 'Social Music Listening Prototype',
    description: 'Designed a low-fidelity mobile app for listening to music together. The prototype maps the flow from creating an account to joining a shared playlist room and chatting with other listeners.',
    moduleCodes: ['CIT1C19'],
  },
  {
    title: 'Office and Warehouse Network Simulation',
    description: 'Built a Cisco Packet Tracer network connecting an office and warehouse to a simulated cloud provider. I set up wired and wireless access, then verified routing, automatic addressing and name resolution.',
    moduleCodes: ['CCF1C04'],
  },
  {
    title: 'Linux Server Administration and Security',
    description: 'Worked with a team to set up SSH and Apache services on Linux. I helped troubleshoot access and service faults and verify that clients could connect as intended.',
    moduleCodes: ['CCD2C06'],
  },
]

const caseStudyInfo: Record<string, Pick<WorkSummary, 'moduleCodes'> & { description?: string }> = {
  'windows-security-hardening': {
    moduleCodes: ['CCF1C03'],
  },
  'enterprise-network-segmentation': {
    moduleCodes: ['CCF2C06'],
    description: 'Designed a segmented enterprise network, starting with a topology and subnetting proposal. I built the network and documented tests for routing, connectivity and failover.',
  },
  'power-bi-data-reporting': {
    moduleCodes: ['CIA1C11'],
    description: 'Cleaned customer data in KNIME, used K-means to identify customer groups and built an interactive Power BI dashboard to compare their profiles and spending patterns.',
  },
}

export function summariseCaseStudy(data: WorkSummary & { slug: string }) {
  return { ...data, ...caseStudyInfo[data.slug] }
}

export function getWorkModules(codes: readonly string[] = []) {
  return codes.flatMap((code) => {
    const result = getModuleResult(code)
    return result ? [result] : []
  })
}

export function isHighlightedGrade(grade: string): grade is 'A' | 'Distinction' {
  return grade === 'A' || grade === 'Distinction'
}

export function hasHighlightedModule(work: WorkSummary) {
  return getWorkModules(work.moduleCodes).some(({ grade }) => isHighlightedGrade(grade))
}
