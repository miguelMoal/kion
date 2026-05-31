import type { CSSProperties, ReactNode } from 'react'

interface FlexProps {
  children: ReactNode
  direction?: CSSProperties['flexDirection']
  align?: CSSProperties['alignItems']
  justify?: CSSProperties['justifyContent']
  gap?: CSSProperties['gap']
  wrap?: CSSProperties['flexWrap']
  className?: string
  style?: CSSProperties
  onClick?: () => void
  role?: string
  id?: string
}

export function Flex({
  children,
  direction = 'column',
  align,
  justify,
  gap,
  wrap,
  className,
  style,
  onClick,
  role,
  id,
}: FlexProps) {
  return (
    <div
      id={id}
      role={role}
      className={className}
      onClick={onClick}
      style={{
        display: 'flex',
        flexDirection: direction,
        alignItems: align,
        justifyContent: justify,
        gap,
        flexWrap: wrap,
        ...style,
      }}
    >
      {children}
    </div>
  )
}
