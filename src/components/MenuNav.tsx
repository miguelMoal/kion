import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { Flex } from './Flex'
import { Text } from './Text'
import type { MenuSection } from '../data/menuData'

interface MenuNavProps {
  sections: MenuSection[]
}

export function MenuNav({ sections }: MenuNavProps) {
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')

  useEffect(() => {
    const observers: IntersectionObserver[] = []

    sections.forEach((section) => {
      const element = document.getElementById(section.id)
      if (!element) return

      const observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting) {
            setActiveId(section.id)
          }
        },
        { rootMargin: '-40% 0px -50% 0px', threshold: 0 },
      )

      observer.observe(element)
      observers.push(observer)
    })

    return () => {
      observers.forEach((observer) => observer.disconnect())
    }
  }, [sections])

  const scrollTo = (id: string) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <motion.nav
      className="menu-nav"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.3 }}
    >
      <Flex direction="row" wrap="wrap" justify="center" gap="0.5rem" className="menu-nav__list">
        {sections.map((section) => {
          const isActive = activeId === section.id
          return (
            <button
              key={section.id}
              type="button"
              className={`menu-nav__btn${isActive ? ' menu-nav__btn--active' : ''}`}
              onClick={() => scrollTo(section.id)}
            >
              <Text variant="nav" as="span">
                {section.title}
              </Text>
              {isActive && (
                <motion.span
                  className="menu-nav__indicator"
                  layoutId="nav-indicator"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          )
        })}
      </Flex>
    </motion.nav>
  )
}
