import type { CSSProperties } from 'react'
import { useI18n } from '../i18n/I18nProvider'
import type { Project } from '../data/projects'

type Props = {
  project: Project
  hueOffset: number
}

export default function ProjectCard({ project, hueOffset }: Props) {
  const { t, lang } = useI18n()
  const cardStyle = { '--card-hue': String(hueOffset) } as CSSProperties

  return (
    <li className="pcard" style={cardStyle}>
      {project.url && (
        <a
          className="pcard__link"
          href={project.url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={project.name}
        />
      )}
      <div className="pcard__thumb">
        {project.image ? (
          <img className="pcard__img" src={project.image} alt={project.name} loading="lazy" />
        ) : (
          <div className="pcard__placeholder" aria-hidden="true" />
        )}
      </div>
      <div className="pcard__body">
        <div className="pcard__head">
          <h3 className="pcard__name">{project.name}</h3>
          {project.repo && (
            <a
              className="pcard__repo"
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t('projects.openRepo')}
            >
              GitHub ↗
            </a>
          )}
        </div>
        <p className="pcard__desc">{project.description[lang]}</p>
      </div>
    </li>
  )
}
