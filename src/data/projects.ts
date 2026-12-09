import generated from './projects.generated.json'

export type Project = {
  id: string
  name: string
  /** Descrição por idioma, vinda do `tagline`/`taglineEn` do meta.json */
  description: { pt: string; en: string }
  /** Repositório (link "GitHub ↗" do card) */
  repo?: string
  /** Destino do clique no card: site publicado ou página de releases */
  url?: string
  /** Screenshot do projeto, resolvido contra a base do site */
  image?: string
}

const base = import.meta.env.BASE_URL

/**
 * Fonte: os `meta.json` de github.com/Sathanoj/Kamelon-Projects.
 * Não edite este arquivo à mão — rode `npm run projects:sync`.
 */
export const projects: Project[] = generated.map((project) => ({
  id: project.id,
  name: project.name,
  description: project.description,
  repo: project.repo || undefined,
  url: project.url || undefined,
  image: project.image ? `${base}${project.image}` : undefined,
}))
