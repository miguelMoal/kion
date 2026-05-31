import { motion } from 'framer-motion'
import { Flex } from './components/Flex'
import { Text } from './components/Text'
import { MenuNav } from './components/MenuNav'
import { MenuSectionView } from './components/MenuSectionView'
import { menuSections } from './data/menuData'
import './App.css'

function App() {
  return (
    <div className="menu-app">
      <aside className="menu-sidebar" aria-hidden="true" />

      <Flex className="menu-shell">
        <motion.header
          className="menu-header"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        >
          <motion.div
            className="menu-header__glow"
            animate={{ opacity: [0.4, 0.7, 0.4] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          />
          <Text variant="title" as="h1" className="menu-header__title">
            Menú KION
          </Text>
          <Text variant="description" as="p" className="menu-header__subtitle">
            Sabores japoneses con alma única
          </Text>
        </motion.header>

        <MenuNav sections={menuSections} />

        <main className="menu-main">
          {menuSections.map((section, index) => (
            <MenuSectionView key={section.id} section={section} sectionIndex={index} />
          ))}
        </main>

        <motion.footer
          className="menu-footer"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <Text variant="detail" as="p">
            Precios en pesos mexicanos · IVA incluido
          </Text>
        </motion.footer>
      </Flex>
    </div>
  )
}

export default App
