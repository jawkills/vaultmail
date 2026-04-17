import { fetchAPI } from './global'

export async function list(env: Env): Promise<Array<Zone>> {
  const zones = await fetchAPI('zones', 'GET', env)
  const configuredDomains = env.DISPOFLARE_DOMAINS?.split(',')
    .map((domain) => domain.trim())
    .filter(Boolean)

  if (!configuredDomains?.length) {
    return zones
  }

  return zones.filter((zone) => configuredDomains.includes(zone.name))
}
