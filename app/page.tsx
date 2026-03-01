// app/page.tsx

import { Suspense } from 'react'
import { optimizely } from '@/lib/optimizely/fetch'
import ContentAreaMapper from '../components/content-area/mapper'

export default async function HomePage() {
  const pageResponse = await optimizely.GetStartPage()
  const items = pageResponse.data?.StartPage?.items ?? []
  const startPage = items[0]
  const blocks =
    startPage?.blocks?.filter(
      (block): block is NonNullable<typeof block> =>
        block !== null && block !== undefined
    ) ?? []

  console.log('blocks......', blocks)

  return (
    <>
      <Suspense>
        <ContentAreaMapper blocks={blocks} />
      </Suspense>
    </>
  )
}
