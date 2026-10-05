import { getModelById } from '@/lib/models'
import Image from 'next/image'
import { notFound } from 'next/navigation'

/*  
CHALLENGE - Make the single model page dynamic  

1. In `lib/models.ts`, create a new `getModelById()` function  
   - It should take an `id`  
   - It should return a single model where the `id` matches  

2. In `/[id]/page.tsx`, grab the `id` from `params`  
   - Pass that `id` into `getModelById()`  

3. Use the returned model object to render the page dynamically  
   
Hint: since we only expect one matching model, this is a good place to use `db.get()`.
*/

export default async function ModelPage({params}:{
  params:Promise <{id:number}>
}){

  const {id} = await params
  const modelID = await getModelById(id)

  if(!modelID){
    notFound()
  }
  return (
    <div className="container max-w-6xl px-4 py-8 mx-auto">
      <article className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <figure className="relative overflow-hidden rounded-lg shadow-lg aspect-square">
          <Image
            width={500}
            height={500}
            src={`${modelID.image}`}
            alt={`3D Model of ${modelID.name}`}
            className="absolute inset-0 object-cover w-full h-full"
          />
        </figure>

        <section className="flex flex-col justify-center h-full">
          <div
            className="flex items-center mb-2 text-2xl text-gray-600"
            role="status"
            aria-label="Likes count"
          >
            <span className="font-light" aria-label="model likes">&hearts; {modelID.likes}</span>
          </div>
          <h1 className="mb-6 text-4xl font-bold">{modelID.name}</h1>
          <span
            className="inline-block bg-transparent border border-gray-400 rounded-full px-3 py-1 text-sm text-gray-800 mb-6 w-fit"
            role="status"
            aria-label="Category"
          >
{modelID.category}          
</span>

          <div className="mb-6 prose prose-lg max-w-none">
            <p className="leading-relaxed text-gray-700">
{modelID.description}            </p>
          </div>

          <footer className="text-sm text-gray-500">
            <time dateTime={`${modelID.dateAdded}`}>
              Added on {modelID.dateAdded}
            </time>
          </footer>
        </section>
      </article>
    </div>
  )
}