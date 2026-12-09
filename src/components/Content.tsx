import { Icon } from './Icon'
import type { IconName } from './Icon'

export function ServiceCard({
  title,
  icon,
  services,
}: {
  title: string
  icon: IconName
  services: readonly string[]
}) {
  return (
    <li className="service-card">
      <span className="icon-tile"><Icon name={icon} /></span>
      <h3>{title}</h3>
      <ul className="service-list">
        {services.map((service) => <li key={service}>{service}</li>)}
      </ul>
    </li>
  )
}
