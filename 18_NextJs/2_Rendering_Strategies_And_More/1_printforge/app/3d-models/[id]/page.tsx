import { getModelById } from "@/app/lib/models"
import type { Model, ModelDetailPageProps } from "@/app/types"
import ModelCard from "@/app/components/ModelCard"


export default async function ModelDetailPage({ params }: ModelDetailPageProps) {
  /**
   * Challenge: 
   * Import and use the `getModelById()` function from 
   * "@/app/lib/models" and use it to get the details for
   * this specific dynamic page's 3d model.
   * 
   * Note that `getModelById()` is an async function.
   * 
   * Then display the relevant information about the model,
   * using the Figma design as a guide if you'd like.
   */

  

  const { id } = await params
  const model:Model = await getModelById(id)
  console.log(model)


  return (

        <div className="container px-4 py-8 mx-auto" key={id}>
              <h1 className="mb-8 text-3xl font-bold">All Models</h1>
              <div
                className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
                role="region"
                aria-label="3D Models Gallery"
              >

                  <ModelCard key={model.id} model={model} />

              </div>
            </div>

  )
}