import { MapPin, Award, ExternalLink } from 'lucide-react'
import { ScrollAnimation } from '@/components/ScrollAnimation'
import collegeImg from '@/assets/education/astu.jpg'
import odaBisilBanner from '@/assets/education/oda-bisil-banner.jpg'
import ejajiBanner from '@/assets/education/ejaji-banner.jpg'
import resumePdf from '@/assets/files/cv_pdf/Eliyas_Siyum_Resume.pdf'
import UniversityImage from '@/components/UniversityImage'

const educationData = [
  {
    school: 'Adama Science and Technology University (ASTU)',
    location: 'Adama, Ethiopia',
    duration: 'Graduated 2026 · Distinction',
    degree: 'BSc in Software Engineering',
    grade: 'CGPA: 3.33 · Major GPA: 3.47 · National Exit Exam: 71.25%',
    image: collegeImg,
    isWide: true,
    isGraphicBanner: false,
    resultUrl: resumePdf,
    coursework: [
      'Backend Systems',
      'Databases',
      'Networking',
      'AI & ML',
      'Microservices & Architecture',
      'DSA',
      'OOP',
      'OS',
    ],
    description:
      'Graduated with Distinction in 2026 with a BSc in Software Engineering from ASTU (CGPA 3.33, major GPA 3.47, national exit exam 71.25%), focusing on backend systems, databases, networking, and AI/ML.',
  },
  {
    school: 'Oda Bisil Secondary School',
    location: 'Ethiopia',
    duration: 'Preparatory · Grades 11–12',
    degree: 'Grade 11–12 Preparatory & National University Entrance Exam',
    grade: 'Entrance: 475/700 · Gr 11 Avg: 97.5/100 (2nd) · Gr 12 Avg: 93.5/100 (2nd)',
    image: odaBisilBanner,
    isWide: true,
    isGraphicBanner: true,
    resultUrl: resumePdf,
    subjects: [
      'Grade 11 Avg: 97.5/100 (2nd in Class & Grade 11–12)',
      'Grade 12 Avg: 93.5/100 (2nd in Class & Grade 11–12)',
      'Grade 12 University Entrance Exam: 475/700',
    ],
    description:
      'Completed Grades 11 and 12 at Oda Bisil Secondary School, ranking 2nd in class and 2nd across the Grade 11–12 cohort in both years (97.5/100 average in Grade 11 and 93.5/100 in Grade 12) and scoring 475/700 on the National University Entrance Exam.',
  },
  {
    school: 'Ejaji Secondary School',
    location: 'Ethiopia',
    duration: 'Secondary · Grades 9–10',
    degree: 'Grade 9–10 Secondary & MoE Matric Certificate',
    grade: 'Matric: 3.75/4.0 · Gr 9 Avg: 97.67/100 (1st) · Gr 10 Avg: 96.29/100 (1st)',
    image: ejajiBanner,
    isWide: true,
    isGraphicBanner: true,
    resultUrl: resumePdf,
    subjects: [
      'Grade 9 Avg: 97.67/100 (1st in Class, 3rd in Grade 9–10)',
      'Grade 10 Avg: 96.29/100 (1st in Class, 2nd in Grade 9–10)',
      'Grade 10 MoE Matric Certificate: 3.75 / 4.0',
    ],
    description:
      'Completed Grades 9 and 10 at Ejaji Secondary School, placing 1st in class in both Grade 9 (97.67/100, 3rd across Grades 9–10) and Grade 10 (96.29/100, 2nd across Grades 9–10), and earning 3.75/4.0 on the Grade 10 MoE Matric Certificate.',
  },
  {
    school: 'Jato Dirki Primary School',
    location: 'Ethiopia',
    duration: 'Primary · Grades 1–8',
    degree: 'Grade 8 Ministry Certificate',
    grade: 'Grade 8 Ministry Certificate: 83 / 100',
    image: null,
    isWide: true,
    isGraphicBanner: false,
    resultUrl: resumePdf,
    subjects: ['Grade 8 Ministry Certificate: 83 / 100'],
    description:
      'Completed primary education at Jato Dirki Primary School and scored 83/100 on the Grade 8 Ministry Certificate examination.',
  },
]

const Education = () => {
  return (
    <div className="min-h-screen pt-24 sm:pt-28 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto pb-24">
      <ScrollAnimation>
        <p className="section-label">Academic Background</p>
        <h1 className="font-editorial text-4xl sm:text-5xl font-semibold theme-text mb-3">
          Education
        </h1>
        <p className="theme-text-muted max-w-2xl leading-relaxed mb-10">
          Formal engineering education, preparatory honors, secondary rankings, and national examination milestones.
        </p>
      </ScrollAnimation>

      <div className="space-y-12 border-t border-[var(--color-border)] pt-10">
        {educationData.map((edu) => (
          <ScrollAnimation key={edu.school}>
            <article className="border border-[var(--color-border)] rounded-md overflow-hidden bg-[var(--color-surface)]">
              {edu.image && (
                <UniversityImage
                  src={edu.image}
                  alt={edu.school}
                  isGraphicBanner={Boolean(edu.isGraphicBanner)}
                />
              )}

              <div className="p-6 sm:p-8">
                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                  <span className="font-mono-meta text-xs uppercase tracking-wider theme-accent">
                    {edu.duration}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono-meta text-xs theme-text-subtle">
                    <MapPin className="w-3.5 h-3.5" />
                    {edu.location}
                  </span>
                </div>

                <h2 className="font-editorial text-2xl sm:text-3xl font-semibold theme-text mb-1">
                  {edu.school}
                </h2>
                <p className="text-base font-medium theme-primary mb-2">
                  {edu.degree}
                </p>
                <p className="inline-flex items-start gap-1.5 font-mono-meta text-xs theme-text mb-4">
                  <Award className="w-3.5 h-3.5 theme-accent mt-0.5 shrink-0" />
                  <span>{edu.grade}</span>
                </p>

                <p className="text-sm sm:text-[15px] theme-text-muted leading-relaxed mb-5 max-w-3xl">
                  {edu.description}
                </p>

                <div className="flex flex-wrap gap-2 mb-6">
                  {(edu.coursework || edu.subjects)?.map((item) => (
                    <span key={item} className="skill-tag">
                      {item}
                    </span>
                  ))}
                </div>

                <a
                  href={edu.resultUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary text-sm"
                >
                  View Academic Record
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </article>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  )
}

export default Education
