import type { MenuSection } from '../../data/menuData'
import { MenuItemRow } from './MenuItemRow'

// Positions in the four-column, three-row image sheet.
const artwork: Record<string, number> = {
  aperitivos: 0, 'aperitivos-especiales': 1, sopas: 2, snacks: 3,
  'platillos-fuertes': 4, rollos: 5, nigiri: 6, sashimi: 7,
  postres: 8, 'bebidas-con-alcohol': 9, 'bebidas-sin-alcohol': 10,
}

interface MenuSectionViewProps {
  section: MenuSection
  sectionIndex: number
}

export function MenuSectionView({ section, sectionIndex }: MenuSectionViewProps) {
  const cell = artwork[section.id]
  return (
    <section id={section.id}>
      <header>
        {cell !== undefined && (
          <div className="dish" aria-hidden="true" style={{
            backgroundPosition: ((cell % 4) * 100 / 3) + '% ' + Math.floor(cell / 4) * 50 + '%',
          }} />
        )}
        <small>{String(sectionIndex + 1).padStart(2, '0')}</small>
        <h2>{section.title}</h2>
        {section.description && <p>{section.description}</p>}
      </header>
      <div>
        {section.items.map(item => <MenuItemRow key={item.id} item={item} />)}
      </div>
    </section>
  )
}
