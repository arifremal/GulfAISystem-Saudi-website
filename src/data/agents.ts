export const agentItems = [
  {
    id: 'sales',
    path: '/ai-agents/sales',
  },
  {
    id: 'marketing',
    path: '/ai-agents/marketing',
  },
  {
    id: 'operations',
    path: '/ai-agents/operations',
  },
  {
    id: 'customer-service',
    path: '/ai-agents/customer-service',
  },
  {
    id: 'compliance-esg',
    path: '/ai-agents/compliance-esg',
  },
  {
    id: 'finance-admin',
    path: '/ai-agents/finance-admin',
  },
  {
    id: 'data-reactivation',
    path: '/ai-agents/data-reactivation',
  },
] as const

export type AgentId = (typeof agentItems)[number]['id']

export const AGENTS_HUB_PATH = '/ai-agents'

export function getAgentByPath(pathname: string): AgentId | null {
  const normalized = pathname.replace(/\/$/, '') || '/'
  const match = agentItems.find((item) => item.path === normalized)
  return match?.id ?? null
}
