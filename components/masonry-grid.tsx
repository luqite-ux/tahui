import { Children, type ReactNode } from "react"

export function MasonryGrid({ children }: { children: ReactNode }) {
  return (
    <div className="w-full columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-6">
      {Children.map(children, (child) => (
        <div className="mb-5 min-w-0 break-inside-avoid lg:mb-6">{child}</div>
      ))}
    </div>
  )
}
