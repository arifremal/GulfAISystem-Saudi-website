export const solutionItems = [
  {
    id: 'ai-consulting',
    path: '/solutions/ai-consulting',
  },
  {
    id: 'ai-automation',
    path: '/solutions/ai-automation',
  },
  {
    id: 'custom-ai-software',
    path: '/solutions/custom-ai-software',
  },
  {
    id: 'machine-learning',
    path: '/solutions/machine-learning',
  },
  {
    id: 'ai-web-app-development',
    path: '/solutions/ai-web-app-development',
  },
  {
    id: 'data-mining-business-intelligence',
    path: '/solutions/data-mining-business-intelligence',
  },
] as const

export type SolutionId = (typeof solutionItems)[number]['id']

export const SOLUTIONS_HUB_PATH = '/solutions'

export function getSolutionByPath(pathname: string): SolutionId | null {
  const normalized = pathname.replace(/\/$/, '') || '/'
  const match = solutionItems.find((item) => item.path === normalized)
  return match?.id ?? null
}
