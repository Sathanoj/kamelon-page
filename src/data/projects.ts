import type { Dict } from '../i18n/I18nProvider'

export type Project = {
  id: string
  name: string
  descriptionKey: keyof Dict
  /** Link do topo do card (GitHub) */
  repo?: string
  /** Destino do clique do card (na V1 = repositório; 'este site' = URL de publicação) */
  url?: string
  /** Print do projeto (pendente — placeholder enquanto vazio) */
  image?: string
}

export const projects: Project[] = [
  {
    id: 'pingpong',
    name: 'Pingpong',
    descriptionKey: 'projects.pingpong.desc',
    repo: 'https://github.com/Sathanoj/kamelon-projects/tree/main/pingpong',
    url: 'https://github.com/Sathanoj/kamelon-projects/tree/main/pingpong',
  },
  {
    id: 'kamelon-page',
    name: 'Kamelon Page',
    descriptionKey: 'projects.kamelonpage.desc',
    repo: 'https://github.com/Sathanoj/kamelon-page',
    url: 'https://sathanoj.github.io/kamelon-page/',
  },
]
