export const semesters = [
  {
    id: 'ay2025-april',
    label: 'AY 2025/2026 · April Semester',
    gpa: '3.72',
    results: [
      ['CCF1C03', 'Cybersecurity Fundamentals', 2, 'B+'],
      ['CIA1C07', 'Logic and Mathematics', 3, 'Distinction'],
      ['CIA1C11', 'Data Visualisation and Analytics', 4, 'Distinction'],
      ['CIT1C18', 'Computational Thinking', 4, 'B+'],
      ['CIT1C19', 'User Experience and Interface Design', 3, 'B+'],
      ['GTP1201', 'Career Readiness', 1, 'Pass'],
      ['LSW1002', 'Sports & Wellness', 2, 'Pass'],
    ],
  },
  {
    id: 'ay2025-october',
    label: 'AY 2025/2026 · October Semester',
    gpa: '3.75',
    results: [
      ['CCF1C04', 'Network and Cloud Technology', 4, 'B+'],
      ['CIA1C06', 'Database Application Development', 4, 'A'],
      ['CIT1C14', 'Data Structures and Algorithms', 4, 'A'],
      ['CIT1C21', 'Application Development Project', 4, 'B+'],
      ['GTP1101', 'Leadership Fundamentals', 2, 'Pass'],
      ['GTP1301', 'Current Issues & Critical Thinking', 3, 'Pass'],
    ],
  },
  {
    id: 'ay2026-april',
    label: 'AY 2026/2027 · April Semester',
    gpa: '3.63',
    results: [
      ['CCD2C03', 'Ethical Hacking and Intrusion Prevention', 4, 'A'],
      ['CCD2C04', 'Forensics in Digital Security', 4, 'B+'],
      ['CCD2C06', 'Servers Administration and Security', 4, 'B+'],
      ['CCF2C06', 'Enterprise Networking', 4, 'Distinction'],
      ['CTX1001', 'Effective Communication', 3, 'B'],
      ['GTP1102', 'Leadership in Action', 1, 'Pass'],
      ['INV1001', 'Innovation & Entrepreneurship', 2, 'Pass'],
      ['TGS1002', 'Global Studies', 3, 'Pass'],
    ],
  },
] as const

export function getModuleResult(code: string) {
  for (const { results } of semesters) {
    for (const [moduleCode, subject, , grade] of results) {
      if (moduleCode === code) return { subject, grade }
    }
  }
}
