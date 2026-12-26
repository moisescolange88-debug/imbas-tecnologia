import Portal from '@/components/portal/Portal'
import { iaConfigurada } from '@/lib/ia/openrouter'

export const dynamic = 'force-dynamic'

export default function PortalPage() {
  return <Portal comIA={iaConfigurada()} />
}
