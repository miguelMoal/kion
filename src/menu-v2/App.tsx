import { MenuNav } from './components/MenuNav'
import { MenuSectionView } from './components/MenuSectionView'
import { menuSections } from '../data/menuData'
import './App.css'

function Cover() {
  return (
    <header id="inicio" className="cover">
      <div className="scene">
        <div className="masthead">
          <img className="brand" src="/logo.webp" width="512" height="512" alt="KION Sushi Bar" />
          <a href="#carta">Menú <span className="lines" /></a>
        </div>
        <div className="art">
          <h1>KION</h1>
          <div className="roll">
            <img src="/rollo.webp" fetchPriority="high" alt="Rollo de salmón, aguacate y pepino" />
          </div>
          <div className="seeds" aria-hidden="true">
            {Array.from({ length: 22 }, (_, i) => (
              <i key={i} style={{
                left: (i * 37 + 9) % 100 + '%',
                top: (i * 53 + 7) % 100 + '%',
                rotate: i * 47 + 'deg',
                animationDelay: -i * .73 + 's',
              }} />
            ))}
          </div>
        </div>
        <div className="intro">
          <p>Sabores japoneses<br /><em>con alma única.</em></p>
          <a href="#carta">Ver la carta <span aria-hidden="true">↓</span></a>
        </div>
      </div>
    </header>
  )
}

export default function App() {
  return (
    <>
      <Cover />
      <main id="carta" tabIndex={-1}>
        <MenuNav sections={menuSections} />
        {menuSections.map((section, index) => (
          <MenuSectionView key={section.id} section={section} sectionIndex={index} />
        ))}
      </main>
      <footer>Precios en pesos mexicanos · IVA incluido<a href="#inicio">Volver arriba ↑</a></footer>
    </>
  )
}
