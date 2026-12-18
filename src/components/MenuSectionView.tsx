import { motion } from 'framer-motion'
import { Flex } from './Flex'
import { Text } from './Text'
import { MenuItemRow } from './MenuItemRow'
import type { MenuSection } from '../data/menuData'

interface MenuSectionViewProps {
  section: MenuSection
  sectionIndex: number
}

export function MenuSectionView({ section, sectionIndex }: MenuSectionViewProps) {
  return (
    <motion.section
      id={section.id}
      className="menu-section"
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, delay: sectionIndex * 0.05, ease: [0.22, 1, 0.36, 1] }}
    >
      <Flex gap="0.75rem" className="menu-section__header">
        <motion.div
          className="menu-section__line"
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        />
        <Text variant="section" as="h2">
          {section.title}
        </Text>
        {section.description && (
          <Text variant="description" as="p" className="menu-section__desc">
            {section.description}
          </Text>
        )}
      </Flex>
      <Flex gap="0" className="menu-section__items">
        {section.items.map((item, index) => (
          <MenuItemRow key={item.id} item={item} index={index} />
        ))}
      </Flex>
    </motion.section>
  )
}
