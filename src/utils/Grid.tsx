import type { ReactNode } from 'react'

export const Row = ({ children }: { children: ReactNode }) => {
  return <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 items-center">{children}</div>
}

type ColProps = {
  children: ReactNode
  className?: string
}

export const Col = ({ children, className = '' }: ColProps) => {
  return <div className={className}>{children}</div>
}