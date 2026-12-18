import { useEffect, useRef, useState } from 'react'
import type { MenuSection } from '../../data/menuData'

export function MenuNav({ sections }: { sections: MenuSection[] }) {
  const [active, setActive] = useState(0)
  const list = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const nodes = sections.map(({ id }) => document.getElementById(id)!)
    function update() {
      const bottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const index = nodes.findLastIndex(node => node.getBoundingClientRect().top <= 100)
      setActive(bottom ? nodes.length - 1 : Math.max(index, 0))
    }
    update()
    window.addEventListener('scroll', update)
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [sections])

  useEffect(() => {
    const bar = list.current!
    const link = bar.children[active] as HTMLElement
    bar.scrollTo({ left: link.offsetLeft + (link.offsetWidth - bar.clientWidth) / 2 })
  }, [active])

  return (
    <nav aria-label="Categorías">
      <a href="#inicio" aria-label="Volver a la portada"><img src="/sello.svg" alt="" /></a>
      <div ref={list}>
        {sections.map(({ id, title }, index) => (
          <a key={id} href={'#' + id} aria-current={index === active ? 'location' : undefined}>{title}</a>
        ))}
      </div>
      <button aria-label="Más categorías" onClick={() => {
        const bar = list.current!
        if (bar.scrollLeft + bar.clientWidth >= bar.scrollWidth - 2) bar.scrollTo(0, 0)
        else bar.scrollBy({ left: bar.clientWidth * .75 })
      }}>→</button>
    </nav>
  )
}
