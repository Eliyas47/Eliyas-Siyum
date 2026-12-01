import { MapPin, Award, ExternalLink } from 'lucide-react'
import { ScrollAnimation } from '@/components/ScrollAnimation'
import collegeImg from '@/assets/education/astu.jpg'
import schoolImg from '@/assets/education/school.jpg'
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
    duration: 'Secondary Education',
    degree: 'Grade 12 Entrance, Grade 10 Matric & Grade 8 Certificate',
    grade: 'Entrance: 475/700 · Matric: 3.75 · Grade 8: 83/100',
    image: schoolImg,
    isWide: false,
    resultUrl: resumePdf,
    subjects: [
      'Grade 12 Entrance Score: 475/700',
      'Grade 10 Matric: 3.75',
      'Grade 8 Certificate: 83/100',
    ],
    description:
      'Completed secondary education at Oda Bisil Secondary School, earning 475/700 on the Grade 12 university entrance exam, 3.75 on the Grade 10 matric, and 83/100 on the Grade 8 certificate.',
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
          Formal engineering education and national examination milestones.
        </p>
      </ScrollAnimation>

      <div className="space-y-12 border-t border-[var(--color-border)] pt-10">
        {educationData.map((edu) => (
          <ScrollAnimation key={edu.school}>
            <article className="border border-[var(--color-border)] rounded-md overflow-hidden bg-[var(--color-surface)]">
              {edu.isWide ? (
                <UniversityImage src={edu.image} alt={edu.school} />
              ) : (
                <div className="grid md:grid-cols-[320px,1fr]">
                  <div className="h-64 md:h-auto border-b md:border-b-0 md:border-r border-[var(--color-border)] bg-[var(--color-bg-elevated)]">
                    <img
                      src={edu.image}
                      alt={edu.school}
                      className="w-full h-full object-cover"
                    />
                  </div>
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

                    <h2 className="font-editorial text-2xl font-semibold theme-text mb-1">
                      {edu.school}
                    </h2>
                    <p className="text-base font-medium theme-primary mb-2">
                      {edu.degree}
                    </p>
                    <p className="inline-flex items-start gap-1.5 font-mono-meta text-xs theme-text mb-4">
                      <Award className="w-3.5 h-3.5 theme-accent mt-0.5 shrink-0" />
                      <span>{edu.grade}</span>
                    </p>

                    <p className="text-sm theme-text-muted leading-relaxed mb-5">
                      {edu.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {edu.subjects?.map((subject) => (
                        <span key={subject} className="skill-tag">
                          {subject}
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
                </div>
              )}

              {edu.isWide && (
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
                    {edu.coursework?.map((course) => (
                      <span key={course} className="skill-tag">
                        {course}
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
              )}
            </article>
          </ScrollAnimation>
        ))}
      </div>
    </div>
  )
}

export default Education
