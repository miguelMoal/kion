import type { CSSProperties, ReactNode } from 'react'

type TextVariant = 'title' | 'section' | 'description' | 'item' | 'detail' | 'price' | 'nav' | 'tag'

interface TextProps {
  children: ReactNode
  variant?: TextVariant
  as?: 'p' | 'span' | 'h1' | 'h2' | 'h3'
  className?: string
  style?: CSSProperties
}

const variantStyles: Record<TextVariant, CSSProperties> = {
  title: {
    fontSize: 'clamp(2.5rem, 6vw, 4rem)',
    fontWeight: 800,
    letterSpacing: '-0.02em',
    lineHeight: 1,
  },
  section: {
    fontSize: 'clamp(1.25rem, 3vw, 1.75rem)',
    fontWeight: 700,
    letterSpacing: '0.12em',
    textTransform: 'uppercase',
  },
  description: {
    fontSize: '0.85rem',
    lineHeight: 1.5,
    fontStyle: 'italic',
  },
  item: {
    fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
    fontWeight: 600,
    lineHeight: 1.35,
  },
  detail: {
    fontSize: '0.85rem',
    lineHeight: 1.45,
    opacity: 0.75,
  },
  price: {
    fontSize: 'clamp(0.95rem, 2vw, 1.05rem)',
    fontWeight: 600,
    fontVariantNumeric: 'tabular-nums',
    whiteSpace: 'nowrap',
  },
  nav: {
    fontSize: '0.75rem',
    fontWeight: 600,
    letterSpacing: '0.08em',
    textTransform: 'uppercase',
  },
  tag: {
    fontSize: '0.7rem',
    fontWeight: 700,
    letterSpacing: '0.1em',
    textTransform: 'uppercase',
  },
}

export function Text({
  children,
  variant = 'item',
  as: Tag = 'span',
  className,
  style,
}: TextProps) {
  return (
    <Tag
      className={className}
      style={{
        margin: 0,
        ...variantStyles[variant],
        ...style,
      }}
    >
      {children}
    </Tag>
  )
}
