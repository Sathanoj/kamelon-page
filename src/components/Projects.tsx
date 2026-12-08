import { useI18n } from '../i18n/I18nProvider'
import { projects } from '../data/projects'
import ProjectCard from './ProjectCard'

export default function Projects() {
  const { t } = useI18n()

  return (
    <section id="projetos" className="projects">
      <div className="projects__head">
        <p className="projects__eyebrow">{t('projects.eyebrow')}</p>
        <h2 className="projects__title">{t('projects.title')}</h2>
        <p className="projects__subtitle">{t('projects.subtitle')}</p>
      </div>
      <ul className="projects__grid">
        {projects.map((project, index) => (
          <ProjectCard key={project.id} project={project} hueOffset={index * 60} />
        ))}
      </ul>
    </section>
  )
}
