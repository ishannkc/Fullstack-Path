import ModelGrid from '@/components/ModelsGrid'
import { getModelsByCategory } from '@/lib/models'

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ categorySlug: string }>
}) {
  const { categorySlug } = await params
  const models = await getModelsByCategory(categorySlug)

  return <ModelGrid models={models} />
}