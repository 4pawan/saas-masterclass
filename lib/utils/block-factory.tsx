// lib/optimizely/utils/block-factory.tsx

import type { ElementType } from 'react'

type ComponentMap = Record<string, ElementType>

export function createBlockRenderer<TMap extends ComponentMap>(registry: TMap) {
  return function BlockRenderer<K extends keyof TMap>({
    typeName,
    props,
  }: {
    typeName: K
    props: React.ComponentProps<TMap[K]>
  }) {
    const Component = registry[typeName]

    if (!Component) return null

    return <Component {...props} />
  }
}
