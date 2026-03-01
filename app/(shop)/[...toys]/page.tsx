type ToysPageProps = {
  params: Promise<{ toys?: string[] }>
  searchParams: Promise<Record<string, string | string[] | undefined>>
}

export default async function ToysComponent({
  params,
  searchParams,
}: ToysPageProps) {
  const { toys } = await params
  const query = await searchParams

  console.log('toys:', toys?.at(-1))
  console.log('searchParams:', query)

  return <h1>ToysComponent</h1>
}
